import { createPinia, setActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  __testables,
  parseRemoteViewPort,
  syncRemoteView,
} from '../remote-view';

const { createTemporaryNotification, electronApi, updateRemoteView } =
  vi.hoisted(() => ({
    createTemporaryNotification: vi.fn(),
    electronApi: {
      remoteViewText: vi.fn(),
      startRemoteView: vi.fn(),
      stopRemoteView: vi.fn(),
    },
    updateRemoteView: vi.fn(),
  }));

vi.mock('boot/i18n', () => ({
  i18n: {
    global: {
      locale: { value: 'en' },
      t: (key: string, named?: Record<string, string>) =>
        named && Object.keys(named).length
          ? `${key} ${Object.values(named).join(' ')}`
          : key,
    },
  },
}));
vi.mock('src/helpers/notifications', () => ({ createTemporaryNotification }));
vi.mock('src/composables/useTimer', () => ({
  default: () => ({ updateRemoteView }),
}));

const configure = (changes: Partial<typeof defaultSettings>) => {
  useCongregationSettingsStore().congregations['cong'] = {
    ...defaultSettings,
    ...changes,
  };
  useCurrentStateStore().currentCongregation = 'cong';
};

beforeEach(() => {
  setActivePinia(createPinia());
  __testables.reset();
  vi.stubGlobal('electronApi', {
    ...globalThis.electronApi,
    ...electronApi,
  });
  electronApi.startRemoteView.mockReset();
  electronApi.stopRemoteView.mockReset();
  electronApi.remoteViewText.mockReset();
  createTemporaryNotification.mockReset();
  updateRemoteView.mockReset();
});

describe('parseRemoteViewPort', () => {
  it('accepts unprivileged ports only', () => {
    expect(parseRemoteViewPort('8787')).toBe(8787);
    expect(parseRemoteViewPort(' 9000 ')).toBe(9000);
    expect(parseRemoteViewPort('80')).toBeNull();
    expect(parseRemoteViewPort('abc')).toBeNull();
    expect(parseRemoteViewPort(null)).toBeNull();
  });
});

describe('syncRemoteView', () => {
  it('does nothing while the remote view is off', async () => {
    configure({ enableTimerDisplay: true, remoteViewEnable: false });
    await syncRemoteView();
    expect(electronApi.startRemoteView).not.toHaveBeenCalled();
    expect(electronApi.stopRemoteView).not.toHaveBeenCalled();
  });

  it('runs without the timer: the countdown needs only the schedule', async () => {
    configure({
      enableTimerDisplay: false,
      remoteViewEnable: true,
      remoteViewShowCountdown: true,
    });
    electronApi.startRemoteView.mockResolvedValue({ running: true, urls: [] });
    await syncRemoteView();
    expect(electronApi.startRemoteView).toHaveBeenCalledWith(8787);
  });

  it('starts the remote view, publishes its addresses and pushes the current state', async () => {
    configure({ remoteViewEnable: true, remoteViewPort: '8787' });
    electronApi.startRemoteView.mockResolvedValue({
      running: true,
      urls: ['http://192.168.1.10:8787/'],
    });

    await syncRemoteView();

    expect(electronApi.remoteViewText).toHaveBeenCalledWith(
      expect.objectContaining({
        lang: 'en',
        meetingStartsIn: 'meeting-starts-in',
        // The page puts the numbers in itself.
        pairLocked: 'remote-view-device-locked {time}',
        pairWrong: 'remote-view-device-wrong {count}',
      }),
    );
    expect(electronApi.startRemoteView).toHaveBeenCalledWith(8787);
    expect(useCurrentStateStore().remoteViewUrls).toEqual([
      'http://192.168.1.10:8787/',
    ]);
    expect(updateRemoteView).toHaveBeenCalledWith(true);

    // Same settings again: nothing to restart.
    await syncRemoteView();
    expect(electronApi.startRemoteView).toHaveBeenCalledTimes(1);
  });

  it('restarts on a new port and stops when turned off', async () => {
    configure({ remoteViewEnable: true, remoteViewPort: '8787' });
    electronApi.startRemoteView.mockResolvedValue({ running: true, urls: [] });
    await syncRemoteView();

    configure({ remoteViewEnable: true, remoteViewPort: '9000' });
    await syncRemoteView();
    expect(electronApi.startRemoteView).toHaveBeenLastCalledWith(9000);

    configure({ remoteViewEnable: false });
    await syncRemoteView();
    expect(electronApi.stopRemoteView).toHaveBeenCalledTimes(1);
    expect(useCurrentStateStore().remoteViewUrls).toEqual([]);
  });

  it('tells the user when the port is taken', async () => {
    configure({ remoteViewEnable: true, remoteViewPort: '8787' });
    electronApi.startRemoteView.mockResolvedValue({
      error: 'port-in-use',
      running: false,
      urls: [],
    });
    await syncRemoteView();
    expect(createTemporaryNotification).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'remote-view-port-in-use' }),
    );
  });
});
