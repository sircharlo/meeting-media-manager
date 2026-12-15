import type { ClockState } from 'src/types/electron';

import { powerMonitor } from 'electron';
import { sendToWindow } from 'src-electron/main/window/window-base';
import { mainWindowInfo } from 'src-electron/main/window/window-main';
import { timerWindowInfo } from 'src-electron/main/window/window-timer';
import { log } from 'src/shared/vanilla';

// Some computers' clocks are a few minutes off, and stay so: M³ then goes by
// the correct time instead. This measures how far off the clock is, and tells
// the windows what to add to it (see src/utils/correct-time.ts).

/** What the clock's error (ms, positive when it's slow) lies between. */
interface ErrorRange {
  max: number;
  min: number;
}

interface TimeSource {
  method: 'GET' | 'HEAD';
  url: string;
}

// M³ already connects to both companies (see isOnline), over HTTPS, which no
// hall's network blocks, unlike time servers (NTP). Their answers say when
// they were sent, to the second.
const SOURCES: TimeSource[] = [
  { method: 'GET', url: 'https://cloudflare.com/cdn-cgi/trace' },
  { method: 'HEAD', url: 'https://www.apple.com/' },
];

// An answer's time is in whole seconds, so it only says what second it was.
// A few of them, not a whole number of seconds apart, narrow that down to a
// fraction of one. They're spread over more than a second, so copies of one
// answer, kept by a server or a proxy on the way, contradict each other.
const SAMPLES = 5;
const SAMPLE_GAP_MS = 350;
const SAMPLE_TIMEOUT_MS = 5000;
/** How much the clocks of one source's servers may differ. */
const SERVERS_DIFFER_MS = 250;

/** A clock less far off than this is left as it is. */
const MIN_ERROR_MS = 30_000;
/**
 * Further off than this, it's the date, the hour or the time zone that isn't
 * set right. With the wrong time zone, people set the clock by hand until it
 * shows the right time: correcting it would then make M³ wrong.
 */
const MAX_ERROR_MS = 15 * 60_000;
/** Measuring again gives a slightly different error: not worth a change. */
const SAME_ERROR_MS = 500;

const MEASURE_EVERY_MS = 60 * 60_000;
const RETRY_MS = 2 * 60_000;

const CLOCK_CHECK_MS = 5000;
/** The clock moved by this much more or less than the time that went by. */
const CLOCK_CHANGE_MS = 1000;

const CLOCK_IS_RIGHT: ClockState = { correctionMs: 0, tooFarOff: false };

let state = CLOCK_IS_RIGHT;
let isOn = false;
/** The measure under way: one that's no longer the latest is dropped. */
let latestMeasure = 0;
let measureTimer: ReturnType<typeof setTimeout> | undefined;
let clockCheckTimer: ReturnType<typeof setInterval> | undefined;
let lastCheck = { clock: 0, uptime: 0 };

const sleep = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const readError = async ({
  method,
  url,
}: TimeSource): Promise<ErrorRange | null> => {
  const sentAt = Date.now();
  const response = await fetch(url, {
    cache: 'no-store',
    method,
    redirect: 'error',
    signal: AbortSignal.timeout(SAMPLE_TIMEOUT_MS),
  });
  const receivedAt = Date.now();
  await response.body?.cancel();
  const answeredAt = Date.parse(response.headers.get('date') ?? '');
  // With an age, it's a copy of an earlier answer.
  if (!response.ok || response.headers.has('age') || Number.isNaN(answeredAt)) {
    return null;
  }
  return { max: answeredAt + 1000 - sentAt, min: answeredAt - receivedAt };
};

const measureWith = async (source: TimeSource): Promise<ErrorRange | null> => {
  let max = Infinity;
  let min = -Infinity;
  for (let sample = 0; sample < SAMPLES; sample++) {
    if (sample) await sleep(SAMPLE_GAP_MS); // NOSONAR: sequential - the answers have to be spread out
    const range = await readError(source); // NOSONAR: sequential - the answers have to be spread out
    if (!range) return null;
    max = Math.min(max, range.max);
    min = Math.max(min, range.min);
  }
  if (min - max > SERVERS_DIFFER_MS) return null;
  return { max: Math.max(max, min), min: Math.min(max, min) };
};

const measureError = async () => {
  for (const source of SOURCES) {
    try {
      const range = await measureWith(source); // NOSONAR: sequential - the second one only stands in for the first
      if (range) return range;
    } catch {
      // Offline, or this source is blocked here: the next one, or later.
    }
  }
  return null;
};

const toClockState = ({ max, min }: ErrorRange): ClockState => {
  const error = Math.round((min + max) / 2);
  if (Math.abs(error) > MAX_ERROR_MS) {
    return { correctionMs: 0, tooFarOff: true };
  }
  // First, or a clock about MIN_ERROR_MS off would be corrected or not from
  // one measure to the next.
  if (
    state.correctionMs &&
    Math.abs(error - state.correctionMs) < SAME_ERROR_MS
  ) {
    return state;
  }
  if (Math.abs(error) < MIN_ERROR_MS) return CLOCK_IS_RIGHT;
  return { correctionMs: error, tooFarOff: false };
};

const setState = (newState: ClockState) => {
  if (
    newState.correctionMs === state.correctionMs &&
    newState.tooFarOff === state.tooFarOff
  ) {
    return;
  }
  state = newState;
  log(
    "This computer's clock was compared with the correct time",
    'electron',
    'info',
    state,
  );
  // The media window shows no time of day.
  sendToWindow(mainWindowInfo.mainWindow, 'clockStateChanged', state);
  sendToWindow(timerWindowInfo.timerWindow, 'clockStateChanged', state);
};

const measure = async () => {
  clearTimeout(measureTimer);
  const thisMeasure = ++latestMeasure;
  const range = await measureError();
  // Turned off, or the clock was changed, meanwhile.
  if (thisMeasure !== latestMeasure) return;
  if (range) setState(toClockState(range));
  measureTimer = setTimeout(
    () => {
      void measure();
    },
    range ? MEASURE_EVERY_MS : RETRY_MS,
  );
};

const readClocks = () => ({ clock: Date.now(), uptime: performance.now() });

/**
 * Notices that the computer's clock was changed, by the user or by the
 * system setting it right: the correction would otherwise be applied on top
 * of that until the next measure.
 */
const checkClock = () => {
  const now = readClocks();
  const change = now.clock - lastCheck.clock - (now.uptime - lastCheck.uptime);
  lastCheck = now;
  if (Math.abs(change) < CLOCK_CHANGE_MS) return;
  if (state.correctionMs) {
    const error = state.correctionMs - change;
    setState(toClockState({ max: error, min: error }));
  }
  void measure();
};

const pause = () => {
  latestMeasure++;
  clearTimeout(measureTimer);
  clearInterval(clockCheckTimer);
};

// Not just checkClock: on macOS and Linux, the time asleep isn't counted as
// time that went by, which would pass for a change of the clock.
const resume = () => {
  pause();
  lastCheck = readClocks();
  clockCheckTimer = setInterval(checkClock, CLOCK_CHECK_MS);
  void measure();
};

/** What the windows have to know about the computer's clock. */
export const getClockState = () => state;

/** Turns going by the correct time on or off (a setting, off in demo mode). */
export const setClockCorrection = (on: boolean) => {
  if (on === isOn) return;
  isOn = on;
  if (on) {
    powerMonitor.on('suspend', pause);
    powerMonitor.on('resume', resume);
    resume();
    return;
  }
  powerMonitor.off('suspend', pause);
  powerMonitor.off('resume', resume);
  pause();
  setState(CLOCK_IS_RIGHT);
};
