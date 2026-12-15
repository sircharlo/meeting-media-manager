import type { ClockState } from 'src/types';

import { shallowRef } from 'vue';

/**
 * How far off the computer's clock is, as measured by the main process (see
 * src-electron/main/clock.ts) and kept up to date by boot/clock.ts. Reactive:
 * what's computed from the correct time follows a change of it.
 */
export const clockState = shallowRef<ClockState>({
  correctionMs: 0,
  tooFarOff: false,
});

/** The correct time for a time read from the computer's clock (both in ms). */
export const toCorrectTime = (clockTime: number) =>
  clockTime + clockState.value.correctionMs;

/** What the computer's clock shows at the given correct time (both in ms). */
export const toClockTime = (correctTime: number) =>
  correctTime - clockState.value.correctionMs;

/**
 * The correct time (ms), even when the computer's clock is off by a few
 * minutes. For anything about the time of day: the countdown to the meeting,
 * what M³ does before it, the clocks it shows. To measure how long something
 * takes, or to compare with a time stored or sent by something that reads the
 * computer's clock, use Date.now(): the correction can change in between.
 */
export const correctNow = () => toCorrectTime(Date.now());

/** The correct time, as a Date (see correctNow). */
export const correctDate = () => new Date(correctNow());
