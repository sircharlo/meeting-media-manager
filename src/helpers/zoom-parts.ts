import type {
  DateInfo,
  MediaItem,
  MediaSectionIdentifier,
  MeetingPart,
  TimerPartCounts,
  ZoomPartChoice,
} from 'src/types';

import { isCoWeek, isMwMeetingDay, isWeMeetingDay } from 'src/helpers/date';
import {
  defaultPartCounts,
  MAX_AYFM_PARTS,
  MAX_LAC_PARTS,
} from 'src/helpers/meeting-parts';
import {
  getDayPartCounts,
  getMediaProgramPart,
  getProgramPart,
} from 'src/helpers/meeting-program';

// The meeting parts presented from Zoom. During one, the media display is
// hidden, so the TV shows Zoom's window and the presenter in it. Each part has
// a button for that in its header in the media list, or in its section's when
// the part is the whole section. The parts the user picks ahead of time (in
// the Zoom display setup, or from the media list's menu) are kept on the day
// (DateInfo.zoomParts). What's on the TV now is in zoom-on-tv.ts.

/** What M³ knows of a day's parts: its workbook and the timer's counts. */
export type ZoomPartDay = Pick<DateInfo, 'program' | 'timerPartCounts'>;

/** A part the user can pick, as the Zoom display setup lists it. */
export interface ZoomPartOption {
  /** Not in the day's program for sure (its number of parts isn't known). */
  maybe?: boolean;
  /** Its length: the workbook's, or the one it always has. */
  minutes?: number;
  part: string;
  /** Its media section. */
  section: MediaSectionIdentifier;
  /** A part a student gives (the Bible reading, Apply Yourself parts). */
  student?: boolean;
}

// Parts that have their media section to themselves: their button is in its
// header.
const PARTS_WITH_OWN_SECTION = new Set([
  'co-final-talk',
  'co-service-talk',
  'public-talk',
  'wt',
]);

/** Prefix of the ids of the parts the user adds in the Zoom display setup. */
export const CUSTOM_ZOOM_PART_PREFIX = 'zoom-part-';

// ---------------------------------------------------------------------------
// The parts
// ---------------------------------------------------------------------------

/** What the workbook says of a part, if it was read and has it. */
const getWorkbookPart = (day: undefined | ZoomPartDay, part: string) =>
  getProgramPart(day, part as MeetingPart);

/**
 * The parts of a meeting that can be presented from Zoom, in program order.
 * @param meeting The midweek or the weekend meeting.
 * @param options.coWeek Whether it's the circuit overseer's week.
 * @param options.day The day: its workbook gives the number of parts and
 * their lengths, when it was read.
 */
export const getZoomPartOptions = (
  meeting: 'mw' | 'we',
  { coWeek = false, day }: { coWeek?: boolean; day?: ZoomPartDay },
): ZoomPartOption[] => {
  if (meeting === 'we') {
    const options: ZoomPartOption[] = [
      { minutes: 30, part: 'public-talk', section: 'pt' },
      { minutes: coWeek ? 30 : 60, part: 'wt', section: 'wt' },
    ];
    if (coWeek) {
      options.push({
        minutes: 30,
        part: 'co-final-talk',
        section: 'circuit-overseer',
      });
    }
    return options;
  }

  const counts = getDayPartCounts(day);
  const ayfmCount = Math.min(
    counts?.ayfm ?? defaultPartCounts.ayfm,
    MAX_AYFM_PARTS,
  );
  const lacCount = Math.min(
    counts?.lac ?? defaultPartCounts.lac,
    MAX_LAC_PARTS,
  );
  const options: ZoomPartOption[] = [
    { minutes: 10, part: 'treasures', section: 'tgw' },
    { minutes: 10, part: 'gems', section: 'tgw' },
    { minutes: 4, part: 'bible-reading', section: 'tgw', student: true },
  ];
  // The lengths of the Apply Yourself and Living as Christians parts change
  // from week to week: only the workbook gives them (below).
  for (let i = 1; i <= ayfmCount; i++) {
    options.push({ part: `ayfm-${i}`, section: 'ayfm', student: true });
  }
  // Without the day's count, one more student part, in case there is one.
  if (!counts && ayfmCount < MAX_AYFM_PARTS) {
    options.push({
      maybe: true,
      part: `ayfm-${ayfmCount + 1}`,
      section: 'ayfm',
      student: true,
    });
  }
  for (let i = 1; i <= lacCount; i++) {
    options.push({ part: `lac-${i}`, section: 'lac' });
  }
  options.push(
    coWeek
      ? { minutes: 30, part: 'co-service-talk', section: 'circuit-overseer' }
      : { minutes: 30, part: 'cbs', section: 'lac' },
  );
  return options.map((option) => {
    const minutes = getWorkbookPart(day, option.part)?.minutes;
    return minutes ? { ...option, minutes } : option;
  });
};

