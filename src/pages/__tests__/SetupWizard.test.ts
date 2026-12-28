import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import PageView from 'components/ui/PageView.vue';
import { Platform } from 'quasar';
import { defaultSettings } from 'src/constants/settings';
import { wasSetUpThisSession } from 'src/helpers/feature-nudges';
import { setupWizardLocation } from 'src/helpers/setup-wizard';
import { useAttentionStore } from 'stores/attention';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import {
  createMemoryHistory,
  createRouter,
  type Router,
  RouterView,
} from 'vue-router';

import SetupWizard from '../SetupWizard.vue';

// The profiles whose cached files the wizard removed.
const removedCaches = vi.hoisted(() => [] as string[]);

vi.mock('src/helpers/cleanup', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  removeCongregationCache: async (congId: string) => {
    removedCaches.push(congId);
  },
}));

// Its singleton needs an active Pinia as soon as it's imported (through
// the wizard's shortcut input), before the test installs one.
vi.mock('src/utils/dialog-plugin', () => ({
  closeAllDialogs: vi.fn(),
  getOpenDialogCount: () => 0,
  isAnyDialogOpen: () => false,
  openDialog: vi.fn(),
}));

// What getRendererPlatform reads.
const setPlatform = (platform: 'linux' | 'mac' | 'win') => {
  Platform.is.win = platform === 'win';
  Platform.is.mac = platform === 'mac';
};

installQuasarPlugin();
installPinia({ stubActions: false });

const CONGREGATION_ID = 'wizard-cong';
// The wizard's Zoom question, reached after the congregation's details.
const ZOOM_STEP = 200;

let wrapper: undefined | VueWrapper;

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

const settings = () => {
  const found = useCongregationSettingsStore().congregations[CONGREGATION_ID];
  if (!found) throw new Error('No settings for the congregation');
  return found;
};

const goToStep = async (step: number) => {
  if (!wrapper) throw new Error('The wizard is not mounted');
  (wrapper.vm as unknown as { step: number }).step = step;
  await nextTick();
  await flushPromises();
};

const mountWizard = async (platform: 'linux' | 'mac' | 'win' = 'win') => {
  setPlatform(platform);
  useCongregationSettingsStore().congregations = {
    [CONGREGATION_ID]: { ...defaultSettings },
  };
  useCurrentStateStore().currentCongregation = CONGREGATION_ID;
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ component: SetupWizard, path: '/' }],
  });
  await router.push('/');
  wrapper = mount(SetupWizard, {
    attachTo: document.body,
    global: { plugins: [router] },
  });
  await goToStep(ZOOM_STEP);
};

const text = () => document.body.textContent ?? '';

const click = async (label: string) => {
  const button = Array.from(document.querySelectorAll('button')).findLast(
    (el) => el.textContent?.trim() === label,
  );
  if (!button) throw new Error(`No button labelled "${label}"`);
  button.click();
  await flushPromises();
};

describe('SetupWizard, Zoom', () => {
  it.each(['mac', 'win'] as const)(
    'offers the Zoom Meeting Manager on %s, with its setup assistant',
    async (platform) => {
      const dispatchSpy = vi.spyOn(globalThis, 'dispatchEvent');
      await mountWizard(platform);

      expect(text()).toContain('take care of Zoom around each meeting');
      await click('Yes');

      expect(settings().zoomMeetingManagerEnable).toBe(true);
      expect(settings().zoomEnable).toBe(false);
      expect(text()).toContain('The Zoom setup assistant checks your Zoom');
      // No keyboard shortcut to enter, unlike the older integration.
      expect(text()).not.toContain('Zoom screen sharing shortcut');

      await click('Open setup assistant');
      expect(dispatchSpy).toHaveBeenCalledWith(
        expect.objectContaining({ type: 'openZoomSetupAssistant' }),
      );

      // What the assistant saves once it has learned the camera button...
      settings().zoomVideoOnTitle = 'Stop Video';
      settings().zoomVideoOffTitle = 'Start Video';
      await flushPromises();
      expect(text()).not.toContain('The Zoom Meeting Manager is set up.');

      // ...and the microphone button.
      settings().zoomMicOnTitle = 'Mute';
      settings().zoomMicOffTitle = 'Unmute';
      await flushPromises();
      expect(text()).toContain('The Zoom Meeting Manager is set up.');
    },
  );

  it('lets Zoom be set up later, and turns it off when the answer is no', async () => {
    await mountWizard();
    await click('Yes');
    await click('Set up later');
    expect(text()).toContain('M³ is now ready to be used');
    expect(settings().zoomMeetingManagerEnable).toBe(true);

    await goToStep(ZOOM_STEP);
    await click('No');
    expect(settings().zoomMeetingManagerEnable).toBe(false);
  });

  it('keeps the screen-sharing shortcut integration where the Manager is unavailable', async () => {
    await mountWizard('linux');

    expect(text()).not.toContain('take care of Zoom around each meeting');
    await click('Yes');

    expect(settings().zoomEnable).toBe(true);
    expect(settings().zoomMeetingManagerEnable).toBe(false);
    expect(text()).toContain('Zoom screen sharing shortcut');
  });
});

