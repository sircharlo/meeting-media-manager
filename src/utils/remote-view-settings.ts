// The timer remote became the remote view, with settings of its own (it no
// longer needs the timer). A profile that had the timer remote on gets the
// remote view on, showing the timer, on the same port and layout. Its
// countdown follows the timer's countdown setting, as the remote's did.
// Used by the migration (src/migrations/timer-remote-to-remote-view.ts) and
// for profiles imported from a file exported before the change.

const OLD_KEYS = [
  'timerRemoteEnable',
  'timerRemoteFocusLayout',
  'timerRemotePort',
] as const;

/**
 * Moves one profile's timer remote settings to the remote view's, in place.
 * Returns whether the profile had any to move.
 */
export const moveTimerRemoteSettings = (
  profile: Partial<Record<string, unknown>>,
): boolean => {
  if (!OLD_KEYS.some((key) => key in profile)) return false;
  const wasOn = !!profile.timerRemoteEnable && !!profile.enableTimerDisplay;
  if (wasOn) {
    profile.remoteViewEnable = true;
    profile.remoteViewShowTimer = true;
    profile.remoteViewFocusLayout = !!profile.timerRemoteFocusLayout;
    profile.remoteViewShowCountdown = !!profile.timerEnableMeetingCountdown;
    if (typeof profile.timerMeetingCountdownMinutes === 'number') {
      profile.remoteViewCountdownMinutes = profile.timerMeetingCountdownMinutes;
    }
  }
  if (typeof profile.timerRemotePort === 'string' && profile.timerRemotePort) {
    profile.remoteViewPort = profile.timerRemotePort;
  }
  delete profile.timerRemoteEnable;
  delete profile.timerRemoteFocusLayout;
  delete profile.timerRemotePort;
  return true;
};
