import type {
  MediaItem,
  SettingsValues,
  ZoomCommand,
  ZoomCommandResult,
  ZoomCommandType,
  ZoomDiagnosis,
  ZoomFailureSnapshot,
  ZoomHandsUnseen,
  ZoomKnownTitles,
  ZoomLayoutTargets,
  ZoomMeetingState,
  ZoomScreenRect,
} from 'src/types';

import { i18n } from 'boot/i18n';
import { AUTO_START_WINDOW_HOURS } from 'src/constants/date';
import { AUDIO_EXTENSIONS, VIDEO_EXTENSIONS } from 'src/constants/media';
import {
  HOST_MIC_MIN_MEDIA_SECONDS,
  HOST_MIC_MUTE_AFTER_MEDIA_START_SECONDS,
  HOST_MIC_UNMUTE_BEFORE_MEDIA_END_SECONDS,
  MEDIA_WINDOW_TITLE,
  ZOOM_TESTED_VERSION,
} from 'src/constants/zoom';
import { getMeetingStartToday, isMemorialDay } from 'src/helpers/date';
import { MEETING_SCHEDULED_DURATION_MINUTES } from 'src/helpers/meeting-parts';
import { describeForReport, log } from 'src/shared/vanilla';
import { correctDate } from 'src/utils/correct-time';
import {
  areZoomButtonsLearned,
  isOlderZoomVersion,
  parseZoomMeetingId,
  zoomReleaseOf,
} from 'src/utils/zoom';
import {
  type MediaPlayingState,
  type MediaPlayingStateAction,
  useCurrentStateStore,
} from 'stores/current-state';
import { useZoomStateStore } from 'stores/zoom-state';
import { watch } from 'vue';

import { errorCatcher } from './error-catcher';
import { sendKeyboardShortcut } from './keyboard-shortcuts';
import { toggleMediaWindowVisibility } from './mediaPlayback';
import {
  updateChecklistFromZoom,
  type ZoomChecklistState,
} from './meeting-quick-actions';
import { createTemporaryNotification } from './notifications';
import { isZoomOnMac, isZoomSettingOn } from './zoom-support';

// The Zoom Meeting Manager drives the Zoom desktop app through a helper
// (src-electron/zoom-helper on Windows, zoom-helper-mac on macOS, which
// can't read the participants list or arrange windows yet), which performs each action
// below in one go. Every action resolves to a ZoomCommandResult rather than
// throwing, so a missing Zoom window or a Zoom update never breaks M³'s own
// flows.

const t = (key: string, named?: Record<string, unknown>) =>
  (i18n.global.t as (key: string, named?: Record<string, unknown>) => string)(
    key,
    named ?? {},
  );

export interface ZoomTitles {
  /** Name of the microphone button while the host is muted. */
  micOffTitle: null | string;
  /** Name of the microphone button while the host is unmuted. */
  micOnTitle: null | string;
  /** Name of the Share entry in the user's Zoom language. */
  shareButtonTitle: null | string;
  /** Name of the video button while the host's video is off. */
  videoOffTitle: null | string;
  /** Name of the video button while the host's video is on. */
  videoOnTitle: null | string;
}

const getSettings = () => useCurrentStateStore().currentSettings;

const saveSetting = (
  settingKey: keyof SettingsValues,
  value: null | string,
) => {
  const settings = getSettings();
  if (!settings) return;
  (settings as Record<keyof SettingsValues, unknown>)[settingKey] = value;
};

export const getZoomTitlesFromSettings = (): ZoomTitles => {
  const settings = getSettings();
  return {
    micOffTitle: settings?.zoomMicOffTitle ?? null,
    micOnTitle: settings?.zoomMicOnTitle ?? null,
    shareButtonTitle: settings?.zoomShareButtonTitle ?? null,
    videoOffTitle: settings?.zoomVideoOffTitle ?? null,
    videoOnTitle: settings?.zoomVideoOnTitle ?? null,
  };
};

// --- Runs: telling the user, and letting them stop it ------------------------

// Zoom actions that only read (no mouse, no focus): they never show the
// "M³ is operating Zoom" overlay. Everything else presses Zoom's controls,
// which brings Zoom forward for a moment, and may, as a last resort when
// Zoom ignores the quieter ways, move the mouse.
const SILENT_COMMANDS = new Set<ZoomCommandType>([
  'participants',
  'ping',
  'raised-hands',
  // Presses one share toolbar button while M³'s media is being shared: the
  // overlay would cover M³ just then.
  'share-participants',
  'snapshot',
  'window-layout',
]);

// Placing windows moves no mouse and takes no focus, unless Zoom and M³ are
// snapped with Windows' own snapping, which types Win+Left/Right for real.
const isSilentCommand = (command: ZoomCommand) =>
  SILENT_COMMANDS.has(command.type) ||
  (command.type === 'meeting' && !command.reveal) ||
  (command.type === 'place-windows' && !command.snap) ||
  // Only window messages: no mouse or focus to warn about.
  (command.type === 'second-window-full-screen' && !!command.postedOnly);

/** What the overlay says about a single Zoom action, by its type. */
const COMMAND_STEP_KEYS: Partial<Record<ZoomCommandType, string>> = {
  admit: 'zoom-self-test-step-participants-join',
  'ask-all-to-unmute': 'zoom-self-test-step-ask-all-to-unmute',
  diagnose: 'zoom-setup-checks-title',
  'join-audio': 'zoom-self-test-step-join-audio',
  'learn-hand-raised': 'zoom-run-learn-hand',
  'leave-audio': 'zoom-self-test-step-leave-audio',
  'lower-participant-hand': 'zoom-run-lower-hand',
  meeting: 'zoom-self-test-step-meeting',
  'mute-all': 'zoom-self-test-step-mute-all-unlocked',
  'place-windows': 'zoom-run-arrange-windows',
  'second-window-full-screen': 'zoom-run-second-window-full-screen',
  'set-mic': 'zoom-run-host-mic',
  'set-participant-mic': 'zoom-run-participant-mic',
  'set-video': 'zoom-run-host-video',
  'share-entries': 'zoom-run-share-entries',
  'start-share': 'zoom-self-test-step-share-start',
  'stop-share': 'zoom-self-test-step-share-stop',
  'test-share-picker': 'zoom-setup-share-checking',
  'toggle-mic': 'zoom-run-host-mic',
  'toggle-video': 'zoom-run-host-video',
};

const CANCELLED: ZoomCommandResult = { error: 'cancelled', ok: false };

/**
 * Runs a Zoom automation made of several actions under one overlay label
 * (nested runs keep the outermost label). The overlay shows for as long as
 * `run` takes, and a cancel request makes every further action a no-op.
 */
export const withZoomRun = async <T>(
  labelKey: string,
  run: () => Promise<T>,
): Promise<T> => {
  const zoomState = useZoomStateStore();
  zoomState.beginRun(labelKey);
  try {
    return await run();
  } finally {
    zoomState.endRun();
  }
};

export const isZoomRunCancelled = () => useZoomStateStore().cancelRequested;

/**
 * Stops the running automation: nothing further is sent to Zoom, and the
 * action in flight is cut short by restarting the helper (which releases
 * the mouse at once). Wired to the overlay's button, Esc, and the global
 * zoomCancelAutomationShortcut.
 */
export const cancelZoomRun = async () => {
  const zoomState = useZoomStateStore();
  if (!zoomState.runActive) return;
  if (zoomState.cancelRequested) {
    // Asked twice: don't wait for the run to unwind any longer.
    zoomState.abortRun();
    return;
  }
  zoomState.requestCancel();
  log('Zoom automation cancelled by the user', 'zoom', 'warn');
  // Whatever the run was in the middle of, it must not hold things up
  // beyond this.
  setTimeout(() => {
    if (zoomState.runActive && zoomState.cancelRequested) {
      log(
        'Zoom automation did not unwind after cancel: force-ended',
        'zoom',
        'warn',
      );
      zoomState.abortRun();
    }
  }, ABORT_FALLBACK_MS);
  try {
    await globalThis.electronApi.restartZoomHelper();
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'cancelZoomRun' } } });
  }
  createTemporaryNotification({
    group: 'zoom-run',
    message: t('zoom-run-cancelled'),
    type: 'warning',
  });
};

// Once a cancel is asked for, nothing further goes to Zoom, including the
// read-only lookups the automations poll with, so their waiting loops end
// at once and the run unwinds.
const ABORT_FALLBACK_MS = 15_000;

const runCommand = async (command: ZoomCommand): Promise<ZoomCommandResult> => {
  const zoomState = useZoomStateStore();
  if (zoomState.cancelRequested && command.type !== 'ping') return CANCELLED;
  if (isSilentCommand(command)) return sendCommand(command);
  return withZoomRun(
    COMMAND_STEP_KEYS[command.type] ?? 'zoom-run-generic',
    async () => {
      zoomState.setRunStep(COMMAND_STEP_KEYS[command.type] ?? null);
      const result = await sendCommand(command);
      return zoomState.cancelRequested ? CANCELLED : result;
    },
  );
};

/** Which Setting keeps each name the helper learns from Zoom. */
const LEARNED_TITLE_SETTINGS: Partial<
  Record<keyof ZoomKnownTitles, keyof SettingsValues>
> = {
  joinAudio: 'zoomJoinAudioTitle',
  lowerHand: 'zoomLowerHandTitle',
  muteAll: 'zoomMuteAllTitle',
  participantMute: 'zoomParticipantMuteTitle',
  participants: 'zoomParticipantsButtonTitle',
  participantsPanel: 'zoomParticipantsPanelTitle',
  stopShare: 'zoomStopShareTitle',
};

/** The names of Zoom's controls learned so far, for the helper to go by. */
const knownZoomTitles = (): ZoomKnownTitles => {
  const settings = getSettings();
  return {
    askToUnmute: settings?.zoomAskToUnmuteTitle ?? null,
    joinAudio: settings?.zoomJoinAudioTitle ?? null,
    lowerHand: settings?.zoomLowerHandTitle ?? null,
    micOff: settings?.zoomMicOffTitle ?? null,
    micOn: settings?.zoomMicOnTitle ?? null,
    muteAll: settings?.zoomMuteAllTitle ?? null,
    participantMute: settings?.zoomParticipantMuteTitle ?? null,
    participants: settings?.zoomParticipantsButtonTitle ?? null,
    participantsPanel: settings?.zoomParticipantsPanelTitle ?? null,
    stopShare: settings?.zoomStopShareTitle ?? null,
  };
};