describe('SetupWizard, OBS Studio', () => {
  // The wizard's "does the Kingdom Hall use OBS Studio?" question.
  const OBS_STEP = 103;

  it('turns Zoom media sharing off once OBS Studio gets a media scene', async () => {
    await mountWizard();
    Object.assign(settings(), {
      zoomMeetingManagerAutomateMediaSharing: true,
      zoomMeetingManagerEnable: true,
    });
    await goToStep(OBS_STEP);
    await click('Yes'); // uses OBS Studio

    expect(text()).toContain(
      "If you choose a media scene for OBS Studio, OBS Studio will show the media in Zoom instead, and Zoom's media sharing will be turned off.",
    );
    await click('Yes'); // integrate M³ with it
    expect(settings().obsEnable).toBe(true);
    // Integrating alone doesn't show media in Zoom yet
    expect(settings().zoomMeetingManagerAutomateMediaSharing).toBe(true);

    settings().obsMediaScene = 'Media'; // as picked on the scenes step
    await flushPromises();

    expect(settings().zoomMeetingManagerAutomateMediaSharing).toBe(false);
    // The Meeting Manager's other automations still work with OBS Studio
    expect(settings().zoomMeetingManagerEnable).toBe(true);
  });

  it('keeps Zoom media sharing with a media scene when images go via OBS Studio and videos via Zoom', async () => {
    await mountWizard();
    Object.assign(settings(), {
      obsEnable: true,
      obsPassword: 'secret',
      obsPort: '4455',
      obsSplitMediaWithZoom: true,
      zoomMeetingManagerAutomateMediaSharing: true,
      zoomMeetingManagerEnable: true,
    });
    await goToStep(OBS_STEP);
    await click('Yes'); // uses OBS Studio

    expect(text()).not.toContain(
      "If you choose a media scene for OBS Studio, OBS Studio will show the media in Zoom instead, and Zoom's media sharing will be turned off.",
    );
    await click('Yes'); // integrate M³ with it
    settings().obsMediaScene = 'Media'; // as picked on the scenes step
    await flushPromises();

    expect(settings().zoomMeetingManagerAutomateMediaSharing).toBe(true);
  });

  it("doesn't mention Zoom when it isn't sharing the media", async () => {
    await mountWizard();
    await goToStep(OBS_STEP);
    await click('Yes');

    expect(text()).not.toContain("Zoom's media sharing will be turned off");
  });
});