// The Treasures parts' numbers in the midweek program.
const TREASURES_NUMBERS: Record<string, number> = {
  'bible-reading': 3,
  gems: 2,
  treasures: 1,
};

const SECTION_PART = /^(ayfm|lac)-(\d+)$/;

/**
 * A part's number in the midweek program, as the workbook numbers it: always
 * for the Treasures parts (1 to 3) and the student parts (from 4), but for
 * the Living as Christians parts and the study only with the day's part
 * counts, since they come after however many student parts there are. None
 * for the other parts.
 * @param part The part.
 * @param counts The day's part counts, if known (set in the meeting timer).
 */
export const getZoomPartNumber = (
  part: string,
  counts?: TimerPartCounts,
): number | undefined => {
  const treasures = TREASURES_NUMBERS[part];
  if (treasures) return treasures;
  const [, section, index] = SECTION_PART.exec(part) ?? [];
  const treasuresCount = Object.keys(TREASURES_NUMBERS).length;
  if (section === 'ayfm') return treasuresCount + Number(index);
  if (!counts) return undefined;
  if (section === 'lac') return treasuresCount + counts.ayfm + Number(index);
  if (part === 'cbs') return treasuresCount + counts.ayfm + counts.lac + 1;
  return undefined;
};

/**
 * The i18n key and values naming a part, and its number in the program, if
 * it has one (see getZoomPartNumber).
 * @param part The part.
 * @param partName The name of a part of the user's own.
 * @param counts The day's part counts, if known.
 */
export const getZoomPartLabel = (
  part: string,
  partName?: string,
  counts?: TimerPartCounts,
): {
  key: string;
  name?: string;
  number?: number;
  values?: Record<string, number>;
} => {
  if (partName) return { key: '', name: partName };
  const number = getZoomPartNumber(part, counts);
  const [, section, index] = SECTION_PART.exec(part) ?? [];
  if (section === 'ayfm') return { key: 'zoom-part-student', number };
  if (section === 'lac') {
    // Numbered, it's named like the section ("7. Living as Christians").
    if (number) return { key: 'lac', number };
    return { key: 'lac-part-name', values: { part: Number(index) } };
  }
  if (part === 'treasures') return { key: 'treasures-talk', number };
  return { key: part, number };
};

/**
 * A part's name, as M³ shows it: its title in the workbook, or else its usual
 * name, with its number in the program, if it has one (see getZoomPartNumber).
 */
export const formatZoomPartName = (
  t: (key: string, values: Record<string, unknown>) => string,
  step: { part: string; partName?: string },
  day?: ZoomPartDay,
) => {
  const label = getZoomPartLabel(
    step.part,
    step.partName,
    getDayPartCounts(day),
  );
  if (label.name) return label.name;
  const title = getWorkbookPart(day, step.part)?.title;
  if (title) return title;
  const name = t(label.key, label.values ?? {});
  if (!label.number) return name;
  return t('zoom-part-numbered', { name, number: label.number });
};

/**
 * The parts picked, in program order: the meeting's parts first, in their
 * order, then the user's own, in the order of their sections.
 */
export const sortZoomPartChoices = (
  choices: ZoomPartChoice[],
  options: ZoomPartOption[],
) => {
  const sections = [...new Set(options.map((option) => option.section))];
  const parts = options.map((option) => option.part);
  const rank = (choice: ZoomPartChoice) => {
    const section = sections.indexOf(choice.section);
    const part = parts.indexOf(choice.part);
    return {
      part: part === -1 ? parts.length : part,
      section: section === -1 ? sections.length : section,
    };
  };
  return [...choices].sort((a, b) => {
    const rankA = rank(a);
    const rankB = rank(b);
    return rankA.section - rankB.section || rankA.part - rankB.part;
  });
};

const newId = () =>
  `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`; // NOSONAR: id of a list item, not a secret

/** A new id for a part of the user's own. */
export const newZoomCustomPartId = () => `${CUSTOM_ZOOM_PART_PREFIX}${newId()}`;

