import { i18n } from 'boot/i18n';
import useTimer from 'src/composables/useTimer';
import { errorCatcher } from 'src/helpers/error-catcher';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { isRemoteViewOn } from 'src/helpers/remote-view-data';
import { log } from 'src/shared/vanilla';
import { useCurrentStateStore } from 'stores/current-state';

// Starts and stops the remote view (src-electron/main/remote-view.ts) to
// match the settings, and keeps the main process told of the page's words
// in M3's language.

const t = (key: string, named?: Record<string, unknown>) =>
  (i18n.global.t as (key: string, named?: Record<string, unknown>) => string)(
    key,
    named ?? {},
  );

const getPageText = (): Record<string, string> => ({
  beta: t('beta'),
  elapsed: t('elapsed'),
  handRaised: t('hand-raised'),
  lang: i18n.global.locale.value,
  mediaAudio: t('remote-view-media-audio'),
  mediaImage: t('remote-view-media-image'),
  mediaLeft: t('remote-view-media-left'),
  mediaVideo: t('video'),
  meetingStartsIn: t('meeting-starts-in'),
  overtime: t('overtime'),
  pairAsk: t('remote-view-device-ask'),
  pairCodeChanges: t('remote-view-device-code-changes'),
  pairConnect: t('remote-view-device-connect'),
  pairConnected: t('remote-view-device-connected'),
  pairEnter: t('remote-view-device-enter'),
  // The page puts in the time and the count itself.
  pairLocked: t('remote-view-device-locked', { time: '{time}' }),
  pairRemembered: t('remote-view-device-remembered'),
  pairRevoked: t('remote-view-device-forgotten'),
  pairRevokedTitle: t('remote-view-device-forgotten-title'),
  pairScan: t('remote-view-device-scan'),
  pairWaiting: t('remote-view-device-waiting'),
  pairWrong: t('remote-view-device-wrong', { count: '{count}' }),
  paused: t('paused'),
  raisedHands: t('raised-hands'),
  reconnecting: t('timer-remote-reconnecting'),
  remaining: t('remaining'),
  tapToPlay: t('remote-view-tap-to-play'),
});

export const parseRemoteViewPort = (value: null | string | undefined) => {
  const port = Number.parseInt(value ?? '', 10);
  if (!Number.isInteger(port) || port < 1024 || port > 65_535) return null;
  return port;
};

let runningPort: null | number = null;
let syncInProgress: null | Promise<void> = null;

const notifyStartFailed = (error: string | undefined) => {
  createTemporaryNotification({
    group: 'remote-view',
    icon: 'mmm-error',
    message: t(
      error === 'port-in-use'
        ? 'remote-view-port-in-use'
        : 'remote-view-start-failed',
    ),
    type: 'negative',
  });
};

const applySettings = async () => {
  const currentState = useCurrentStateStore();
  const settings = currentState.currentSettings;
  const wanted = isRemoteViewOn(settings)
    ? parseRemoteViewPort(settings?.remoteViewPort)
    : null;

  if (wanted === null) {
    if (runningPort !== null) {
      globalThis.electronApi.stopRemoteView();
      runningPort = null;
      currentState.setRemoteViewUrls([]);
      log('Remote view stopped', 'remoteView', 'info');
    }
    return;
  }

  globalThis.electronApi.remoteViewText(getPageText());
  if (runningPort === wanted) {
    // A setting that only changes what the page draws needs no restart:
    // push the current state so an idle page picks it up too.
    useTimer().updateRemoteView(true);
    return;
  }

  const status = await globalThis.electronApi.startRemoteView(wanted);
  if (!status.running) {
    runningPort = null;
    currentState.setRemoteViewUrls([]);
    notifyStartFailed(status.error);
    return;
  }
  runningPort = wanted;
  currentState.setRemoteViewUrls(status.urls);
  log('Remote view started', 'remoteView', 'info', status.urls.length);
  // Pages opened before the first part is timed need the current state.
  useTimer().updateRemoteView(true);
};

/** Starts, restarts (new port) or stops the remote view per the settings. */
export const syncRemoteView = async () => {
  if (syncInProgress) await syncInProgress;
  syncInProgress = applySettings().catch((error) => {
    errorCatcher(error, { contexts: { fn: { name: 'syncRemoteView' } } });
  });
  try {
    await syncInProgress;
  } finally {
    syncInProgress = null;
  }
};

/** Whether the remote view's server runs (on the given port, if any). */
export const isRemoteViewRunning = () => runningPort !== null;

export const __testables = {
  reset: () => {
    runningPort = null;
    syncInProgress = null;
  },
};
