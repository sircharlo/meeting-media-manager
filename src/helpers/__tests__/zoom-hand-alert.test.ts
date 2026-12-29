import type { ZoomHandsUnseen } from 'src/types';

import { createPinia, setActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useHandAlertStore } from 'stores/hand-alert';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  __testables,
  HAND_NO_MEETING_INTERVAL_MS,
  HAND_POLL_INTERVAL_MS,
  HAND_UNREADABLE_GRACE_MS,
  HAND_UNSEEN_INTERVAL_MS,
  HAND_UNSEEN_NOTICE_MS,
  handleRaisedHands,
  isZoomHandAlertEnabled,
  startZoomHandAlertWatcher,
  stopZoomHandAlertWatcher,
} from '../zoom-hand-alert';

const {
  createTemporaryNotification,
  getZoomRaisedHands,
  muteZoomParticipantAndLowerHand,
  unmuteZoomParticipant,
  updateTimerWindow,
} = vi.hoisted(() => ({
  createTemporaryNotification: vi.fn(),
  getZoomRaisedHands:
    vi.fn<
      () => Promise<'no-meeting' | 'unreadable' | string[] | ZoomHandsUnseen>
    >(),
  muteZoomParticipantAndLowerHand: vi.fn(async () => ({ ok: false })),
  unmuteZoomParticipant: vi.fn(async () => ({ ok: false })),
  updateTimerWindow: vi.fn(),
}));

vi.mock('boot/i18n', () => ({
  i18n: {
    global: {
      t: (key: string, named?: Record<string, unknown>) =>
        named?.name ? `${key}:${named.name}` : key,
    },
  },
}));

vi.mock('src/helpers/notifications', () => ({ createTemporaryNotification }));

vi.mock('src/helpers/zoom', () => ({
  getZoomRaisedHands,
  muteZoomParticipantAndLowerHand,
  unmuteZoomParticipant,
}));

vi.mock('src/helpers/fs', () => ({ getRendererPlatform: () => 'win32' }));

vi.mock('src/composables/useTimer', () => ({
  default: () => ({ updateTimerWindow }),
}));

const enableHandAlert = (
  phrase: null | string = 'Hand raised',
  notifyOnly = false,
) => {
  useCongregationSettingsStore().congregations['cong'] = {
    ...defaultSettings,
    zoomHandRaisedPhrase: phrase,
    zoomMeetingManagerEnable: true,
    zoomMeetingManagerHandAlert: true,
    zoomMeetingManagerHandAlertNotifyOnly: notifyOnly,
  };
  useCurrentStateStore().currentCongregation = 'cong';
};

beforeEach(() => {
  vi.useFakeTimers();
  setActivePinia(createPinia());
  __testables.reset();
  createTemporaryNotification.mockReset();
  getZoomRaisedHands.mockReset();
  updateTimerWindow.mockReset();
});

afterEach(() => {
  stopZoomHandAlertWatcher();
  vi.useRealTimers();
});

describe('isZoomHandAlertEnabled', () => {
  it('needs the manager, the alert and a learned phrase', () => {
    expect(isZoomHandAlertEnabled()).toBe(false);
    enableHandAlert(null);
    expect(isZoomHandAlertEnabled()).toBe(false);
    enableHandAlert();
    expect(isZoomHandAlertEnabled()).toBe(true);
  });
});

