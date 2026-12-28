import type {
  BuiltInMeetingPart,
  CounselMeetingPart,
  CustomTimerPart,
  DateInfo,
  MediaItem,
  MeetingPart,
  MeetingPartOption,
  MeetingPartTimings,
  StudentMeetingPart,
  TimerData,
  TimerPartCounts,
} from 'src/types';

import {
  useBroadcastChannel,
  useIntervalFn,
  watchImmediate,
} from '@vueuse/core';
import { i18n } from 'boot/i18n';
import { storeToRefs } from 'pinia';
import {
  isCoWeek,
  isMeetingDay,
  isMwMeetingDay,
  isWeMeetingDay,
} from 'src/helpers/date';
import { errorCatcher } from 'src/helpers/error-catcher';
import { getJwIconFromKeyword } from 'src/helpers/fonts';
import {
  defaultPartCounts,
  defaultPartDurations,
  distributeSectionMinutes,
  getCounselledPart,
  getCounselPart,
  getMeetingPartOffsetMinutes,
  getMeetingPartSequence,
  getSectionPartMinutes,
  hasCounselAfterPart,
  isCounselPart,
  MAX_AYFM_PARTS,
  MAX_LAC_PARTS,
} from 'src/helpers/meeting-parts';
import {
  getDayPartCounts,
  getProgramPart,
  getProgramPartCounts,
} from 'src/helpers/meeting-program';
import {
  createRemoteViewGate,
  isRemoteViewOn,
  remoteViewShowsMedia,
  toPlayingItem,
  toRemoteViewData,
  toRemoteViewMedia,
} from 'src/helpers/remote-view-data';
import { correctDate, correctNow, toCorrectTime } from 'src/utils/correct-time';
import { useCurrentStateStore } from 'stores/current-state';
import { useHandAlertStore } from 'stores/hand-alert';
import { useJwStore } from 'stores/jw';
import { computed, effectScope, ref, watch } from 'vue';

// FE-8 (full-audit-2026-09-04.md): both wall-clock diffs below could
// otherwise go negative on a backward system-clock jump (DST fallback, NTP
// correction, manual time change) - garbling formattedTime (negative
// minutes/seconds in count-up mode, remaining time appearing to jump
// upward in countdown mode) or pushing timerStartTime into the future.
// Clamping to 0 means the display holds rather than skipping ahead once
// real time catches back up to the last anchor - exported as pure
// functions so they're testable without instantiating the full composable
// (broadcast channel, i18n, Pinia store, useIntervalFn).
export const computeElapsedSeconds = (now: number, startTime: number): number =>
  Math.max(0, Math.floor((now - startTime) / 1000));

export const computePauseDuration = (now: number, pausedTime: number): number =>
  Math.max(0, now - pausedTime);

/** A part's duration as the user typed it: whole, non-negative minutes. */
export const normalizePartDuration = (duration: unknown): number => {
  const minutes = Math.round(Number(duration));
  if (!Number.isFinite(minutes) || minutes < 0) return 0;
  return minutes;
};

/**
 * Whether a section's parts add up to the minutes allotted to it (the
 * warning shown next to each of its parts when they don't).
 */
export const getSectionDurationWarning = (
  prefix: 'ayfm' | 'lac',
  count: number,
  partDurations: Partial<Record<MeetingPart, number>>,
  sectionMinutes = getSectionPartMinutes(prefix, count),
): boolean => {
  let total = 0;
  for (let i = 1; i <= count; i++) {
    total += partDurations[`${prefix}-${i}` as MeetingPart] ?? 0;
  }
  return total !== sectionMinutes;
};

