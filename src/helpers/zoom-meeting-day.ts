import { AUTO_START_WINDOW_HOURS } from 'src/constants/date';
import { ZOOM_SETUP_ASSISTANT_DIALOG_ID } from 'src/constants/zoom';
import { getMeetingStartToday } from 'src/helpers/date';
import { errorCatcher } from 'src/helpers/error-catcher';
import {
  autoLaunchZoomMeetingIfNeeded,
  automateZoomMeetingSettings,
  automateZoomPostMeetingSettings,
  getZoomMeetingIdToOpen,
  getZoomMeetingState,
} from 'src/helpers/zoom';
import {
  closeMissingMeetingWarning,
  showMissingMeetingWarning,
} from 'src/helpers/zoom-meeting-missing';
import { runZoomStartupCheck } from 'src/helpers/zoom-startup-check';
import { isZoomSettingOn } from 'src/helpers/zoom-support';
import { log } from 'src/shared/vanilla';
import { correctDate, correctNow } from 'src/utils/correct-time';
import { SCREEN_PRIORITY, useAttentionStore } from 'stores/attention';
import { useCurrentStateStore } from 'stores/current-state';
import { useDialogStateStore } from 'stores/dialog-state';
import { useZoomStateStore } from 'stores/zoom-state';

// Before each meeting, the Zoom Meeting Manager's automatic steps run one
// after the other, on the meeting's own schedule rather than background
// music's (which may be off, or stopped by hand):
//
// 1. From AUTO_START_WINDOW_HOURS before the meeting (or once M³ starts, if
//    later): the startup check, which opens the meeting (or else
//    auto-launch does), then the before/after-meeting settings. Not in the
//    meeting's last moments, when background music doesn't start either:
//    the meeting settings would undo them right away.
// 2. When background music stops (meetingStopBufferSeconds before the
//    meeting): the meeting settings, which also tick off the before-meeting
//    checklist. Also when M³ only starts then, but never once the meeting
//    has started, unless M³ saw that Zoom's wasn't open by then: they're
//    applied if it opens in the meeting's first minutes (see
//    LATE_MEETING_MS).
//
// Each step runs once per meeting. One that can't run yet (no meeting open,
// something else using Zoom, the automations paused) is tried again every
// few seconds for as long as it's due. If no Zoom meeting is open shortly
// before the meeting, M³ says so (see warnIfMeetingMissing), in time for
// someone to open it. After the meeting, starting
// background music applies the before/after-meeting settings (see the music
// store).
//
// While they run, and from the moment a profile opens until they first do,
// they keep their place on screen (see the attention store): what opens on
// its own after the Zoom questions (the Zoom display question, today's song
// check, and so on) waits for them, rather than opening between two steps,
// under Zoom's window or the "M³ is operating Zoom" screen.

/** M³ asking Zoom to open a meeting. */
interface MeetingLaunches {
  /** How many times it did on its own. */
  count: number;
  /** When it last did, on its own or not (ms). */
  lastAt: number;
}

interface MeetingSchedule {
  /** Today's meeting, for the current congregation. */
  key: string;
  /** When the next step is due (ms), if one is still to come. */
  nextAt: null | number;
  /** The step due now, if any. */
  step: MeetingStep | null;
}

type MeetingStep = 'before-meeting' | 'meeting';

const STARTUP_DELAY_MS = 10_000;
// Their place on screen, in the attention store.
const SCREEN_PLACE = 'zoom-meeting-day';
// M³ may stay open for days: each new day gets its own check and steps, and
// a computer that slept through a step's time catches up when it wakes.
const RECHECK_INTERVAL_MS = 5 * 60 * 1000;
const RETRY_MS = 15_000;
// Lets a meeting that just opened finish setting up its window.
const MEETING_SETTLE_MS = 5000;
// With the music stopping right as the meeting starts, the meeting settings
// still get a moment to run.
const MIN_MEETING_STEP_MS = 30_000;
// A launch Zoom didn't answer (it was still starting, updating, or had no
// connection yet) is tried again this much later, this many times in all:
// enough for those, without opening Zoom over and over when it's waiting for
// someone, at its sign-in page for example.
const LAUNCH_RETRY_MS = 5 * 60_000;
const MAX_LAUNCHES = 3;
// How long before the meeting M³ says that no Zoom meeting is open, and how
// long it gives one it just launched to open first.
const MISSING_WARNING_MS = 10 * 60_000;
const LAUNCH_GRACE_MS = 90_000;
// How late into the meeting its settings are still applied when the Zoom
// meeting opens after the start. They mute everyone, so not for long: only
// the song and the prayer are on by then, nobody's part on Zoom.
const LATE_MEETING_MS = 5 * 60_000;

