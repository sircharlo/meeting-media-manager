import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { useAppSettingsStore } from 'stores/app-settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createMemoryHistory, createRouter, type Router } from 'vue-router';

import DialogCongregationSwitcher from '../DialogCongregationSwitcher.vue';

vi.mock('src/helpers/jw-media', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  downloadSongbookVideos: vi.fn(),
}));

vi.mock('src/helpers/notifications', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  checkLowDiskSpaceAndNotify: vi.fn(),
}));

// The profiles whose cached files were removed.
const removedCaches = vi.hoisted(() => [] as string[]);

vi.mock('src/helpers/cleanup', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  removeCongregationCache: async (congId: string) => {
    removedCaches.push(congId);
  },
}));

installQuasarPlugin();
installPinia({ stubActions: false });

const CONGREGATION_ID = 'switcher-cong';

// Everything the meetings need, so the profile isn't sent to the settings.
const COMPLETE_SETTINGS = {
  ...defaultSettings,
  congregationName: 'Test Congregation',
  mwDay: '2',
  mwStartTime: '19:00',
  weDay: '6',
  weStartTime: '10:00',
} as typeof defaultSettings;

let wrapper: undefined | VueWrapper;

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = '';
});

/** Launches the app as it does on startup: the picker opens on its own. */
const launch = async (
  congregations: Record<string, typeof defaultSettings>,
  setupUnfinished: Record<string, boolean> = {},
) => {
  removedCaches.length = 0;
  const congregationSettings = useCongregationSettingsStore();
  congregationSettings.congregations = { ...congregations };
  congregationSettings.setupUnfinished = { ...setupUnfinished };

  vi.mocked(useAppSettingsStore().ensureMigrations).mockResolvedValue([]);
  vi.mocked(useJwStore().updateYeartext).mockResolvedValue();
  const currentState = useCurrentStateStore();
  currentState.currentCongregation = '';
  // Switching profiles without the downloads and the Zoom helper behind it.
  vi.mocked(currentState.setCongregation).mockImplementation(async (id) => {
    currentState.currentCongregation = String(id);
    return currentState.invalidSettings(id);
  });

  const router: Router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { component: { template: '<div />' }, path: '/' },
      { component: { template: '<div />' }, path: '/setup-wizard' },
      { component: { template: '<div />' }, path: '/settings' },
      {
        component: { template: '<div />' },
        path: '/media-calendar/:typeOfLoad?',
      },
    ],
  });
  await router.push('/');

  currentState.openCongregationSwitcher({ isBootstrap: true });
  wrapper = mount(DialogCongregationSwitcher, {
    attachTo: document.body,
    global: { plugins: [router] },
  });
  await flushPromises();
  return router;
};

describe('DialogCongregationSwitcher, opening the only profile', () => {
  it('resumes a setup that was left unfinished', async () => {
    const router = await launch(
      { [CONGREGATION_ID]: { ...defaultSettings } },
      { [CONGREGATION_ID]: true },
    );

    expect(useCurrentStateStore().currentCongregation).toBe(CONGREGATION_ID);
    expect(router.currentRoute.value.path).toBe('/setup-wizard');
    // Its own wizard, not one already open for another profile.
    expect(router.currentRoute.value.query.profile).toBe(CONGREGATION_ID);
  });

  it('resumes it even once every required setting is filled in', async () => {
    const router = await launch(
      { [CONGREGATION_ID]: COMPLETE_SETTINGS },
      { [CONGREGATION_ID]: true },
    );

    expect(router.currentRoute.value.path).toBe('/setup-wizard');
  });

  it('goes to the settings when a set-up profile misses a required setting', async () => {
    const router = await launch({ [CONGREGATION_ID]: { ...defaultSettings } });

    expect(router.currentRoute.value.path).toBe('/settings');
  });

  it('goes to the meetings when the profile is ready', async () => {
    const router = await launch({ [CONGREGATION_ID]: COMPLETE_SETTINGS });

    expect(router.currentRoute.value.path).toBe('/media-calendar/initial');
  });
});

describe('DialogCongregationSwitcher, without any profile', () => {
  it('creates one and marks its setup unfinished until the wizard ends', async () => {
    const router = await launch({});

    const { congregations, setupUnfinished } = useCongregationSettingsStore();
    const ids = Object.keys(congregations);
    expect(ids).toHaveLength(1);
    expect(setupUnfinished[ids[0] ?? '']).toBe(true);
    expect(router.currentRoute.value.path).toBe('/setup-wizard');
    expect(router.currentRoute.value.query.profile).toBe(ids[0]);
  });
});

describe('DialogCongregationSwitcher, a new profile during a setup', () => {
  it('removes it when the user goes on with the setup already open', async () => {
    const router = await launch(
      { [CONGREGATION_ID]: { ...defaultSettings } },
      { [CONGREGATION_ID]: true },
    );
    // What the open wizard does when the user goes on with its setup (see
    // SetupWizard.vue): back to its profile, and no navigation.
    router.beforeEach(async () => {
      await useCurrentStateStore().setCongregation(CONGREGATION_ID);
      return false;
    });

    useCurrentStateStore().openCongregationSwitcher();
    await flushPromises();
    document.querySelector<HTMLButtonElement>('.congregation-new')?.click();
    await flushPromises();

    expect(Object.keys(useCongregationSettingsStore().congregations)).toEqual([
      CONGREGATION_ID,
    ]);
    expect(removedCaches).toHaveLength(1);
    expect(removedCaches).not.toContain(CONGREGATION_ID);
    expect(useCurrentStateStore().currentCongregation).toBe(CONGREGATION_ID);
    expect(router.currentRoute.value.query.profile).toBe(CONGREGATION_ID);
    expect(useCurrentStateStore().congregationSwitcherOpen).toBe(false);
  });
});