const rememberLearnedTitles = (learned: undefined | ZoomKnownTitles) => {
  if (!learned) return;
  for (const [key, settingKey] of Object.entries(LEARNED_TITLE_SETTINGS)) {
    const title = learned[key as keyof ZoomKnownTitles];
    if (title) saveSetting(settingKey, title);
  }
};

/** A title for a report, quoted and escaped, or nothing when M³ had none. */
const describedTitle = (title: null | string | undefined) =>
  typeof title === 'string' ? describeForReport(title) : undefined;

/**
 * The names M³ looked for in a command that failed: the one it expected, and
 * for a button with two states, the other state's name. Escaped, so a name
 * that differs from Zoom's by a character that doesn't show can be told apart
 * (MMM-V2-3PQ).
 */
const describeCommandTitles = (command: ZoomCommand) => {
  switch (command.type) {
    case 'learn-hand-raised': {
      return {
        expectedTitle: describedTitle(command.handRaiseTitle),
        otherTitle: describedTitle(command.reactButtonTitle),
      };
    }
    case 'lower-participant-hand': {
      return { expectedTitle: describedTitle(command.lowerHandTitle) };
    }
    case 'set-mic':
    case 'set-video': {
      return {
        expectedTitle: describedTitle(
          command.on ? command.onTitle : command.offTitle,
        ),
        otherTitle: describedTitle(
          command.on ? command.offTitle : command.onTitle,
        ),
      };
    }
    case 'set-participant-mic': {
      return {
        expectedTitle: describedTitle(
          command.on ? command.micOnTitle : command.micOffTitle,
        ),
        otherTitle: describedTitle(
          command.on ? command.micOffTitle : command.micOnTitle,
        ),
      };
    }
    case 'start-share':
    case 'test-share-picker': {
      return { expectedTitle: describedTitle(command.shareButtonTitle) };
    }
    case 'test-mute-all-entry':
    case 'test-stop-share-entry': {
      return { expectedTitle: describedTitle(command.title) };
    }
    default: {
      return {};
    }
  }
};

/**
 * The names M³ goes by, quoted and escaped, for a report (MMM-V2-3PQ).
 * @param titles The titles from the settings
 * @returns Those M³ has, by name; none when it has none to go by
 */
export const describeZoomTitles = (titles: ZoomTitles) => {
  const entries: [string, string][] = [];
  const add = (key: string, title: null | string) => {
    if (typeof title === 'string')
      entries.push([key, describeForReport(title)]);
  };
  add('micOffTitle', titles.micOffTitle);
  add('micOnTitle', titles.micOnTitle);
  add('shareButtonTitle', titles.shareButtonTitle);
  add('videoOffTitle', titles.videoOffTitle);
  add('videoOnTitle', titles.videoOnTitle);
  return Object.fromEntries(entries);
};

/**
 * The names Zoom showed in a failure's snapshot, quoted and escaped, so they
 * can be compared with the ones M³ looked for (MMM-V2-3PQ).
 * @param snapshot What Zoom showed when the action failed
 * @returns The lists it had, by name, escaped
 */
export const describeSnapshotTitles = (snapshot?: ZoomFailureSnapshot) => {
  const entries: [string, string[]][] = [];
  const add = (key: string, names: string[] | undefined) => {
    if (names?.length) entries.push([key, names.map(describeForReport)]);
  };
  add('panelRowTitles', snapshot?.panelRow);
  add(
    'participantRowTitles',
    snapshot?.participantRow?.buttons.map((button) => button.name),
  );
  add('shareToolbarTitles', snapshot?.shareToolbar);
  add('toolbarMenuTitles', snapshot?.toolbarMenus);
  add('toolbarTitles', snapshot?.toolbar);
  return Object.fromEntries(entries);
};

/**
 * Leaves what Zoom showed when an action failed (its version, windows and
 * button names: nothing personal) on the Sentry trail, so a report of
 * paused automations says what M³ was looking at, and what it looked for, to
 * compare with those names (MMM-V2-3PQ).
 */
const leaveFailureBreadcrumb = async (
  command: ZoomCommand,
  result: ZoomCommandResult,
) => {
  try {
    const { addBreadcrumb } = await import('@sentry/vue');
    addBreadcrumb({
      category: 'zoom',
      data: {
        ...describeCommandTitles(command),
        error: result.error,
        participantRowTitles: result.snapshot?.participantRow?.buttons.map(
          (button) => describeForReport(button.name),
        ),
        shareToolbarTitles:
          result.snapshot?.shareToolbar?.map(describeForReport),
        ...result.snapshot,
      },
      level: 'warning',
      message: `Zoom action failed: ${command.type}`,
    });
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'leaveFailureBreadcrumb' } },
    });
  }
};

/** A Zoom action that failed, with what Zoom showed then. */
export interface ZoomActionFailure {
  action: ZoomCommandType;
  /** Technical detail for the log (see ZoomCommandResult). */
  detail?: string;
  /** How long the action ran before it failed, in milliseconds. */
  elapsedMs?: number;
  error?: string;
  /** The name M³ expected, escaped, for the check's report (MMM-V2-3PQ). */
  expectedTitle?: string;
  /** The button's other state, escaped, when it has two (MMM-V2-3PQ). */
  otherTitle?: string;
  snapshot?: ZoomFailureSnapshot;
}

// The latest failed actions, for the startup check to report along with its
// own results, rather than leaving them to the breadcrumbs alone, which later
// ones push out.
const MAX_KEPT_FAILURES = 20;
const actionFailures: ZoomActionFailure[] = [];

const keepFailure = (command: ZoomCommand, result: ZoomCommandResult) => {
  actionFailures.push({
    action: command.type,
    detail: result.detail,
    elapsedMs: result.elapsedMs,
    error: result.error,
    // Kept with the failure: the settings' titles may differ by the time the
    // check reports (MMM-V2-3PQ).
    ...describeCommandTitles(command),
    snapshot: result.snapshot,
  });
  if (actionFailures.length > MAX_KEPT_FAILURES) actionFailures.shift();
};

/** The Zoom actions that failed since the last call, oldest first. */
export const takeZoomActionFailures = () => actionFailures.splice(0);

const sendCommand = async (
  command: ZoomCommand,
): Promise<ZoomCommandResult> => {
  try {
    const result = await globalThis.electronApi.zoomCommand({
      ...command,
      titles: { ...knownZoomTitles(), ...command.titles },
    });
    rememberLearnedTitles(result.learned);
    if (!result.ok) {
      log(`Zoom action failed: ${command.type}`, 'zoom', 'warn', result);
      keepFailure(command, result);
      void leaveFailureBreadcrumb(command, result);
    }
    return result;
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { command: command.type, name: 'runZoomCommand' } },
    });
    return { error: 'ipc-failed', ok: false };
  }
};

let feedbackMuted = 0;

/**
 * Runs Zoom actions without their per-action notifications and without
 * ticking the meeting checklist, e.g. for a self-test, which reports its own
 * results and puts Zoom back as it found it.
 */
export const withoutZoomFeedback = async <T>(run: () => Promise<T>) => {
  feedbackMuted++;
  try {
    return await run();
  } finally {
    feedbackMuted--;
  }
};

const notifyInfo = (group: string, messageKey: string) => {
  if (feedbackMuted) return;
  createTemporaryNotification({
    group,
    icon: 'mmm-info',
    message: t(messageKey),
    type: 'info',
  });
};

// A failure leaves something to do by hand in Zoom (share the media, unmute
// the hall, check its settings), often in the middle of the meeting: it
// stays until closed. Warnings stay a while too. Each group shows one at a
// time, so repeats fold.
const FAILURE_TIMEOUT_MS = 0;
const WARNING_TIMEOUT_MS = 15_000;

const notifyFailure = (
  group: string,
  messageKey: string,
  captionKey?: string,
) => {
  if (feedbackMuted) return;
  createTemporaryNotification({
    caption: captionKey ? t(captionKey) : undefined,
    group,
    icon: 'mmm-error',
    message: t(messageKey),
    timeout: FAILURE_TIMEOUT_MS,
    type: 'negative',
  });
};

const notifyWarning = (group: string, messageKey: string) => {
  if (feedbackMuted) return;
  createTemporaryNotification({
    group,
    icon: 'mmm-warning',
    message: t(messageKey),
    timeout: WARNING_TIMEOUT_MS,
    type: 'warning',
  });
};

/** Ticks (or unticks) the meeting checklist items an action did (or undid). */
const updateChecklist = (state: ZoomChecklistState) => {
  if (feedbackMuted) return;
  updateChecklistFromZoom(state);
};

/**
 * The Zoom meeting's state. With `reveal`, the meeting window is brought back
 * from Zoom's mini view so the audio and video states can be read; without
 * it, nothing on screen changes.
 */
export const getZoomMeetingState = async (
  reveal = false,
): Promise<null | ZoomMeetingState> => {
  const result = await runCommand({ reveal, type: 'meeting' });
  if (result.error === CANCELLED.error) return null;
  const meeting = result.ok ? (result.meeting ?? null) : null;
  // What the action island's Zoom button shows.
  useZoomStateStore().setMeeting(meeting);
  noticeZoomChanges(meeting);
  warnIfZoomOutdated(meeting?.zoomVersion);
  return meeting;
};

/**
 * What Zoom shows (its version, windows and their controls' names, without
 * changing anything), for an error report about something that didn't
 * happen rather than an action that failed, such as a meeting that never
 * opened. Null if the helper couldn't tell.
 */
export const getZoomSnapshot =
  async (): Promise<null | ZoomFailureSnapshot> => {
    const result = await runCommand({ type: 'snapshot' });
    return result.ok ? (result.snapshot ?? null) : null;
  };

// --- Noticing that Zoom changed ---------------------------------------------

/** Dispatched on `globalThis` when Zoom looks different from what M³ learned. */
export const ZOOM_CHANGED_EVENT = 'zoomChanged';

let noticedZoomVersion: null | string = null;
let noticedVideoTitle: null | string = null;

/**
 * Whether Zoom's buttons no longer read as M³ learned them: the camera
 * button reads as neither of its learned names (after a change of Zoom's
 * language, or a Zoom update). False when that can't be told, e.g. in
 * Zoom's mini view.
 */