const STEP_SETTINGS = {
  'before-meeting': 'zoomMeetingManagerAutomatePostMeetingAudioSettings',
  meeting: 'zoomMeetingManagerAutomateMeetingAudioSettings',
} as const;

/** Steps done (or given up on) today, as `<meeting key>:<step>`. */
const doneSteps = new Set<string>();
/** Meetings M³ found open: closed since, it never launches them again. */
const openedMeetings = new Set<string>();
const meetingLaunches = new Map<string, MeetingLaunches>();
/** Meetings whose Zoom meeting M³ saw wasn't open right before they began. */
const lateMeetings = new Set<string>();
/** Meetings M³ looked at before the start, to warn if they weren't open. */
const warnedMeetings = new Set<string>();
let meetingWasMissing = false;

const forgetMeetings = () => {
  doneSteps.clear();
  openedMeetings.clear();
  meetingLaunches.clear();
  lateMeetings.clear();
  warnedMeetings.clear();
};

const sleep = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

/** When each of today's steps is due (ms), for the current congregation. */
const getStepTimes = (now: Date) => {
  const currentState = useCurrentStateStore();
  const congregationId = currentState.currentCongregation;
  const start = getMeetingStartToday(now)?.getTime();
  if (!congregationId || !start) return null;

  const stopBufferMs =
    (currentState.currentSettings?.meetingStopBufferSeconds ?? 60) * 1000;
  const meetingFrom = start - stopBufferMs;
  return {
    beforeFrom: start - AUTO_START_WINDOW_HOURS * 3600 * 1000,
    // As background music's auto-start (see the music store's
    // shouldAutoStart).
    beforeUntil: start - stopBufferMs * 1.5,
    key: `${congregationId}:${new Date(start).toDateString()}`,
    meetingFrom,
    meetingUntil: Math.max(start, meetingFrom + MIN_MEETING_STEP_MS),
    start,
  };
};

/** Which step is due at `now`, and when the next one is. */
const getSchedule = (now: Date): MeetingSchedule | null => {
  const times = getStepTimes(now);
  if (!times) return null;
  const { beforeFrom, beforeUntil, key, meetingFrom, meetingUntil, start } =
    times;
  const time = now.getTime();
  const isLate = lateMeetings.has(key) && time < start + LATE_MEETING_MS;

  if (time < beforeFrom) return { key, nextAt: beforeFrom, step: null };
  if (time < beforeUntil) {
    return { key, nextAt: meetingFrom, step: 'before-meeting' };
  }
  if (time < meetingFrom) return { key, nextAt: meetingFrom, step: null };
  if (time < meetingUntil || isLate) {
    return { key, nextAt: null, step: 'meeting' };
  }
  return { key, nextAt: null, step: null };
};

const isPending = (schedule: MeetingSchedule | null) =>
  !!schedule?.step && !doneSteps.has(`${schedule.key}:${schedule.step}`);

/**
 * When today's meeting settings are due (ms: when background music stops,
 * just before the meeting), while they're still to come or being tried;
 * null once they're done, skipped or past, or with no meeting today. Whether
 * they're turned on, or paused, is up to the caller.
 */
export const getPendingMeetingSettingsTime = (now = correctDate()) => {
  const times = getStepTimes(now);
  if (!times || now.getTime() >= times.meetingUntil) return null;
  if (doneSteps.has(`${times.key}:meeting`)) return null;
  return times.meetingFrom;
};

/**
 * Whether a step has to wait: the automations are paused, or something
 * else is using Zoom.
 */
const mustWait = () => {
  const zoomState = useZoomStateStore();
  return (
    zoomState.automationsPaused ||
    zoomState.checkRunning ||
    zoomState.runActive ||
    useDialogStateStore().isDialogOpen(ZOOM_SETUP_ASSISTANT_DIALOG_ID)
  );
};

/** Remembers that M³ is launching the meeting, `byUser` or on its own. */
const rememberLaunch = (key: string, { byUser = false } = {}) => {
  const count = meetingLaunches.get(key)?.count ?? 0;
  meetingLaunches.set(key, {
    count: byUser ? count : count + 1,
    lastAt: correctNow(),
  });
};

/**
 * Whether M³ still launches the meeting on its own, now or at a later try:
 * until it has been open once, and never once the meeting has started.
 */
const mayLaunch = (key: string) => {
  const start = getStepTimes(correctDate())?.start ?? 0;
  return (
    !!useCurrentStateStore().currentSettings
      ?.zoomMeetingManagerAutoLaunchMeeting &&
    !openedMeetings.has(key) &&
    (meetingLaunches.get(key)?.count ?? 0) < MAX_LAUNCHES &&
    correctNow() < start
  );
};

