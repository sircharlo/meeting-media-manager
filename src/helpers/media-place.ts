import type {
  DateInfo,
  MediaItem,
  MediaPlace,
  MediaSectionIdentifier,
  MeetingProgramPart,
} from 'src/types';

import { FOOTNOTE_TARGET_PARAGRAPH } from 'src/constants/jw';
import { isCoWeek } from 'src/helpers/date';
import { forgetMovedPlace, insertMediaInOrder } from 'src/helpers/media-order';
import {
  findMediaSection,
  saveWatchedMediaLayout,
} from 'src/helpers/media-sections';
import {
  MEDIA_LIST_RESTORED_EVENT,
  trackMediaListChange,
} from 'src/helpers/media-undo';
import {
  getMediaPartPlaces,
  getMediaProgramPart,
  getPartSection,
  type MediaPartPlace,
} from 'src/helpers/meeting-program';
import { getContentEnd } from 'src/helpers/zoom-parts';
import { toRaw } from 'vue';

/*
 * Where the user's own media goes in a section of the meeting: with a part of
 * the workbook, with a paragraph of the study article, or before or after all
 * of them.
 */

/** A part or some paragraphs media can be added to. */
export interface MediaPlaceChoice {
  /** How many items it has, those hidden left out. */
  count: number;
  /** The paragraphs, or else the part's title. */
  paragraphs?: string;
  place: MediaPlace;
  title?: string;
}

const isSong = (item: MediaItem) => item.tag?.type === 'song';

const getParagraphs = (item: MediaItem) =>
  item.tag?.type === 'paragraph' && item.tag.value
    ? String(item.tag.value)
    : undefined;

/** The first of some paragraphs: 11 for "11-12". */
const getFirstParagraph = (paragraphs: string) =>
  Number.parseInt(paragraphs, 10);

/** The day's workbook parts that have a title, in program order. */
export const getTitledParts = (
  day: DateInfo | null | undefined,
): MeetingProgramPart[] =>
  (day?.program?.parts ?? []).filter(
    // The study makes way for the circuit overseer's talk.
    ({ part, title }) => !!title && !(part === 'cbs' && isCoWeek(day?.date)),
  );

const getPartChoices = (
  day: DateInfo,
  sectionId: MediaSectionIdentifier,
  items: MediaItem[],
): MediaPlaceChoice[] =>
  getTitledParts(day)
    .filter(({ part }) => getPartSection(part) === sectionId)
    .map((part) => ({
      count: items.filter(
        (item) => getMediaProgramPart(day, item)?.part === part.part,
      ).length,
      place: { part },
      title: part.title,
    }));

const getParagraphChoices = (items: MediaItem[]): MediaPlaceChoice[] => {
  const counts = new Map<string, number>();
  for (const item of items) {
    const paragraphs = getParagraphs(item);
    if (!paragraphs || paragraphs === String(FOOTNOTE_TARGET_PARAGRAPH)) {
      continue;
    }
    counts.set(paragraphs, (counts.get(paragraphs) ?? 0) + 1);
  }
  return [...counts]
    .sort(([a], [b]) => getFirstParagraph(a) - getFirstParagraph(b))
    .map(([paragraphs, count]) => ({
      count,
      paragraphs,
      place: { paragraphs },
    }));
};

/**
 * The parts, or the paragraphs with media, of a section.
 * @returns None when the section isn't divided, or the workbook wasn't read.
 */
export const getMediaPlaceChoices = (
  day: DateInfo | null | undefined,
  sectionId: MediaSectionIdentifier,
): MediaPlaceChoice[] => {
  if (!day) return [];
  const items = (
    findMediaSection(day.mediaSections ?? [], sectionId)?.items ?? []
  ).filter((item) => !item.hidden);
  return sectionId === 'wt'
    ? getParagraphChoices(items)
    : getPartChoices(day, sectionId, items);
};

const getPartIndex = (
  day: DateInfo,
  items: MediaItem[],
  { end, part }: MeetingProgramPart,
) => {
  const last = items.findLastIndex(
    (item) => getMediaProgramPart(day, item)?.part === part,
  );
  if (last !== -1) return last + 1;
  const next = items.findIndex((item) => {
    const paragraph =
      item.partParagraph ??
      (item.source === 'dynamic' ? item.sortOrderOriginal : undefined);
    return typeof paragraph === 'number' && paragraph > end;
  });
  return next === -1 ? getContentEnd(items) : next;
};