export const zoomNamesChanged = (meeting: null | ZoomMeetingState) => {
  const settings = getSettings();
  const videoTitle = meeting?.videoTitle;
  return (
    !!videoTitle &&
    !!settings?.zoomVideoOnTitle &&
    !!settings.zoomVideoOffTitle &&
    videoTitle !== settings.zoomVideoOnTitle &&
    videoTitle !== settings.zoomVideoOffTitle
  );
};

/**
 * Zoom was updated since the learned names last passed a check, or its
 * buttons no longer read as learned (its language was changed, say): worth
 * checking everything again before the meeting, which the startup check
 * does on this event (see watchZoomChanges). Each change is noticed once.
 */
const noticeZoomChanges = (meeting: null | ZoomMeetingState) => {
  const settings = getSettings();
  if (!meeting?.found || !settings?.zoomMeetingManagerEnable) return;
  let reason: 'names' | 'version' | null = null;
  const { zoomVersion } = meeting;
  if (
    zoomVersion &&
    settings.zoomLearnedVersion &&
    zoomVersion !== settings.zoomLearnedVersion &&
    noticedZoomVersion !== zoomVersion
  ) {
    noticedZoomVersion = zoomVersion;
    reason = 'version';
  }
  const videoTitle = meeting.videoTitle ?? null;
  if (
    !reason &&
    zoomNamesChanged(meeting) &&
    noticedVideoTitle !== videoTitle
  ) {
    noticedVideoTitle = videoTitle;
    reason = 'names';
  }
  if (!reason) return;
  log(`Zoom changed (${reason}): worth checking again`, 'zoom', 'warn', {
    learnedVersion: settings.zoomLearnedVersion,
    videoTitle,
    zoomVersion,
  });
  globalThis.dispatchEvent(
    new CustomEvent(ZOOM_CHANGED_EVENT, { detail: { reason } }),
  );
};

// The older Zoom version the user was last warned about this session.
let warnedZoomVersion: null | string = null;

/**
 * Whether one of M³'s integrations that involve Zoom is on: the Zoom
 * Meeting Manager, the Zoom shortcuts, or OBS Studio (whose picture halls
 * often send into Zoom).
 */
const zoomIntegrationOn = () => {
  const settings = getSettings();
  return !!(
    settings?.zoomMeetingManagerEnable ||
    settings?.zoomEnable ||
    settings?.obsEnable
  );
};

/**
 * Warns that this Zoom (`version`) is older than the version M³ is tested
 * with (ZOOM_TESTED_VERSION), and recommends updating it: once a session
 * for each version, while one of the integrations that involve Zoom is on.
 * The version comes from the installed Zoom's files (see
 * warnIfInstalledZoomOutdated), or from the Zoom helper once it finds a
 * meeting, which also catches a Zoom run from elsewhere.
 */
const warnIfZoomOutdated = (version: null | string | undefined) => {
  if (!version || version === warnedZoomVersion) return;
  if (!zoomIntegrationOn()) return;
  if (!isOlderZoomVersion(version, ZOOM_TESTED_VERSION)) return;
  warnedZoomVersion = version;
  log('Zoom is older than the version M³ is tested with', 'zoom', 'warn', {
    testedVersion: ZOOM_TESTED_VERSION,
    zoomVersion: version,
  });
  createTemporaryNotification({
    caption: t('zoom-outdated-version-caption'),
    deferWhileDialogOpen: true,
    group: 'zoom-outdated-version',
    icon: 'mmm-warning',
    message: t('zoom-outdated-version', {
      tested: ZOOM_TESTED_VERSION,
      version: zoomReleaseOf(version),
    }),
    timeout: 15_000,
    type: 'warning',
  });
};

/**
 * Warns about an older installed Zoom (see warnIfZoomOutdated), whether or
 * not it's running: when a congregation's settings load, and when one of
 * the integrations that involve Zoom is turned on. Silent when the version
 * can't be told (Zoom installed elsewhere, Linux, any error): it's only a
 * recommendation.
 */
export const warnIfInstalledZoomOutdated = async () => {
  try {
    if (!zoomIntegrationOn()) return;
    warnIfZoomOutdated(await globalThis.electronApi.getInstalledZoomVersion());
  } catch (error) {
    log('Installed Zoom version not read', 'zoom', 'info', error);
  }
};

/** Remembers Zoom's version as the one the learned names work with. */
export const rememberZoomVersion = () => {
  const version = useZoomStateStore().meeting?.zoomVersion;
  if (version) saveSetting('zoomLearnedVersion', version);
};

// --- Individual steps ------------------------------------------------------

export const joinZoomAudio = async () => {
  const result = await runCommand({ type: 'join-audio' });
  if (result.ok) {
    notifyInfo(
      'zoom-audio',
      result.changed ? 'zoom-audio-joined' : 'zoom-audio-already-joined',
    );
    updateChecklist({ audioJoined: true });
  }
  return result;
};

export const leaveZoomAudio = async () => {
  const result = await runCommand({ type: 'leave-audio' });
  if (result.ok) {
    if (result.changed) notifyInfo('zoom-audio', 'zoom-audio-left');
    // Out of computer audio, nothing from the hall reaches Zoom either.
    updateChecklist({ audioJoined: false, hostMicOn: false });
  }
  return result;
};

/** Unmutes or mutes the host's microphone (computer audio has to be joined). */
export const setZoomHostMic = async (
  on: boolean,
  titles: Pick<
    ZoomTitles,
    'micOffTitle' | 'micOnTitle'
  > = getZoomTitlesFromSettings(),
) => {
  const result = await runCommand({
    offTitle: titles.micOffTitle,
    on,
    onTitle: titles.micOnTitle,
    type: 'set-mic',
  });
  if (result.ok) {
    if (result.changed) {
      notifyInfo('zoom-host', on ? 'zoom-host-mic-on' : 'zoom-host-mic-off');
    }
    updateChecklist({ hostMicOn: on });
  }
  return result;
};

export const setZoomHostVideo = async (
  on: boolean,
  titles: Pick<
    ZoomTitles,
    'videoOffTitle' | 'videoOnTitle'
  > = getZoomTitlesFromSettings(),
) => {
  const result = await runCommand({
    offTitle: titles.videoOffTitle,
    on,
    onTitle: titles.videoOnTitle,
    type: 'set-video',
  });
  if (result.ok) {
    if (result.changed) {
      notifyInfo(
        'zoom-host',
        on ? 'zoom-host-video-on' : 'zoom-host-video-off',
      );
    }
    updateChecklist({ hostVideoOn: on });
  }
  return result;
};

export const muteAllZoomParticipants = async (allowSelfUnmute: boolean) => {
  const result = await runCommand({ allowSelfUnmute, type: 'mute-all' });
  if (result.ok) {
    notifyInfo(
      'zoom-participants-permissions',
      allowSelfUnmute
        ? 'zoom-participants-unmute-allowed'
        : 'zoom-participants-unmute-disallowed',
    );
    notifyInfo('zoom-participants', 'zoom-participants-muted');
    updateChecklist({
      participantsCanUnmute: allowSelfUnmute,
      participantsMuted: true,
    });
  }
  return result;
};

/** Admits participants from the waiting room, by name. */
export const admitZoomParticipants = (names: string[]) =>
  runCommand({ names, type: 'admit' });

/**
 * How many people are in the meeting, the host included (not counting the
 * waiting room), or null if Zoom's participants list couldn't be read. It
 * opens Zoom's participants panel to read it, unless `peek`: then it's only
 * read if the panel is open already, pressing nothing in Zoom (null while
 * it's closed).
 */
export const countZoomMeetingParticipants = async ({ peek = false } = {}) => {
  const result = await runCommand({ peek, type: 'participants' });
  if (!result.ok || !result.participants) return null;
  return result.participants.filter((row) => row.section === 'meeting').length;
};

export const askAllZoomParticipantsToUnmute = async () => {
  const result = await runCommand({ type: 'ask-all-to-unmute' });
  if (result.ok) {
    notifyInfo('zoom-participants', 'zoom-participants-asked-to-unmute');
    updateChecklist({ participantsMuted: false });
  }
  return result;
};

// --- Raised hands -------------------------------------------------------------

/**
 * Learns how Zoom marks a raised hand in the user's language, by raising
 * and lowering the host's own hand, and saves it to Settings (for the setup
 * assistant, which reports the outcome itself). Zoom raises hands from its
 * Reactions panel, or through a plain Raise hand button (in the toolbar or
 * in "More") where reactions are turned off for the account; both names are
 * remembered. `reactButtonTitle` is the React entry to try, the remembered
 * one by default; when M³ can't find it, the result says so (see
 * isZoomReactButtonMissing) and the assistant asks the user to pick it.
 */
export const learnZoomHandRaisedPhrase = async (
  reactButtonTitle = getSettings()?.zoomReactButtonTitle ?? null,
) => {
  const result = await runCommand({
    handRaiseTitle: getSettings()?.zoomHandButtonTitle ?? null,
    reactButtonTitle,
    type: 'learn-hand-raised',
  });
  if (result.ok) {
    // Which one raised the hand: the other reads as null, so a button that
    // Zoom no longer offers is no longer looked for.
    if (result.handButtonTitle !== undefined) {
      saveSetting('zoomHandButtonTitle', result.handButtonTitle ?? null);
    }
    if (result.reactButtonTitle !== undefined) {
      saveSetting('zoomReactButtonTitle', result.reactButtonTitle ?? null);
    }
    if (result.phrase) saveSetting('zoomHandRaisedPhrase', result.phrase);
  }
  return result;
};

/**
 * M³ couldn't find Zoom's React button, nor its plain Raise hand button, so
 * the user should pick whichever raises their hand.
 */
export const isZoomReactButtonMissing = (result: ZoomCommandResult) =>
  result.error === 'react-button-not-found';

/**
 * Who in the meeting has their hand raised, or why that can't be told: no
 * meeting, Zoom minimized or its participants list closed by the user (M³
 * leaves both as they are), or a list that couldn't be read just now.
 */
export const getZoomRaisedHands = async (): Promise<
  'no-meeting' | 'unreadable' | string[] | ZoomHandsUnseen
> => {
  const result = await runCommand({
    phrase: getSettings()?.zoomHandRaisedPhrase ?? null,
    type: 'raised-hands',
  });
  if (result.ok && result.raisedHands) return result.raisedHands;
  if (result.ok && result.handsUnseen) return result.handsUnseen;
  // Not a meeting, or a list that can't be read just now (while a share
  // hides it, until its own window is open; the helper busy or restarting).
  return result.error === 'meeting-not-found' ? 'no-meeting' : 'unreadable';
};