/**
 * Launches a meeting that isn't open, unless it was launched not long ago.
 * Tried again only once M³ saw it still isn't open (`closed`): while Zoom's
 * helper can't tell, it may be.
 */
const launchIfDue = async (key: string, closed: boolean) => {
  if (!mayLaunch(key)) return;
  const last = meetingLaunches.get(key);
  if (last && (!closed || correctNow() < last.lastAt + LAUNCH_RETRY_MS)) return;
  rememberLaunch(key);
  await autoLaunchZoomMeetingIfNeeded();
};

/**
 * Runs a step: launches the meeting first, if that's turned on, then
 * applies the step's settings. Resolves to whether it's done (false: to be
 * tried again).
 */
const runStep = async (step: MeetingStep, key: string) => {
  const applies = isZoomSettingOn(
    useCurrentStateStore().currentSettings,
    STEP_SETTINGS[step],
  );
  if (!applies && !mayLaunch(key)) return true;
  if (mustWait()) return false;

  const meeting = await getZoomMeetingState();
  if (!meeting?.found) {
    meetingWasMissing = true;
    if (meeting && step === 'meeting') lateMeetings.add(key);
    await launchIfDue(key, !!meeting);
    // The settings wait for the meeting to open, and the launch until it
    // did, or there's no try left.
    return !applies && !mayLaunch(key);
  }
  openedMeetings.add(key);
  if (!applies) return true;

  if (meetingWasMissing) {
    meetingWasMissing = false;
    await sleep(MEETING_SETTLE_MS);
  }
  log(`Zoom ${step} step: applying its settings`, 'zoom', 'info');
  await (step === 'meeting'
    ? automateZoomMeetingSettings()
    : automateZoomPostMeetingSettings());
  return true;
};

/**
 * Runs the startup check, then the step due, if any, so they never get in
 * each other's way.
 */
const runDue = async () => {
  if (!useCurrentStateStore().currentSettings?.zoomMeetingManagerEnable) {
    return;
  }
  const dueBefore = getSchedule(correctDate());
  const outcome = await runZoomStartupCheck();
  const schedule = getSchedule(correctDate());
  // The check can take a while, though it only asks the user's go-ahead
  // early enough for the question and the check to be over before the
  // before/after-meeting settings' time is (see LAST_QUESTION_MS in
  // zoom-startup-check.ts). The meeting settings, if due when it began,
  // still run after it, even once the meeting has started; the
  // before/after-meeting settings don't, if their time is over by then.
  const step = dueBefore?.step === 'meeting' ? dueBefore.step : schedule?.step;
  if (!step || !schedule) return;
  const stepKey = `${schedule.key}:${step}`;
  if (doneSteps.has(stepKey)) return;

  if (outcome === 'cancelled' || outcome === 'declined') {
    // The user stopped the check, or chose not to have Zoom tested: Zoom is
    // left alone for this meeting.
    doneSteps.add(stepKey);
    log(`Zoom ${step} step: skipped, the check was ${outcome}`, 'zoom', 'info');
    return;
  }
  if (await runStep(step, schedule.key)) doneSteps.add(stepKey);
};

/**
 * When to look whether today's Zoom meeting is open, to warn if it isn't
 * (ms, past once it's due); null when there's nothing to warn about: no
 * automation needs it, M³ looked already, or the meeting has started.
 */
const getWarningTime = (now: Date) => {
  const settings = useCurrentStateStore().currentSettings;
  const needsMeeting =
    !!settings?.zoomMeetingManagerEnable &&
    (settings.zoomMeetingManagerAutoLaunchMeeting ||
      settings.zoomMeetingManagerAutomateMediaSharing ||
      isZoomSettingOn(settings, STEP_SETTINGS.meeting) ||
      isZoomSettingOn(settings, STEP_SETTINGS['before-meeting']));
  const times = getStepTimes(now);
  if (!needsMeeting || !times || warnedMeetings.has(times.key)) return null;
  const launchedAt = meetingLaunches.get(times.key)?.lastAt ?? 0;
  const at = Math.max(
    times.start - MISSING_WARNING_MS,
    launchedAt + LAUNCH_GRACE_MS,
  );
  return Math.max(at, now.getTime()) < times.start ? at : null;
};

/**
 * Shortly before the meeting, says so if no Zoom meeting is open: nobody
 * opened it, or Zoom didn't when M³ launched it. Not with the automations
 * paused, by a failed check (which said why) or by the user, who then takes
 * care of Zoom.
 */