const getParagraphIndex = (items: MediaItem[], paragraphs: string) => {
  const last = items.findLastIndex(
    (item) => getParagraphs(item) === paragraphs,
  );
  if (last !== -1) return last + 1;
  const first = getFirstParagraph(paragraphs);
  const next = items.findIndex(
    (item) => getFirstParagraph(getParagraphs(item) ?? '') > first,
  );
  if (next !== -1) return next;
  const before = items.findLastIndex((item) => !!getParagraphs(item));
  return before === -1 ? getContentEnd(items) : before + 1;
};

const getStartIndex = (items: MediaItem[]) => {
  const start = items.findIndex((item) => !isSong(item));
  // Songs only: the first one opens the section.
  return start === -1 ? Math.min(1, items.length) : start;
};

const getPlaceIndex = (
  day: DateInfo,
  items: MediaItem[],
  place: MediaPlace,
) => {
  if ('part' in place) return getPartIndex(day, items, place.part);
  if ('paragraphs' in place) return getParagraphIndex(items, place.paragraphs);
  return place.at === 'start' ? getStartIndex(items) : getContentEnd(items);
};

/** So that the meeting's media can go back to its own paragraph. */
const keepOriginalTag = (item: MediaItem) => {
  if (item.source === 'dynamic' && item.originalTag === undefined) {
    item.originalTag = item.tag ?? null;
  }
};

/** Whether the meeting's media is moved back to the part citing it. */
const isOwnPart = (item: MediaItem, { begin, end }: MeetingProgramPart) =>
  item.source === 'dynamic' &&
  typeof item.sortOrderOriginal === 'number' &&
  item.sortOrderOriginal >= begin &&
  item.sortOrderOriginal <= end;

/** A song is between the parts, whatever part it's put next to. */
const joinPlace = (item: MediaItem, place: MediaPlace) => {
  if (isSong(item)) return;
  if ('part' in place) {
    if (isOwnPart(item, place.part)) delete item.partParagraph;
    else item.partParagraph = place.part.end;
  }
  if ('paragraphs' in place) {
    keepOriginalTag(item);
    item.tag = { type: 'paragraph', value: place.paragraphs };
  }
};

/**
 * Adds media to a section, then puts it in the place the user chose there.
 * @param day The day the media is added to
 * @param sectionId The section it's added to
 * @param place The place chosen, if any: otherwise it stays where it's added
 * @param addMedia Adds the media to the section
 */
export const addMediaInPlace = async <T>(
  day: DateInfo | null | undefined,
  sectionId: MediaSectionIdentifier,
  place: MediaPlace | undefined,
  addMedia: () => Promise<T> | T,
): Promise<T> => {
  const getSection = () =>
    findMediaSection(day?.mediaSections ?? [], sectionId);
  const listedBefore = new Set(getSection()?.items?.map((item) => toRaw(item)));
  const result = await addMedia();
  const section = getSection();
  if (!day || !place || !section?.items) return result;

  const added = section.items.filter((item) => !listedBefore.has(toRaw(item)));
  if (!added.length) return result;
  const items = section.items.filter((item) => listedBefore.has(toRaw(item)));
  const index = getPlaceIndex(day, items, place);
  for (const item of added) joinPlace(item, place);
  items.splice(index, 0, ...added);
  section.items = items;
  // The list on screen keeps its own copy: it takes the day's again.
  globalThis.dispatchEvent(new CustomEvent(MEDIA_LIST_RESTORED_EVENT));
  return result;
};

// ---------------------------------------------------------------------------
// Moving what's listed to another part or paragraph
// ---------------------------------------------------------------------------

/** Asks where to move some media: see MediaCalendarPage. */
export const MOVE_MEDIA_EVENT = 'moveMediaToPlace';

/** Whether a section has parts or paragraphs to move media to. */
const isDivided = (day: DateInfo, sectionId: MediaSectionIdentifier) =>
  sectionId === 'wt' || getMediaPlaceChoices(day, sectionId).length > 0;

/** Whether the day's media goes with parts or paragraphs. */
export const hasMediaPlaces = (day: DateInfo | null | undefined) =>
  !!day?.mediaSections?.some(({ config }) => isDivided(day, config.uniqueId));

