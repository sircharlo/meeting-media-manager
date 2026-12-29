import type {
  DateInfo,
  MediaItem,
  MediaPlace,
  MediaSectionIdentifier,
  MeetingProgramPart,
} from 'src/types';

import { FOOTNOTE_TARGET_PARAGRAPH } from 'src/constants/jw';
import { isCoWeek } from 'src/helpers/date';
import { findMediaSection } from 'src/helpers/media-sections';
import { MEDIA_LIST_RESTORED_EVENT } from 'src/helpers/media-undo';
import {
  getMediaProgramPart,
  getPartSection,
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

/** A song is between the parts, whatever part it's put next to. */
const joinPlace = (item: MediaItem, place: MediaPlace) => {
  if (isSong(item)) return;
  if ('part' in place) item.partParagraph = place.part.end;
  if ('paragraphs' in place) {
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
