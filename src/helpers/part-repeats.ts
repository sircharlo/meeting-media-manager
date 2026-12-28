import type {
  DateInfo,
  MediaItem,
  MediaSectionWithConfig,
  MeetingProgramPart,
} from 'src/types';

import { isCoWeek } from 'src/helpers/date';
import { getOrCreateMediaSection } from 'src/helpers/media-sections';
import { getPartSection } from 'src/helpers/meeting-program';

// Each media file of a meeting is fetched and listed once, where it first
// comes (see mapDynamicMedia in jw-media.ts), with the other places it's
// cited in. Once the workbook's parts are known by name, each part lists all
// the media it cites, so what two parts use is repeated in the second one.
// Without the parts' names, the list would only look like it repeats itself.

const getOrder = (item: MediaItem) =>
  typeof item.sortOrderOriginal === 'number' ? item.sortOrderOriginal : 0;

const getRepeatId = (uniqueId: string, part: MeetingProgramPart) =>
  `${uniqueId}@${part.part}`;

/** What the user can change on an item, which a repeat keeps as its own. */
const getUserState = (item: MediaItem): Partial<MediaItem> => ({
  customDuration: item.customDuration,
  hidden: item.hidden,
  note: item.note,
  repeat: item.repeat,
  title: item.title,
});

const createRepeat = (item: MediaItem, part: MeetingProgramPart): MediaItem => {
  const repeat: MediaItem = {
    ...item,
    hidden: false,
    originalSection: getPartSection(part.part),
    repeatOf: item.uniqueId,
    uniqueId: getRepeatId(item.uniqueId, part),
  };
  delete repeat.citedAt;
  delete repeat.note;
  // A refresh finds the original by it.
  delete repeat.pubMediaId;
  return repeat;
};

type PartFinder = (paragraph: number) => MeetingProgramPart | undefined;

/** The other parts that cite a media item, each once, with where. */
const getOtherParts = (
  listed: MediaItem,
  media: MediaItem,
  getPart: PartFinder,
) => {
  if (media.tag?.type === 'song') return [];
  const listedIn = new Set([getPart(getOrder(listed))]);
  return (media.citedAt ?? []).flatMap(({ caption, paragraph }) => {
    const part = getPart(paragraph);
    if (!part || listedIn.has(part)) return [];
    listedIn.add(part);
    return [{ caption, paragraph, part }];
  });
};

/** The repeats a day needs: whole items or groups, and items of a group. */
const getNeededRepeats = (items: MediaItem[], getPart: PartFinder) => {
  const topLevel = new Map<string, MediaItem>();
  const inGroups = new Map<MediaItem, MediaItem[]>();

  const addToGroup = (
    caption: string,
    paragraph: number,
    part: MeetingProgramPart,
    repeat: MediaItem,
  ) => {
    const ownGroup = items.find(
      (item) =>
        item.children &&
        item.extractCaption === caption &&
        getPart(getOrder(item)) === part,
    );
    if (ownGroup) {
      inGroups.set(ownGroup, [...(inGroups.get(ownGroup) ?? []), repeat]);
      return;
    }
    const groupId = `group-${caption}`;
    const uniqueId = getRepeatId(groupId, part);
    const group: MediaItem = topLevel.get(uniqueId) ?? {
      cbs: part.part === 'cbs',
      children: [],
      extractCaption: caption,
      originalSection: getPartSection(part.part),
      repeatOf: groupId,
      sortOrderOriginal: paragraph,
      source: 'dynamic',
      title: caption,
      type: 'media',
      uniqueId,
    };
    repeat.sortOrderOriginal = group.children?.length ?? 0;
    group.children?.push(repeat);
    group.sortOrderOriginal = Math.min(getOrder(group), paragraph);
    topLevel.set(uniqueId, group);
  };

  for (const item of items) {
    for (const media of item.children ?? [item]) {
      for (const { caption, paragraph, part } of getOtherParts(
        item,
        media,
        getPart,
      )) {
        const repeat = createRepeat(media, part);
        if (caption) {
          addToGroup(caption, paragraph, part, repeat);
        } else {
          delete repeat.extractCaption;
          repeat.sortOrderOriginal = paragraph;
          topLevel.set(repeat.uniqueId, repeat);
        }
      }
    }
  }
  return { inGroups, topLevel };
};

/** The repeat to list now, with what the user changed on the earlier one. */
const updateRepeat = (earlier: MediaItem, repeat: MediaItem): MediaItem => ({
  ...repeat,
  ...getUserState(earlier),
  ...(repeat.children && {
    children: mergeRepeats(earlier.children ?? [], repeat.children),
  }),
});

/** Keeps the earlier repeats' order, drops those not needed, adds the rest. */
const mergeRepeats = (current: MediaItem[], needed: MediaItem[]) => {
  const left = new Map(needed.map((item) => [item.uniqueId, item]));
  const kept = current.flatMap((item) => {
    if (!item.repeatOf) return [item];
    const repeat = left.get(item.uniqueId);
    if (!repeat) return [];
    left.delete(item.uniqueId);
    return [updateRepeat(item, repeat)];
  });
  return [...kept, ...left.values()];
};

const insertInOrder = (section: MediaSectionWithConfig, repeat: MediaItem) => {
  section.items ??= [];
  const after = section.items.findLastIndex(
    (item) => item.source === 'dynamic' && getOrder(item) <= getOrder(repeat),
  );
  section.items.splice(after + 1, 0, repeat);
};

/**
 * Lists under each part of the midweek meeting all the media it cites, even
 * what an earlier part cites too. To call again whenever the day's media or
 * program change: repeats that aren't needed anymore go, and the others keep
 * their place and what the user changed on them.
 */
export const repeatMediaInParts = (
  day: Pick<DateInfo, 'date' | 'mediaSections' | 'program'>,
) => {
  const sections = day.mediaSections ?? [];
  const parts = (day.program?.parts ?? []).filter(
    // The circuit overseer's talk replaces the study.
    ({ part, title }) => title && !(part === 'cbs' && isCoWeek(day.date)),
  );
  const getPart = (paragraph: number) =>
    parts.find(({ begin, end }) => paragraph >= begin && paragraph <= end);

  const originals = sections.flatMap((section) =>
    (section.items ?? []).filter(
      (item) => item.source === 'dynamic' && !item.repeatOf,
    ),
  );
  const { inGroups, topLevel } = getNeededRepeats(originals, getPart);

  for (const group of originals) {
    if (!group.children) continue;
    const needed = inGroups.get(group) ?? [];
    if (needed.length || group.children.some((child) => child.repeatOf)) {
      group.children = mergeRepeats(group.children, needed);
    }
  }

  for (const section of sections) {
    if (!section.items?.some((item) => item.repeatOf)) continue;
    section.items = section.items.flatMap((item) => {
      if (!item.repeatOf) return [item];
      const repeat = topLevel.get(item.uniqueId);
      if (!repeat) return [];
      topLevel.delete(item.uniqueId);
      return [updateRepeat(item, repeat)];
    });
  }
  for (const repeat of topLevel.values()) {
    insertInOrder(
      getOrCreateMediaSection(sections, repeat.originalSection ?? 'tgw'),
      repeat,
    );
  }
};

/** Whether the user hasn't moved any of the day's fetched media. */
export const isInFetchedOrder = (day: DateInfo) =>
  (day.mediaSections ?? []).every((section) => {
    const items = (section.items ?? []).filter(
      (item) => item.source === 'dynamic',
    );
    return items.every(
      (item, index) =>
        index === 0 || getOrder(items[index - 1] ?? item) <= getOrder(item),
    );
  });