describe('SetupWizard, shared folder', () => {
  const SHARED_FOLDER_STEP = 11;
  const SHARED_FOLDER = 'C:/Users/me/Dropbox/Meeting media';

  const goToSharedFolderQuestion = async () => {
    await mountWizard();
    (wrapper?.vm as unknown as { regularProfile: boolean }).regularProfile =
      true;
    await goToStep(SHARED_FOLDER_STEP);
  };

  it('goes straight to the end of the setup when no shared folder is used', async () => {
    await goToSharedFolderQuestion();
    expect(text()).toContain('Do you keep files for meetings in an app');

    await click('No');
    expect(settings().enableFolderWatcher).toBe(false);
    expect(text()).toContain("We'll start fetching media");

    await click('Back');
    expect(text()).toContain('Do you keep files for meetings in an app');
  });

  it('asks for the folder, then explains how it works', async () => {
    vi.spyOn(globalThis.electronApi, 'openFolderDialog').mockResolvedValue({
      canceled: false,
      filePaths: [SHARED_FOLDER],
    });
    // Tomorrow's weekday, numbered from Monday like the meeting day settings.
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const pad = (n: number) => String(n).padStart(2, '0');

    await goToSharedFolderQuestion();
    settings().mwDay = `${(tomorrow.getDay() + 6) % 7}`;
    await click('Yes');
    expect(settings().enableFolderWatcher).toBe(true);

    const continueButton = () =>
      Array.from(document.querySelectorAll('button')).findLast(
        (el) => el.textContent?.trim() === 'Continue',
      );
    expect(continueButton()?.disabled).toBe(true);

    document
      .querySelector<HTMLElement>('.q-stepper__step-content .q-field')
      ?.click();
    await flushPromises();
    expect(settings().folderToWatch).toBe(SHARED_FOLDER);
    expect(continueButton()?.disabled).toBe(false);

    await click('Continue');
    expect(text()).toContain('How the shared folder works');
    expect(text()).toContain('Meeting media');
    expect(text()).toContain(
      `${tomorrow.getFullYear()}-${pad(tomorrow.getMonth() + 1)}-${pad(tomorrow.getDate())}`,
    );
    // Past folders are deleted by default, as they always were.
    expect(settings().deletePastWatchedFolders).toBe(true);

    await click('Continue');
    expect(text()).toContain("We'll start fetching media");

    await click('Back');
    expect(text()).toContain('How the shared folder works');
  });
});

describe('SetupWizard, the screen', () => {
  // Nothing that opens on its own gets in the way (see the attention store).
  it('holds the screen while it is open', async () => {
    await mountWizard();
    expect(useAttentionStore().isClaimed('setup-wizard')).toBe(true);

    wrapper?.unmount();
    wrapper = undefined;
    expect(useAttentionStore().isClaimed('setup-wizard')).toBe(false);
  });
});

describe('SetupWizard, feature suggestions', () => {
  it('counts a "No" to Zoom or OBS Studio as declining their suggestion', async () => {
    await mountWizard();
    expect(wasSetUpThisSession(CONGREGATION_ID)).toBe(true);

    await click('No'); // Zoom
    await click('No'); // OBS Studio

    const responses =
      useCongregationSettingsStore().featureNudges[CONGREGATION_ID]?.responses;
    expect(responses?.zoom?.response).toBe('declined');
    expect(responses?.obs?.response).toBe('declined');
  });
});

describe('SetupWizard, leaving before the end', () => {
  const OTHER_ID = 'existing-cong';
  let router: Router;

  const profileIds = () =>
    Object.keys(useCongregationSettingsStore().congregations).sort();

  // Through the router, as in the app: its leave guard needs a RouterView.
  const mountInRouter = async () => {
    setPlatform('win');
    removedCaches.length = 0;
    useCongregationSettingsStore().congregations = {
      [CONGREGATION_ID]: { ...defaultSettings },
      [OTHER_ID]: { ...defaultSettings, congregationName: 'Existing' },
    };
    const currentState = useCurrentStateStore();
    currentState.currentCongregation = CONGREGATION_ID;
    currentState.congregationSwitcherOpen = false;
    router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { component: SetupWizard, path: '/setup-wizard' },
        {
          component: { template: '<div />' },
          path: '/media-calendar/:typeOfLoad?',
        },
      ],
    });
    await router.push('/setup-wizard');
    wrapper = mount(RouterView, {
      attachTo: document.body,
      global: { plugins: [router] },
    });
    await flushPromises();
  };

  // What the profile picker does: switch to the profile, then go to it.
  const pickProfile = async (id: string) => {
    const currentState = useCurrentStateStore();
    currentState.congregationSwitcherOpen = true;
    currentState.currentCongregation = id;
    const navigation = router.push('/media-calendar/initial');
    await flushPromises();
    return { navigation };
  };

  const askedToLeave = () => text().includes('Are you sure you want to leave?');

  it('deletes only the profile being set up when another profile is picked', async () => {
    await mountInRouter();
    const { navigation } = await pickProfile(OTHER_ID);
    expect(askedToLeave()).toBe(true);
    // The picker makes way, or it would hide the question.
    expect(useCurrentStateStore().congregationSwitcherOpen).toBe(false);

    await click('Confirm');
    await navigation;
    await flushPromises();

    expect(profileIds()).toEqual([OTHER_ID]);
    expect(useCurrentStateStore().currentCongregation).toBe(OTHER_ID);
    expect(removedCaches).toEqual([CONGREGATION_ID]);
    expect(router.currentRoute.value.path).toBe('/media-calendar/initial');
  });

  it('goes back to the profile being set up when the user stays', async () => {
    await mountInRouter();
    const { navigation } = await pickProfile(OTHER_ID);

    await click('Cancel');
    await navigation;
    await flushPromises();

    expect(profileIds()).toEqual([OTHER_ID, CONGREGATION_ID].sort());
    expect(useCurrentStateStore().currentCongregation).toBe(CONGREGATION_ID);
    expect(removedCaches).toEqual([]);
    expect(router.currentRoute.value.path).toBe('/setup-wizard');
  });

  it('deletes the profile being set up when leaving any other way', async () => {
    await mountInRouter();
    const navigation = router.push('/media-calendar');
    await flushPromises();
    expect(askedToLeave()).toBe(true);

    await click('Confirm');
    await navigation;
    await flushPromises();

    expect(profileIds()).toEqual([OTHER_ID]);
    expect(useCurrentStateStore().currentCongregation).toBe('');
    expect(useCurrentStateStore().congregationSwitcherOpen).toBe(true);
    expect(removedCaches).toEqual([CONGREGATION_ID]);
  });
});