/** Before or after all the parts, an item goes with none of them. */
const leavePlace = (
  item: MediaItem,
  sectionId: MediaSectionIdentifier,
  at: 'end' | 'start',
) => {
  if (isSong(item)) return;
  if (sectionId === 'wt') {
    if (!getParagraphs(item)) return;
    keepOriginalTag(item);
    delete item.tag;
    return;
  }
  if (item.source === 'dynamic') {
    // The meeting's media has a part of its own otherwise.
    item.partParagraph = at === 'start' ? 0 : Number.MAX_SAFE_INTEGER;
  } else {
    delete item.partParagraph;
  }
};

const takePlace = (
  item: MediaItem,
  sectionId: MediaSectionIdentifier,
  place: MediaPlace,
) => {
  if ('at' in place) leavePlace(item, sectionId, place.at);
  else joinPlace(item, place);
};

const saveMovedMedia = (day: DateInfo) => {
  // The lists on screen keep their own copy: they take the day's again.
  globalThis.dispatchEvent(new CustomEvent(MEDIA_LIST_RESTORED_EVENT));
  const hasWatchedMedia = day.mediaSections.some(({ items }) =>
    items?.some((item) => item.source === 'watched'),
  );
  if (hasWatchedMedia) void saveWatchedMediaLayout(day.mediaSections);
};

/**
 * Moves media to a section, in a place of it.
 * @param day The day
 * @param uniqueIds The items to move: a group moves whole
 * @param sectionId The section to move them to
 * @param place The place there, or none for after what it has
 * @returns How many items were moved
 */
export const moveMediaToPlace = (
  day: DateInfo | null | undefined,
  uniqueIds: readonly string[],
  sectionId: MediaSectionIdentifier,
  place?: MediaPlace,
): number => {
  const target = findMediaSection(day?.mediaSections ?? [], sectionId);
  if (!day || !target) return 0;
  const isMoved = (item: MediaItem) =>
    uniqueIds.includes(item.uniqueId) &&
    !item.hidden &&
    item.type !== 'divider';
  // Once each: just after a drag, two sections can still have an item.
  const moved = [
    ...new Map(
      day.mediaSections
        .flatMap(({ items }) => (items ?? []).filter(isMoved))
        .map((item) => [item.uniqueId, item]),
    ).values(),
  ];
  if (!moved.length) return 0;

  trackMediaListChange('move', () => {
    for (const section of day.mediaSections) {
      if (!section.items?.some(isMoved)) continue;
      section.items = section.items.filter((item) => !isMoved(item));
    }
    const items = [...(target.items ?? [])];
    const index = place ? getPlaceIndex(day, items, place) : items.length;
    for (const item of moved) {
      if (place) takePlace(item, sectionId, place);
    }
    items.splice(index, 0, ...moved);
    target.items = items;
    saveMovedMedia(day);
  });
  return moved.length;
};

const findListedItem = (day: DateInfo | null | undefined, uniqueId: string) => {
  for (const section of day?.mediaSections ?? []) {
    const item = section.items?.find((media) => media.uniqueId === uniqueId);
    if (item) return { item, section };
  }
};

/** Where the meeting gives a place to an item the user moved. */
export interface OwnPlace {
  paragraphs?: string;
  part?: MeetingProgramPart;
  sectionId: MediaSectionIdentifier;
}

/** The section the meeting's media belongs to: a group's is its items'. */
const getOwnSectionId = (item: MediaItem) =>
  item.children?.[0]?.originalSection ?? item.originalSection;

/**
 * The place the meeting gives an item.
 * @returns None when it's there already, or isn't the meeting's media.
 */
export const getOwnPlace = (
  day: DateInfo | null | undefined,
  uniqueId: string,
): OwnPlace | undefined => {
  const found = findListedItem(day, uniqueId);
  if (found?.item.source !== 'dynamic') return undefined;
  const { item, section } = found;
  const sectionId = getOwnSectionId(item) ?? section.config.uniqueId;
  const own = { ...item };
  forgetMovedPlace(own);
  const paragraphs = sectionId === 'wt' ? getParagraphs(own) : undefined;
  const part = sectionId === 'wt' ? undefined : getMediaProgramPart(day, own);
  const isThere =
    sectionId === section.config.uniqueId &&
    item.partParagraph === undefined &&
    getParagraphs(item) === getParagraphs(own);
  return isThere ? undefined : { paragraphs, part, sectionId };
};