const warnIfMeetingMissing = async () => {
  const now = correctDate();
  const at = getWarningTime(now);
  const times = getStepTimes(now);
  if (at === null || !times || now.getTime() < at || mustWait()) return;
  const meeting = await getZoomMeetingState();
  // Zoom's helper couldn't tell: looked at again shortly.
  if (!meeting) return;
  warnedMeetings.add(times.key);
  if (meeting.found) return;
  log('No Zoom meeting open shortly before the meeting', 'zoom', 'warn', {
    launches: meetingLaunches.get(times.key)?.count ?? 0,
  });
  showMissingMeetingWarning(times.start);
};

let running = false;
let runAgain = false;
let stepTimer: ReturnType<typeof setTimeout> | undefined;

// Below the check's own question and result, which come first.
const keepScreenPlace = () => {
  if (!useCurrentStateStore().currentSettings?.zoomMeetingManagerEnable) {
    return;
  }
  useAttentionStore().keepPlace(SCREEN_PLACE, SCREEN_PRIORITY.zoomCheckPrompt);
};

/**
 * Wakes up when the next step is due, or to try a waiting one again. Called
 * again when M³ learns that the computer's clock is off: the step is then due
 * sooner or later than planned.
 */
export const scheduleNextZoomStep = () => {
  clearTimeout(stepTimer);
  if (!useCurrentStateStore().currentSettings?.zoomMeetingManagerEnable) {
    return;
  }
  const now = correctNow();
  const schedule = getSchedule(new Date(now));
  const stepAt = isPending(schedule) ? now + RETRY_MS : schedule?.nextAt;
  const warningAt = getWarningTime(new Date(now));
  const at = Math.min(
    stepAt ?? Infinity,
    // Due already, it has to wait (see warnIfMeetingMissing).
    warningAt !== null && warningAt <= now
      ? now + RETRY_MS
      : (warningAt ?? Infinity),
  );
  if (at === Infinity) return;
  stepTimer = setTimeout(
    () => {
      void runDueZoomAutomations();
    },
    Math.max(0, at - now),
  );
};

/** Runs whatever is due now, one run at a time, then waits for what's next. */
export const runDueZoomAutomations = async () => {
  if (running) {
    runAgain = true;
    return;
  }
  running = true;
  keepScreenPlace();
  try {
    do {
      runAgain = false;
      await runDue(); // NOSONAR: sequential - a run asked for meanwhile follows this one
      await warnIfMeetingMissing(); // NOSONAR: sequential - after what was due, which may open the meeting
    } while (runAgain);
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'runDueZoomAutomations' } },
    });
  } finally {
    running = false;
    useAttentionStore().releasePlace(SCREEN_PLACE);
    scheduleNextZoomStep();
  }
};

/**
 * Opens the Zoom meeting M³ said isn't open (see warnIfMeetingMissing), as
 * the user asked. If it still isn't open after a while, M³ says so again.
 */
export const openMissingZoomMeeting = () => {
  closeMissingMeetingWarning();
  const meetingId = getZoomMeetingIdToOpen();
  if (!meetingId) return;
  log('Opening the Zoom meeting, as asked', 'zoom', 'info');
  globalThis.electronApi.launchZoomMeeting(meetingId);
  const key = getStepTimes(correctDate())?.key;
  if (!key) return;
  rememberLaunch(key, { byUser: true });
  warnedMeetings.delete(key);
  scheduleNextZoomStep();
};

let startupTimer: ReturnType<typeof setTimeout> | undefined;
let recheckTimer: ReturnType<typeof setInterval> | undefined;
let checkedDay = correctDate().toDateString();

const recheck = () => {
  const today = correctDate().toDateString();
  if (today !== checkedDay) {
    checkedDay = today;
    const zoomState = useZoomStateStore();
    zoomState.checkedCongregations = [];
    // Skipping a meeting's check turned the automations off for that
    // meeting only.
    zoomState.endDeclinedPause();
    forgetMeetings();
  }
  void runDueZoomAutomations();
};

/**
 * Starts the Zoom Meeting Manager's automatic steps shortly after M³ starts
 * (or a congregation is opened), once things have settled, or after the
 * given delay; from then on, they run as they're due, each day.
 */
export function scheduleZoomAutomations(delayMs = STARTUP_DELAY_MS) {
  clearTimeout(startupTimer);
  keepScreenPlace();
  startupTimer = setTimeout(() => {
    void runDueZoomAutomations();
  }, delayMs);
  recheckTimer ??= setInterval(recheck, RECHECK_INTERVAL_MS);
}