// Closing the app during the setup skips the leave guard, so the profile
// stays marked until the last step: opening it again resumes the setup.
describe('SetupWizard, unfinished setup', () => {
  const FINAL_STEP = 300;
  let router: Router;

  const unfinished = () =>
    useCongregationSettingsStore().setupUnfinished[CONGREGATION_ID];

  const mountInRouter = async () => {
    setPlatform('win');
    useCongregationSettingsStore().congregations = {
      [CONGREGATION_ID]: { ...defaultSettings },
    };
    useCongregationSettingsStore().setupUnfinished = {};
    useCurrentStateStore().currentCongregation = CONGREGATION_ID;
    router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { component: SetupWizard, path: '/setup-wizard' },
        { component: { template: '<div />' }, path: '/settings' },
        { component: { template: '<div />' }, path: '/media-calendar' },
      ],
    });
    await router.push('/setup-wizard');
    wrapper = mount(RouterView, {
      attachTo: document.body,
      global: { plugins: [router] },
    });
    await flushPromises();
  };

  // The wizard page itself, under the RouterView.
  const goToWizardStep = async (step: number) => {
    const wizard = wrapper?.findComponent(SetupWizard);
    if (!wizard?.exists()) throw new Error('The wizard is not mounted');
    (wizard.vm as unknown as { step: number }).step = step;
    await nextTick();
    await flushPromises();
  };

  it('keeps the profile marked until the last step', async () => {
    await mountInRouter();
    expect(unfinished()).toBe(true);

    await goToWizardStep(ZOOM_STEP);
    expect(unfinished()).toBe(true);

    await goToWizardStep(FINAL_STEP);
    expect(unfinished()).toBeUndefined();

    await click('Start over');
    expect(unfinished()).toBe(true);
  });

  it('goes to the settings from the last step while a required setting is missing', async () => {
    await mountInRouter();
    await goToWizardStep(FINAL_STEP);
    expect(useCurrentStateStore().invalidSettings(CONGREGATION_ID)).toBe(true);

    await click('Media playback');

    expect(router.currentRoute.value.path).toBe('/settings');
  });

  it('goes to media playback from the last step once everything is set', async () => {
    await mountInRouter();
    Object.assign(settings(), {
      congregationName: 'Test Congregation',
      mwDay: '2',
      mwStartTime: '19:00',
      weDay: '6',
      weStartTime: '10:00',
    });
    await goToWizardStep(FINAL_STEP);
    expect(useCurrentStateStore().invalidSettings(CONGREGATION_ID)).toBe(false);

    await click('Media playback');

    expect(router.currentRoute.value.path).toBe('/media-calendar');
  });
});

