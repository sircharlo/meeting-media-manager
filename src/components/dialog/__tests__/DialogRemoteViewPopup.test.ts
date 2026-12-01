import type { RemoteViewDevice, RemoteViewEvent } from 'src/types';

import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { useAttentionStore } from 'stores/attention';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createMemoryHistory, createRouter } from 'vue-router';

import DialogRemoteViewPopup from '../DialogRemoteViewPopup.vue';

// Today's meeting, as the tests set it.
const meeting = vi.hoisted(() => ({
  start: null as Date | null,
  type: 'we' as 'mw' | 'we' | null,
}));

vi.mock('src/helpers/date', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getMeetingStartToday: () => meeting.start,
  isMwMeetingDay: () => meeting.type === 'mw',
  isWeMeetingDay: () => meeting.type === 'we',
}));

installQuasarPlugin();
installPinia({ stubActions: false });

const CONGREGATION_ID = 'remote-cong';
const MINUTE = 60 * 1000;
const URL = 'http://192.168.1.20:8787/';

let wrapper: undefined | VueWrapper;
const originalApi = globalThis.electronApi;
let emitEvent: ((event: RemoteViewEvent) => void) | undefined;

const api = {
  closeRemoteViewPairing: vi.fn(),
  forgetRemoteViewDevice: vi.fn(async () => true),
  getRemoteViewDevices: vi.fn(async (): Promise<RemoteViewDevice[]> => []),
  onRemoteViewEvent: vi.fn((callback: (event: RemoteViewEvent) => void) => {
    emitEvent = callback;
    return () => {
      emitEvent = undefined;
    };
  }),
  openRemoteViewPairing: vi.fn(async () => ({
    code: '482913',
    expiresAt: Date.now() + 60_000,
    key: 'one-time-key-0123456789',
    open: true as const,
    urls: [URL],
  })),
  renameRemoteViewDevice: vi.fn(async () => true),
};

const device = (changes: Partial<RemoteViewDevice> = {}): RemoteViewDevice => ({
  agent: 'UA',
  connected: false,
  id: 'ipad',
  lastSeenAt: Date.now() - 3 * 24 * 60 * MINUTE,
  name: 'Lectern iPad',
  pairedAt: Date.now() - 30 * 24 * 60 * MINUTE,
  ...changes,
});

const mountScreen = async () => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { component: { template: '<div />' }, path: '/' },
      { component: { template: '<div />' }, path: '/settings/:setting?' },
    ],
  });
  await router.push('/');
  // The island holds the popup's open state (v-model), as ActionIsland does.
  wrapper = mount(DialogRemoteViewPopup, {
    attachTo: document.body,
    global: { plugins: [router] },
    props: {
      modelValue: false,
      'onUpdate:modelValue': (value: boolean) => {
        void wrapper?.setProps({ modelValue: value });
      },
    },
  });
  await flushPromises();
  return router;
};

// The island's v-model, as the popup last set it.
const isShowing = () =>
  (wrapper?.props() as undefined | { modelValue?: boolean })?.modelValue ===
  true;