describe('handleRaisedHands', () => {
  it('shows the hand alert and tells the operator about each new hand only', () => {
    const store = useHandAlertStore();

    handleRaisedHands(['Ann', 'Bob']);
    expect(store.active).toBe(true);
    expect(store.raisedHands).toEqual(['Ann', 'Bob']);
    expect(createTemporaryNotification).toHaveBeenCalledTimes(2);
    expect(createTemporaryNotification).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'zoom-hand-raised:Ann' }),
    );

    handleRaisedHands(['Bob', 'Cid']);
    expect(store.raisedHands).toEqual(['Bob', 'Cid']);
    expect(createTemporaryNotification).toHaveBeenCalledTimes(3);
    expect(createTemporaryNotification).toHaveBeenLastCalledWith(
      expect.objectContaining({ message: 'zoom-hand-raised:Cid' }),
    );

    handleRaisedHands([]);
    expect(store.active).toBe(false);
  });

  it('takes a hand notification down again when that hand goes down unanswered', () => {
    const dismiss = vi.fn();
    createTemporaryNotification.mockReturnValue(dismiss);

    handleRaisedHands(['Ann']);
    handleRaisedHands(['Ann']); // still up: nothing happens
    expect(dismiss).not.toHaveBeenCalled();

    handleRaisedHands([]);
    expect(dismiss).toHaveBeenCalledOnce();
  });

  it('leaves the notification alone once the operator acted on it', () => {
    const dismiss = vi.fn();
    createTemporaryNotification.mockReturnValue(dismiss);

    handleRaisedHands(['Ann']);
    const options = createTemporaryNotification.mock.calls.at(-1)?.[0] as {
      actions: { handler?: () => void; label: string }[];
    };
    options.actions.find((a) => a.label === 'zoom-hand-unmute')?.handler?.();

    handleRaisedHands([]);
    expect(dismiss).not.toHaveBeenCalled();
  });

  it('only reports a hand in notify-only mode, leaving the participant to Zoom', () => {
    enableHandAlert('Hand raised', true);

    handleRaisedHands(['Ann']);
    // Still noticed, and still the store's business for the timer display.
    expect(useHandAlertStore().raisedHands).toEqual(['Ann']);
    const options = createTemporaryNotification.mock.calls.at(-1)?.[0] as {
      actions: { handler?: () => void; label: string }[];
    };
    expect(options.actions.map((action) => action.label)).toEqual(['dismiss']);
    expect(unmuteZoomParticipant).not.toHaveBeenCalled();
    expect(muteZoomParticipantAndLowerHand).not.toHaveBeenCalled();
  });

  it('leaves a manually switched-on alert alone', () => {
    const store = useHandAlertStore();
    store.toggleManual();
    handleRaisedHands([]);
    expect(store.active).toBe(true);
  });
});

describe('the watcher', () => {
  it('does not start unless the alert is set up', () => {
    startZoomHandAlertWatcher();
    vi.advanceTimersByTime(HAND_POLL_INTERVAL_MS);
    expect(getZoomRaisedHands).not.toHaveBeenCalled();
  });

  it('polls Zoom during a meeting and backs off while there is none', async () => {
    enableHandAlert();
    getZoomRaisedHands.mockResolvedValueOnce(['Ann']);
    startZoomHandAlertWatcher();

    await vi.advanceTimersByTimeAsync(0);
    expect(getZoomRaisedHands).toHaveBeenCalledTimes(1);
    expect(useHandAlertStore().raisedHands).toEqual(['Ann']);

    getZoomRaisedHands.mockResolvedValueOnce('no-meeting');
    await vi.advanceTimersByTimeAsync(HAND_POLL_INTERVAL_MS);
    expect(getZoomRaisedHands).toHaveBeenCalledTimes(2);
    expect(useHandAlertStore().raisedHands).toEqual([]);

    // No meeting: the next look comes later.
    getZoomRaisedHands.mockResolvedValueOnce([]);
    await vi.advanceTimersByTimeAsync(HAND_POLL_INTERVAL_MS);
    expect(getZoomRaisedHands).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(
      HAND_NO_MEETING_INTERVAL_MS - HAND_POLL_INTERVAL_MS,
    );
    expect(getZoomRaisedHands).toHaveBeenCalledTimes(3);
  });

  it("keeps the hands while Zoom's list is out of reach for a moment", async () => {
    enableHandAlert();
    getZoomRaisedHands.mockResolvedValueOnce(['Ann']);
    startZoomHandAlertWatcher();
    await vi.advanceTimersByTimeAsync(0);
    expect(useHandAlertStore().raisedHands).toEqual(['Ann']);

    // A share hides the list until it's open in its own window: Ann's hand
    // is still up, and the list is read again at the usual pace.
    getZoomRaisedHands.mockResolvedValue('unreadable');
    const polls = HAND_UNREADABLE_GRACE_MS / HAND_POLL_INTERVAL_MS;
    for (let poll = 1; poll < polls; poll++) {
      await vi.advanceTimersByTimeAsync(HAND_POLL_INTERVAL_MS);
      expect(useHandAlertStore().raisedHands).toEqual(['Ann']);
    }
    expect(getZoomRaisedHands).toHaveBeenCalledTimes(polls);

    getZoomRaisedHands.mockResolvedValueOnce(['Ann', 'Ben']);
    await vi.advanceTimersByTimeAsync(HAND_POLL_INTERVAL_MS);
    expect(useHandAlertStore().raisedHands).toEqual(['Ann', 'Ben']);
  });

  it('takes the hands as down once the list stays out of reach', async () => {
    enableHandAlert();
    getZoomRaisedHands.mockResolvedValueOnce(['Ann']);
    startZoomHandAlertWatcher();
    await vi.advanceTimersByTimeAsync(0);

    getZoomRaisedHands.mockResolvedValue('unreadable');
    await vi.advanceTimersByTimeAsync(
      HAND_UNREADABLE_GRACE_MS + HAND_POLL_INTERVAL_MS,
    );
    expect(useHandAlertStore().raisedHands).toEqual([]);
    // Then it backs off, as with no meeting.
    const calls = getZoomRaisedHands.mock.calls.length;
    await vi.advanceTimersByTimeAsync(HAND_POLL_INTERVAL_MS);
    expect(getZoomRaisedHands).toHaveBeenCalledTimes(calls);
  });

  it('stops, clearing the hands, when the alert is turned off', async () => {
    enableHandAlert();
    getZoomRaisedHands.mockResolvedValue(['Ann']);
    startZoomHandAlertWatcher();
    await vi.advanceTimersByTimeAsync(0);
    expect(useHandAlertStore().raisedHands).toEqual(['Ann']);

    stopZoomHandAlertWatcher();
    expect(useHandAlertStore().raisedHands).toEqual([]);
    await vi.advanceTimersByTimeAsync(HAND_POLL_INTERVAL_MS * 3);
    expect(getZoomRaisedHands).toHaveBeenCalledTimes(1);
  });
});

