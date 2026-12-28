import type { DateInfo, MeetingProgram, SettingsValues } from 'src/types';

import { createPinia, setActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import { defaultPartCounts } from 'src/helpers/meeting-parts';
import { clockState } from 'src/utils/correct-time';
import { formatDate } from 'src/utils/date';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import useTimer, { __resetTimerForTests } from '../useTimer';

vi.mock('boot/i18n', () => ({
  i18n: {
    global: {
      locale: { value: 'en' },
      t: (key: string, named?: Record<string, unknown>) =>
        named && 'part' in named
          ? `${key} ${named.part} (${named.duration})`
          : key,
    },
  },
}));

// 2026-10-13 is a Tuesday (midweek meeting), 2026-10-11 a Sunday (weekend
// meeting) and 2026-10-14 a Wednesday (no meeting).
const MIDWEEK = new Date(2026, 9, 13, 12, 0, 0);
const WEEKEND = new Date(2026, 9, 11, 12, 0, 0);
const NO_MEETING = new Date(2026, 9, 14, 12, 0, 0);

const createDay = (date: Date): DateInfo => ({
  date,
  mediaSections: [],
  status: 'complete',
});

const selectDay = async (date: Date) => {
  useCurrentStateStore().selectedDate = formatDate(date, 'YYYY/MM/DD');
  await nextTick();
};

/** Changes the profile's settings. */
const setSettings = (changes: Partial<SettingsValues>) =>
  Object.assign(
    useCongregationSettingsStore().congregations['cong'] ?? {},
    changes,
  );

const day = (date: Date) =>
  useJwStore().lookupPeriod['cong']?.find(
    (d) => d.date.getTime() === date.getTime(),
  );

beforeEach(async () => {
  vi.useFakeTimers();
  vi.setSystemTime(MIDWEEK);
  setActivePinia(createPinia());
  __resetTimerForTests();

  useCongregationSettingsStore().congregations['cong'] = {
    ...defaultSettings,
    enableTimerDisplay: true,
    mwDay: '1',
    mwStartTime: '19:00',
    timerEnableMeetingAheadBehind: true,
    weDay: '6',
    weStartTime: '10:00',
  };
  const currentState = useCurrentStateStore();
  currentState.currentCongregation = 'cong';
  useJwStore().lookupPeriod['cong'] = [
    createDay(WEEKEND),
    // The number of parts is chosen, so starting a part doesn't ask for it
    // (see "useTimer part counts question" for a day where it isn't).
    { ...createDay(MIDWEEK), timerPartCounts: { ...defaultPartCounts } },
    createDay(NO_MEETING),
  ];
  await selectDay(MIDWEEK);
});

afterEach(() => {
  vi.useRealTimers();
});

describe('useTimer part durations', () => {
  it('starts a midweek meeting with the default part counts and durations', () => {
    const timer = useTimer();
    expect(timer.ayfmPartsCount.value).toBe(3);
    expect(timer.lacPartsCount.value).toBe(2);
    const values = timer.meetingPartsOptions.value.map((o) => o.value);
    expect(values).toEqual([
      'introduction',
      'treasures',
      'gems',
      'bible-reading',
      'ayfm-1',
      'ayfm-2',
      'ayfm-3',
      'lac-1',
      'lac-2',
      'cbs',
      'concluding-comments',
    ]);
    expect(timer.meetingPartsOptions.value.some((o) => o.warning)).toBe(false);
  });

  it('keeps whatever duration the user sets, 0 included, and only warns', () => {
    const timer = useTimer();

    timer.setPartDuration('lac-1', 20);
    timer.setPartDuration('ayfm-2', 0);
    timer.adjustPartDuration('ayfm-3', 1);

    expect(timer.partDurations.value['lac-1']).toBe(20);
    expect(timer.partDurations.value['lac-2']).toBe(7);
    expect(timer.partDurations.value['ayfm-2']).toBe(0);
    expect(timer.partDurations.value['ayfm-3']).toBe(5);
    expect(day(MIDWEEK)?.timerPartDurations).toEqual({
      'ayfm-2': 0,
      'ayfm-3': 5,
      'lac-1': 20,
    });

    const lac1 = timer.meetingPartsOptions.value.find(
      (o) => o.value === 'lac-1',
    );
    const ayfm2 = timer.meetingPartsOptions.value.find(
      (o) => o.value === 'ayfm-2',
    );
    expect(lac1?.warning).toBe(true);
    expect(ayfm2?.warning).toBe(true);
    expect(ayfm2?.label).toBe('ayfm-part 2 (0)');
  });

  it('never goes below 0', () => {
    const timer = useTimer();
    timer.setPartDuration('ayfm-1', 0);
    timer.adjustPartDuration('ayfm-1', -1);
    expect(timer.partDurations.value['ayfm-1']).toBe(0);
  });

  it('shares a section out again when its number of parts changes', () => {
    const timer = useTimer();

    timer.ayfmPartsCount.value = 2;
    timer.lacPartsCount.value = 1;

    expect(timer.partDurations.value).toMatchObject({
      'ayfm-1': 7,
      'ayfm-2': 6,
      'ayfm-3': 0,
      'lac-1': 15,
      'lac-2': 0,
    });
    expect(day(MIDWEEK)?.timerPartCounts).toEqual({ ayfm: 2, lac: 1 });
    const values = timer.meetingPartsOptions.value.map((o) => o.value);
    expect(values).toContain('ayfm-2');
    expect(values).not.toContain('ayfm-3');
    expect(values).not.toContain('lac-2');
  });

  it('keeps each day its own durations and counts', async () => {
    const timer = useTimer();
    timer.setPartDuration('public-talk', 30);
    timer.lacPartsCount.value = 3;

    await selectDay(WEEKEND);
    timer.setPartDuration('public-talk', 25);
    expect(timer.partDurations.value['public-talk']).toBe(25);

    await selectDay(MIDWEEK);
    expect(timer.partDurations.value['public-talk']).toBe(30);
    expect(timer.lacPartsCount.value).toBe(3);
  });
});

describe('useTimer timings', () => {
  it('records when a part was started and stopped, on its day', () => {
    const timer = useTimer();

    timer.selectPart('treasures');
    expect(timer.timerRunning.value).toBe(true);
    expect(timer.currentPart.value).toBe('treasures');
    expect(day(MIDWEEK)?.timerPartTimings?.treasures?.startTime).toBe(
      MIDWEEK.getTime(),
    );

    vi.advanceTimersByTime(90_000);
    expect(timer.formattedTime.value).toBe('01:30');

    timer.stopTimer();
    expect(timer.timerRunning.value).toBe(false);
    expect(day(MIDWEEK)?.timerPartTimings?.treasures).toEqual({
      endTime: MIDWEEK.getTime() + 90_000,
      startTime: MIDWEEK.getTime(),
    });
  });

  it('moves straight from one part to the next', () => {
    const timer = useTimer();
    timer.selectPart('introduction');
    vi.advanceTimersByTime(60_000);

    expect(timer.nextPart.value?.value).toBe('treasures');
    timer.startNextPart();

    expect(timer.currentPart.value).toBe('treasures');
    expect(timer.partTimings.value.introduction?.endTime).toBe(
      MIDWEEK.getTime() + 60_000,
    );
    expect(timer.partTimings.value.treasures?.startTime).toBe(
      MIDWEEK.getTime() + 60_000,
    );
  });

  it('stops a running part when the user moves to another day, recording it on the day it started', async () => {
    const timer = useTimer();
    timer.selectPart('gems');
    vi.advanceTimersByTime(30_000);

    await selectDay(WEEKEND);

    expect(timer.timerRunning.value).toBe(false);
    expect(day(MIDWEEK)?.timerPartTimings?.gems?.endTime).toBe(
      MIDWEEK.getTime() + 30_000,
    );
    expect(day(WEEKEND)?.timerPartTimings).toBeUndefined();
    expect(timer.partTimings.value.gems).toBeUndefined();

    await selectDay(MIDWEEK);
    expect(timer.partTimings.value.gems?.startTime).toBe(MIDWEEK.getTime());
  });

  it('clears one part or every part of the day', () => {
    const timer = useTimer();
    timer.selectPart('introduction');
    timer.stopTimer();
    timer.selectPart('treasures');
    timer.stopTimer();
    expect(timer.hasAnyPartTimings.value).toBe(true);

    timer.resetPartTiming('introduction');
    expect(timer.partTimings.value.introduction).toBeUndefined();
    expect(timer.partTimings.value.treasures).toBeDefined();

    timer.resetAllPartTimings();
    expect(timer.hasAnyPartTimings.value).toBe(false);
  });

  it('judges ahead/behind by the planned start of the current part', () => {
    const timer = useTimer();
    // Introduction is planned 5 minutes after the 19:00 start (opening song).
    vi.setSystemTime(new Date(2026, 9, 13, 19, 7, 0));
    timer.selectPart('introduction');
    expect(timer.aheadBehindMinutes.value).toBe(2);
  });
});

describe("useTimer when the computer's clock is off", () => {
  const FOUR_MINUTES = 4 * 60_000;

  afterEach(() => {
    clockState.value = { correctionMs: 0, tooFarOff: false };
  });

  it('keeps the correct times, and judges ahead/behind by them', () => {
    // The introduction starts on time, at 19:05: the clock shows 19:01.
    vi.setSystemTime(new Date(2026, 9, 13, 19, 1, 0));
    clockState.value = { correctionMs: FOUR_MINUTES, tooFarOff: false };
    const timer = useTimer();
    timer.selectPart('introduction');
    expect(timer.aheadBehindMinutes.value).toBe(0);

    vi.advanceTimersByTime(60_000);
    timer.stopTimer();
    expect(day(MIDWEEK)?.timerPartTimings?.introduction).toEqual({
      endTime: new Date(2026, 9, 13, 19, 6, 0).getTime(),
      startTime: new Date(2026, 9, 13, 19, 5, 0).getTime(),
    });
  });

  it('goes on timing a part as M³ learns that the clock is off', () => {
    const timer = useTimer();
    timer.selectPart('introduction');
    vi.advanceTimersByTime(30_000);
    clockState.value = { correctionMs: FOUR_MINUTES, tooFarOff: false };
    vi.advanceTimersByTime(30_000);
    expect(timer.elapsedSeconds.value).toBe(60);

    timer.togglePause();
    clockState.value = { correctionMs: -FOUR_MINUTES, tooFarOff: false };
    vi.advanceTimersByTime(10_000);
    timer.togglePause();
    vi.advanceTimersByTime(5000);
    expect(timer.elapsedSeconds.value).toBe(65);
  });
});

describe('useTimer custom parts', () => {
  it('adds custom parts to a meeting day, after the regular parts', () => {
    const timer = useTimer();
    const part = timer.addCustomTimerPart();

    const options = timer.meetingPartsOptions.value;
    expect(options.at(-1)).toMatchObject({
      section: 'custom-timer-parts',
      value: part.id,
    });
    expect(timer.partDurations.value[part.id]).toBe(5);

    timer.updateCustomTimerPart(part.id, { duration: 12, label: 'GB update' });
    expect(timer.partDurations.value[part.id]).toBe(12);
    expect(options.at(-1)?.label).toBe('meeting-part 1 (5 min.)');
    expect(timer.meetingPartsOptions.value.at(-1)?.label).toBe(
      'GB update (12 min.)',
    );
    expect(day(MIDWEEK)?.timerParts).toHaveLength(1);
  });

  it('seeds a day without a meeting with one custom part and keeps at least one', async () => {
    const timer = useTimer();
    await selectDay(NO_MEETING);

    expect(timer.customTimerParts.value).toHaveLength(1);
    const only = timer.customTimerParts.value[0];
    expect(timer.currentPart.value).toBe(only?.id);
    expect(timer.meetingPartsOptions.value[0]?.section).toBeUndefined();

    timer.removeCustomTimerPart(only?.id ?? 'custom-x');
    expect(timer.customTimerParts.value).toHaveLength(1);
  });

  it('works out ahead/behind for custom parts from the first one started', async () => {
    const timer = useTimer();
    await selectDay(NO_MEETING);
    const first = timer.customTimerParts.value[0];
    const second = timer.addCustomTimerPart();
    timer.updateCustomTimerPart(first?.id ?? 'custom-x', { duration: 10 });

    timer.selectPart(first?.id ?? 'custom-x');
    vi.advanceTimersByTime(12 * 60_000);
    timer.selectPart(second.id);

    expect(timer.aheadBehindMinutes.value).toBe(2);
  });
});

describe('useTimer separate counsel', () => {
  const MINUTE = 60_000;
  const at = (hours: number, minutes: number) =>
    new Date(2026, 9, 13, hours, minutes, 0).getTime();
  const counselValues = (timer: ReturnType<typeof useTimer>) =>
    timer.meetingPartsOptions.value
      .map((option) => option.value)
      .filter((value) => value.startsWith('counsel-'));

  const setSeparateCounsel = async (separate: boolean) => {
    const settings = useCongregationSettingsStore().congregations['cong'];
    if (settings) settings.timerSeparateCounsel = separate;
    await nextTick();
  };

  it('lists no counsel while the setting is off', () => {
    expect(counselValues(useTimer())).toEqual([]);
  });

  it('lists a minute of counsel after the Bible reading and each Apply Yourself part that is not skipped', async () => {
    await setSeparateCounsel(true);
    const timer = useTimer();
    timer.setPartDuration('ayfm-2', 0);

    expect(timer.meetingPartsOptions.value.map((o) => o.value)).toEqual([
      'introduction',
      'treasures',
      'gems',
      'bible-reading',
      'counsel-bible-reading',
      'ayfm-1',
      'counsel-ayfm-1',
      'ayfm-2',
      'ayfm-3',
      'counsel-ayfm-3',
      'lac-1',
      'lac-2',
      'cbs',
      'concluding-comments',
    ]);
    expect(
      timer.meetingPartsOptions.value.find((o) => o.value === 'counsel-ayfm-1'),
    ).toEqual({ label: 'counsel', section: 'ayfm', value: 'counsel-ayfm-1' });
    expect(timer.partDurations.value['counsel-ayfm-1']).toBe(1);
  });

  it('keeps the schedule as it is, with the counsel planned right after its part', async () => {
    const timer = useTimer();
    const plannedWithout = timer.getPlannedStartTime('ayfm-1');

    await setSeparateCounsel(true);

    // 19:00 song, 19:05 introduction, 19:06 Treasures, 19:16 gems, 19:26
    // Bible reading (4 min.), then counsel, then the first Apply Yourself part.
    expect(timer.getPlannedStartTime('counsel-bible-reading')).toBe(at(19, 30));
    expect(timer.getPlannedStartTime('ayfm-1')).toBe(at(19, 31));
    expect(plannedWithout).toBe(at(19, 31));
    expect(timer.getPlannedStartTime('counsel-ayfm-1')).toBe(at(19, 35));
  });

  it('times the counsel on its own, between its part and the next one', async () => {
    await setSeparateCounsel(true);
    const timer = useTimer();
    timer.selectPart('bible-reading');
    vi.advanceTimersByTime(4 * MINUTE);

    expect(timer.nextPart.value?.value).toBe('counsel-bible-reading');
    timer.startNextPart();
    expect(timer.currentPartLabel.value).toBe('counsel');
    vi.advanceTimersByTime(50_000);
    expect(timer.formattedTime.value).toBe('00:50');

    timer.startNextPart();
    expect(timer.currentPart.value).toBe('ayfm-1');
    expect(timer.partTimings.value['counsel-bible-reading']).toEqual({
      endTime: MIDWEEK.getTime() + 4 * MINUTE + 50_000,
      startTime: MIDWEEK.getTime() + 4 * MINUTE,
    });
    expect(timer.partTimings.value['bible-reading']?.endTime).toBe(
      MIDWEEK.getTime() + 4 * MINUTE,
    );
  });

  it('judges ahead/behind for the counsel by its planned start', async () => {
    await setSeparateCounsel(true);
    const timer = useTimer();
    vi.setSystemTime(new Date(2026, 9, 13, 19, 32, 0));
    timer.selectPart('counsel-bible-reading');
    expect(timer.aheadBehindMinutes.value).toBe(2);
  });

  it('keeps the counsel to its minute', async () => {
    await setSeparateCounsel(true);
    const timer = useTimer();

    timer.setPartDuration('counsel-ayfm-1', 3);
    timer.adjustPartDuration('counsel-ayfm-1', 1);

    expect(timer.partDurations.value['counsel-ayfm-1']).toBe(1);
    expect(day(MIDWEEK)?.timerPartDurations).toBeUndefined();
  });

  it('stops counsel being timed when the setting is turned off, and goes back to its part', async () => {
    await setSeparateCounsel(true);
    const timer = useTimer();
    timer.selectPart('counsel-ayfm-2');
    vi.advanceTimersByTime(30_000);

    await setSeparateCounsel(false);

    expect(timer.timerRunning.value).toBe(false);
    expect(timer.currentPart.value).toBe('ayfm-2');
    expect(counselValues(timer)).toEqual([]);
  });
});

describe('useTimer part counts question', () => {
  const forgetPartCounts = () => {
    const midweek = day(MIDWEEK);
    if (midweek) delete midweek.timerPartCounts;
  };

  beforeEach(() => {
    forgetPartCounts();
  });

  it('asks for the number of parts before timing a midweek meeting', () => {
    const timer = useTimer();
    timer.selectPart('introduction');

    expect(timer.timerRunning.value).toBe(false);
    expect(timer.pendingPartStart.value).toEqual({
      part: 'introduction',
      requestedAt: MIDWEEK.getTime(),
    });
  });

  it('times the part from the click once the counts are chosen', () => {
    const timer = useTimer();
    timer.selectPart('introduction');
    vi.advanceTimersByTime(8000);

    timer.confirmPartCounts({ ayfm: 4, lac: 1 });

    expect(timer.pendingPartStart.value).toBeNull();
    expect(timer.timerRunning.value).toBe(true);
    expect(timer.currentPart.value).toBe('introduction');
    expect(timer.partTimings.value.introduction?.startTime).toBe(
      MIDWEEK.getTime(),
    );
    expect(timer.formattedTime.value).toBe('00:08');
    expect(day(MIDWEEK)?.timerPartCounts).toEqual({ ayfm: 4, lac: 1 });
    // 15 minutes less 4 of counsel, shared out over the 4 parts.
    expect(timer.partDurations.value).toMatchObject({
      'ayfm-1': 3,
      'ayfm-2': 3,
      'ayfm-3': 3,
      'ayfm-4': 2,
      'lac-1': 15,
      'lac-2': 0,
    });
  });

  it('keeps durations changed by hand when the counts stay the same', () => {
    const timer = useTimer();
    timer.setPartDuration('ayfm-1', 6);
    timer.selectPart('treasures');

    timer.confirmPartCounts({ ayfm: 3, lac: 2 });

    expect(timer.partDurations.value['ayfm-1']).toBe(6);
    expect(day(MIDWEEK)?.timerPartCounts).toEqual({ ayfm: 3, lac: 2 });
    expect(timer.currentPart.value).toBe('treasures');
  });

  it('asks only once for each meeting', () => {
    const timer = useTimer();
    timer.selectPart('introduction');
    timer.confirmPartCounts({ ayfm: 3, lac: 2 });

    timer.startNextPart();

    expect(timer.pendingPartStart.value).toBeNull();
    expect(timer.currentPart.value).toBe('treasures');
  });

  it('starts nothing when cancelled', () => {
    const timer = useTimer();
    timer.selectPart('introduction');

    timer.cancelPendingPartStart();

    expect(timer.pendingPartStart.value).toBeNull();
    expect(timer.timerRunning.value).toBe(false);
    expect(day(MIDWEEK)?.timerPartCounts).toBeUndefined();
  });

  it('starts nothing when the counts chosen leave the part out', () => {
    const timer = useTimer();
    timer.selectPart('ayfm-3');

    timer.confirmPartCounts({ ayfm: 2, lac: 2 });

    expect(timer.timerRunning.value).toBe(false);
    expect(timer.partTimings.value['ayfm-3']).toBeUndefined();
    expect(day(MIDWEEK)?.timerPartCounts).toEqual({ ayfm: 2, lac: 2 });
  });

  it('forgets the question on another day, and never asks on other days', async () => {
    const timer = useTimer();
    timer.selectPart('introduction');

    await selectDay(WEEKEND);
    expect(timer.pendingPartStart.value).toBeNull();

    timer.selectPart('public-talk');
    expect(timer.timerRunning.value).toBe(true);

    await selectDay(NO_MEETING);
    timer.selectPart(timer.customTimerParts.value[0]?.id ?? 'custom-x');
    expect(timer.timerRunning.value).toBe(true);
  });
});

describe("useTimer in the circuit overseer's week", () => {
  // The week of 2026-10-11 (WEEKEND), from its Tuesday.
  const coWeek = async () => {
    setSettings({ coWeek: '2026/10/06' });
    await selectDay(WEEKEND);
  };

  it('plans the shortened Watchtower Study, 30 minutes', async () => {
    await coWeek();
    expect(useTimer().partDurations.value.wt).toBe(30);
  });

  it('counts the shortened study down from 30 minutes', async () => {
    setSettings({ timerMode: 'countdown' });
    await coWeek();
    const timer = useTimer();
    timer.selectPart('wt');
    expect(timer.formattedTime.value).toBe('30:00');
  });

  it('counts the shortened study up into overtime after 30 minutes', async () => {
    await coWeek();
    const timer = useTimer();
    timer.selectPart('wt');
    await vi.advanceTimersByTimeAsync(29 * 60_000);
    expect(timer.formattedTime.value).toBe('29:00');
    await vi.advanceTimersByTimeAsync(2 * 60_000);
    // A minute over the 30 (only the overtime shows, by default).
    expect(timer.formattedTime.value).toBe('-01:00');
  });

  it('changes the shortened study when its length is changed', async () => {
    await coWeek();
    const timer = useTimer();
    timer.adjustPartDuration('wt', -5);
    expect(timer.partDurations.value.wt).toBe(25);
    expect(day(WEEKEND)?.timerPartDurations).toEqual({ 'abbreviated-wt': 25 });
  });

  it('keeps the hour-long study in other weeks', async () => {
    await selectDay(WEEKEND);
    expect(useTimer().partDurations.value.wt).toBe(60);
  });
});

describe('useTimer studies that start late', () => {
  /** Sets the clock `minutes` before the time in `endTime` (hh:mm) on `date`. */
  const minutesBefore = (date: Date, endTime: string, minutes: number) => {
    const [hours, mins] = endTime.split(':').map(Number);
    const time = new Date(date);
    time.setHours(hours ?? 0, (mins ?? 0) - minutes, 0, 0);
    vi.setSystemTime(time);
  };

  beforeEach(() => {
    setSettings({ timerMode: 'countdown' });
  });

  it('gives a late Congregation Bible Study its full 30 minutes, by default', () => {
    const timer = useTimer();
    // 5 minutes late: 25 minutes before its scheduled end.
    minutesBefore(MIDWEEK, timer.cbsCustomEndTime.value, 25);
    timer.selectPart('cbs');
    expect(timer.formattedTime.value).toBe('30:00');
  });

  it('shortens a late Congregation Bible Study to end on schedule', () => {
    setSettings({ timerShortenLateStudies: true });
    const timer = useTimer();
    minutesBefore(MIDWEEK, timer.cbsCustomEndTime.value, 25);
    timer.selectPart('cbs');
    expect(timer.formattedTime.value).toBe('25:00');
  });

  it('never gives a study that starts early more than its 30 minutes', () => {
    setSettings({ timerShortenLateStudies: true });
    const timer = useTimer();
    // 3 minutes early.
    minutesBefore(MIDWEEK, timer.cbsCustomEndTime.value, 33);
    timer.selectPart('cbs');
    expect(timer.formattedTime.value).toBe('30:00');
  });

  it('keeps an end time the user chose', () => {
    setSettings({ timerShortenLateStudies: true });
    const timer = useTimer();
    expect(timer.cbsCustomEndTime.value).toBe('20:36');
    timer.cbsCustomEndTime.value = '20:30';
    // 4 minutes late (the study is planned at 20:06), 20 before 20:30.
    vi.setSystemTime(new Date(2026, 9, 13, 20, 10, 0));
    timer.selectPart('cbs');
    expect(timer.formattedTime.value).toBe('20:00');
  });

  it('shortens a late Watchtower Study to end on schedule', async () => {
    setSettings({ timerShortenLateStudies: true });
    await selectDay(WEEKEND);
    const timer = useTimer();
    // 4 minutes late.
    minutesBefore(WEEKEND, timer.wtCustomEndTime.value, 56);
    timer.selectPart('wt');
    expect(timer.formattedTime.value).toBe('56:00');
  });

  it('gives other parts their full time however late they start', () => {
    setSettings({ timerShortenLateStudies: true });
    const timer = useTimer();
    // The Bible reading is 4 minutes; the meeting is half an hour behind.
    vi.setSystemTime(new Date(2026, 9, 13, 19, 50, 0));
    timer.selectPart('bible-reading');
    expect(timer.formattedTime.value).toBe('04:00');
  });
});

describe('useTimer timer window', () => {
  it('tells the timer window and the remote view how to show the clock', () => {
    const remoteViewUpdate = vi.spyOn(
      globalThis.electronApi,
      'remoteViewUpdate',
    );
    const postMessage = vi.spyOn(BroadcastChannel.prototype, 'postMessage');
    Object.assign(useCongregationSettingsStore().congregations['cong'] ?? {}, {
      remoteViewEnable: true,
      timerClockSmallSeconds: true,
      timerTextSize: 'fill',
    });

    useTimer().updateTimerWindow();

    expect(postMessage).toHaveBeenLastCalledWith(
      expect.objectContaining({
        timerClockSmallSeconds: true,
        timerTextSize: 'fill',
      }),
    );
    expect(remoteViewUpdate).toHaveBeenLastCalledWith(
      expect.objectContaining({ timerClockSmallSeconds: true }),
    );
  });
});

describe("useTimer with the workbook's program", () => {
  const PROGRAM: MeetingProgram = {
    lang: 'E',
    meeting: 'mw',
    parts: (
      [
        ['treasures', 10, '1. First Talk'],
        ['gems', 10, '2. Second Talk'],
        ['bible-reading', 4, '3. Reading'],
        ['ayfm-1', 4, '4. A Visit'],
        ['ayfm-2', 7, '5. Another Visit'],
        ['lac-1', 15, '6. A Discussion'],
        ['cbs', 30, '7. A Study'],
      ] as const
    ).map(([part, minutes, title], i) => ({
      begin: i,
      end: i,
      minutes,
      part,
      title,
    })),
  };

  const option = (timer: ReturnType<typeof useTimer>, part: string) =>
    timer.meetingPartsOptions.value.find((o) => o.value === part);

  beforeEach(() => {
    const midweek = day(MIDWEEK);
    if (!midweek) return;
    delete midweek.timerPartCounts;
    midweek.program = PROGRAM;
  });

  it("takes the week's parts, lengths and titles", () => {
    const timer = useTimer();
    expect(timer.ayfmPartsCount.value).toBe(2);
    expect(timer.lacPartsCount.value).toBe(1);
    expect(timer.partDurations.value).toMatchObject({
      'ayfm-1': 4,
      'ayfm-2': 7,
      'ayfm-3': 0,
      'lac-1': 15,
      'lac-2': 0,
    });
    expect(option(timer, 'ayfm-2')).toMatchObject({
      label: '5. Another Visit (7 min.)',
      name: '5. Another Visit',
    });
    // 11 minutes rather than the usual, but as the workbook says.
    expect(timer.meetingPartsOptions.value.some((o) => o.warning)).toBe(false);
  });

  it('starts a part without asking for the number of parts', () => {
    const timer = useTimer();
    timer.selectPart('introduction');
    expect(timer.pendingPartStart.value).toBeNull();
    expect(timer.timerRunning.value).toBe(true);
  });

  it("keeps the user's own length over the workbook's", () => {
    const timer = useTimer();
    timer.setPartDuration('ayfm-1', 6);
    expect(timer.partDurations.value['ayfm-1']).toBe(6);
    expect(option(timer, 'ayfm-1')?.warning).toBe(true);
  });

  it("drops the workbook's parts from a section given another number, and brings them back", () => {
    const timer = useTimer();
    timer.ayfmPartsCount.value = 3;
    expect(option(timer, 'ayfm-1')?.name).not.toBe('4. A Visit');
    expect(option(timer, 'lac-1')?.name).toBe('6. A Discussion');

    timer.ayfmPartsCount.value = 2;
    expect(option(timer, 'ayfm-1')?.name).toBe('4. A Visit');
    expect(timer.partDurations.value).toMatchObject({
      'ayfm-1': 4,
      'ayfm-2': 7,
      'ayfm-3': 0,
    });
  });
});