/**
 * Unmutes one participant (or asks them to, where Zoom only allows that),
 * going by their exact name in the participants list. Nothing is pressed if
 * the name is missing, shared by two people, or they're already unmuted.
 */
export const unmuteZoomParticipant = async (name: string) => {
  const settings = getSettings();
  const result = await runCommand({
    askToUnmuteTitle: settings?.zoomAskToUnmuteTitle ?? null,
    lowerHandTitle: settings?.zoomLowerHandTitle ?? null,
    micOffTitle: settings?.zoomMicOffTitle ?? null,
    micOnTitle: settings?.zoomMicOnTitle ?? null,
    name,
    on: true,
    phrase: settings?.zoomHandRaisedPhrase ?? null,
    type: 'set-participant-mic',
  });
  rememberRowButtonTitles(result);
  if (!result.ok) {
    notifyNamedFailure('zoom-hand-unmute-failed', name, result.error);
    return result;
  }
  createTemporaryNotification({
    group: 'zoom-participants',
    icon: 'mmm-microphone',
    message: t(
      result.pressed
        ? 'zoom-hand-unmute-requested'
        : 'zoom-hand-already-unmuted',
      { name },
    ),
    type: result.pressed ? 'positive' : 'info',
  });
  return result;
};

/**
 * When a participant is done speaking: mutes them (if they aren't already)
 * and lowers their hand. Each step only touches that participant's own row.
 */
export const muteZoomParticipantAndLowerHand = async (name: string) => {
  const settings = getSettings();
  const muted = await runCommand({
    askToUnmuteTitle: settings?.zoomAskToUnmuteTitle ?? null,
    lowerHandTitle: settings?.zoomLowerHandTitle ?? null,
    micOffTitle: settings?.zoomMicOffTitle ?? null,
    micOnTitle: settings?.zoomMicOnTitle ?? null,
    name,
    on: false,
    phrase: settings?.zoomHandRaisedPhrase ?? null,
    type: 'set-participant-mic',
  });
  rememberRowButtonTitles(muted);
  if (!muted.ok) {
    notifyNamedFailure('zoom-hand-mute-failed', name, muted.error);
    return muted;
  }
  const lowered = await runCommand({
    askToUnmuteTitle: getSettings()?.zoomAskToUnmuteTitle ?? null,
    lowerHandTitle: getSettings()?.zoomLowerHandTitle ?? null,
    micOffTitle: settings?.zoomMicOffTitle ?? null,
    micOnTitle: settings?.zoomMicOnTitle ?? null,
    name,
    phrase: settings?.zoomHandRaisedPhrase ?? null,
    type: 'lower-participant-hand',
  });
  rememberRowButtonTitles(lowered);
  if (!lowered.ok) {
    notifyNamedFailure('zoom-hand-lower-failed', name, lowered.error);
    return lowered;
  }
  createTemporaryNotification({
    group: 'zoom-participants',
    icon: 'mmm-microphone-off',
    message: t('zoom-hand-muted-and-lowered', { name }),
    type: 'positive',
  });
  return lowered;
};

/**
 * The "Lower hand" and "Ask to unmute" buttons are named in the user's Zoom
 * language and only show on other people's rows (the host's own row reads
 * differently), so their names are learned from the first rows acted on;
 * from then on, buttons are found by name.
 */
const rememberRowButtonTitles = (result: ZoomCommandResult) => {
  const settings = getSettings();
  if (
    result.lowerHandTitle &&
    settings?.zoomLowerHandTitle !== result.lowerHandTitle
  ) {
    saveSetting('zoomLowerHandTitle', result.lowerHandTitle);
  }
  if (
    result.askToUnmuteTitle &&
    settings?.zoomAskToUnmuteTitle !== result.askToUnmuteTitle
  ) {
    saveSetting('zoomAskToUnmuteTitle', result.askToUnmuteTitle);
  }
};

const getNamedFailureReasonKey = (error: string | undefined) => {
  switch (error) {
    case 'lower-hand-item-not-found':
    case 'participant-mic-button-not-found':
      return 'zoom-hand-mic-ambiguous';
    case 'mic-titles-not-captured':
      return 'zoom-hand-mic-not-learned';
    case 'participant-name-ambiguous':
      return 'zoom-hand-name-ambiguous';
    case 'participant-not-found':
      return 'zoom-hand-participant-gone';
    default:
      return null;
  }
};

const notifyNamedFailure = (
  messageKey: string,
  name: string,
  error: string | undefined,
) => {
  const reasonKey = getNamedFailureReasonKey(error);
  createTemporaryNotification({
    caption: reasonKey ? t(reasonKey) : undefined,
    group: 'zoom-participants',
    icon: 'mmm-error',
    message: t(messageKey, { name }),
    type: 'negative',
  });
};

// --- Automations and the startup check ---------------------------------------

let zoomCheckInProgress: null | Promise<unknown> = null;

/**
 * Runs a check of the Zoom Meeting Manager. The automations wait for it to
 * finish, since it uses Zoom too (and may pause them).
 */
export const runWhileHoldingZoomAutomations = async <T>(
  check: () => Promise<T>,
): Promise<T> => {
  const running = check();
  zoomCheckInProgress = running;
  try {
    return await running;
  } finally {
    if (zoomCheckInProgress === running) zoomCheckInProgress = null;
  }
};

/** Whether a check of the Zoom Meeting Manager is using Zoom right now. */
export const isZoomCheckInProgress = () => zoomCheckInProgress !== null;

/**
 * Whether the automations may act now: once any check in progress is done,
 * unless a failed check paused them.
 */
const zoomAutomationsAllowed = async (what: string) => {
  if (zoomCheckInProgress !== null) {
    await zoomCheckInProgress.catch(() => undefined);
  }
  if (!useZoomStateStore().automationsPaused) return true;
  log(`${what}: skipped, Zoom automations are paused`, 'zoom', 'warn');
  return false;
};

// --- Sequences -------------------------------------------------------------

export interface ZoomSequenceResult {
  failedSteps: string[];
  ok: boolean;
}

// The microphone and the video need their button names learned by the setup
// assistant; without them, M³ leaves those as they are rather than counting
// the whole sequence as failed.
const NOT_LEARNED_ERRORS = new Set([
  'mic-titles-not-captured',
  'share-toolbar-mic-titles-not-captured',
  'video-titles-not-captured',
]);

const runSequence = async (
  name: string,
  labelKey: string,
  steps: [string, () => Promise<ZoomCommandResult>][],
): Promise<ZoomSequenceResult> => {
  const meeting = await getZoomMeetingState();
  if (!meeting?.found) {
    log(`${name}: no Zoom meeting window found`, 'zoom', 'warn');
    return { failedSteps: ['meeting'], ok: false };
  }

  log(`${name}: starting`, 'zoom', 'info');
  return withZoomRun(labelKey, async () => {
    const failedSteps: string[] = [];
    for (const [step, run] of steps) {
      if (isZoomRunCancelled()) {
        failedSteps.push(step);
        continue;
      }
      const result = await run(); // NOSONAR: sequential - Zoom UI automation must not overlap
      if (!result.ok && !NOT_LEARNED_ERRORS.has(result.error ?? '')) {
        failedSteps.push(step);
      }
    }
    if (failedSteps.length && !isZoomRunCancelled()) {
      notifyFailure('zoom-automation', 'zoom-automation-failed');
    }
    log(`${name}: finished`, 'zoom', 'info', { failedSteps });
    return { failedSteps, ok: failedSteps.length === 0 };
  });
};

/** Joins computer audio, unmutes the host's microphone, turns on the host
 * video, and mutes everyone without letting them unmute. */
export const runZoomMeetingSequence = (
  titles: ZoomTitles = getZoomTitlesFromSettings(),
) =>
  runSequence('Zoom meeting settings', 'zoom-run-meeting-sequence', [
    ['join-audio', joinZoomAudio],
    ['mic-on', () => setZoomHostMic(true, titles)],
    ['video-on', () => setZoomHostVideo(true, titles)],
    ['mute-all', () => muteAllZoomParticipants(false)],
  ]);

/** Leaves computer audio, turns off the host video, and lets everyone unmute
 * again, asking them to unless that's turned off: Zoom unmutes straight away
 * whoever agreed beforehand to be unmuted by the host. */
export const runZoomPostMeetingSequence = (
  titles: ZoomTitles = getZoomTitlesFromSettings(),
  askAllToUnmute = getSettings()?.zoomMeetingManagerPostMeetingAskToUnmute ??
    true,
) => {
  const steps: [string, () => Promise<ZoomCommandResult>][] = [
    ['leave-audio', leaveZoomAudio],
    ['video-off', () => setZoomHostVideo(false, titles)],
    // Zoom only offers "allow participants to unmute themselves" in the
    // mute-everyone dialog, so muting everyone is how it gets turned back on.
    ['mute-all', () => muteAllZoomParticipants(true)],
  ];
  if (askAllToUnmute) {
    steps.push(['ask-all-to-unmute', askAllZoomParticipantsToUnmute]);
  }
  return runSequence(
    'Zoom before/after-meeting settings',
    'zoom-run-post-meeting-sequence',
    steps,
  );
};

const areTitlesLearned = (onTitle: null | string, offTitle: null | string) =>
  !!onTitle && !!offTitle;

/**
 * What runZoomMeetingSequence leaves Zoom in, for the meeting checklist. The
 * microphone and the video only change once their buttons' names are
 * learned (see NOT_LEARNED_ERRORS): undefined until then.
 */
export const getZoomMeetingSequenceOutcome = (
  titles: ZoomTitles = getZoomTitlesFromSettings(),
): ZoomChecklistState => ({
  audioJoined: true,
  hostMicOn: areTitlesLearned(titles.micOnTitle, titles.micOffTitle)
    ? true
    : undefined,
  hostVideoOn: areTitlesLearned(titles.videoOnTitle, titles.videoOffTitle)
    ? true
    : undefined,
  participantsCanUnmute: false,
  participantsMuted: true,
});

/**
 * What runZoomPostMeetingSequence leaves Zoom in, for the meeting checklist
 * (see getZoomMeetingSequenceOutcome).
 */