// The profile picker opens the wizard for another profile (one it has just
// created, or one whose setup is unfinished) while a wizard is open.
describe('SetupWizard, another profile to set up', () => {
  const FINAL_STEP = 300;
  const NEXT_ID = 'next-cong';
  let router: Router;

  // As in the main layout, whose page view gives each profile its wizard.
  const mountInPageView = async () => {
    setPlatform('win');
    removedCaches.length = 0;
    useCongregationSettingsStore().congregations = {
      [CONGREGATION_ID]: { ...defaultSettings },
      [NEXT_ID]: { ...defaultSettings },
    };
    useCongregationSettingsStore().setupUnfinished = { [NEXT_ID]: true };
    const currentState = useCurrentStateStore();
    currentState.currentCongregation = CONGREGATION_ID;
    currentState.congregationSwitcherOpen = false;
    router = createRouter({
      history: createMemoryHistory(),
      routes: [{ component: SetupWizard, path: '/setup-wizard' }],
    });
    await router.push(setupWizardLocation(CONGREGATION_ID));
    wrapper = mount(PageView, {
      attachTo: document.body,
      global: { plugins: [router] },
    });
    await flushPromises();
  };

  const wizard = () => {
    const found = wrapper?.findComponent(SetupWizard);
    if (!found?.exists()) throw new Error('The wizard is not mounted');
    return found.vm as unknown as { step: number };
  };
  // Which wizard instance is open (each findComponent wraps it anew).
  const wizardId = () => wrapper?.findComponent(SetupWizard).vm.$.uid;

  const goToWizardStep = async (step: number) => {
    wizard().step = step;
    await nextTick();
    await flushPromises();
  };

  // What the picker does: switch to the profile, then open its wizard.
  const pickProfileToSetUp = async (id: string) => {
    const currentState = useCurrentStateStore();
    currentState.congregationSwitcherOpen = true;
    currentState.currentCongregation = id;
    const navigation = router.push(setupWizardLocation(id));
    await flushPromises();
    return { navigation };
  };

  const hasProfile = (id: string) =>
    id in useCongregationSettingsStore().congregations;
  const askedToLeave = () => text().includes('Are you sure you want to leave?');

  it('starts a new wizard for it once the user leaves this setup', async () => {
    await mountInPageView();
    await goToWizardStep(ZOOM_STEP);
    const firstWizard = wizardId();

    const { navigation } = await pickProfileToSetUp(NEXT_ID);
    expect(askedToLeave()).toBe(true);
    expect(useCurrentStateStore().congregationSwitcherOpen).toBe(false);

    await click('Confirm');
    await navigation;
    await flushPromises();

    expect(hasProfile(CONGREGATION_ID)).toBe(false);
    expect(removedCaches).toEqual([CONGREGATION_ID]);
    expect(useCurrentStateStore().currentCongregation).toBe(NEXT_ID);
    expect(router.currentRoute.value.query.profile).toBe(NEXT_ID);
    // A new wizard, from its first step, for the profile picked.
    expect(wizardId()).not.toBe(firstWizard);
    expect(wizard().step).toBe(1);
    expect(useCongregationSettingsStore().setupUnfinished[NEXT_ID]).toBe(true);
    expect(useAttentionStore().isClaimed('setup-wizard')).toBe(true);
  });

  it('stays on this setup when the user goes on with it', async () => {
    await mountInPageView();
    await goToWizardStep(ZOOM_STEP);
    const firstWizard = wizardId();

    const { navigation } = await pickProfileToSetUp(NEXT_ID);
    await click('Cancel');
    await navigation;
    await flushPromises();

    expect(hasProfile(CONGREGATION_ID)).toBe(true);
    expect(hasProfile(NEXT_ID)).toBe(true);
    expect(removedCaches).toEqual([]);
    expect(useCurrentStateStore().currentCongregation).toBe(CONGREGATION_ID);
    expect(router.currentRoute.value.query.profile).toBe(CONGREGATION_ID);
    expect(wizardId()).toBe(firstWizard);
    expect(wizard().step).toBe(ZOOM_STEP);
  });

  it("doesn't ask once this setup is over", async () => {
    await mountInPageView();
    await goToWizardStep(FINAL_STEP);
    const firstWizard = wizardId();

    const { navigation } = await pickProfileToSetUp(NEXT_ID);
    await navigation;
    await flushPromises();

    expect(askedToLeave()).toBe(false);
    expect(hasProfile(CONGREGATION_ID)).toBe(true);
    expect(wizardId()).not.toBe(firstWizard);
    expect(wizard().step).toBe(1);
  });
});
