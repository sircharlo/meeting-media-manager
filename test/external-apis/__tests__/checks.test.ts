import type { CongregationMeeting } from 'src/types';

import { createPersistedPinia } from 'app/test/vitest/mocks/pinia';
import { setActivePinia } from 'pinia';
import { describe, expect, it } from 'vitest';

import { noFindings, type Shape } from '../shape';

// They read the addresses of the APIs in the store as soon as they're imported.
setActivePinia(createPersistedPinia());
const { filterShape, meetingSearchShape, meetingShape } =
  await import('../checks');

const check = (value: unknown, shape: Shape) => {
  const findings = noFindings();
  shape(value, '', findings);
  return findings;
};

const meeting: CongregationMeeting = {
  address: '',
  groupMeetings: [],
  id: 'id',
  isPrivateHome: false,
  languageGuid: 'guid',
  midweekMeetingDay: 4,
  midweekMeetingTime: '19:00:00',
  name: 'Example',
  phoneNumber: '',
  weekendMeetingDay: 0,
  weekendMeetingTime: '10:00:00',
};

describe('the shape of a meeting', () => {
  it('fits a schedule with and without a planned change', () => {
    expect(check(meeting, meetingShape)).toEqual(noFindings());
    expect(
      check(
        {
          ...meeting,
          futureMeetingTimesStartDate: '2027-01-01T00:00:00',
          futureMidweekMeetingDay: 3,
          futureMidweekMeetingTime: '19:30:00',
          futureWeekendMeetingDay: 0,
          futureWeekendMeetingTime: '13:00:00',
        },
        meetingShape,
      ),
    ).toEqual(noFindings());
  });

  it('notes fields M³ does not know, as in May 2026', () => {
    const { notes, problems } = check(
      { ...meeting, plannedSchedule: { day: 3 } },
      meetingShape,
    );
    expect(problems).toEqual([]);
    expect(notes).toEqual(['New field `plannedSchedule`: an object with day']);
  });

  it('does not take the older schedule for the current one', () => {
    const { midweekMeetingDay, midweekMeetingTime, ...rest } = meeting;
    const old = {
      ...rest,
      schedule: {
        midweek: { time: midweekMeetingTime, weekday: midweekMeetingDay },
      },
    };
    const { problems } = check(
      {
        hasResultsOutsideViewport: false,
        items: [{ congregationMeetings: [old] }],
      },
      meetingSearchShape,
    );
    expect(problems.map(({ path }) => path)).toEqual([
      'items[].congregationMeetings[].midweekMeetingDay',
      'items[].congregationMeetings[].midweekMeetingTime',
    ]);
  });
});

describe('the shape of a library list', () => {
  it('accepts years as numbers, and the empty first choice', () => {
    const choices = [
      { optionName: 'Latest', optionValue: '' },
      { optionName: '2026', optionValue: 2026 },
    ];
    expect(check({ choices }, filterShape)).toEqual(noFindings());
  });
});