export const getZoomPostMeetingSequenceOutcome = (
  titles: ZoomTitles = getZoomTitlesFromSettings(),
  askAllToUnmute = getSettings()?.zoomMeetingManagerPostMeetingAskToUnmute ??
    true,
): ZoomChecklistState => ({
  audioJoined: false,
  hostMicOn: false,
  hostVideoOn: areTitlesLearned(titles.videoOnTitle, titles.videoOffTitle)
    ? false
    : undefined,
  participantsCanUnmute: true,
  participantsMuted: !askAllToUnmute,
});

/**
 * Applies the in-meeting Zoom settings, if enabled.
 * (Triggered just before each meeting, when background music stops: see
 * zoom-meeting-day.ts.)
 */
export const automateZoomMeetingSettings = async () => {
  if (
    !isZoomSettingOn(
      getSettings(),
      'zoomMeetingManagerAutomateMeetingAudioSettings',
    )
  ) {
    return;
  }
  if (!(await zoomAutomationsAllowed('Zoom meeting settings'))) return;
  await runZoomMeetingSequence();
};

/**
 * Applies the before/after-meeting Zoom settings, if enabled.
 * (Triggered before each meeting, right after the startup check, and after
 * it when background music starts: see zoom-meeting-day.ts.)
 */
export const automateZoomPostMeetingSettings = async () => {
  if (
    !isZoomSettingOn(
      getSettings(),
      'zoomMeetingManagerAutomatePostMeetingAudioSettings',
    )
  ) {
    return;
  }
  if (!(await zoomAutomationsAllowed('Zoom before/after-meeting settings'))) {
    return;
  }
  await runZoomPostMeetingSequence();
};

let afterMeetingSettingsAskedAt: null | number = null;

/**
 * When background music last asked for the before/after-meeting settings
 * (ms since the epoch), if it has since M³ started: the meeting checklist
 * tells from it whether they're still to come after today's meeting.
 */
export const getAfterMeetingSettingsAskedAt = () => afterMeetingSettingsAskedAt;

/**
 * Background music started: applies the before/after-meeting settings,
 * unless today's meeting is still to come. Before it, the meeting's own
 * schedule applies them, right after the startup check (see
 * zoom-meeting-day.ts).
 */
export const automateZoomSettingsOnMusicStart = async (now = correctDate()) => {
  const start = getMeetingStartToday(now);
  if (start && now < start) return;
  afterMeetingSettingsAskedAt = now.getTime();
  await automateZoomPostMeetingSettings();
};

/**
 * The meeting ID M³ opens the congregation's meeting with: the one in the
 * settings, read out of what was typed there, with its spaces or dashes, or
 * in an invitation link (see parseZoomMeetingId). Null without one M³ can
 * read, as nothing else may go to Zoom (see ZOOM_MEETING_ID_PATTERN).
 */
export const getZoomMeetingIdToOpen = () =>
  parseZoomMeetingId(getSettings()?.zoomMeetingManagerMeetingId);

/**
 * Launches the congregation's Zoom meeting, if enabled and no meeting is
 * open yet. (Triggered before each meeting: see zoom-meeting-day.ts.)
 */
export const autoLaunchZoomMeetingIfNeeded = async () => {
  const settings = getSettings();
  if (!settings?.zoomMeetingManagerEnable) return;
  if (!settings.zoomMeetingManagerAutoLaunchMeeting) return;

  const meetingId = getZoomMeetingIdToOpen();
  if (!meetingId) return;

  if (!(await zoomAutomationsAllowed('Zoom meeting auto-launch'))) return;

  const meeting = await getZoomMeetingState();
  if (meeting?.found) return;

  log('Auto-launching Zoom meeting before meeting start', 'zoom', 'info');
  globalThis.electronApi.launchZoomMeeting(meetingId);
};

// --- Screen sharing --------------------------------------------------------

const MEDIA_WINDOW_SETTLE_MS = 1500;

/**
 * Shows M³'s media window, if hidden, so Zoom offers it for sharing in a
 * test; resolves to how to put it back.
 */
export const prepareMediaWindowForZoomTest = async () => {
  const wasVisible = useCurrentStateStore().mediaWindowVisible;
  if (!wasVisible) {
    toggleMediaWindowVisibility(true);
    await new Promise((resolve) => {
      setTimeout(resolve, MEDIA_WINDOW_SETTLE_MS);
    });
  }
  return () => {
    if (!wasVisible) toggleMediaWindowVisibility(false);
  };
};

/**
 * Starts sharing M³'s media window in Zoom, with computer sound and the
 * "optimize for video" option on.
 */
export const startSharingMediaInZoom = async (
  shareButtonTitle: null | string = getZoomTitlesFromSettings()
    .shareButtonTitle,
) => {
  const result = await runCommand({
    shareButtonTitle,
    type: 'start-share',
    windowTitle: MEDIA_WINDOW_TITLE,
  });
  if (result.ok) {
    if (result.changed) notifyInfo('zoom-sharing', 'zoom-sharing-started');
  } else if (result.error !== CANCELLED.error) {
    // A cancel already says so itself.
    notifyFailure(
      'zoom-sharing',
      'zoom-sharing-failed',
      'zoom-sharing-failed-caption',
    );
  }
  return result.ok;
};

/** Stops sharing in Zoom. */
export const stopSharingMediaInZoom = async () => {
  const result = await runCommand({ type: 'stop-share' });
  if (result.ok) {
    if (result.changed) notifyInfo('zoom-sharing', 'zoom-sharing-stopped');
  } else if (result.error !== CANCELLED.error) {
    notifyFailure('zoom-sharing', 'zoom-sharing-stop-failed');
  }
  return result.ok;
};

// Media may still be shown for a while after the meeting's scheduled end.
const AFTER_MEETING_MARGIN_MINUTES = 30;

/**
 * Whether a meeting is on or close: from when background music may start
 * before it until a while after its scheduled end, or all day on the
 * Memorial, which has no start time in M³. Never, for a profile without a
 * meeting schedule.
 */
export const isAroundMeetingTime = (now = correctDate()) => {
  if (isMemorialDay(now)) return true;
  const start = getMeetingStartToday(now)?.getTime();
  if (!start) return false;
  const from = start - AUTO_START_WINDOW_HOURS * 3600 * 1000;
  const until =
    start +
    (MEETING_SCHEDULED_DURATION_MINUTES + AFTER_MEETING_MARGIN_MINUTES) *
      60 *
      1000;
  return now.getTime() >= from && now.getTime() <= until;
};

// Only a share M³ started for media is stopped when that media stops, never
// one the user started in Zoom themselves (perhaps of the media window, for
// the whole meeting).
let mediaShareStartedByM3 = false;
// Sharing starts and stops run one after the other: an image between two
// videos stops the first video's share before the next video starts another.
let mediaShareQueue: Promise<unknown> = Promise.resolve();

// Whether M³ has said that the Zoom meeting closed during its share.
let meetingLossNotified = false;

/**
 * Says that the Zoom meeting closed while M³'s share showed media (Zoom
 * closed, its connection dropped, or the meeting was ended), as M³ finds it
 * gone when switching the host microphone or stopping the share for the
 * media (MMM-V2-3PS). Once per share.
 */
const notifyZoomMeetingLost = () => {
  if (meetingLossNotified) return;
  meetingLossNotified = true;
  log('Zoom meeting closed while M³ was sharing media', 'zoom', 'warn');
  notifyFailure(
    'zoom-meeting-lost',
    'zoom-meeting-lost',
    'zoom-meeting-lost-caption',
  );
};

// --- Host microphone during media -------------------------------------------
//
// While M³'s share carries a video's or an audio file's sound to Zoom, the
// host microphone can carry it too: a hall whose sound desk feeds the media
// computer's own output back to it as Zoom's microphone sends Zoom the same
// sound twice, which its echo cancellation and noise suppression then make
// muffled or choppy for Zoom participants. So the host microphone is muted
// while that media plays: from a few seconds after it starts playing until a
// few seconds before it ends (HOST_MIC_MUTE_AFTER_MEDIA_START_SECONDS and
// HOST_MIC_UNMUTE_BEFORE_MEDIA_END_SECONDS), and not while it's paused. M³
// only unmutes a microphone it muted: one the host had muted already stays
// muted.

// Whether M³ muted the host microphone for media, and so unmutes it after.
let hostMicMutedForMedia = false;
// Whether unmuting it after media failed while M³'s share was on: Zoom now
// and then ignores even a second press of the share toolbar's microphone
// button (MMM-V2-3PT), so it's tried once more as the share ends (see
// retryHostMicUnmute).
let hostMicUnmuteRetryWanted = false;
// Whether the media wants the host microphone muted, as last asked: the
// microphone is muted or unmuted only as that changes.
let hostMicMuteWanted = false;
// The microphone changes asked for, one after the other.
let hostMicChanges = Promise.resolve();

const SOUND_EXTENSIONS = new Set([...AUDIO_EXTENSIONS, ...VIDEO_EXTENSIONS]);

/**
 * Whether media M³ shows has sound to share: a video or an audio file, by
 * its file or stream URL's extension (src/utils/media's isVideo needs
 * electronApi's fs as soon as it's loaded, which this module doesn't).
 */
