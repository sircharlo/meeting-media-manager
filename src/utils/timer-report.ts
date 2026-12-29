import type { MeetingPartTimings } from 'src/types';

export interface TimerReportStatus {
  /** How far from the planned length, to the second. */
  amountSeconds: number;
  kind: TimerReportStatusKind;
}

export type TimerReportStatusKind =
  'missing' | 'on-time' | 'overtime' | 'undertime';

export const getActualDurationSeconds = (
  timings?: MeetingPartTimings | null,
) => {
  if (
    timings?.startTime === null ||
    timings?.startTime === undefined ||
    timings.endTime === null ||
    timings.endTime === undefined
  )
    return null;

  return Math.max(0, Math.floor((timings.endTime - timings.startTime) / 1000));
};

export const getTimerReportStatus = (
  timings: MeetingPartTimings | null | undefined,
  plannedMinutes?: number,
): TimerReportStatus => {
  const actualSeconds = getActualDurationSeconds(timings);
  if (actualSeconds === null || !plannedMinutes) {
    return { amountSeconds: 0, kind: 'missing' };
  }

  // Not rounded to minutes: the timer turns red as soon as a part is over its
  // time, and the report says the same.
  const diffSeconds = actualSeconds - Math.round(plannedMinutes * 60);
  if (diffSeconds > 0) {
    return { amountSeconds: diffSeconds, kind: 'overtime' };
  }

  if (diffSeconds < 0) {
    return { amountSeconds: -diffSeconds, kind: 'undertime' };
  }

  return { amountSeconds: 0, kind: 'on-time' };
};
