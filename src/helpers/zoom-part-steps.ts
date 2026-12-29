import type {
  DateInfo,
  MediaItem,
  MediaSectionIdentifier,
  MediaSectionWithConfig,
  MeetingPart,
  TimerPartCounts,
  ZoomPartStep,
} from 'src/types';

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
import { nextTick, reactive } from 'vue';

// The steps of the meeting parts presented from Zoom. For each part the user
// picks (in the Zoom display setup, or from the media list), M³ adds two
// steps to the day's media list: "Hide media display", which shows the TV
// Zoom's window and the presenter in it, and "Show media display", once the
// part is over. They're list items of type 'divider' with a `zoomStep`, so
// everything that skips dividers (selection, repeat, the keyboard's next and
// previous media, exports) skips them too. They can be moved anywhere, but a
// part's show step always stays after its hide step (keepZoomStepsInOrder).

/** A part picked, with what M³ needs to put its steps in the right place. */
export interface ZoomPartChoice {
  /**
   * The media the user said goes with the part: its steps go around them.
   * Empty when they said none does. Without an answer, see getPairPlace.
   */
  mediaIds?: string[];
  part: string;
  /** A part of the user's own: its name. */
  partName?: string;
  section: MediaSectionIdentifier;
}

/** What M³ knows of a day's parts: its workbook and the timer's counts. */
export type ZoomPartDay = Pick<DateInfo, 'program' | 'timerPartCounts'>;

/** A part the user can pick, as the Zoom display setup lists it. */
export interface ZoomPartOption {
  /** Not in the day's program for sure (its number of parts isn't known). */
  maybe?: boolean;
  /** Its length: the workbook's, or the one it always has. */
  minutes?: number;
  part: string;
  /** The media section its steps go in. */
  section: MediaSectionIdentifier;
  /** A part a student gives (the Bible reading, Apply Yourself parts). */
  student?: boolean;
}

export type ZoomStepItem = MediaItem & { zoomStep: ZoomPartStep };

// Parts that have their media section to themselves: their steps go around
// all of its media, without asking.
const PARTS_WITH_OWN_SECTION = new Set([
  'co-final-talk',
  'co-service-talk',
  'public-talk',
  'wt',
]);

/** Prefix of the ids of the parts the user adds in the Zoom display setup. */
export const CUSTOM_ZOOM_PART_PREFIX = 'zoom-part-';

export const isZoomStep = (item: MediaItem | undefined): item is ZoomStepItem =>
  !!item?.zoomStep;

const isSongItem = (item: MediaItem) => item.tag?.type === 'song';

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

/** How a part looks on its steps' tiles in the media list. */
export interface ZoomPartLook {
  /** Its mmm icon: the badge's, without the JW icon font. */
  icon: string;
  /** Its glyph's keyword in the JW icon font, as the timer's parts use. */
  jwKeyword?: string;
  /** Its number in the program, if it has one (see getZoomPartNumber). */
  number?: number;
  scene: ZoomPartScene;
}

/**
 * What a part's Hide step shows on its tile, as Zoom would show it on the
 * TV: a brother holding his open Bible (the Bible reading), two students side
 * by side, a brother giving a talk at a lectern, a brother on his own, or
 * anyone (a part of the user's own).
 */
export type ZoomPartScene = 'bible' | 'brother' | 'person' | 'speaker' | 'two';

const ZOOM_PART_LOOKS: Record<string, Omit<ZoomPartLook, 'number'>> = {
  'bible-reading': {
    icon: 'mmm-bible',
    jwKeyword: 'bible-reading',
    scene: 'bible',
  },
  cbs: { icon: 'mmm-bookshelf', jwKeyword: 'cbs', scene: 'brother' },
  'co-final-talk': {
    icon: 'mmm-lectern',
    jwKeyword: 'co-final-talk',
    scene: 'speaker',
  },
  'co-service-talk': {
    icon: 'mmm-lectern',
    jwKeyword: 'co-service-talk',
    scene: 'speaker',
  },
  gems: { icon: 'mmm-shimmer', jwKeyword: 'gems', scene: 'brother' },
  'public-talk': {
    icon: 'mmm-lectern',
    jwKeyword: 'public-talk',
    scene: 'speaker',
  },
  treasures: { icon: 'mmm-lectern', jwKeyword: 'treasures', scene: 'speaker' },
  wt: { icon: 'mmm-paragraph', jwKeyword: 'wt', scene: 'brother' },
};