const hasSound = (url: string) => {
  const path = url.split(/[?#]/, 1).at(0) ?? '';
  const name = path.slice(path.lastIndexOf('/') + 1);
  const dot = name.lastIndexOf('.');
  return dot > 0 && SOUND_EXTENSIONS.has(name.slice(dot + 1).toLowerCase());
};

const mutesHostMicForMedia = () => {
  const settings = getSettings();
  return (
    !!settings?.zoomMeetingManagerEnable &&
    !!settings.zoomMeetingManagerAutomateMediaSharing &&
    isZoomSettingOn(settings, 'zoomMeetingManagerMuteHostMicDuringMedia')
  );
};

/**
 * Switches the host microphone for the media's time only: the meeting
 * checklist, which says how the meeting was set up, is left as it is.
 */
const setHostMicForMedia = async (on: boolean) => {
  const titles = getZoomTitlesFromSettings();
  const result = await runCommand({
    offTitle: titles.micOffTitle,
    on,
    onTitle: titles.micOnTitle,
    type: 'set-mic',
  });
  if (result.ok && result.changed) {
    notifyInfo(
      'zoom-host',
      on ? 'zoom-host-mic-on' : 'zoom-host-mic-off-for-media',
    );
  }
  return result;
};

// The failures to switch the host microphone for media that Sentry has been
// told about this session, by which way and why: one of each is enough.
const reportedHostMicFailures = new Set<string>();

/**
 * Tells Sentry when the host microphone couldn't be muted or unmuted for
 * media: the user's notification goes nowhere else, and the failed action's
 * breadcrumb only reaches Sentry with a later event, if any. With what Zoom
 * showed then (the helper's snapshot: its version, windows and button
 * names, nothing personal), once per way and error per session.
 */
const reportHostMicFailure = async (
  on: boolean,
  result: ZoomCommandResult,
  titles: ZoomTitles,
) => {
  const error = result.error ?? 'unknown';
  const key = `${on}:${error}`;
  if (reportedHostMicFailures.has(key)) return;
  reportedHostMicFailures.add(key);
  try {
    const { captureMessage } = await import('@sentry/vue');
    captureMessage('Zoom host microphone not switched for media', {
      extra: {
        // Spread out: Sentry flattens the snapshot's lists if nested deeper.
        ...result.snapshot,
        detail: result.detail ?? null,
        elapsedMs: result.elapsedMs ?? null,
        error,
        // Escaped: what M³ looked for can differ from the names Zoom showed
        // by a character that doesn't show.
        expectedTitle: describeForReport(
          on ? titles.micOnTitle : titles.micOffTitle,
        ),
        otherTitle: describeForReport(
          on ? titles.micOffTitle : titles.micOnTitle,
        ),
        shareToolbarTitles:
          result.snapshot?.shareToolbar?.map(describeForReport) ?? null,
        wanted: on ? 'unmute' : 'mute',
      },
      fingerprint: ['zoom-host-mic-for-media', error],
      level: 'warning',
      tags: {
        feature: 'zoom-meeting-manager',
        zoomVersion: result.snapshot?.zoomVersion ?? 'unknown',
      },
    });
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'reportHostMicFailure' } } });
  }
};

// Failures to mute the host microphone for media that leave nothing to say:
// the host isn't joined to computer audio (the microphone then sends Zoom
// nothing), the user stopped it, or its names aren't learned (see
// muteHostMicForMedia).
const QUIET_MUTE_FAILURES = new Set([
  'audio-not-joined',
  CANCELLED.error,
  ...NOT_LEARNED_ERRORS,
]);

/**
 * Mutes the host microphone for media with sound (see above), unless the
 * Zoom automations are paused or its names were never learned. Says so if
 * that failed (see QUIET_MUTE_FAILURES), and tells Sentry too.
 */
const muteHostMicForMedia = async () => {
  if (
    hostMicMutedForMedia ||
    !mutesHostMicForMedia() ||
    useZoomStateStore().automationsPaused
  ) {
    return;
  }
  // Without the names the setup assistant learns, M³ can't tell the
  // microphone's states apart, nor find it on the share toolbar
  // (MMM-V2-3PQ): it's left as it is, as the meeting sequences leave it.
  // The setup assistant and the Zoom popup say that Zoom needs setting up.
  const titles = getZoomTitlesFromSettings();
  if (!titles.micOnTitle || !titles.micOffTitle) {
    log(
      'Zoom host microphone: not muted for media, its names are not learned',
      'zoom',
      'info',
    );
    return;
  }
  const result = await setHostMicForMedia(false);
  // Still muted after media that M³ couldn't unmute it after: M³'s to
  // unmute, after this media.
  hostMicMutedForMedia =
    result.ok && (!!result.changed || hostMicUnmuteRetryWanted);
  if (result.ok) hostMicUnmuteRetryWanted = false;
  if (result.ok || QUIET_MUTE_FAILURES.has(result.error ?? '')) return;
  if (result.error === 'meeting-not-found') {
    notifyZoomMeetingLost();
    return;
  }
  notifyWarning('zoom-host', 'zoom-host-mic-mute-failed');
  void reportHostMicFailure(false, result, titles);
};

/** Unmutes the host microphone M³ muted for media, once that's finished. */
const unmuteHostMicAfterMedia = async () => {
  if (!hostMicMutedForMedia) return;
  hostMicMutedForMedia = false;
  const result = await setHostMicForMedia(true);
  if (result.ok) return;
  // Nothing left to unmute: Zoom's own settings say how the host rejoins.
  if (result.error === 'meeting-not-found') {
    notifyZoomMeetingLost();
    return;
  }
  // The hall can't be heard in Zoom until someone unmutes it.
  notifyFailure('zoom-host', 'zoom-host-mic-unmute-failed');
  if (result.error === CANCELLED.error) return;
  void reportHostMicFailure(true, result, getZoomTitlesFromSettings());
  if (mediaShareStartedByM3) hostMicUnmuteRetryWanted = true;
};

/**
 * Mutes or unmutes the host microphone for media as asked, once the change
 * asked for before is done. A change that a later one has undone by the time
 * its turn comes is skipped.
 */
const setHostMicMutedForMedia = (muted: boolean) => {
  if (muted === hostMicMuteWanted) return hostMicChanges;
  hostMicMuteWanted = muted;
  hostMicChanges = hostMicChanges
    .then(async () => {
      if (hostMicMuteWanted !== muted) return;
      await (muted ? muteHostMicForMedia() : unmuteHostMicAfterMedia());
    })
    .catch((error: unknown) => {
      errorCatcher(error, {
        contexts: { fn: { name: 'setHostMicMutedForMedia' } },
      });
    });
  return hostMicChanges;
};

/**
 * Tries once more to unmute the host microphone that M³ couldn't unmute
 * after media while its share was on (see hostMicUnmuteRetryWanted), as
 * that share ends: from the meeting window, which Zoom shows again. Not
 * while media wants it muted again: muting for that media takes it over.
 */
const retryHostMicUnmute = () => {
  hostMicChanges = hostMicChanges
    .then(async () => {
      if (!hostMicUnmuteRetryWanted || hostMicMuteWanted) return;
      hostMicUnmuteRetryWanted = false;
      log(
        'Zoom host microphone: unmuting again as the share ends',
        'zoom',
        'info',
      );
      hostMicMutedForMedia = true;
      await unmuteHostMicAfterMedia();
    })
    .catch((error: unknown) => {
      errorCatcher(error, { contexts: { fn: { name: 'retryHostMicUnmute' } } });
    });
  return hostMicChanges;
};

/** What the host microphone goes by of the media playing. */
export interface HostMicPlayback {
  action: MediaPlayingStateAction;
  /**
   * Whether the media window has reported this play request's playback
   * moving (see MediaPlayingState's playbackConfirmedToken), so `position`
   * is no longer the media before's.
   */
  confirmed: boolean;
  /** Where it ends, in seconds into its file; 0 if that isn't known. */
  end: number;
  /** Whether it starts over at its end (repeat, or a slideshow's video). */
  loops: boolean;
  /** Where it's playing, in seconds into its file, as last reported. */
  position: number;
  rate: number;
  url: string;
}

/**
 * What the host microphone goes by of the media playing (`playing`), with
 * the item playing it, for its trim and repeat: the media window reports
 * only where the file itself ends.
 */
export const getHostMicPlayback = (
  playing: MediaPlayingState,
  item?: Pick<MediaItem, 'customDuration' | 'duration' | 'repeat'>,
): HostMicPlayback => ({
  action: playing.action,
  // The play request's token is 0 until the media calendar issues it.
  confirmed:
    playing.playToken > 0 &&
    playing.playbackConfirmedToken === playing.playToken,
  // A trim's end of 0 means to the end. The media window's duration is 0
  // until it has read the file's length.
  end: item?.customDuration?.max || playing.duration || item?.duration || 0, // NOSONAR: 0 is unknown
  loops: !!item?.repeat || playing.shouldLoop,
  position: playing.currentPosition,
  rate: playing.playbackRate || 1, // NOSONAR: 0 isn't a rate
  url: playing.url,
});

// Where the media playing started playing (seconds into its file, NaN until
// it has), and whether its first seconds have played since.
const hostMicMediaStart = { played: false, position: Number.NaN, url: '' };

/**
 * Whether the media playing is where the host microphone is muted for it
 * (see above): a video or an audio file, playing, from a few seconds after
 * it started (where it started: a trim's start, or where the user cued it)
 * until a few seconds before it ends. Short media leaves it on throughout
 * (HOST_MIC_MIN_MEDIA_SECONDS). Media that starts over at its end has none:
 * however short, it stays muted, its start played once.
 */
const isHostMicMutedForPlayback = (playback: HostMicPlayback) => {
  const start = hostMicMediaStart;
  if (start.url !== playback.url) {
    Object.assign(start, {
      played: false,
      position: Number.NaN,
      url: playback.url,
    });
  }
  if (playback.action !== 'play' || !hasSound(playback.url)) return false;
  if (Number.isNaN(start.position)) {
    // Until then, the position may still be the media before's.
    if (!playback.confirmed) return false;
    start.position = playback.position;
  }
  start.played ||=
    (playback.position - start.position) / playback.rate >=
    HOST_MIC_MUTE_AFTER_MEDIA_START_SECONDS;
  if (!start.played) return false;
  if (playback.loops || !playback.end) return true;
  if (
    (playback.end - start.position) / playback.rate <
    HOST_MIC_MIN_MEDIA_SECONDS
  ) {
    return false;
  }
  return (
    (playback.end - playback.position) / playback.rate >
    HOST_MIC_UNMUTE_BEFORE_MEDIA_END_SECONDS
  );
};

// Whether the media playing, as last followed, has the host microphone muted.
let hostMicMutedByPlayback = false;

/** Mutes or unmutes the host microphone as the media and M³'s share ask. */
const syncHostMicWithMedia = () =>
  setHostMicMutedForMedia(mediaShareStartedByM3 && hostMicMutedByPlayback);

/**
 * Follows the media playing with the host microphone while M³'s share shows
 * it (see isHostMicMutedForPlayback): mutes it a few seconds into a video or
 * an audio file, and unmutes it a few seconds before its end, while it's
 * paused, or for a picture after it. The share's end unmutes it too (see
 * stopAutomatedMediaShare).
 */
export const followZoomHostMicWithMedia = (playback: HostMicPlayback) => {
  hostMicMutedByPlayback = isHostMicMutedForPlayback(playback);
  return syncHostMicWithMedia();
};

let stopFollowingMediaWithHostMic: (() => void) | undefined;

/**
 * Starts following the media playing with the host microphone (see above),
 * with the item playing it (`playingItem`, for its trim and repeat).
 */
