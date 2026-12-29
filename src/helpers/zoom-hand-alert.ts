import type { ZoomHandsUnseen } from 'src/types';

import { i18n } from 'boot/i18n';
import useTimer from 'src/composables/useTimer';
import { ZOOM_HELPER_PLATFORMS } from 'src/constants/zoom';
import { errorCatcher } from 'src/helpers/error-catcher';
import { getRendererPlatform } from 'src/helpers/fs';
import { createTemporaryNotification } from 'src/helpers/notifications';
import {
  getZoomRaisedHands,
  muteZoomParticipantAndLowerHand,
  unmuteZoomParticipant,
} from 'src/helpers/zoom';
import { log } from 'src/shared/vanilla';
import { useCurrentStateStore } from 'stores/current-state';
import { useHandAlertStore } from 'stores/hand-alert';
import { watch } from 'vue';

// Watches Zoom's participants list for raised hands while the Zoom Meeting
// Manager's raised-hand alert is on: each new hand puts the hand alert on the
// timer display (for the chairman) and a notification in M³ (for the
// operator) with a button to mute or unmute that participant.

const t = (key: string, named?: Record<string, unknown>) =>
  (i18n.global.t as (key: string, named?: Record<string, unknown>) => string)(
    key,
    named ?? {},
  );

/**
 * How often the list is read during a meeting. Once found, Zoom's list is
 * read in about 0.01 s (see RaisedHands in ZoomHelper.cs).
 */
export const HAND_POLL_INTERVAL_MS = 1000;
/** How often to look again while no Zoom meeting is open. */
export const HAND_NO_MEETING_INTERVAL_MS = 30_000;
/**
 * How long reads may keep failing before the hands are taken as down: a
 * share hides Zoom's list until it's open again in a window of its own, and
 * the hands raised meanwhile are still up.
 */
export const HAND_UNREADABLE_GRACE_MS = 20_000;
/**
 * How often to look again while the user has Zoom minimized or its list
 * closed: looking for the list is slower than reading it.
 */
export const HAND_UNSEEN_INTERVAL_MS = 3000;
/** How long that lasts before the operator is told (a share starting looks the same for a moment). */
export const HAND_UNSEEN_NOTICE_MS = 5000;

let pollTimer: ReturnType<typeof setTimeout> | undefined;
let pollInProgress = false;
let unreadableSince: null | number = null;
let unseenSince: null | number = null;
// Told once per meeting: the Zoom popup keeps saying it.
let unseenNoticeShown = false;
let dismissUnseenNotice: (() => void) | undefined;
let stopDisplaySync: (() => void) | undefined;

export const isZoomHandAlertEnabled = () => {
  const settings = useCurrentStateStore().currentSettings;
  return (
    ZOOM_HELPER_PLATFORMS.has(getRendererPlatform()) &&
    !!settings?.zoomMeetingManagerEnable &&
    !!settings?.zoomMeetingManagerHandAlert &&
    !!settings?.zoomHandRaisedPhrase
  );
};

/**
 * Raised hands are only reported, with no button that acts on a participant:
 * for congregations that do all participant controls in Zoom itself.
 */
export const isZoomHandAlertNotifyOnly = () =>
  !!useCurrentStateStore().currentSettings
    ?.zoomMeetingManagerHandAlertNotifyOnly;

/**
 * Once a participant has been unmuted, offers to mute them again and lower
 * their hand in one go, when they're done speaking.
 */
const notifyParticipantSpeaking = (name: string) => {
  createTemporaryNotification({
    actions: [
      {
        color: 'white',
        handler: () => {
          void muteZoomParticipantAndLowerHand(name);
        },
        label: t('zoom-hand-mute-and-lower'),
        noCaps: true,
      },
      { color: 'white', label: t('dismiss'), noCaps: true },
    ],
    group: `zoom-hand-${name}`,
    icon: 'mmm-microphone',
    message: t('zoom-hand-unmuted', { name }),
    timeout: 0,
    type: 'info',
    // The meeting can't wait for a screen over the window to close.
    urgent: true,
  });
};