/** The parts to show picked at first: the day's, or else the public talk. */
export const getInitialZoomParts = (
  day: DateInfo | undefined,
  meeting: 'mw' | 'we',
  options: ZoomPartOption[],
): ZoomPartChoice[] => {
  if (day?.zoomParts?.length) {
    return sortZoomPartChoices(day.zoomParts, options);
  }
  return meeting === 'we' ? [{ part: 'public-talk', section: 'pt' }] : [];
};

// ---------------------------------------------------------------------------
// The parts of a day, in its media list
// ---------------------------------------------------------------------------

/** A part of a day that can be shown from Zoom. */
export interface ZoomPartEntry extends ZoomPartChoice {
  /** Its length, as set in the meeting timer or given by the workbook. */
  minutes?: number;
  /** Picked by the user as presented from Zoom. */
  picked: boolean;
  /** It has its media section to itself. */
  wholeSection: boolean;
}

/** The day's meeting, if it has one. */
export const getDayMeeting = (
  day: null | Pick<DateInfo, 'date'> | undefined,
): 'mw' | 'we' | null => {
  if (!day) return null;
  if (isMwMeetingDay(day.date)) return 'mw';
  return isWeMeetingDay(day.date) ? 'we' : null;
};

/**
 * A day's parts, in program order: the meeting's, and the user's own, which
 * come at the end of their section, before the Congregation Bible Study.
 */
export const getDayZoomParts = (
  day: DateInfo | null | undefined,
): ZoomPartEntry[] => {
  const meeting = getDayMeeting(day);
  if (!day || !meeting) return [];
  const picked = new Map(day.zoomParts?.map((part) => [part.part, part]));
  const entries = getZoomPartOptions(meeting, {
    coWeek: isCoWeek(day.date),
    day,
  })
    .filter(({ maybe, part }) => !maybe || picked.has(part))
    .map(({ minutes, part, section }): ZoomPartEntry => ({
      minutes: day.timerPartDurations?.[part as MeetingPart] ?? minutes,
      part,
      picked: picked.has(part),
      section,
      wholeSection: PARTS_WITH_OWN_SECTION.has(part),
    }));
  for (const choice of picked.values()) {
    if (entries.some(({ part }) => part === choice.part)) continue;
    // A part that isn't in the program anymore goes too.
    if (!choice.partName) continue;
    const last = entries.findLastIndex(
      ({ part, section }) => section === choice.section && part !== 'cbs',
    );
    const at = last === -1 ? entries.length : last + 1;
    entries.splice(at, 0, { ...choice, picked: true, wholeSection: false });
  }
  return entries;
};

/** Whether the workbook gave the day its parts, for all to be listed. */
export const hasWorkbookParts = (
  day: null | Pick<DateInfo, 'program'> | undefined,
) => !!day?.program?.parts?.length;

const isSongItem = (item: MediaItem | undefined) => item?.tag?.type === 'song';

/** Where a section's media ends: before the songs that close it. */
export const getContentEnd = (items: MediaItem[]) => {
  let end = items.length;
  while (end > 0 && isSongItem(items[end - 1])) end--;
  // Songs only: the first one opens the section.
  return end || Math.min(1, items.length); // NOSONAR: 0 means songs only
};

/** Where the headers of the parts without a band of media go in a section. */
export interface ZoomPartRows {
  /** Before an item, by its uniqueId. */
  before: Record<string, ZoomPartEntry[]>;
  /** After all the items. */
  end: ZoomPartEntry[];
}

/**
 * Places the headers of a section's parts that have no band of media: before
 * their media or that of the parts after them, or else at the end of the
 * section's media, before its closing songs.
 * @param day The day.
 * @param items The section's items, in order.
 * @param entries The section's parts, in program order.
 * @param rows Those that need a header of their own.
 */
export const placeZoomPartRows = (
  day: DateInfo | null | undefined,
  items: MediaItem[],
  entries: ZoomPartEntry[],
  rows: ZoomPartEntry[],
): ZoomPartRows => {
  const order = entries.map(({ part }) => part);
  const ranks = items.map((item) => {
    const part =
      getMediaProgramPart(day, item)?.part ?? (item.cbs ? 'cbs' : '');
    return order.indexOf(part);
  });
  const end = getContentEnd(items);
  const placed: ZoomPartRows = { before: {}, end: [] };
  for (const row of rows) {
    const rank = order.indexOf(row.part);
    const next = ranks.findIndex((itemRank) => itemRank >= rank);
    const item = items[next === -1 ? end : next];
    if (item) {
      placed.before[item.uniqueId] ??= [];
      placed.before[item.uniqueId]?.push(row);
    } else {
      placed.end.push(row);
    }
  }
  return placed;
};