export const startZoomHostMicMediaSync = (
  playingItem: () =>
    Pick<MediaItem, 'customDuration' | 'duration' | 'repeat'> | undefined,
) => {
  if (stopFollowingMediaWithHostMic) return;
  const currentState = useCurrentStateStore();
  stopFollowingMediaWithHostMic = watch(
    () => getHostMicPlayback(currentState.mediaPlaying, playingItem()),
    (playback) => {
      void followZoomHostMicWithMedia(playback);
    },
  );
};

/**
 * Says the media wasn't shared in Zoom as a failed (or skipped) check paused
 * the automations, offering what the check's own notice offers: to test Zoom
 * again, or the setup assistant once Zoom's buttons no longer read as
 * learned. By events (handled in MainLayout), as the check is built on this
 * module.
 */
const notifyMediaNotSharedWhilePaused = () => {
  if (feedbackMuted) return;
  const relearn = useZoomStateStore().relearnNeeded;
  createTemporaryNotification({
    actions: [
      {
        color: 'white',
        handler: () => {
          globalThis.dispatchEvent(
            new CustomEvent(
              relearn ? 'openZoomSetupAssistant' : 'testZoomAgain',
            ),
          );
        },
        label: t(relearn ? 'zoom-setup-open' : 'zoom-check-test-again'),
      },
      { color: 'white', icon: 'close', round: true },
    ],
    caption: t('zoom-sharing-failed-caption'),
    group: 'zoom-sharing',
    message: t('zoom-sharing-paused'),
    // Shown on each media while paused: long enough to read, not stuck.
    timeout: WARNING_TIMEOUT_MS,
    type: 'negative',
  });
};

const startAutomatedMediaShare = async () => {
  if (!(await zoomAutomationsAllowed('Zoom media sharing'))) {
    // At meeting time, the media not being shared is said each time: the
    // check's own notice may be closed by now.
    if (isAroundMeetingTime()) notifyMediaNotSharedWhilePaused();
    return false;
  }
  const meeting = await getZoomMeetingState();
  if (!meeting?.found) {
    log('Zoom media sharing: skipped, no Zoom meeting found', 'zoom', 'info', {
      helperAnswered: !!meeting,
    });
    // Outside meeting times, Zoom being closed is expected.
    if (!isAroundMeetingTime()) return false;
    if (meeting) {
      notifyWarning('zoom-sharing', 'zoom-sharing-no-meeting');
    } else {
      notifyFailure(
        'zoom-sharing',
        'zoom-sharing-failed',
        'zoom-sharing-failed-caption',
      );
    }
    return false;
  }
  if (meeting.sharing) {
    log('Zoom media sharing: skipped, Zoom is sharing already', 'zoom', 'info');
    return true;
  }
  mediaShareStartedByM3 = await withZoomRun(
    'zoom-run-media-sharing-start',
    () => startSharingMediaInZoom(),
  );
  if (mediaShareStartedByM3) {
    meetingLossNotified = false;
    // Not waited for: the media plays meanwhile. The microphone is muted
    // now if the media's first seconds played while the share started.
    void syncHostMicWithMedia();
  }
  return mediaShareStartedByM3;
};

/**
 * The event dispatched once the share M³ started for media is over: Zoom
 * moves its second window while sharing, which M³ may then put back (see
 * DialogZoomDisplaySetup).
 */
export const ZOOM_MEDIA_SHARE_STOPPED_EVENT = 'zoomMediaShareStopped';

const mediaShareOver = () => {
  mediaShareStartedByM3 = false;
  globalThis.dispatchEvent(new Event(ZOOM_MEDIA_SHARE_STOPPED_EVENT));
};

const stopAutomatedMediaShare = async () => {
  if (!mediaShareStartedByM3) return true;
  const meeting = await getZoomMeetingState();
  if (meeting && !meeting.found) notifyZoomMeetingLost();
  // Already stopped in Zoom, or the meeting was left.
  const stopped =
    (!!meeting && !meeting.sharing) ||
    (await withZoomRun('zoom-run-media-sharing-stop', () =>
      stopSharingMediaInZoom(),
    ));
  if (stopped) mediaShareOver();
  // The media is finished whether or not the share stopped. Most often, the
  // media stopping unmuted it already (see followZoomHostMicWithMedia),
  // unless Zoom ignored that (see retryHostMicUnmute).
  await setHostMicMutedForMedia(false);
  await retryHostMicUnmute();
  return stopped;
};

/**
 * Starts sharing the media window in Zoom as media starts, if a Zoom meeting
 * is open and the Zoom automations aren't paused, or stops the share it
 * started as media stops. While the share shows a video or an audio file,
 * the host microphone is muted for most of its time (see
 * followZoomHostMicWithMedia). Resolves to whether Zoom is sharing (or, when
 * stopping, no longer sharing M³'s media).
 */
export const automateZoomMediaSharing = (start: boolean) => {
  const run = start ? startAutomatedMediaShare : stopAutomatedMediaShare;
  const result = mediaShareQueue.then(run);
  mediaShareQueue = result.catch(() => undefined);
  return result;
};

// --- Window layout ---------------------------------------------------------

/**
 * Where Zoom's meeting windows are, and whether the user is moving one
 * (only reads: nothing on screen changes). Null if the helper couldn't
 * tell.
 */
export const getZoomWindowLayout = async () => {
  const result = await runCommand({ type: 'window-layout' });
  return result.ok ? (result.layout ?? null) : null;
};

/**
 * Puts Zoom's meeting window (and M³'s main window, unless `zoomOnly`, and
 * Zoom's second window, with `withSecond`) where the layout's targets say;
 * with `participantsOnly`, only Zoom's participants list, at Zoom's spot
 * (while sharing hides the meeting). Resolves to where each one ended up,
 * or null if that failed (no meeting window, say).
 */
export const placeZoomWindows = async (
  targets: ZoomLayoutTargets,
  { participantsOnly = false, withSecond = false, zoomOnly = false } = {},
) => {
  const result = await runCommand(
    participantsOnly
      ? { participants: targets.zoom, type: 'place-windows' }
      : {
          m3: zoomOnly ? undefined : targets.m3,
          m3Handle: zoomOnly ? undefined : targets.m3Handle,
          second: withSecond ? targets.second : undefined,
          snap: zoomOnly ? null : targets.snap,
          type: 'place-windows',
          zoom: targets.zoom,
        },
  );
  return result.ok ? (result.placed ?? null) : null;
};

/**
 * While sharing, opens Zoom's participants list in a window of its own
 * (Zoom hides its meeting window, list included). Resolves to whether it
 * shows.
 */
export const openZoomParticipantsWhileSharing = async () =>
  (await runCommand({ type: 'share-participants' })).ok;

/**
 * Puts Zoom's second window (with Zoom's "Dual window" meeting view on)
 * full screen on `screen`, the media window's (physical pixels), for
 * participants on Zoom to be seen there once the media window is hidden. A
 * window full screen there already is left as it is (one only sized to the
 * screen, its title bar showing, isn't full screen). Zoom goes full screen
 * on a double-click in the window: the helper sends one, without the
 * mouse, which Zoom 7.2.1 takes even under the media window; only should
 * Zoom ignore it does it really double-click there, putting the mouse back
 * at once. With `quiet` (M³ putting it back unasked), never with the mouse,
 * and with no "M³ is operating Zoom" screen.
 */
export const putZoomSecondWindowFullScreen = (
  screen: ZoomScreenRect,
  { quiet = false } = {},
) =>
  runCommand({
    ...(quiet ? { postedOnly: true } : {}),
    screen,
    type: 'second-window-full-screen',
  });

// --- Setup assistant -------------------------------------------------------

/**
 * Whether the Zoom Meeting Manager is turned on but hasn't been through the
 * setup assistant (its microphone and camera button names are what the
 * assistant learns).
 */
export const isZoomSetupNeeded = () => {
  const settings = getSettings();
  return (
    !!settings?.zoomMeetingManagerEnable && !areZoomButtonsLearned(settings)
  );
};

// The profiles the setup assistant was opened for as they loaded (see
// openZoomSetupIfNotDone): once each, until M³ restarts.
const setupOpenedFor = new Set<string>();

/**
 * Opens the setup assistant as a profile loads with the Zoom Meeting Manager
 * on but its microphone and camera buttons never learned: turned on before
 * the assistant existed, in settings brought over from another computer, or
 * with the assistant left halfway. Until they are, the automations can't
 * switch them and the daily check doesn't run, with nothing to say so but
 * the Zoom popup. Once per profile until M³ restarts, so that closing the
 * assistant isn't overruled on every switch back to it.
 * @returns Whether the assistant was opened.
 */
export const openZoomSetupIfNotDone = (congregationId: string) => {
  if (!congregationId || setupOpenedFor.has(congregationId)) return false;
  if (!isZoomSetupNeeded()) return false;
  setupOpenedFor.add(congregationId);
  log(
    'Zoom Meeting Manager on, but Zoom not set up: opening the setup assistant',
    'zoom',
    'info',
  );
  globalThis.dispatchEvent(new CustomEvent('openZoomSetupAssistant'));
  return true;
};

/**
 * Everything the Zoom Meeting Manager relies on, as found in Zoom now. With
 * `reopenParticipants` (the setup assistant's checks), Zoom's participants
 * panel is opened through its button even if it's open, closed through it
 * first: an open panel hid a button M³ couldn't find, which the assistant
 * then never asked about (MMM-V2-3MJ).
 */
export const diagnoseZoom = async (
  options: { reopenParticipants?: boolean } = {},
): Promise<null | ZoomDiagnosis> => {
  const result = await runCommand({ ...options, type: 'diagnose' });
  return result.ok ? (result.diagnosis ?? null) : null;
};

/**
 * Tries an entry the user picked as Zoom's Participants button (named in
 * their Zoom language, and sometimes kept in Zoom's "More" menu), and keeps
 * it once it has opened the participants panel: through the entry, closing
 * the panel through it first if it's open.
 */
export const tryZoomParticipantsEntry = async (entry: string) => {
  const result = await runCommand({
    reopen: true,
    titles: { participants: entry },
    type: 'participants',
  });
  if (result.ok) saveSetting('zoomParticipantsButtonTitle', entry);
  return result.ok;
};

/** The buttons under Zoom's participants list, to pick "Mute all" from. */
export const getZoomPanelEntries = async (): Promise<string[]> => {
  const result = await runCommand({ type: 'panel-entries' });
  return result.ok ? (result.entries ?? []) : [];
};

/**
 * Tries an entry the user picked as Zoom's "Mute all" button: it counts,
 * and is kept, once Zoom has asked to confirm muting everyone (which the
 * helper declines).
 */
