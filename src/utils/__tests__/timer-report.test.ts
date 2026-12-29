import { describe, expect, it } from 'vitest';

import { getTimerReportStatus } from '../timer-report';

describe('getTimerReportStatus', () => {
  it('reports missing status when timings are incomplete', () => {
    expect(getTimerReportStatus({ endTime: null, startTime: 0 }, 10)).toEqual({
      amountSeconds: 0,
      kind: 'missing',
    });
  });

  it('reports on-time status when a part took its exact length', () => {
    expect(
      getTimerReportStatus({ endTime: 10 * 60 * 1000, startTime: 0 }, 10),
    ).toEqual({
      amountSeconds: 0,
      kind: 'on-time',
    });
  });

  it('reports overtime amount in seconds', () => {
    expect(
      getTimerReportStatus({ endTime: 12 * 60 * 1000, startTime: 0 }, 10),
    ).toEqual({
      amountSeconds: 120,
      kind: 'overtime',
    });
  });

  it('reports undertime amount in seconds', () => {
    expect(
      getTimerReportStatus({ endTime: 9 * 60 * 1000, startTime: 0 }, 10),
    ).toEqual({
      amountSeconds: 60,
      kind: 'undertime',
    });
  });

  // Issue #11970: these were rounded to the minute, unlike the timer itself.
  it.each([
    ['1:27 of 1 min.', 87, 1, 'overtime', 27],
    ['4:16 of 4 min.', 256, 4, 'overtime', 16],
    ['1:30 of 1 min.', 90, 1, 'overtime', 30],
    ['3:50 of 4 min.', 230, 4, 'undertime', 10],
  ])(
    'gives the exact difference for %s',
    (_, seconds, planned, kind, amount) => {
      expect(
        getTimerReportStatus(
          { endTime: seconds * 1000, startTime: 0 },
          planned,
        ),
      ).toEqual({ amountSeconds: amount, kind });
    },
  );
});