const SECTION_PART_LOOKS: Record<string, Omit<ZoomPartLook, 'number'>> = {
  ayfm: { icon: 'mmm-groups', jwKeyword: 'ayfm-part', scene: 'two' },
  lac: { icon: 'mmm-microphone', jwKeyword: 'lac-part', scene: 'brother' },
};

/**
 * How a part looks on its steps' tiles (see MediaZoomStepTile.vue), with its
 * number in the program, as in its name (see getZoomPartLabel).
 */
export const getZoomPartLook = (
  part: string,
  counts?: TimerPartCounts,
): ZoomPartLook => {
  const [, section = ''] = SECTION_PART.exec(part) ?? [];
  const look = SECTION_PART_LOOKS[section] ??
    ZOOM_PART_LOOKS[part] ?? { icon: 'mmm-video-meeting', scene: 'person' };
  const number = getZoomPartNumber(part, counts);
  return number ? { ...look, number } : { ...look };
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

/**
 * How many parts its section has for a part's media, other than the study
 * (M³ knows its media): the meeting's parts M³ is sure of and the user's own
 * parts picked in it. With only one, its media are the part's.
 */
export const countZoomPartsInSection = (
  section: MediaSectionIdentifier,
  options: ZoomPartOption[],
  choices: ZoomPartChoice[],
) =>
  options.filter(
    (option) =>
      option.section === section && !option.maybe && option.part !== 'cbs',
  ).length +
  choices.filter(
    (choice) =>
      choice.section === section &&
      choice.part.startsWith(CUSTOM_ZOOM_PART_PREFIX),
  ).length;

/**
 * The parts to show picked at first: those that already have steps in the
 * day's media list, or else the weekend's public talk.
 */
export const getInitialZoomParts = (
  sections: MediaSectionWithConfig[] | undefined,
  meeting: 'mw' | 'we',
  options: ZoomPartOption[],
): ZoomPartChoice[] => {
  const byPart = new Map<string, ZoomPartChoice>();
  for (const { item, section } of listZoomSteps(sections)) {
    const { part, partName } = item.zoomStep;
    if (byPart.has(part)) continue;
    const choice = { part, section: section.config.uniqueId };
    byPart.set(part, partName ? { ...choice, partName } : choice);
  }
  if (byPart.size) return sortZoomPartChoices([...byPart.values()], options);
  return meeting === 'we' ? [{ part: 'public-talk', section: 'pt' }] : [];
};

// ---------------------------------------------------------------------------
// The steps in a day's media list
// ---------------------------------------------------------------------------

const newId = () =>
  `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`; // NOSONAR: id of a list item, not a secret

const newPairId = newId;

/** A new id for a part of the user's own. */
export const newZoomCustomPartId = () => `${CUSTOM_ZOOM_PART_PREFIX}${newId()}`;

/** A part's two steps: its hide step, then its show step. */
export const createZoomPartPair = (
  choice: Pick<ZoomPartChoice, 'part' | 'partName'>,
): [ZoomStepItem, ZoomStepItem] => {
  const pairId = newPairId();
  const step = (action: ZoomPartStep['action']): ZoomStepItem => ({
    source: 'additional',
    title: '',
    type: 'divider',
    uniqueId: `zoom-step-${pairId}-${action}`,
    zoomStep: {
      action,
      pairId,
      part: choice.part,
      ...(choice.partName ? { partName: choice.partName } : {}),
    },
  });
  return [step('hide'), step('show')];
};

interface StepPlace {
  index: number;
  item: ZoomStepItem;
  section: MediaSectionWithConfig;
}

/** Every step of these sections, in list order. */
export const listZoomSteps = (
  sections: MediaSectionWithConfig[] | undefined,
): StepPlace[] => {
  const steps: StepPlace[] = [];
  for (const section of sections ?? []) {
    (section.items ?? []).forEach((item, index) => {
      if (isZoomStep(item)) steps.push({ index, item, section });
    });
  }
  return steps;
};

/** The parts that have steps in these sections, each once. */
export const getZoomStepParts = (
  sections: MediaSectionWithConfig[] | undefined,
) => {
  const parts = new Map<string, ZoomPartStep>();
  for (const { item } of listZoomSteps(sections)) {
    if (!parts.has(item.zoomStep.part)) {
      parts.set(item.zoomStep.part, item.zoomStep);
    }
  }
  return parts;
};

const numericOrder = (item: MediaItem | undefined) =>
  typeof item?.sortOrderOriginal === 'number' ? item.sortOrderOriginal : 0;

/**
 * Gives each step a sort order between those of the items around it, so a
 * refresh of the meeting's media (which sorts each section by it) leaves it
 * where it is.
 */
export const fitZoomStepSortOrders = (items: MediaItem[] | undefined) => {
  if (!items) return;
  let start = 0;
  while (start < items.length) {
    if (!isZoomStep(items[start])) {
      start++;
      continue;
    }
    let end = start;
    while (end < items.length && isZoomStep(items[end])) end++;
    spreadSortOrders(items, start, end);
    start = end;
  }
};

/**
 * Spreads the sort orders of the steps from `start` to `end` (excluded)
 * evenly between those of the items around them.
 */
const spreadSortOrders = (items: MediaItem[], start: number, end: number) => {
  const hasAfter = end < items.length;
  const after = numericOrder(items[end]);
  let low = 0;
  if (start > 0) low = numericOrder(items[start - 1]);
  else if (hasAfter) low = after - 1;
  const high = hasAfter ? after : low + 1;
  const count = end - start;
  items.slice(start, end).forEach((item, k) => {
    item.sortOrderOriginal = low + ((k + 1) * (high - low)) / (count + 1);
  });
};

/**
 * Puts back right after its hide step any show step that ended up before it
 * (a drag, a refresh that sorted the media again). The sections it changes
 * get new arrays of items: a media list's own array (its drag and drop's)
 * isn't changed under it.
 * @returns The steps moved, each a show step.
 */
export const keepZoomStepsInOrder = (
  sections: MediaSectionWithConfig[] | undefined,
): ZoomStepItem[] => {
  const moved: ZoomStepItem[] = [];
  const hides = listZoomSteps(sections).filter(
    ({ item }) => item.zoomStep.action === 'hide',
  );
  for (const { item: hide } of hides) {
    const current = listZoomSteps(sections);
    const hideAt = current.findIndex(({ item }) => item === hide);
    const showAt = current.findIndex(
      ({ item }) =>
        item.zoomStep.action === 'show' &&
        item.zoomStep.pairId === hide.zoomStep.pairId,
    );
    const hidePlace = current[hideAt];
    const showPlace = current[showAt];
    if (!hidePlace || !showPlace || showAt > hideAt) continue;
    const show = showPlace.item;
    showPlace.section.items = (showPlace.section.items ?? []).filter(
      (item) => item !== show,
    );
    const items = [...(hidePlace.section.items ?? [])];
    items.splice(items.indexOf(hide) + 1, 0, show);
    fitZoomStepSortOrders(items);
    hidePlace.section.items = items;
    moved.push(show);
  }
  return moved;
};

let orderCheckQueued = false;

/**
 * Runs `check` once Vue has applied the change under way: a drag between two
 * sections updates each of their lists on its own, and the steps' order is
 * only checked once both are in the store.
 */
export const queueZoomStepOrderCheck = (check: () => void) => {
  if (orderCheckQueued) return;
  orderCheckQueued = true;
  void nextTick(() => {
    orderCheckQueued = false;
    check();
  });
};

/**
 * The media between each pair of steps of a section, with the part they're
 * for (the media the user said go with a part, or moved between its steps).
 */
export const getZoomStepCoveredMedia = (
  section: MediaSectionWithConfig | undefined,
) => {
  const covered = new Map<string, ZoomPartStep>();
  const open = new Map<string, ZoomPartStep>();
  for (const item of section?.items ?? []) {
    if (isZoomStep(item)) {
      if (item.zoomStep.action === 'hide') {
        open.set(item.zoomStep.pairId, item.zoomStep);
      } else {
        open.delete(item.zoomStep.pairId);
      }
      continue;
    }
    // The innermost part, if pairs overlap.
    const step = [...open.values()].at(-1);
    if (step && item.type !== 'divider') covered.set(item.uniqueId, step);
  }
  return covered;
};

/** Removes a part's two steps. @returns How many were removed. */
export const removeZoomPartPair = (
  sections: MediaSectionWithConfig[] | undefined,
  pairId: string,
) => {
  let removed = 0;
  for (const section of sections ?? []) {
    if (!section.items) continue;
    const kept = section.items.filter(
      (item) => item.zoomStep?.pairId !== pairId,
    );
    removed += section.items.length - kept.length;
    if (kept.length !== section.items.length) section.items = kept;
  }
  return removed;
};

// ---------------------------------------------------------------------------
// Where a part's steps go
// ---------------------------------------------------------------------------

/**
 * Where a section's media starts and ends, after the songs that open it and
 * before the ones that close it (the opening song before the public talk,
 * the songs around the Watchtower Study): [start, end).
 */
const getContentBounds = (items: MediaItem[]) => {
  let start = 0;
  while (start < items.length && isSongItem(items[start] as MediaItem)) start++;
  // Songs only (no media yet): the first one opens the section, the others
  // close it.
  if (start === items.length) {
    start = Math.min(1, items.length);
    return { end: start, start };
  }
  let end = items.length;
  while (end > start && isSongItem(items[end - 1] as MediaItem)) end--;
  return { end, start };
};

/**
 * Where the Congregation Bible Study starts in its section, its steps
 * included, if its media are there: the other parts come before it.
 */
const getStudyStart = (items: MediaItem[]) => {
  const index = items.findIndex(
    (item) => item.cbs || (isZoomStep(item) && item.zoomStep.part === 'cbs'),
  );
  return index === -1 ? items.length : index;
};

/**
 * The media of a section the user may be asked about for a part: its media
 * between its songs, other than the study's (which M³ knows) when the part
 * isn't the study. Steps and dividers aren't media.
 */
export const getZoomPartCandidates = (
  section: MediaSectionWithConfig | undefined,
  part: string,
): MediaItem[] => {
  if (!section?.items || PARTS_WITH_OWN_SECTION.has(part) || part === 'cbs') {
    return [];
  }
  const { end, start } = getContentBounds(section.items);
  return section.items
    .slice(start, end)
    .filter((item) => item.type !== 'divider' && !item.cbs);
};

/**
 * Sorts out a part's candidates by the workbook, which says what part each of
 * its media goes with: the part's own, and those it doesn't know (the user's).
 * @returns Nothing when the workbook doesn't say anything of the part.
 */
export const getWorkbookPartMedia = (
  candidates: MediaItem[],
  part: string,
  day: DateInfo | undefined,
) => {
  if (!getWorkbookPart(day, part)) return undefined;
  const partOf = (item: MediaItem) => getMediaProgramPart(day, item)?.part;
  return {
    own: candidates.filter((item) => partOf(item) === part),
    unknown: candidates.filter((item) => !partOf(item)),
  };
};

/** [first, last] indexes of these items in the section, if any is in it. */
const findRange = (items: MediaItem[], targets: MediaItem[]) => {
  const indexes = targets
    .map((target) => items.indexOf(target))
    .filter((index) => index !== -1);
  if (!indexes.length) return null;
  return [Math.min(...indexes), Math.max(...indexes)] as const;
};

/**
 * The media from the first to the last of `ids`, in the section's order:
 * the media a part's steps go around.
 */
export const getZoomPartMediaRange = (items: MediaItem[], ids: string[]) => {
  const range = findRange(
    items,
    items.filter((item) => ids.includes(item.uniqueId)),
  );
  if (!range) return [];
  return items
    .slice(range[0], range[1] + 1)
    .filter((item) => !isZoomStep(item) && item.type !== 'divider')
    .map((item) => item.uniqueId);
};

/**
 * Where the parts after this one start in its section, as the workbook orders
 * them: at the first of their media or steps, if any is there.
 */
const getNextPartsStart = (
  items: MediaItem[],
  part: string,
  day: DateInfo | undefined,
) => {
  if (!getWorkbookPart(day, part)) return -1;
  const order = (day?.program?.parts ?? []).map((p): string => p.part);
  const rank = order.indexOf(part);
  return items.findIndex((item) => {
    const itemPart =
      item.zoomStep?.part ?? getMediaProgramPart(day, item)?.part;
    return !!itemPart && order.indexOf(itemPart) > rank;
  });
};

/**
 * Where a part's hide and show steps go in its section, before inserting
 * them: around the media the user picked; for a part with a section of its
 * own, around all its media, after its opening song; for the Congregation
 * Bible Study, around its media; for a part the workbook gives, around its
 * media, or before the parts that follow it; otherwise at the end of the
 * section's media, before its closing songs.
 */
const getPairPlace = (
  items: MediaItem[],
  choice: ZoomPartChoice,
  day: DateInfo | undefined,
) => {
  const { end, start } = getContentBounds(items);
  const picked = items.filter((item) =>
    choice.mediaIds?.includes(item.uniqueId),
  );
  const pickedRange = findRange(items, picked);
  if (pickedRange) return { hide: pickedRange[0], show: pickedRange[1] + 1 };
  if (PARTS_WITH_OWN_SECTION.has(choice.part))
    return { hide: start, show: end };
  if (choice.part === 'cbs') {
    const studyRange = findRange(
      items,
      items.filter((item) => item.cbs),
    );
    if (studyRange) return { hide: studyRange[0], show: studyRange[1] + 1 };
    return { hide: end, show: end };
  }
  const own = choice.mediaIds
    ? undefined
    : getWorkbookPartMedia(items, choice.part, day)?.own;
  const ownRange = findRange(items, own ?? []);
  if (ownRange) return { hide: ownRange[0], show: ownRange[1] + 1 };
  const nextParts = getNextPartsStart(items, choice.part, day);
  const before =
    nextParts === -1 ? Math.min(end, getStudyStart(items)) : nextParts;
  return { hide: before, show: before };
};

/** Inserts a part's two steps in its section. */
export const placeZoomPartPair = (
  section: MediaSectionWithConfig,
  choice: ZoomPartChoice,
  day?: DateInfo,
) => {
  const items = [...(section.items ?? [])];
  const [hide, show] = createZoomPartPair(choice);
  const place = getPairPlace(items, choice, day);
  items.splice(place.show, 0, show);
  items.splice(place.hide, 0, hide);
  fitZoomStepSortOrders(items);
  section.items = items;
  return [hide, show] as const;
};

/**
 * Makes a day's steps those of the parts chosen: the parts no longer chosen
 * lose theirs, the new ones get theirs (in program order), and the others
 * keep theirs where they are.
 * @param sections The day's media sections.
 * @param choices The parts chosen.
 * @param day The day, for its workbook.
 * @returns The parts whose steps were added and removed.
 */
export const syncZoomPartSteps = (
  sections: MediaSectionWithConfig[] | undefined,
  choices: ZoomPartChoice[],
  day?: DateInfo,
) => {
  const chosen = new Set(choices.map((choice) => choice.part));
  const existing = getZoomStepParts(sections);
  const removed: string[] = [];
  for (const [part, step] of existing) {
    if (chosen.has(part)) continue;
    removeZoomPartPair(sections, step.pairId);
    removed.push(part);
  }
  const added: string[] = [];
  for (const choice of choices) {
    if (existing.has(choice.part)) continue;
    const section = sections?.find(
      (s) => s.config?.uniqueId === choice.section,
    );
    if (!section) continue;
    placeZoomPartPair(section, choice, day);
    added.push(choice.part);
  }
  return { added, removed };
};

// ---------------------------------------------------------------------------
// Running the steps (this session only)
// ---------------------------------------------------------------------------

/** When each step was last run, by its uniqueId. */
export const zoomStepRuns = reactive(new Map<string, number>());

/**
 * Whether a show step is the one to click next: its hide step ran, and it
 * hasn't run since.
 */
export const isNextZoomStep = (step: ZoomStepItem) => {
  if (step.zoomStep.action !== 'show') return false;
  const hideRun = zoomStepRuns.get(`zoom-step-${step.zoomStep.pairId}-hide`);
  if (!hideRun) return false;
  return (zoomStepRuns.get(step.uniqueId) ?? 0) < hideRun;
};