/** Puts the meeting's media the user moved back with its own part. */
export const returnMediaToPlace = (
  day: DateInfo | null | undefined,
  uniqueId: string,
) => {
  const found = findListedItem(day, uniqueId);
  if (!day || !found) return;
  const { item, section: from } = found;
  const ownSection = getOwnSectionId(item);
  const target =
    (ownSection && findMediaSection(day.mediaSections, ownSection)) || from;

  trackMediaListChange('move', () => {
    from.items = from.items?.filter((media) => media.uniqueId !== uniqueId);
    forgetMovedPlace(item);
    const items = [...(target.items ?? [])];
    insertMediaInOrder(items, item);
    target.items = items;
    saveMovedMedia(day);
  });
};

// ---------------------------------------------------------------------------
// What's under a title of the list
// ---------------------------------------------------------------------------

/** What a title of the media list is for: see MediaPartLabel. */
export type ListedPlace = Pick<MediaPartPlace, 'other' | 'paragraphs' | 'part'>;

const isSamePlace = (place: ListedPlace, other: ListedPlace | undefined) =>
  !!other &&
  place.part?.part === other.part?.part &&
  place.paragraphs === other.paragraphs &&
  !!place.other === !!other.other;

/** Where media goes to be under a title. */
export const getTitlePlace = ({
  paragraphs,
  part,
}: ListedPlace): MediaPlace => {
  if (part) return { part };
  if (paragraphs) return { paragraphs };
  // With no paragraph: after all of them.
  return { at: 'end' };
};

/**
 * Gives dragged media the part or paragraph it was dropped in: that of the
 * item before it, or none above the first title. An item still next to
 * others of its own part stays in it.
 * @param day The day, its section still as it was before the drag
 * @param sectionId The section the media was dropped in
 * @param items The section's items, in their new order
 * @param draggedIds The dragged items
 */
export const joinNeighborsPlace = (
  day: DateInfo,
  sectionId: MediaSectionIdentifier,
  items: MediaItem[],
  draggedIds: readonly string[],
) => {
  if (!isDivided(day, sectionId)) return;
  const before = findMediaSection(day.mediaSections, sectionId)?.items ?? [];
  const isSameList =
    before.length === items.length &&
    before.every(({ uniqueId }, index) => uniqueId === items[index]?.uniqueId);
  if (isSameList) return;

  const places = getMediaPartPlaces(day, before, sectionId);
  const isNeighbor = ({ hidden, uniqueId }: MediaItem) =>
    !hidden && !draggedIds.includes(uniqueId);

  items.forEach((item, index) => {
    if (!draggedIds.includes(item.uniqueId) || item.type === 'divider') return;
    const own = places[item.uniqueId];
    const previous =
      places[items.slice(0, index).findLast(isNeighbor)?.uniqueId ?? ''];
    const next =
      places[items.slice(index + 1).find(isNeighbor)?.uniqueId ?? ''];
    if (own && (isSamePlace(own, previous) || isSamePlace(own, next))) return;

    const isFromElsewhere = !before.some(
      ({ uniqueId }) => uniqueId === item.uniqueId,
    );
    if (previous) takePlace(item, sectionId, getTitlePlace(previous));
    else if (next || isFromElsewhere) leavePlace(item, sectionId, 'start');
  });
};

/** The media under a title of a section, shown and hidden. */
export const getListedPlaceMedia = (
  day: DateInfo | null | undefined,
  sectionId: MediaSectionIdentifier,
  place: ListedPlace,
): { hidden: MediaItem[]; shown: MediaItem[] } => {
  const items =
    findMediaSection(day?.mediaSections ?? [], sectionId)?.items ?? [];
  const shownPlaces = getMediaPartPlaces(day, items, sectionId);
  // As if nothing was hidden, not even all of a group.
  const allPlaces = getMediaPartPlaces(
    day,
    items.map((item) => ({ ...item, children: undefined, hidden: false })),
    sectionId,
  );
  return {
    hidden: items.filter(
      ({ uniqueId }) =>
        !shownPlaces[uniqueId] && isSamePlace(place, allPlaces[uniqueId]),
    ),
    shown: items.filter(({ uniqueId }) =>
      isSamePlace(place, shownPlaces[uniqueId]),
    ),
  };
};

/** Shows hidden media again, and all of a group. */
export const showMediaAgain = (items: MediaItem[]) => {
  for (const item of items) {
    item.hidden = false;
    // Only some of a group's items hidden: the user hid them one by one.
    if (item.children?.some((child) => !child.hidden)) continue;
    item.children?.forEach((child) => {
      child.hidden = false;
    });
  }
};