// The "raised their hand" notifications the operator hasn't acted on yet,
// by participant name, so one can be taken down again when that hand goes
// down (the participant changed their mind before being picked).
const pendingHandNotifications = new Map<string, () => void>();

const forgetHandNotification = (name: string) => {
  pendingHandNotifications.delete(name);
};

const dismissHandNotification = (name: string) => {
  const dismiss = pendingHandNotifications.get(name);
  if (!dismiss) return;
  pendingHandNotifications.delete(name);
  try {
    dismiss();
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'dismissHandNotification' } },
    });
  }
};

const notifyHandRaised = (name: string) => {
  dismissHandNotification(name);
  // Notify-only: the hand is reported exactly as before, but the participant
  // is left to the operator in Zoom, so no button acts on them ("Dismiss"
  // stays, as it only hides the notification).
  const actions = isZoomHandAlertNotifyOnly()
    ? [
        {
          color: 'white',
          handler: () => {
            forgetHandNotification(name);
          },
          label: t('dismiss'),
          noCaps: true,
        },
      ]
    : [
        {
          color: 'white',
          handler: () => {
            forgetHandNotification(name);
            void unmuteZoomParticipant(name).then((result) => {
              if (result.ok) notifyParticipantSpeaking(name);
            });
          },
          label: t('zoom-hand-unmute'),
          noCaps: true,
        },
        {
          color: 'white',
          handler: () => {
            forgetHandNotification(name);
            void muteZoomParticipantAndLowerHand(name);
          },
          label: t('zoom-hand-mute-and-lower'),
          noCaps: true,
        },
        {
          color: 'white',
          handler: () => {
            forgetHandNotification(name);
          },
          label: t('dismiss'),
          noCaps: true,
        },
      ];
  const dismiss = createTemporaryNotification({
    actions,
    group: `zoom-hand-${name}`,
    icon: 'mmm-groups',
    message: t('zoom-hand-raised', { name }),
    // Stays until the operator acts or the hand goes down.
    timeout: 0,
    type: 'warning',
    // The meeting can't wait for a screen over the window to close.
    urgent: true,
  });
  if (dismiss) pendingHandNotifications.set(name, dismiss);
};

/**
 * Records what Zoom reports: tells the operator about each new hand, and
 * takes down the notification of a hand that went down unanswered.
 */
export const handleRaisedHands = (names: string[]) => {
  const store = useHandAlertStore();
  const newNames = names.filter((name) => !store.raisedHands.includes(name));
  const loweredNames = store.raisedHands.filter(
    (name) => !names.includes(name),
  );
  store.setRaisedHands(names);
  // Counts only: names stay out of the logs, which a debug package sends.
  if (loweredNames.length || newNames.length) {
    log(
      `Raised hands in Zoom: ${newNames.length} raised, ${loweredNames.length} lowered, ${names.length} up`,
      'zoom',
      'info',
    );
  }
  for (const name of loweredNames) dismissHandNotification(name);
  for (const name of newNames) notifyHandRaised(name);
};

export const HANDS_UNSEEN_MESSAGES: Record<ZoomHandsUnseen, string> = {
  minimized: 'zoom-hands-unseen-minimized',
  'panel-closed': 'zoom-hands-unseen-panel-closed',
};

/** The list can be read again, or there's no meeting to read it in. */
const clearHandsUnseen = () => {
  unseenSince = null;
  useHandAlertStore().unseen = null;
  dismissUnseenNotice?.();
  dismissUnseenNotice = undefined;
};

/**
 * Zoom is minimized, or its participants list closed: M³ leaves them so, and
 * tells the operator that it can't see raised hands meanwhile.
 */