const text = () => document.body.textContent ?? '';

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
  meeting.start = new Date(Date.now() + 30 * MINUTE);
  meeting.type = 'we';
  Object.values(api).forEach((fn) => fn.mockClear());
  api.getRemoteViewDevices.mockResolvedValue([]);
  vi.stubGlobal('electronApi', { ...originalApi, ...api });
  useAttentionStore().claims.clear();
  useAttentionStore().keptPlaces.clear();
  useAttentionStore().waiting.clear();
  useCongregationSettingsStore().congregations = {
    [CONGREGATION_ID]: { ...defaultSettings, remoteViewEnable: true },
  };
  const currentState = useCurrentStateStore();
  currentState.currentCongregation = CONGREGATION_ID;
  currentState.mediaPlaying.url = '';
  currentState.remoteViewUrls = [URL];
  currentState.remoteViewDevices = [];
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = '';
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('DialogRemoteViewPopup', () => {
  it('shows the code and the QR code before the meeting, and stops pairing when closed', async () => {
    await mountScreen();

    expect(isShowing()).toBe(true);
    expect(api.openRemoteViewPairing).toHaveBeenCalled();
    expect(text()).toContain('482 913');
    expect(text()).toContain(URL);
    expect(
      document.querySelector('.remote-view-popup__qr path'),
    ).not.toBeNull();
    // It holds the screen while it's open (it's not a dialog).
    expect(useAttentionStore().isClaimed('remote-view-popup')).toBe(true);

    await wrapper?.setProps({ modelValue: false });
    await flushPromises();
    expect(useAttentionStore().isClaimed('remote-view-popup')).toBe(false);
    await vi.waitFor(() => {
      expect(api.closeRemoteViewPairing).toHaveBeenCalled();
    });
  });

  it('stays away once a paired device has connected today', async () => {
    api.getRemoteViewDevices.mockResolvedValue([
      device({ lastSeenAt: Date.now() - 5 * MINUTE }),
    ]);
    await mountScreen();
    expect(isShowing()).toBe(false);
  });

  it.each([
    ['the step is turned off', { remoteViewPairBeforeMeeting: false }, 30],
    ['the remote view is off', { remoteViewEnable: false }, 30],
    ['the meeting is still hours away', {}, 3 * 60],
    ['the meeting has started', {}, -5],
  ])('stays away when %s', async (_case, settings, minutesToStart) => {
    meeting.start = new Date(Date.now() + minutesToStart * MINUTE);
    useCongregationSettingsStore().congregations = {
      [CONGREGATION_ID]: {
        ...defaultSettings,
        remoteViewEnable: true,
        ...settings,
      },
    };
    await mountScreen();
    expect(isShowing()).toBe(false);
  });

  it('waits while something else has the screen', async () => {
    useAttentionStore().claim('zoom-check');
    await mountScreen();
    expect(isShowing()).toBe(false);

    useAttentionStore().release('zoom-check');
    await flushPromises();
    expect(isShowing()).toBe(true);
  });

  it('opens from the action island and the settings, and lists the paired devices', async () => {
    meeting.type = null;
    api.getRemoteViewDevices.mockResolvedValue([
      device({ connected: true }),
      device({ id: 'phone', name: "Chairman's phone" }),
    ]);
    await mountScreen();
    expect(isShowing()).toBe(false);

    globalThis.dispatchEvent(new CustomEvent('openRemoteViewPairing'));
    await flushPromises();

    expect(isShowing()).toBe(true);
    expect(text()).toContain('Lectern iPad');
    expect(text()).toContain('Connected now');
    expect(text()).toContain("Chairman's phone");
  });

  it('asks before forgetting a device', async () => {
    meeting.type = null;
    api.getRemoteViewDevices.mockResolvedValue([device()]);
    await mountScreen();
    globalThis.dispatchEvent(new CustomEvent('openRemoteViewPairing'));
    await flushPromises();

    (
      document.querySelector(
        'button[aria-label="Forget this device"]',
      ) as HTMLButtonElement
    ).click();
    await flushPromises();
    expect(api.forgetRemoteViewDevice).not.toHaveBeenCalled();

    const confirm = Array.from(document.querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === 'Forget it?',
    );
    confirm?.click();
    await flushPromises();
    expect(api.forgetRemoteViewDevice).toHaveBeenCalledWith('ipad');
  });

  // While pairing is open, under the paired devices, laid out like them.
  it.each([
    { devices: [], label: 'Waiting for a device…' },
    {
      devices: [device({ connected: true })],
      label: 'Ready to pair another device…',
    },
  ])(
    'says "$label" with $devices.length paired',
    async ({ devices, label }) => {
      api.getRemoteViewDevices.mockResolvedValue(devices);
      await mountScreen();
      if (devices.length) {
        globalThis.dispatchEvent(new CustomEvent('openRemoteViewPairing'));
        await flushPromises();
      }

      const row = document.querySelector('.remote-view-popup__waiting');
      expect(row?.textContent?.trim()).toBe(label);
      expect(
        row?.querySelector('.q-item__section--avatar .liquid-spinner'),
      ).not.toBeNull();
    },
  );

  it('follows the devices and warns when someone guesses codes', async () => {
    await mountScreen();
    emitEvent?.({ devices: [device({ connected: true })], type: 'devices' });
    emitEvent?.({ address: '192.168.1.57', failures: 11, type: 'guessing' });
    await flushPromises();

    expect(useCurrentStateStore().remoteViewDevices).toHaveLength(1);
    expect(text()).toContain('192.168.1.57');
  });
});