export const tryZoomMuteAllEntry = async (entry: string) => {
  const result = await runCommand({
    title: entry,
    type: 'test-mute-all-entry',
  });
  return result.ok && !!result.isMuteAll;
};

/** The share toolbar's buttons while sharing, to pick "Stop share" from. */
export const getZoomShareToolbarEntries = async (): Promise<string[]> => {
  const result = await runCommand({ type: 'share-toolbar-entries' });
  return result.ok ? (result.entries ?? []) : [];
};

/**
 * Tries an entry the user picked as Zoom's "Stop share" button: it counts,
 * and is kept, once sharing has stopped.
 */
export const tryZoomStopShareEntry = async (entry: string) => {
  const result = await runCommand({
    title: entry,
    type: 'test-stop-share-entry',
  });
  return result.ok && !!result.stopped;
};

/**
 * Learns a two-state button's name in both states (Zoom only shows them in
 * the user's language): switches it once, then back, and saves both names
 * to Settings.
 * @param isOn What the user says the button's state is right now.
 */
const learnButtonTitles = async (
  what: 'mic' | 'video',
  isOn: boolean,
  settingKeys: { off: keyof SettingsValues; on: keyof SettingsValues },
  assumeAudioJoined = false,
): Promise<{ error?: string; ok: boolean }> => {
  const toggle: ZoomCommand =
    what === 'mic'
      ? { assumeAudioJoined, type: 'toggle-mic' }
      : { type: 'toggle-video' };
  const switched = await runCommand(toggle);
  if (!switched.ok || !switched.before || !switched.after) {
    return { error: switched.error ?? `${what}-not-changed`, ok: false };
  }
  const back = await runCommand(toggle);
  if (!back.ok || back.after !== switched.before) {
    if (back.ok) {
      // Switched back, but not to the name it had: what Zoom showed.
      log(`Zoom ${what} button not switched back as it was`, 'zoom', 'warn', {
        backAfter: back.after,
        backBefore: back.before,
        switchedAfter: switched.after,
        switchedBefore: switched.before,
      });
    }
    return { error: back.error ?? `${what}-not-restored`, ok: false };
  }
  saveSetting(settingKeys.on, isOn ? switched.before : switched.after);
  saveSetting(settingKeys.off, isOn ? switched.after : switched.before);
  return { ok: true };
};

/**
 * Learns the camera button's names: switches the camera once, then back.
 * @param cameraIsOn What the user says their camera is doing right now.
 */
export const learnZoomVideoTitles = (cameraIsOn: boolean) =>
  learnButtonTitles('video', cameraIsOn, {
    off: 'zoomVideoOffTitle',
    on: 'zoomVideoOnTitle',
  });

/**
 * Learns the microphone button's names: mutes or unmutes once, then back.
 * Computer audio has to be joined first (see joinZoomAudioForSetup).
 * @param micIsOn What the user says their microphone is doing right now.
 */
/**
 * @param assumeAudioJoined The user said computer audio is joined, where
 * M³ couldn't tell (see joinZoomAudioForSetup).
 */
export const learnZoomMicTitles = (
  micIsOn: boolean,
  assumeAudioJoined = false,
) =>
  learnButtonTitles(
    'mic',
    micIsOn,
    { off: 'zoomMicOffTitle', on: 'zoomMicOnTitle' },
    assumeAudioJoined,
  );

/**
 * Joins computer audio for the setup assistant, without a notification or
 * the meeting checklist: Zoom only has a microphone button once joined.
 * 'unknown' when M³ can't tell "Join audio" from a microphone button that
 * has no keyboard shortcut (nothing was changed): the user is asked.
 */
export const joinZoomAudioForSetup = async (): Promise<
  'failed' | 'joined' | 'unknown'
> => {
  const result = await runCommand({ type: 'join-audio' });
  if (result.audioStateUnknown) return 'unknown';
  return result.ok ? 'joined' : 'failed';
};

/**
 * Checks that Zoom's share picker opens through the given Share entry (or, if
 * none, the toolbar button with Zoom's default Share shortcut, or that
 * shortcut, typed) and offers M³'s media window, without
 * sharing anything. When the picker doesn't open, also says how Share was
 * pressed, what Zoom showed instead and which of its windows the press left
 * open (MMM-V2-3NC: the report only said the picker never came).
 */
export const testZoomShareEntry = async (shareButtonTitle: null | string) => {
  const result = await runCommand({
    shareButtonTitle,
    type: 'test-share-picker',
    windowTitle: MEDIA_WINDOW_TITLE,
  });
  return {
    entryCount: result.entryCount,
    error: result.error,
    mediaWindowFound: result.mediaWindowFound,
    moreWindowsHidden: result.moreWindowsHidden,
    opened: !!result.opened,
    pickerError: result.pickerError,
    pressedVia: result.pressedVia,
    presses: result.presses,
    snapshot: result.snapshot,
    windowListed: !!result.windowListed,
    windowSelected: !!result.windowSelected,
    windowsLeft: result.windowsLeft,
    windowsOpened: result.windowsOpened,
  };
};

/** Toolbar and "More" menu entries, to pick the Share entry from. */
export const getZoomShareEntries = async (): Promise<{
  more: string[];
  toolbar: string[];
}> => {
  // Nothing to pick on macOS: M³ finds Share by its identifier.
  if (isZoomOnMac()) return { more: [], toolbar: [] };
  const result = await runCommand({ type: 'share-entries' });
  if (!result.ok) return { more: [], toolbar: [] };
  return { more: result.moreEntries ?? [], toolbar: result.entries ?? [] };
};

/** Whether the Zoom Meeting Manager is set to share media itself. */
const managerSharesMedia = () => {
  const settings = getSettings();
  return (
    !!settings?.zoomMeetingManagerEnable &&
    !!settings.zoomMeetingManagerAutomateMediaSharing
  );
};

/**
 * Stops Zoom screen sharing after media, whichever Zoom integration is in
 * use: the Zoom Meeting Manager's own sharing, or else the keyboard shortcut
 * of the older integration. Called both when the user stops media and when
 * a video ends on its own. Nothing is sent for a share M³ didn't begin: the
 * shortcut toggles Zoom's sharing, so sending it would start one.
 */
export const stopZoomSharingAfterMedia = () => {
  if (managerSharesMedia()) {
    void automateZoomMediaSharing(false);
  } else {
    triggerZoomScreenShare(false);
  }
};

/**
 * Starts sharing the media window in Zoom for media: through the Zoom
 * Meeting Manager when its media sharing is automated, or else with the
 * screen-sharing shortcut. Resolves to whether Zoom shares (the shortcut
 * answers nothing: it is sent after a short delay, as before).
 */
export const startZoomSharingForMedia = async (): Promise<boolean> => {
  if (managerSharesMedia()) {
    return automateZoomMediaSharing(true);
  }
  triggerZoomScreenShare(true);
  return true;
};

// --- Keyboard-shortcut screen sharing (the older Zoom integration) ---------

// The shortcut toggles Zoom's sharing: sending it starts sharing when Zoom
// isn't sharing, and stops it when Zoom is. M³ therefore only sends the stop
// shortcut for a share its own start shortcut began (or calls off a start
// still waiting to be sent).
let shortcutShareTimer: ReturnType<typeof setTimeout> | undefined;
let shortcutShareStartedByM3 = false;

/**
 * Triggers the configured Zoom screen sharing shortcut
 * @param startSharing - If true, starts screen sharing. If false, stops screen sharing, only if M³ started it.
 */
export const triggerZoomScreenShare = (startSharing: boolean) => {
  try {
    const congSettings = useCurrentStateStore();
    if (!congSettings.currentSettings) return;
    const { zoomAutoFocusMediaWindow, zoomEnable, zoomScreenShareShortcut } =
      congSettings.currentSettings;

    // Only proceed if zoom integration is enabled and shortcut is configured
    if (!zoomEnable || !zoomScreenShareShortcut) {
      if (shortcutShareTimer) clearTimeout(shortcutShareTimer);
      shortcutShareTimer = undefined;
      shortcutShareStartedByM3 = false;
      return;
    }

    const performTrigger = () => {
      log(
        ` [Zoom] ${startSharing ? 'Starting' : 'Stopping'} screen sharing with shortcut: ${zoomScreenShareShortcut}`,
        'zoom',
        'log',
      );

      // Send the keyboard shortcut
      sendKeyboardShortcut(zoomScreenShareShortcut, 'Zoom');

      // Nothing says whether Zoom got it (on macOS, it can be dropped).
      log(` [Zoom] Screen sharing shortcut pressed`, 'zoom', 'log');

      // Only attempt to focus media window if the setting is enabled
      if (zoomAutoFocusMediaWindow) {
        // Helper function to focus the media window with error handling
        const { focusMediaWindow } = globalThis.electronApi;
        function triggerFocusMediaWindow(context = '') {
          try {
            focusMediaWindow();
            log(
              ` [Zoom] Media window focus requested${context}`,
              'zoom',
              'log',
            );
          } catch (focusError) {
            errorCatcher(focusError, {
              contexts: {
                fn: {
                  context,
                  name: 'triggerFocusMediaWindow',
                },
              },
            });
          }
        }

        // Focus immediately to counter potential focus steal
        triggerFocusMediaWindow(' (immediate)');

        // Schedule additional focus attempts to handle unpredictable timing
        const focusDelays = [500, 1000];
        focusDelays.forEach((delay) => {
          setTimeout(() => {
            triggerFocusMediaWindow(
              ` after screen sharing toggle (${delay}ms)`,
            );
          }, delay);
        });
      }
    };

    if (startSharing) {
      // Already starting or sharing on M³'s word: one more shortcut would
      // stop it instead.
      if (shortcutShareTimer || shortcutShareStartedByM3) return;
      shortcutShareTimer = setTimeout(() => {
        shortcutShareTimer = undefined;
        shortcutShareStartedByM3 = true;
        performTrigger();
      }, 500);
      return;
    }

    // A start still on its way never reached Zoom: cancelling it is enough.
    // And a share M³ didn't begin stays the user's: don't toggle it.
    if (shortcutShareTimer) clearTimeout(shortcutShareTimer);
    shortcutShareTimer = undefined;
    if (!shortcutShareStartedByM3) return;
    shortcutShareStartedByM3 = false;
    performTrigger();
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: { name: 'triggerZoomScreenShare', startSharing },
      },
    });
  }
};
