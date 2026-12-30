import type {
  DateInfo,
  KeptMediaOrder,
  MediaItem,
  MediaMovedPlace,
  MediaSectionIdentifier,
  MediaSectionWithConfig,
} from 'src/types';

import { SORTER } from 'src/constants/general';

/*
 * The order of a day's media list. What's listed stays where it is, whether
 * M³ or the user put it there: when the meeting's media is fetched again, or
 * a file is added to the watched folder, only what's new is given a place.
 */

/**
 * The place an item has in the meeting's publication, or was saved with: that
 * of the part the user moved it to, if they did.
 */
const getOrder = (item: MediaItem) => {
  if (item.partParagraph !== undefined) return item.partParagraph;
  return typeof item.sortOrderOriginal === 'number'
    ? item.sortOrderOriginal
    : 0;
};

const isFetched = (item: MediaItem) => item.source === 'dynamic';

/** Whether the user moved the meeting's media to another part or paragraph. */
export const hasMovedPlace = (item: MediaItem) =>
  isFetched(item) &&
  (item.partParagraph !== undefined || item.originalTag !== undefined);

/** The part or paragraph the user moved the meeting's media to, if any. */
export const getMovedPlace = (item: MediaItem): MediaMovedPlace => {
  if (!hasMovedPlace(item)) return {};
  const place: MediaMovedPlace = {};
  if (item.partParagraph !== undefined) {
    place.partParagraph = item.partParagraph;
  }
  if (item.originalTag !== undefined) {
    place.originalTag = item.originalTag;
    place.tag = item.tag;
  }
  return place;
};

/** Gives the meeting's media its own part or paragraph again. */
export const forgetMovedPlace = (item: MediaItem) => {
  if (!hasMovedPlace(item)) return;
  if (item.originalTag !== undefined) {
    if (item.originalTag) item.tag = item.originalTag;
    else delete item.tag;
  }
  delete item.originalTag;
  delete item.partParagraph;
};

/**
 * What tells an item from the others once it's fetched again: a song can be
 * in two sections of a meeting, so where it belongs is part of it.
 */
const getMediaKey = (item: MediaItem) => {
  const section = item.children?.[0]?.originalSection ?? item.originalSection;
  // A repeat in another part (see part-repeats.ts) has the same pubMediaId.
  const id = item.repeatOf ? item.uniqueId : item.pubMediaId || item.uniqueId; // NOSONAR: '' falls back too
  return `${section ?? ''}|${id}`;
};

/** Whether the fetched media is in the order of the publication. */
export const isInFetchedOrder = (items: MediaItem[]) =>
  items
    .filter(isFetched)
    .every(
      (item, index, fetched) =>
        index === 0 || getOrder(fetched[index - 1] ?? item) <= getOrder(item),
    );

/** Puts the fetched media in order, in the places fetched media has now. */
export const sortFetchedMedia = (items: MediaItem[]) => {
  const sorted = items
    .filter(isFetched)
    .sort((a, b) => getOrder(a) - getOrder(b));
  return items.map((item) =>
    isFetched(item) ? (sorted.shift() ?? item) : item,
  );
};

/** Next to what was its neighbor: the item before it, or else after it. */
const findKeptIndex = (
  items: MediaItem[],
  item: MediaItem,
  keptIds: string[],
) => {
  const at = keptIds.indexOf(getMediaKey(item));
  if (at === -1) return -1;
  const keys = items.map(getMediaKey);
  const before = keptIds.slice(0, at).findLast((id) => keys.includes(id));
  if (before) return keys.lastIndexOf(before) + 1;
  const after = keptIds.slice(at + 1).find((id) => keys.includes(id));
  return after ? keys.indexOf(after) : -1;
};

/**
 * After the fetched media that comes before it, and after what the user put
 * there, but before the watched files saved with a later place.
 */
const findOrderedIndex = (items: MediaItem[], item: MediaItem) => {
  const order = getOrder(item);
  const comesLater = (other: MediaItem) => {
    if (isFetched(other)) return true;
    // The user's own, added to a part.
    if (other.partParagraph !== undefined) return other.partParagraph > order;
    if (other.source !== 'watched') return false;
    if (getOrder(other) !== order) return getOrder(other) > order;
    return (
      item.source === 'watched' && SORTER.compare(other.title, item.title) > 0
    );
  };
  const start =
    items.findLastIndex(
      (other) => isFetched(other) && getOrder(other) <= order,
    ) + 1;
  const offset = items.slice(start).findIndex(comesLater);
  return offset === -1 ? items.length : start + offset;
};

/**
 * Lists an item in a section, without moving the others.
 * @param items The section's items
 * @param item The item to add
 * @param kept The order the section had, if M³ took the item off it to fetch
 * it again (see keepMediaOrder)
 */
export const insertMediaInOrder = (
  items: MediaItem[],
  item: MediaItem,
  kept?: KeptMediaOrder,
) => {
  Object.assign(item, kept?.places?.[getMediaKey(item)]);
  const keptIndex = kept ? findKeptIndex(items, item, kept.ids) : -1;
  const index = keptIndex === -1 ? findOrderedIndex(items, item) : keptIndex;
  items.splice(index, 0, item);
};

/** The order a section had before its media was taken off to be fetched. */
export const getKeptMediaOrder = (
  day: Pick<DateInfo, 'keptMediaOrder'>,
  section: MediaSectionIdentifier,
) => day.keptMediaOrder?.find((kept) => kept.section === section);

/**
 * Keeps the order of a day's media before M³ takes the fetched media off the
 * list to fetch it again. A section without any keeps what was kept before:
 * the media taken off then isn't back yet.
 */
export const keepMediaOrder = (day: DateInfo) => {
  for (const { config, items } of day.mediaSections) {
    if (!items?.some(isFetched)) continue;
    day.keptMediaOrder = [
      ...(day.keptMediaOrder ?? []).filter(
        ({ section }) => section !== config.uniqueId,
      ),
      {
        ids: items.map(getMediaKey),
        moved: !isInFetchedOrder(items),
        places: Object.fromEntries(
          items
            .filter(hasMovedPlace)
            .map((item) => [getMediaKey(item), getMovedPlace(item)]),
        ),
        section: config.uniqueId,
      },
    ];
  }
};

/**
 * The section the user moved a fetched item to, if it isn't in its own.
 * @param day The day
 * @param item The item, as fetched
 * @param ownSection The section the meeting gives it
 */
export const findSectionMovedTo = (
  day: DateInfo,
  item: MediaItem,
  ownSection: MediaSectionIdentifier,
): MediaSectionWithConfig | undefined => {
  const key = getMediaKey(item);
  const isListedIn = ({ items }: MediaSectionWithConfig) =>
    !!items?.some((other) => isFetched(other) && getMediaKey(other) === key);
  const listed = day.mediaSections.filter(isListedIn);
  if (listed.length) {
    return listed.some(({ config }) => config.uniqueId === ownSection)
      ? undefined
      : listed[0];
  }
  if (getKeptMediaOrder(day, ownSection)?.ids.includes(key)) return undefined;
  const kept = day.keptMediaOrder?.find(({ ids }) => ids.includes(key));
  return day.mediaSections.find(
    ({ config, items }) => !!items && config.uniqueId === kept?.section,
  );
};