describe('hands M³ cannot see', () => {
  const unseenNotices = () =>
    createTemporaryNotification.mock.calls.filter(
      ([props]) => props.group === 'zoom-hands-unseen',
    );

  it.each(['minimized', 'panel-closed'] as const)(
    'says so once a meeting when Zoom leaves no list to read (%s)',
    async (reason) => {
      enableHandAlert();
      const store = useHandAlertStore();
      getZoomRaisedHands.mockResolvedValueOnce(['Ann']);
      getZoomRaisedHands.mockResolvedValue(reason);
      startZoomHandAlertWatcher();

      // A share starting looks the same for a moment: nothing yet.
      await vi.advanceTimersByTimeAsync(HAND_POLL_INTERVAL_MS);
      expect(store.unseen).toBeNull();
      expect(unseenNotices()).toHaveLength(0);

      await vi.advanceTimersByTimeAsync(
        HAND_UNSEEN_NOTICE_MS + HAND_UNSEEN_INTERVAL_MS,
      );
      expect(store.unseen).toBe(reason);
      // Ann's hand may well still be up.
      expect(store.raisedHands).toEqual(['Ann']);

      await vi.advanceTimersByTimeAsync(
        HAND_UNREADABLE_GRACE_MS + HAND_UNSEEN_INTERVAL_MS,
      );
      expect(store.raisedHands).toEqual([]);
      expect(unseenNotices()).toHaveLength(1);
      expect(unseenNotices()[0]?.[0]).toMatchObject({
        caption: `zoom-hands-unseen-${reason}`,
        message: 'zoom-hands-unseen',
      });
    },
  );

  it('takes the notice down as soon as the list can be read again', async () => {
    const dismiss = vi.fn();
    createTemporaryNotification.mockReturnValue(dismiss);
    enableHandAlert();
    const store = useHandAlertStore();
    getZoomRaisedHands.mockResolvedValue('minimized');
    startZoomHandAlertWatcher();
    await vi.advanceTimersByTimeAsync(
      HAND_UNSEEN_NOTICE_MS + HAND_UNSEEN_INTERVAL_MS,
    );
    expect(store.unseen).toBe('minimized');

    getZoomRaisedHands.mockResolvedValue([]);
    await vi.advanceTimersByTimeAsync(HAND_UNSEEN_INTERVAL_MS);
    expect(store.unseen).toBeNull();
    expect(dismiss).toHaveBeenCalledOnce();

    // Minimized again in the same meeting: the popup says it, no new notice.
    getZoomRaisedHands.mockResolvedValue('minimized');
    await vi.advanceTimersByTimeAsync(
      HAND_UNSEEN_NOTICE_MS + 2 * HAND_UNSEEN_INTERVAL_MS,
    );
    expect(store.unseen).toBe('minimized');
    expect(unseenNotices()).toHaveLength(1);
  });
});
