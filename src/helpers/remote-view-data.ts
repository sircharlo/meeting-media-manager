import type { RemoteViewData, SettingsValues, TimerData } from 'src/types';

// What the remote view's page gets (see src-electron/main/remote-view.ts),
// built from the timer's broadcast and the remote view's settings. Kept apart
// from remote-view.ts so the timer can use it without importing that.

type RemoteViewSettings = Partial<
  Pick<
    SettingsValues,
    | 'enableTimerDisplay'
    | 'remoteViewCountdownMinutes'
    | 'remoteViewEnable'
    | 'remoteViewFocusLayout'
    | 'remoteViewShowCountdown'
    | 'remoteViewShowHands'
    | 'remoteViewShowTimer'
    | 'zoomMeetingManagerEnable'
    | 'zoomMeetingManagerHandAlert'
  >
>;

/** Whether the remote view shows the part being timed. */
export const remoteViewShowsTimer = (settings?: null | RemoteViewSettings) =>
  !!settings?.enableTimerDisplay && !!settings.remoteViewShowTimer;

/** Whether the remote view shows the hands Zoom reports. */
export const remoteViewShowsZoomHands = (
  settings?: null | RemoteViewSettings,
) =>
  !!settings?.remoteViewShowHands &&
  !!settings.zoomMeetingManagerEnable &&
  !!settings.zoomMeetingManagerHandAlert;

/** Whether the remote view is on and has something to show. */
export const isRemoteViewOn = (settings?: null | RemoteViewSettings) =>
  !!settings?.remoteViewEnable &&
  (remoteViewShowsTimer(settings) ||
    remoteViewShowsZoomHands(settings) ||
    !!settings.remoteViewShowCountdown);

/**
 * The page's data: the timer's state only when the remote view shows the
 * timer, the raised hands when it shows Zoom's (or the timer's, whose hand
 * alert the operator can also switch on by hand), and the countdown to the
 * meeting whether or not the timer is on.
 */
export const toRemoteViewData = (
  timerData: TimerData,
  settings?: null | RemoteViewSettings,
): RemoteViewData => {
  const showTimer = remoteViewShowsTimer(settings);
  const showHands = showTimer || remoteViewShowsZoomHands(settings);
  const timerPart: TimerData = showTimer
    ? timerData
    : {
        ...timerData,
        paused: false,
        running: false,
        time: '',
        timerCurrentPartLabel: '',
        timerElapsedSeconds: 0,
      };
  return {
    ...timerPart,
    countdownMinutes: settings?.remoteViewShowCountdown
      ? settings.remoteViewCountdownMinutes || 0
      : 0,
    focusLayout: !!settings?.remoteViewFocusLayout,
    handAlertActive: showHands && !!timerData.handAlertActive,
    handAlertNames: showHands ? (timerData.handAlertNames ?? []) : [],
  };
};