export const formatMinutesSeconds = (totalSeconds: number): string => {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

const isCustomPart = (part: MeetingPart): part is `custom-${string}` =>
  part.startsWith('custom-');

const t = (key: string, named?: Record<string, unknown>) =>
  (i18n.global.t as (key: string, named?: Record<string, unknown>) => string)(
    key,
    named ?? {},
  );

/**
 * Where the timer keeps what belongs to one day: the part counts, the
 * durations the user changed, the recorded timings and the custom parts.
 * These live on the day itself (persisted with the jw store's lookup
 * period), so switching between days or restarting M³ never mixes one
 * meeting's timings into another's.
 */
type TimerDayState = Pick<
  DateInfo,
  | 'program'
  | 'timerPartCounts'
  | 'timerPartDurations'
  | 'timerParts'
  | 'timerPartTimings'
>;

const createCustomPartId = (): `custom-${string}` =>
  `custom-${Math.random().toString(36).slice(2, 10)}`; // NOSONAR: id of a user-added timer part within one day, not a secret

const getCustomEndTimeCountdownTarget = (
  date: Date,
  configuredMeetingStartTime: null | string | undefined,
  customEndTime: string,
  maxDurationSeconds: number,
) => {
  if (!configuredMeetingStartTime) return 0;

  const [startHour, startMinute] = configuredMeetingStartTime.split(':');
  if (!startHour || !startMinute) return 0;

  const meetingStartTime = new Date(date);
  meetingStartTime.setHours(
    Number.parseInt(startHour),
    Number.parseInt(startMinute),
    0,
    0,
  );

  const parts = customEndTime.split(':');
  const h = Number(parts[0]);
  const m = Number(parts[1]);
  const endTime = new Date(meetingStartTime);
  endTime.setHours(h, m, 0, 0);
  const now = correctDate();
  const remaining = Math.max(0, endTime.getTime() - now.getTime()) / 1000;
  const remainingWholeSeconds = Math.floor(remaining);
  return Math.min(remainingWholeSeconds, maxDurationSeconds);
};

/**
 * The countdown of the Congregation Bible Study or the Watchtower Study: up
 * to its end time, never longer than its duration. Left at its default end
 * time, the one it was scheduled to end at, the study gets its full duration
 * however late it starts, unless `shortenLateStudies` (the
 * timerShortenLateStudies setting) counts that time too.
 */
const getTimedEndCountdownTarget = (
  date: Date,
  configuredMeetingStartTime: null | string | undefined,
  customEndTime: string,
  adaptiveDefaultEndTime: string,
  maxDurationSeconds: number,
  shortenLateStudies = false,
) => {
  const endTime = customEndTime || adaptiveDefaultEndTime;
  const atDefault = endTime === adaptiveDefaultEndTime;
  if (!endTime || (atDefault && !shortenLateStudies)) {
    return maxDurationSeconds;
  }

  return getCustomEndTimeCountdownTarget(
    date,
    configuredMeetingStartTime,
    endTime,
    maxDurationSeconds,
  );
};

const toHoursMinutes = (timestamp: number) => {
  const date = new Date(timestamp);
  return (
    date.getHours().toString().padStart(2, '0') +
    ':' +
    date.getMinutes().toString().padStart(2, '0')
  );
};

const createTimer = () => {
  const currentState = useCurrentStateStore();
  const { currentSettings, selectedDateObject } = storeToRefs(currentState);

  // Only used while no day is selected (which the calendar page never
  // allows for long): the timer still works, it just doesn't persist.
  const fallbackDayState = ref<TimerDayState>({});
  const dayState = computed<TimerDayState>(
    () => selectedDateObject.value ?? fallbackDayState.value,
  );
  const selectedDate = computed(() => selectedDateObject.value?.date);

  const timerRunning = ref(false);
  const timerPaused = ref(false);
  const timerStartTime = ref<null | number>(null);
  const timerPausedTime = ref<null | number>(null);
  const elapsedSeconds = ref(0);
  const countdownTarget = ref<number>(0);
  const timerMode = computed(
    () => currentSettings.value?.timerMode ?? 'countup',
  );
  const currentPart = ref<MeetingPart>('public-talk');
  const wtCustomEndTime = ref<string>('');
  const cbsCustomEndTime = ref('');
  const separateCounsel = computed(
    () => !!currentSettings.value?.timerSeparateCounsel,
  );

  // --- Part counts (per day) --------------------------------------------------

  const getPartCounts = (): TimerPartCounts =>
    getDayPartCounts(dayState.value) ?? { ...defaultPartCounts };

  const setPartCount = (prefix: 'ayfm' | 'lac', count: number) => {
    const maxParts = prefix === 'ayfm' ? MAX_AYFM_PARTS : MAX_LAC_PARTS;
    const safeCount = Math.min(Math.max(1, Math.floor(count)), maxParts);
    const counts = { ...getPartCounts(), [prefix]: safeCount };
    dayState.value.timerPartCounts = counts;
    // Back to the workbook's number of parts: its lengths too.
    if (safeCount === getProgramPartCounts(dayState.value.program)?.[prefix]) {
      dayState.value.timerPartDurations = Object.fromEntries(
        Object.entries(dayState.value.timerPartDurations ?? {}).filter(
          ([part]) => !part.startsWith(`${prefix}-`),
        ),
      );
      refreshCountdownTarget();
      return;
    }
    // A new number of parts is a fresh start for the section: share its
    // minutes out evenly, then let the user adjust each part freely.
    const distributed = distributeSectionMinutes(
      prefix,
      safeCount,
      getSectionPartMinutes(prefix, safeCount),
    );
    dayState.value.timerPartDurations = {
      ...dayState.value.timerPartDurations,
      ...distributed,
    };
    refreshCountdownTarget();
  };

  const ayfmPartsCount = computed<number>({
    get: () => getPartCounts().ayfm,
    set: (count) => setPartCount('ayfm', count),
  });

  const lacPartsCount = computed<number>({
    get: () => getPartCounts().lac,
    set: (count) => setPartCount('lac', count),
  });

  // --- Custom parts (per day) -------------------------------------------------

  const customTimerParts = computed<CustomTimerPart[]>(
    () => dayState.value.timerParts ?? [],
  );

  /**
   * Days without a meeting start with one custom part per custom media
   * section (or a single part), so the timer is usable right away.
   */
  const ensureNonMeetingTimerParts = () => {
    if (isMeetingDay(selectedDate.value) || !selectedDateObject.value) return;
    if (selectedDateObject.value.timerParts?.length) return;

    const sectionParts = (selectedDateObject.value.mediaSections ?? [])
      .filter(
        (section) => !!section.config?.label || !!section.config?.uniqueId,
      )
      .map((section, index) => ({
        duration: 5,
        id: createCustomPartId(),
        label: section.config?.label || `${t('meeting-part')} ${index + 1}`, // NOSONAR: empty label uses the default name
      }));

    selectedDateObject.value.timerParts = sectionParts.length
      ? sectionParts
      : [
          {
            duration: 5,
            id: createCustomPartId(),
            label: `${t('meeting-part')} 1`,
          },
        ];
  };

  const addCustomTimerPart = () => {
    const nextIndex = customTimerParts.value.length + 1;
    const newPart: CustomTimerPart = {
      duration: 5,
      id: createCustomPartId(),
      label: `${t('meeting-part')} ${nextIndex}`,
    };
    dayState.value.timerParts = [...customTimerParts.value, newPart];
    if (!isMeetingDay(selectedDate.value) && !isCustomPart(currentPart.value)) {
      currentPart.value = newPart.id;
    }
    return newPart;
  };

  const updateCustomTimerPart = (
    partId: MeetingPart,
    changes: Partial<Pick<CustomTimerPart, 'duration' | 'label'>>,
  ) => {
    const part = customTimerParts.value.find((p) => p.id === partId);
    if (!part) return;
    if (changes.label !== undefined) part.label = changes.label;
    if (changes.duration !== undefined) {
      part.duration = normalizePartDuration(changes.duration);
      refreshCountdownTarget();
    }
  };

  const moveCustomTimerPart = (fromIndex: number, toIndex: number) => {
    const parts = dayState.value.timerParts;
    if (
      !parts ||
      toIndex < 0 ||
      toIndex >= parts.length ||
      fromIndex === toIndex
    )
      return;

    const [movedPart] = parts.splice(fromIndex, 1);
    if (!movedPart) return;
    parts.splice(toIndex, 0, movedPart);
  };

  const removeCustomTimerPart = (partId: MeetingPart) => {
    const parts = dayState.value.timerParts;
    if (!parts) return;
    // A day without a meeting needs at least one part to time.
    if (!isMeetingDay(selectedDate.value) && parts.length <= 1) return;

    dayState.value.timerParts = parts.filter((part) => part.id !== partId);

    if (currentPart.value === partId) {
      currentPart.value =
        dayState.value.timerParts[0]?.id ??
        meetingPartsOptions.value[0]?.value ??
        currentPart.value;
    }
  };

  // --- Durations (per day) ----------------------------------------------------

  /**
   * The part whose length a listed part has: in the circuit overseer's
   * week, the Watchtower Study listed is the shortened one (see
   * getMeetingPartSequence), 30 minutes rather than an hour.
   */
  const getDurationPart = (part: MeetingPart): MeetingPart =>
    part === 'wt' && isCoWeek(selectedDate.value) ? 'abbreviated-wt' : part;

  /**
   * The lengths the workbook gives the day's parts, once it was read. In a
   * section that has its number of parts, the parts beyond it get 0.
   */
  const getProgramDurations = () => {
    const durations: Partial<Record<BuiltInMeetingPart, number>> = {};
    const programCounts = getProgramPartCounts(dayState.value.program);
    if (!programCounts) return durations;
    const counts = getPartCounts();
    if (counts.ayfm === programCounts.ayfm) {
      Object.assign(durations, distributeSectionMinutes('ayfm', 1, 0));
    }
    if (counts.lac === programCounts.lac) {
      Object.assign(durations, distributeSectionMinutes('lac', 1, 0));
    }
    for (const { part } of dayState.value.program?.parts ?? []) {
      const programPart = getProgramPart(dayState.value, part);
      if (programPart) durations[part] = programPart.minutes;
    }
    return durations;
  };

  /** The minutes the workbook gives a section's parts, if they're its own. */
  const getProgramSectionMinutes = (prefix: 'ayfm' | 'lac') => {
    const parts = (dayState.value.program?.parts ?? []).filter(
      ({ part }) =>
        part.startsWith(`${prefix}-`) && getProgramPart(dayState.value, part),
    );
    if (!parts.length) return undefined;
    return parts.reduce((total, { minutes }) => total + minutes, 0);
  };

  /**
   * Every part's planned length in minutes: the defaults, the workbook's own
   * lengths over them, then the day's own changes, and the custom parts'
   * lengths. 0 means the part is skipped (no planned length).
   */
  const partDurations = computed<Record<MeetingPart, number>>(() => {
    const durations: Record<MeetingPart, number> = {
      ...defaultPartDurations,
      ...getProgramDurations(),
    };
    for (const [part, minutes] of Object.entries(
      dayState.value.timerPartDurations ?? {},
    )) {
      if (typeof minutes === 'number') {
        durations[part as MeetingPart] = minutes;
      }
    }
    for (const part of customTimerParts.value) {
      durations[part.id] = normalizePartDuration(part.duration);
    }
    durations.wt = durations[getDurationPart('wt')] ?? durations.wt;
    return durations;
  });

  const setPartDuration = (part: MeetingPart, duration: number) => {
    // Counsel always takes its minute: the schedule is worked out with it.
    if (isCounselPart(part)) return;
    const minutes = normalizePartDuration(duration);
    if (isCustomPart(part)) {
      updateCustomTimerPart(part, { duration: minutes });
      return;
    }
    dayState.value.timerPartDurations = {
      ...dayState.value.timerPartDurations,
      [getDurationPart(part)]: minutes,
    };
    refreshCountdownTarget();
  };

  const adjustPartDuration = (part: MeetingPart, delta: number) => {
    setPartDuration(part, (partDurations.value[part] ?? 0) + delta);
  };

  const getPartDurationSeconds = (part: MeetingPart) =>
    (partDurations.value[part] ?? 0) * 60;

  // --- Timings (per day) ------------------------------------------------------

  const partTimings = computed<
    Partial<Record<MeetingPart, MeetingPartTimings>>
  >(() => dayState.value.timerPartTimings ?? {});

  // The day the running part belongs to: when the user moves to another day
  // while a part is running, its end time still goes on the day it started.
  let runningDayState: null | TimerDayState = null;

  const setPartTiming = (
    part: MeetingPart,
    changes: Partial<MeetingPartTimings>,
    target: TimerDayState = dayState.value,
  ) => {
    const current = target.timerPartTimings?.[part] ?? {
      endTime: null,
      startTime: null,
    };
    target.timerPartTimings = {
      ...target.timerPartTimings,
      [part]: { ...current, ...changes },
    };
  };

  const resetPartTiming = (part: MeetingPart) => {
    if (!dayState.value.timerPartTimings) return;
    dayState.value.timerPartTimings = Object.fromEntries(
      Object.entries(dayState.value.timerPartTimings).filter(
        ([key]) => key !== part,
      ),
    );
  };

  const resetAllPartTimings = () => {
    dayState.value.timerPartTimings = {};
  };

  const hasAnyPartTimings = computed(() =>
    Object.values(partTimings.value).some(
      (timing) => !!timing?.startTime || !!timing?.endTime,
    ),
  );

  // --- The list of parts ------------------------------------------------------

  const getTimeString = (timestamp: null | number, seconds = false): string => {
    if (!timestamp) return '';
    const options: Intl.DateTimeFormatOptions = {
      hour: '2-digit',
      hour12: currentSettings.value?.timerHourFormat === '12h',
      minute: '2-digit',
      second: seconds ? '2-digit' : undefined,
    };
    try {
      return new Date(timestamp).toLocaleTimeString(
        i18n.global.locale.value,
        options,
      );
    } catch {
      try {
        return new Date(timestamp).toLocaleTimeString([], options);
      } catch {
        return '';
      }
    }
  };

  const customPartOptions = computed<MeetingPartOption[]>(() =>
    customTimerParts.value.map((part) => ({
      label: `${part.label} (${normalizePartDuration(part.duration)} min.)`,
      name: part.label,
      section: 'custom-timer-parts',
      value: part.id,
    })),
  );

  const weekendPartOptions = (date: Date): MeetingPartOption[] => {
    const options: MeetingPartOption[] = [
      {
        icon: getJwIconFromKeyword('public-talk'),
        label: t('public-talk'),
        section: 'pt',
        value: 'public-talk',
      },
      {
        icon: getJwIconFromKeyword('wt'),
        label: t('wt'),
        section: 'wt',
        value: 'wt',
      },
    ];

    if (isCoWeek(date)) {
      options.push({
        icon: getJwIconFromKeyword('co-final-talk'),
        label: t('co-final-talk'),
        section: 'co',
        value: 'co-final-talk',
      });
    }

    return options;
  };

  /**
   * With the timerSeparateCounsel setting, the minute of counsel after a
   * student part (one that isn't skipped) is listed and timed on its own.
   */
  const pushCounselOption = (
    options: MeetingPartOption[],
    part: StudentMeetingPart,
    section: MeetingPartOption['section'],
  ) => {
    if (!separateCounsel.value) return;
    if (!hasCounselAfterPart(part, partDurations.value[part] ?? 0)) return;
    options.push({ label: t('counsel'), section, value: getCounselPart(part) });
  };

  /** A part named as in the workbook, if it was read: "4. Following Up". */
  const nameFromProgram = (option: MeetingPartOption): MeetingPartOption => {
    const title = getProgramPart(dayState.value, option.value)?.title;
    if (!title) return option;
    const minutes = partDurations.value[option.value] ?? 0;
    return { ...option, label: `${title} (${minutes} min.)`, name: title };
  };

  const midweekPartOptions = (date: Date): MeetingPartOption[] => {
    const isCo = isCoWeek(date);
    const options: MeetingPartOption[] = [
      {
        icon: getJwIconFromKeyword('introduction'),
        label: t('introduction'),
        value: 'introduction',
      },
      {
        icon: getJwIconFromKeyword('treasures'),
        label: t('treasures-talk'),
        section: 'tgw',
        value: 'treasures',
      },
      {
        icon: getJwIconFromKeyword('gems'),
        label: t('gems'),
        section: 'tgw',
        value: 'gems',
      },
      {
        icon: getJwIconFromKeyword('bible-reading'),
        label: t('bible-reading'),
        section: 'tgw',
        value: 'bible-reading',
      },
    ];
    pushCounselOption(options, 'bible-reading', 'tgw');

    const ayfmWarning = getSectionDurationWarning(
      'ayfm',
      ayfmPartsCount.value,
      partDurations.value,
      getProgramSectionMinutes('ayfm'),
    );
    for (let i = 1; i <= ayfmPartsCount.value; i++) {
      const part = `ayfm-${i}` as StudentMeetingPart;
      options.push({
        icon: getJwIconFromKeyword('ayfm-part'),
        label: t('ayfm-part', {
          duration: partDurations.value[part] ?? 0,
          part: i,
        }),
        name: t('ayfm-part-name', { part: i }),
        section: 'ayfm',
        value: part,
        warning: ayfmWarning,
      });
      pushCounselOption(options, part, 'ayfm');
    }

    const lacWarning = getSectionDurationWarning(
      'lac',
      lacPartsCount.value,
      partDurations.value,
      getProgramSectionMinutes('lac'),
    );
    for (let i = 1; i <= lacPartsCount.value; i++) {
      const part = `lac-${i}` as MeetingPart;
      options.push({
        icon: getJwIconFromKeyword('lac-part'),
        label: t('lac-part', {
          duration: partDurations.value[part] ?? 0,
          part: i,
        }),
        name:
          lacPartsCount.value === 1
            ? t('lac')
            : t('lac-part-name', { part: i }),
        section: 'lac',
        value: part,
        warning: lacWarning,
      });
    }

    if (isCo) {
      options.push({
        icon: getJwIconFromKeyword('co-service-talk'),
        label: t('co-service-talk'),
        section: 'co',
        value: 'co-service-talk',
      });
    } else {
      options.push({
        icon: getJwIconFromKeyword('cbs'),
        label: t('cbs'),
        section: 'lac',
        value: 'cbs',
      });
    }
    options.push({
      icon: getJwIconFromKeyword('concluding-comments'),
      label: t('concluding-comments'),
      value: 'concluding-comments',
    });
    return options.map((option) => nameFromProgram(option));
  };

  const meetingPartsOptions = computed<MeetingPartOption[]>(() => {
    const date = selectedDate.value;
    if (date && isWeMeetingDay(date)) {
      return [...weekendPartOptions(date), ...customPartOptions.value];
    }
    if (date && isMwMeetingDay(date)) {
      return [...midweekPartOptions(date), ...customPartOptions.value];
    }
    // No meeting: only the custom parts, which need no section header.
    return customPartOptions.value.map((option) => ({
      label: option.label,
      name: option.name,
      value: option.value,
    }));
  });

  const currentPartOption = computed(() =>
    meetingPartsOptions.value.find(
      (option) => option.value === currentPart.value,
    ),
  );

  const currentPartLabel = computed(() => currentPartOption.value?.label ?? '');

  const notStarted = (option: MeetingPartOption) =>
    !partTimings.value[option.value]?.startTime;

  /**
   * The part to time next: the first one after the current part that hasn't
   * been started, else the first unstarted part anywhere in the list.
   */
  const nextPart = computed<MeetingPartOption | null>(() => {
    const options = meetingPartsOptions.value;
    const currentIndex = options.findIndex(
      (option) => option.value === currentPart.value,
    );
    return (
      options.slice(currentIndex + 1).find((option) => notStarted(option)) ??
      options.find((option) => notStarted(option)) ??
      null
    );
  });

  // --- Countdown targets ------------------------------------------------------

  const getWeekendCountdownTarget = (date: Date) => {
    if (currentPart.value !== 'wt') {
      return getPartDurationSeconds(currentPart.value);
    }

    const wtPart = isCoWeek(date) ? 'abbreviated-wt' : 'wt';
    const wtMaxDuration = getPartDurationSeconds(wtPart);
    return getTimedEndCountdownTarget(
      date,
      currentSettings.value?.weStartTime,
      wtCustomEndTime.value,
      wtAdaptiveDefaultEndTime.value,
      wtMaxDuration,
      !!currentSettings.value?.timerShortenLateStudies,
    );
  };

  const getMidweekCountdownTarget = (date: Date) => {
    if (currentPart.value !== 'cbs') {
      return getPartDurationSeconds(currentPart.value);
    }

    const cbsMaxDuration = getPartDurationSeconds('cbs');
    return getTimedEndCountdownTarget(
      date,
      currentSettings.value?.mwStartTime,
      cbsCustomEndTime.value,
      cbsAdaptiveDefaultEndTime.value,
      cbsMaxDuration,
      !!currentSettings.value?.timerShortenLateStudies,
    );
  };

  const calculateCountdownTarget = () => {
    const date = selectedDate.value;
    if (!date || timerMode.value === 'countup') return 0;
    if (isWeMeetingDay(date)) return getWeekendCountdownTarget(date);
    if (isMwMeetingDay(date)) return getMidweekCountdownTarget(date);
    return getPartDurationSeconds(currentPart.value);
  };

  // --- Running the timer ------------------------------------------------------

  /**
   * Starts timing the current part. `startedAt` is when the user asked for
   * it, which is earlier than now when M³ first asked for the part counts.
   *
   * The time that went by is measured with the computer's clock, so it never
   * jumps when M³ learns that clock is off. The times kept for the part are
   * times of day, compared with the meeting's schedule: the correct ones.
   */
  const startTimer = (startedAt = Date.now()) => {
    if (!isMeetingDay(selectedDate.value)) {
      ensureNonMeetingTimerParts();
      const firstCustomPart = customTimerParts.value[0];
      if (!isCustomPart(currentPart.value) && firstCustomPart) {
        currentPart.value = firstCustomPart.id;
      }
    }

    if (timerMode.value === 'countdown') {
      countdownTarget.value = calculateCountdownTarget();
    }

    timerRunning.value = true;
    timerPaused.value = false;
    const startTime = startedAt - elapsedSeconds.value * 1000;
    timerStartTime.value = startTime;
    timerPausedTime.value = null;
    elapsedSeconds.value = computeElapsedSeconds(Date.now(), startTime);

    // Log the start time for the current part
    runningDayState = dayState.value;
    setPartTiming(currentPart.value, { startTime: toCorrectTime(startedAt) });

    resumeInterval();
    updateTimerWindow();
  };

  /** Times a part: stops the running one first, if any. */
  const startPart = (part: MeetingPart, startedAt = Date.now()) => {
    if (timerRunning.value) stopTimer();
    currentPart.value = part;
    startTimer(startedAt);
  };

  // --- Asking for the part counts -----------------------------------------------

  /**
   * A part the user asked to start on a midweek meeting day whose number of
   * parts isn't known yet, and when they asked: DialogTimerPartCounts asks
   * for the counts first, then the part is timed from that click.
   */
  const pendingPartStart = ref<null | {
    part: MeetingPart;
    requestedAt: number;
  }>(null);

  const needsPartCounts = () =>
    isMwMeetingDay(selectedDate.value) && !getDayPartCounts(dayState.value);

  /**
   * Times a part (stopping the running one first, if any), once the day's
   * part counts are known.
   */
  const selectPart = (part: MeetingPart) => {
    if (needsPartCounts()) {
      pendingPartStart.value = { part, requestedAt: Date.now() };
      return;
    }
    startPart(part);
  };

  /**
   * Keeps the day's part counts, then starts the part that was waiting for
   * them. Only a section whose count changed has its minutes shared out
   * again, so durations changed by hand beforehand stay as they are.
   */
  const confirmPartCounts = (counts: TimerPartCounts) => {
    const current = getPartCounts();
    dayState.value.timerPartCounts = { ...current };
    if (counts.ayfm !== current.ayfm) setPartCount('ayfm', counts.ayfm);
    if (counts.lac !== current.lac) setPartCount('lac', counts.lac);

    const pending = pendingPartStart.value;
    pendingPartStart.value = null;
    if (!pending) return;
    // Fewer parts can take the chosen one out of the list (AYFM 3 of 2).
    const stillListed = meetingPartsOptions.value.some(
      (option) => option.value === pending.part,
    );
    if (stillListed) startPart(pending.part, pending.requestedAt);
  };

  const cancelPendingPartStart = () => {
    pendingPartStart.value = null;
  };

  const startNextPart = () => {
    const part = nextPart.value;
    if (!part) return;
    selectPart(part.value);
  };

  const pauseTimer = () => {
    timerPaused.value = true;
    timerPausedTime.value = Date.now();
    pauseInterval();
    updateTimerWindow();
  };

  const refreshCountdownTarget = () => {
    if (timerMode.value !== 'countdown') return;

    countdownTarget.value = calculateCountdownTarget();
    updateTimerWindow();
  };

  const resumeTimer = () => {
    const pauseDuration = computePauseDuration(
      Date.now(),
      timerPausedTime.value ?? 0,
    );
    if (timerStartTime.value !== null) {
      timerStartTime.value += pauseDuration;
    }
    timerPaused.value = false;
    timerPausedTime.value = null;
    resumeInterval();
    updateTimerWindow();
  };

  const stopTimer = () => {
    pauseInterval();
    timerRunning.value = false;
    timerPaused.value = false;
    elapsedSeconds.value = 0;
    timerStartTime.value = null;
    timerPausedTime.value = null;
    countdownTarget.value = 0;

    // Log the end time for the current part
    setPartTiming(
      currentPart.value,
      { endTime: correctNow() },
      runningDayState ?? dayState.value,
    );
    runningDayState = null;

    updateTimerWindow();
  };

  const togglePause = () => {
    if (!timerRunning.value) return;
    if (timerPaused.value) {
      resumeTimer();
    } else {
      pauseTimer();
    }
  };

  const formattedTime = computed(() => {
    const isCountup = timerMode.value === 'countup';
    let isOvertime: boolean;
    let totalSeconds: number;

    if (isCountup) {
      // 0 means no limit defined
      const partMaxSeconds = getPartDurationSeconds(currentPart.value);
      isOvertime = partMaxSeconds > 0 && elapsedSeconds.value > partMaxSeconds;

      if (isOvertime && currentSettings.value?.timerOvertimeShowAmountOnly) {
        totalSeconds = elapsedSeconds.value - partMaxSeconds;
      } else {
        totalSeconds = elapsedSeconds.value;
      }
    } else {
      const remaining = countdownTarget.value - elapsedSeconds.value;
      isOvertime = remaining < 0;
      totalSeconds = Math.abs(remaining);
    }

    const sign = isOvertime ? '-' : '';
    return `${sign}${formatMinutesSeconds(totalSeconds)}`;
  });

  const getDuration = (
    timings: MeetingPartTimings | null | undefined,
    duration?: number,
  ): string => {
    if (timings?.startTime && timings?.endTime) {
      return formatMinutesSeconds((timings.endTime - timings.startTime) / 1000);
    }
    if (duration) {
      // If no actual start/end time, use the planned duration
      return formatMinutesSeconds(duration * 60);
    }
    return '';
  };

  // Timer logic
  const { pause: pauseInterval, resume: resumeInterval } = useIntervalFn(
    () => {
      if (timerRunning.value && !timerPaused.value) {
        const now = Date.now();
        const startTime = timerStartTime.value;
        if (startTime) {
          elapsedSeconds.value = computeElapsedSeconds(now, startTime);
          updateTimerWindow(); // Update the timer window with new time
        }
      }
    },
    500,
    { immediate: false },
  );

  // Broadcast channel for timer data
  const { post: postTimerData } = useBroadcastChannel<TimerData, TimerData>({
    name: 'timer-display-data',
  });

  const safePostTimerData = (timerData: TimerData) => {
    try {
      postTimerData(timerData);
    } catch (error) {
      errorCatcher(error, {
        contexts: { fn: { name: 'postTimerData' } },
      });
    }
  };

  // The media item playing, whichever day it's on (as the media window gets
  // its trim), for the remote view's media mirror: its title, trim and
  // repeat, never its note (see toPlayingItem).
  const playingMediaItem = (): MediaItem | undefined => {
    const uniqueId = currentState.mediaPlaying.uniqueId;
    if (!uniqueId) return undefined;
    const days =
      useJwStore().lookupPeriod[currentState.currentCongregation] ?? [];
    return days
      .flatMap((day) => day.mediaSections ?? [])
      .flatMap((section) => section.items ?? [])
      .flatMap((item) => [item, ...(item.children ?? [])])
      .find((item) => item.uniqueId === uniqueId);
  };

  // The remote view only gets what it needs (see createRemoteViewGate).
  const remoteViewGate = createRemoteViewGate();

  const getTimerData = (): TimerData => {
    const handAlert = useHandAlertStore();
    return {
      aheadBehindMinutes: aheadBehindMinutes.value,
      handAlertActive: handAlert.active,
      handAlertNames: [...handAlert.raisedHands],
      locale: i18n.global.locale.value,
      mode: timerMode.value,
      mwDay: currentSettings.value?.mwDay,
      mwStartTime: currentSettings.value?.mwStartTime,
      paused: timerPaused.value,
      running: timerRunning.value,
      time: timerRunning.value ? formattedTime.value : '',
      timerBackgroundColor: currentSettings.value?.timerBackgroundColor,
      timerClockShowAmPm: currentSettings.value?.timerClockShowAmPm,
      timerClockShowSeconds: currentSettings.value?.timerClockShowSeconds,
      timerClockSmallSeconds: currentSettings.value?.timerClockSmallSeconds,
      timerCountdownDisplay: currentSettings.value?.timerCountdownDisplay,
      timerCountdownTargetSeconds: countdownTarget.value,
      timerCountdownWarningIndicator:
        currentSettings.value?.timerCountdownWarningIndicator,
      timerCurrentPartLabel: timerRunning.value ? currentPartLabel.value : '',
      timerElapsedSeconds: elapsedSeconds.value,
      timerEnableMeetingCountdown:
        currentSettings.value?.timerEnableMeetingCountdown,
      timerHourFormat: currentSettings.value?.timerHourFormat,
      timerMeetingCountdownMinutes:
        currentSettings.value?.timerMeetingCountdownMinutes,
      timerOvertimeAnimation: currentSettings.value?.timerOvertimeAnimation,
      timerOvertimeBackgroundColor:
        currentSettings.value?.timerOvertimeBackgroundColor,
      timerOvertimeIndicator: currentSettings.value?.timerOvertimeIndicator,
      timerOvertimeShowAmountOnly:
        currentSettings.value?.timerOvertimeShowAmountOnly,
      timerOvertimeTextColor: currentSettings.value?.timerOvertimeTextColor,
      timerPartTargetSeconds: getPartDurationSeconds(currentPart.value),
      timerTextColor: currentSettings.value?.timerTextColor,
      timerTextSize: currentSettings.value?.timerTextSize,
      timerTimeOfDayDisplay: currentSettings.value?.timerTimeOfDayDisplay,
      weDay: currentSettings.value?.weDay,
      weStartTime: currentSettings.value?.weStartTime,
    };
  };

  // The remote view gets what it shows (the timer only when it shows it,
  // the countdown and Zoom's hands either way, the media when it shows it),
  // and only when the page needs it. Forced, it's sent anyway, for a page
  // that has nothing yet (the remote view just started).
  const sendRemoteView = (timerData: TimerData, force = false) => {
    if (!isRemoteViewOn(currentSettings.value)) return;
    try {
      const data = toRemoteViewData(
        timerData,
        currentSettings.value,
        remoteViewShowsMedia(currentSettings.value)
          ? toRemoteViewMedia(
              currentState.mediaPlaying,
              toPlayingItem(playingMediaItem()),
            )
          : null,
      );
      const update = remoteViewGate(data, Date.now(), force);
      if (update) globalThis.electronApi.remoteViewUpdate(update);
    } catch (error) {
      errorCatcher(error, {
        contexts: { fn: { name: 'remoteViewUpdate' } },
      });
    }
  };

  /** Brings the remote view up to date (when it needs it). */
  const updateRemoteView = (force = false) => {
    sendRemoteView(getTimerData(), force);
  };

  const updateTimerWindow = () => {
    // Send timer data to the timer window via broadcast channel
    const timerData = getTimerData();
    safePostTimerData(timerData);
    sendRemoteView(timerData);
  };

  const { toggleTimerWindow } = globalThis.electronApi;

  const handleTimerWindowVisibility = (visible: boolean) => {
    toggleTimerWindow(visible);
    currentState.setTimerWindowVisible(visible);
    if (visible) {
      // Broadcast the actual current state rather than a hardcoded idle
      // snapshot - showing/hiding the timer window while a timer is already
      // running previously flashed the plain clock for one tick before the
      // next 500ms update self-corrected it.
      updateTimerWindow();
    }
  };

  // --- Planned start times and ahead/behind --------------------------------------

  const sequence = computed(() => getMeetingPartSequence(selectedDate.value));

  const meetingStartTime = computed(() => {
    const date = selectedDate.value;
    if (!date || (!isWeMeetingDay(date) && !isMwMeetingDay(date))) return null;
    const startTimeStr = isMwMeetingDay(date)
      ? currentSettings.value?.mwStartTime
      : currentSettings.value?.weStartTime;
    if (!startTimeStr) return null;
    const parts = startTimeStr.split(':');
    const hour = Number(parts[0]);
    const min = Number(parts[1]);
    const start = new Date(date);
    start.setHours(hour, min, 0, 0);
    return start;
  });

  const getCustomPartOffsetMinutes = (
    parts: CustomTimerPart[],
    startIndex: number,
    endIndex: number,
  ) => {
    let offsetMinutes = 0;
    for (let i = startIndex; i < endIndex; i++) {
      offsetMinutes += normalizePartDuration(parts[i]?.duration);
    }
    return offsetMinutes;
  };

  /**
   * A custom part's planned start, worked out from the first custom part
   * that was actually started (there's no schedule to go by otherwise).
   */
  const getCustomPlannedStartTime = (part: MeetingPart) => {
    const parts = customTimerParts.value;
    const index = parts.findIndex((customPart) => customPart.id === part);
    if (index === -1) return null;

    const anchorIndex = parts.findIndex(
      (customPart) => partTimings.value[customPart.id]?.startTime,
    );
    const anchorPart = parts[anchorIndex];
    const anchorStartTime = anchorPart
      ? partTimings.value[anchorPart.id]?.startTime
      : null;
    if (!anchorPart || !anchorStartTime) return null;

    const offsetStart = Math.min(index, anchorIndex);
    const offsetEnd = Math.max(index, anchorIndex);
    const offsetMinutes = getCustomPartOffsetMinutes(
      parts,
      offsetStart,
      offsetEnd,
    );

    if (index >= anchorIndex) {
      return anchorStartTime + offsetMinutes * 60 * 1000;
    }
    return anchorStartTime - offsetMinutes * 60 * 1000;
  };

  // Get planned start time for a meeting part
  const getPlannedStartTime = (part: MeetingPart): null | number => {
    if (isCustomPart(part)) return getCustomPlannedStartTime(part);
    if (isCounselPart(part)) return getCounselPlannedStartTime(part);

    const meetingStart = meetingStartTime.value?.getTime();
    if (!meetingStart) return null;

    const index = sequence.value.indexOf(part);
    if (index === -1) return null;

    const offsetMinutes = getMeetingPartOffsetMinutes(
      index,
      sequence.value,
      partDurations.value,
    );
    return meetingStart + offsetMinutes * 60 * 1000;
  };

  /** Counsel is planned right after the part it follows. */
  const getCounselPlannedStartTime = (
    part: CounselMeetingPart,
  ): null | number => {
    const counselledPart = getCounselledPart(part);
    const counselledStart = getPlannedStartTime(counselledPart);
    if (counselledStart === null) return null;
    return counselledStart + getPartDurationSeconds(counselledPart) * 1000;
  };

  /**
   * How far the meeting is behind (positive) or ahead of (negative) its
   * schedule, in minutes, judged by when the current part actually started.
   */
  const aheadBehindMinutes = computed<null | number>(() => {
    if (!currentSettings.value?.timerEnableMeetingAheadBehind) return null;

    const actualStartTime = partTimings.value[currentPart.value]?.startTime;
    if (!actualStartTime) return null;

    const plannedStartTime = getPlannedStartTime(currentPart.value);
    if (!plannedStartTime) return null;

    return (actualStartTime - plannedStartTime) / (1000 * 60);
  });

  const cbsAdaptiveDefaultEndTime = computed(() => {
    const startTime = getPlannedStartTime('cbs');
    if (!startTime) return '';
    return toHoursMinutes(startTime + getPartDurationSeconds('cbs') * 1000);
  });

  const wtAdaptiveDefaultEndTime = computed(() => {
    const date = selectedDate.value;
    const isCo = date ? isCoWeek(date) : false;
    const wtPart = isCo ? 'abbreviated-wt' : 'wt';
    const startTime = getPlannedStartTime(wtPart);
    if (!startTime) return '';
    return toHoursMinutes(startTime + getPartDurationSeconds(wtPart) * 1000);
  });

  const endTimeRule =
    (minOffsetMinutes: number, maxOffsetMinutes: number) => (val: string) => {
      const parts = val.split(':');
      const h = Number(parts[0]);
      const m = Number(parts[1]);
      const meetingStart = meetingStartTime.value?.getTime() || 0; // NOSONAR: NaN falls back too
      const endTime = new Date(meetingStart);
      endTime.setHours(h, m, 0, 0);
      const minTime = meetingStart + minOffsetMinutes * 60 * 1000;
      const maxTime = meetingStart + maxOffsetMinutes * 60 * 1000;
      return (
        (endTime.getTime() >= minTime && endTime.getTime() <= maxTime) ||
        t('time-must-be-between', {
          maxTime: toHoursMinutes(maxTime),
          minTime: toHoursMinutes(minTime),
        })
      );
    };

  const cbsEndTimeRules = [
    (val: string) => !!val || t('required'),
    endTimeRule(68, 97),
  ];
  const wtEndTimeRules = [
    (val: string) => !!val || t('required'),
    endTimeRule(36, 100),
  ];

  // --- Keeping up with the selected day ------------------------------------------

  // A new day means a new list of parts: a running timer belongs to the
  // previous day, so it's stopped (its end time recorded on that day).
  watch(selectedDate, (date, previousDate) => {
    if (date?.getTime() === previousDate?.getTime()) return;
    cancelPendingPartStart();
    if (timerRunning.value) stopTimer();
  });

  watchImmediate(selectedDateObject, () => {
    ensureNonMeetingTimerParts();
    cbsCustomEndTime.value = cbsAdaptiveDefaultEndTime.value;
    wtCustomEndTime.value = wtAdaptiveDefaultEndTime.value;

    const options = meetingPartsOptions.value;
    const stillListed = options.some(
      (option) => option.value === currentPart.value,
    );
    if (!stillListed && options[0]) {
      currentPart.value = options[0].value;
    }
  });

  watch(timerMode, () => {
    if (timerRunning.value) stopTimer();
  });

  // Turning separate counsel off takes the counsel out of the list: counsel
  // being timed is stopped, and the timer goes back to the part before it.
  watch(separateCounsel, (separate) => {
    const part = currentPart.value;
    if (separate || !isCounselPart(part)) return;
    if (timerRunning.value) stopTimer();
    currentPart.value = getCounselledPart(part);
  });

  return {
    addCustomTimerPart,
    adjustPartDuration,
    aheadBehindMinutes,
    ayfmPartsCount,
    cancelPendingPartStart,
    cbsCustomEndTime,
    cbsEndTimeRules,
    confirmPartCounts,
    currentPart,
    currentPartLabel,
    currentPartOption,
    customTimerParts,
    elapsedSeconds,
    formattedTime,
    getDuration,
    getPlannedStartTime,
    getTimeString,
    handleTimerWindowVisibility,
    hasAnyPartTimings,
    lacPartsCount,
    meetingPartsOptions,
    moveCustomTimerPart,
    nextPart,
    partDurations,
    partTimings,
    pauseTimer,
    pendingPartStart,
    refreshCountdownTarget,
    removeCustomTimerPart,
    resetAllPartTimings,
    resetPartTiming,
    resumeTimer,
    selectPart,
    setPartDuration,
    startNextPart,
    startTimer,
    stopTimer,
    timerMode,
    timerPaused,
    timerPausedTime,
    timerRunning,
    timerStartTime,
    togglePause,
    updateCustomTimerPart,
    updateRemoteView,
    updateTimerWindow,
    wtCustomEndTime,
    wtEndTimeRules,
  };
};

export type Timer = ReturnType<typeof createTimer>;

let timer: null | Timer = null;

/**
 * The meeting timer, shared by everything that shows or drives it (the
 * action island popup and its hover controls, the docked panel): one timer,
 * created on first use and kept for the life of the main window, so a part
 * started from one place can be paused or stopped from another.
 */
const useTimer = (): Timer => {
  if (!timer) {
    const scope = effectScope(true);
    timer = scope.run(createTimer) ?? null;
    if (!timer) throw new Error('The meeting timer could not be created');
  }
  return timer;
};

/** Test-only: forgets the shared timer so the next useTimer() starts afresh. */
export const __resetTimerForTests = () => {
  timer = null;
};

export default useTimer;