const handleHandsUnseen = (reason: ZoomHandsUnseen) => {
  unseenSince ??= Date.now();
  const unseenFor = Date.now() - unseenSince;
  if (unseenFor < HAND_UNSEEN_NOTICE_MS) return;
  const store = useHandAlertStore();
  if (store.unseen !== reason) {
    log(`Raised hands can't be read in Zoom: ${reason}`, 'zoom', 'info');
    store.unseen = reason;
  }
  // Those known when it went out of sight may still be up.
  if (unseenFor >= HAND_UNREADABLE_GRACE_MS) handleRaisedHands([]);
  if (unseenNoticeShown) return;
  unseenNoticeShown = true;
  dismissUnseenNotice =
    createTemporaryNotification({
      caption: t(HANDS_UNSEEN_MESSAGES[reason]),
      group: 'zoom-hands-unseen',
      icon: 'mmm-groups',
      message: t('zoom-hands-unseen'),
      timeout: 15_000,
      type: 'info',
    }) ?? undefined;
};

const schedulePoll = (delayMs: number) => {
  clearTimeout(pollTimer);
  pollTimer = setTimeout(() => {
    void pollRaisedHands();
  }, delayMs);
};

const pollRaisedHands = async () => {
  if (!isZoomHandAlertEnabled()) {
    stopZoomHandAlertWatcher();
    return;
  }
  if (pollInProgress) {
    schedulePoll(HAND_POLL_INTERVAL_MS);
    return;
  }
  pollInProgress = true;
  try {
    const hands = await getZoomRaisedHands();
    if (hands === 'minimized' || hands === 'panel-closed') {
      unreadableSince = null;
      handleHandsUnseen(hands);
      schedulePoll(HAND_UNSEEN_INTERVAL_MS);
      return;
    }
    if (hands === 'unreadable') {
      unreadableSince ??= Date.now();
      if (Date.now() - unreadableSince < HAND_UNREADABLE_GRACE_MS) {
        // In between (a share hiding the list, say): what was known stands.
        schedulePoll(HAND_POLL_INTERVAL_MS);
        return;
      }
    }
    if (typeof hands === 'string') {
      // No meeting, or the list stayed unreadable: nothing is raised.
      clearHandsUnseen();
      if (hands === 'no-meeting') unseenNoticeShown = false;
      handleRaisedHands([]);
      schedulePoll(HAND_NO_MEETING_INTERVAL_MS);
      return;
    }
    unreadableSince = null;
    clearHandsUnseen();
    handleRaisedHands(hands);
    schedulePoll(HAND_POLL_INTERVAL_MS);
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'pollRaisedHands' } } });
    schedulePoll(HAND_NO_MEETING_INTERVAL_MS);
  } finally {
    pollInProgress = false;
  }
};

export const startZoomHandAlertWatcher = () => {
  if (pollTimer !== undefined) return;
  if (!isZoomHandAlertEnabled()) return;
  log('Watching Zoom for raised hands', 'zoom', 'info');
  schedulePoll(0);
};

export const stopZoomHandAlertWatcher = () => {
  if (pollTimer === undefined) return;
  clearTimeout(pollTimer);
  pollTimer = undefined;
  for (const name of pendingHandNotifications.keys()) {
    dismissHandNotification(name);
  }
  clearHandsUnseen();
  useHandAlertStore().setRaisedHands([]);
  log('Stopped watching Zoom for raised hands', 'zoom', 'info');
};

/** Starts or stops the watcher to match the current settings. */
export const syncZoomHandAlertWatcher = () => {
  if (isZoomHandAlertEnabled()) {
    startZoomHandAlertWatcher();
  } else {
    stopZoomHandAlertWatcher();
  }
};

/**
 * Keeps the timer display up to date with the hand alert: the display only
 * learns about it from the timer's broadcasts, which otherwise only go out
 * while a part is being timed.
 */
export const startHandAlertDisplaySync = () => {
  if (stopDisplaySync) return;
  const store = useHandAlertStore();
  stopDisplaySync = watch(
    () => [store.active, store.raisedHands.join('\n')],
    () => {
      useTimer().updateTimerWindow();
    },
  );
};

export const __testables = {
  pollRaisedHands,
  reset: () => {
    clearTimeout(pollTimer);
    pollTimer = undefined;
    pollInProgress = false;
    unreadableSince = null;
    unseenSince = null;
    unseenNoticeShown = false;
    dismissUnseenNotice = undefined;
    pendingHandNotifications.clear();
    stopDisplaySync?.();
    stopDisplaySync = undefined;
  },
};
