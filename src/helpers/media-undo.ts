import type {
  DateInfo,
  MediaItem,
  MediaMovedPlace,
  MediaSectionIdentifier,
  MediaSectionWithConfig,
} from 'src/types';

import { i18n } from 'boot/i18n';
import { errorCatcher } from 'src/helpers/error-catcher';
import { saveWatchedMediaLayout } from 'src/helpers/media-sections';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { log } from 'src/shared/vanilla';
import { useCurrentStateStore } from 'stores/current-state';
import { nextTick, watch, type WatchHandle } from 'vue';

/*
 * Undo for the media list (the enableMediaListUndo setting): hiding,
 * deleting and moving media items, including a new order and "Reset order".
 * Each change is recorded as what it undid, not as a copy of the whole day:
 * the order the sections it touched had before, the items it took off the
 * list, the items it hid, and the order of the groups it rearranged. A
 * refresh of the meeting media can replace items in between, so an undo goes
 * by uniqueId, and gives up, saying so, when items it would put back are no
 * longer anywhere in the day.
 *
 * The history only lives as long as the session, for the day shown: it's
 * forgotten when another day or profile is shown, or the setting is turned
 * off.
 */

export type MediaUndoKind = 'delete' | 'hide' | 'move' | 'reset-order';

/** How many changes can be undone, at most: older ones are forgotten. */
export const MEDIA_UNDO_LIMIT = 20;

/**
 * Tells the media lists to take their items from the store again, after an
 * undo put them back in an order they don't know of: their drag-and-drop
 * lists keep their own copy (see MediaList, MediaGroup).
 */
export const MEDIA_LIST_RESTORED_EVENT = 'media-list-restored';

const NOTIFICATION_TIMEOUT_MS = 8000;
const FEEDBACK_TIMEOUT_MS = 2500;

const CHANGE_MESSAGES: Record<MediaUndoKind, string> = {
  delete: 'media-undo-deleted',
  hide: 'media-undo-hidden',
  move: 'media-undo-moved',
  'reset-order': 'media-undo-order-reset',
};

/** Where every media item of a day is, and which are hidden. */
interface DayLayout {
  /** Each group's children, in order, by the group's uniqueId. */
  children: Map<string, string[]>;
  /** The hidden items and children. */
  hidden: Set<string>;
  /** The top-level items, by uniqueId. */
  items: Map<string, MediaItem>;
  /** What tells each top-level item's part or paragraph. */
  places: Map<string, MediaMovedPlace>;
  /** Each section's top-level items, in order. */
  sections: Map<MediaSectionIdentifier, string[]>;
}

/** What undoes one change. */
interface MediaUndoEntry {
  /** The groups whose children it rearranged, with their order before. */
  children: Map<string, string[]>;
  /** How many items it hid or deleted. */
  count: number;
  /** The items and children it hid. */
  hidden: string[];
  id: number;
  kind: MediaUndoKind;
  /** The items it moved to another part or paragraph, with theirs before. */
  places: Map<string, MediaMovedPlace>;
  /** The items it took off the list. */
  removed: Map<string, MediaItem>;
  /** The sections it changed, with their items before, in order. */
  sections: Map<MediaSectionIdentifier, string[]>;
}

/** A change being made, until Vue has applied all of it (see track). */
interface PendingChange {
  before: DayLayout;
  dayKey: string;
  kind: MediaUndoKind;
}

// A count picks the plural form.
const t = (key: string, count?: number) =>
  (i18n.global.t as (key: string, count: number) => string)(key, count ?? 1);

let entries: MediaUndoEntry[] = [];
// The congregation and day the entries were recorded for.
let entriesDayKey = '';
let pendingChange: PendingChange | undefined;
let nextEntryId = 0;
let dismissUndoNotification: (() => void) | undefined;
let dayWatcher: undefined | WatchHandle;

/** Whether the current profile has undo for the media list turned on. */
export const isMediaUndoEnabled = () =>
  !!useCurrentStateStore().currentSettings?.enableMediaListUndo;

const getDayKey = () => {
  const { currentCongregation, selectedDate } = useCurrentStateStore();
  return `${currentCongregation}|${selectedDate}`;
};

const getSelectedDay = (): DateInfo | null =>
  useCurrentStateStore().selectedDateObject;

const getSectionId = (section: MediaSectionWithConfig) =>
  section.config?.uniqueId;

const isSameOrder = (before: string[], after: string[] | undefined) =>
  before.length === after?.length &&
  before.every((id, index) => id === after[index]);

const addItemToLayout = (layout: DayLayout, item: MediaItem) => {
  layout.items.set(item.uniqueId, item);
  const { originalTag, partParagraph, tag } = item;
  layout.places.set(item.uniqueId, { originalTag, partParagraph, tag });
  if (item.hidden) layout.hidden.add(item.uniqueId);
  if (!item.children?.length) return;
  layout.children.set(
    item.uniqueId,
    item.children.map((child) => child.uniqueId),
  );
  for (const child of item.children) {
    if (child.hidden) layout.hidden.add(child.uniqueId);
  }
};

const captureLayout = (day: DateInfo): DayLayout => {
  const layout: DayLayout = {
    children: new Map(),
    hidden: new Set(),
    items: new Map(),
    places: new Map(),
    sections: new Map(),
  };
  for (const section of day.mediaSections ?? []) {
    const sectionId = getSectionId(section);
    if (!sectionId) continue;
    const items = section.items ?? [];
    layout.sections.set(
      sectionId,
      items.map((item) => item.uniqueId),
    );
    for (const item of items) addItemToLayout(layout, item);
  }
  return layout;
};

const isSamePlace = (before: MediaMovedPlace, after: MediaMovedPlace) =>
  before.partParagraph === after.partParagraph &&
  before.tag?.type === after.tag?.type &&
  before.tag?.value === after.tag?.value;

/** What undoes going from `before` to `after`. */
const getUndoChanges = (before: DayLayout, after: DayLayout) => {
  const sections = new Map<MediaSectionIdentifier, string[]>();
  for (const [sectionId, ids] of before.sections) {
    if (!isSameOrder(ids, after.sections.get(sectionId))) {
      sections.set(sectionId, ids);
    }
  }

  const removed = new Map<string, MediaItem>();
  for (const [id, item] of before.items) {
    if (!after.items.has(id)) removed.set(id, item);
  }

  const children = new Map<string, string[]>();
  for (const [groupId, ids] of before.children) {
    const childrenNow = after.children.get(groupId);
    if (childrenNow && !isSameOrder(ids, childrenNow)) {
      children.set(groupId, ids);
    }
  }

  const hidden = [...after.hidden].filter((id) => !before.hidden.has(id));

  const places = new Map(
    [...before.places].filter(([id, place]) => {
      const now = after.places.get(id);
      return !!now && !isSamePlace(place, now);
    }),
  );

  return { children, hidden, places, removed, sections };
};

/** Forgets every change, and closes the notification offering to undo one. */
export const clearMediaUndoHistory = () => {
  entries = [];
  entriesDayKey = '';
  dismissUndoNotification?.();
  dismissUndoNotification = undefined;
  dayWatcher?.stop();
  dayWatcher = undefined;
};

/** The changes recorded for the day shown, after forgetting any others. */
const getEntriesForCurrentDay = () => {
  if (entriesDayKey !== getDayKey()) clearMediaUndoHistory();
  return entries;
};

const showUndoNotification = (entry: MediaUndoEntry) => {
  dismissUndoNotification?.();
  dismissUndoNotification = createTemporaryNotification({
    actions: [
      {
        color: 'white',
        handler: () => {
          dismissUndoNotification = undefined;
          undoMediaListChange(entry.id);
        },
        label: t('undo'),
      },
      { color: 'white', icon: 'close', round: true },
    ],
    message: t(CHANGE_MESSAGES[entry.kind], entry.count),
    timeout: NOTIFICATION_TIMEOUT_MS,
    type: 'info',
  });
};

const getChangeCount = (
  kind: MediaUndoKind,
  { hidden, removed }: ReturnType<typeof getUndoChanges>,
) => {
  if (kind === 'delete') return removed.size;
  if (kind === 'hide') return hidden.length;
  return 1;
};

const recordChange = ({ before, dayKey, kind }: PendingChange) => {
  const day = getSelectedDay();
  if (!day || dayKey !== getDayKey()) return;

  const changes = getUndoChanges(before, captureLayout(day));
  const changedSomething =
    changes.sections.size > 0 ||
    changes.children.size > 0 ||
    changes.places.size > 0 ||
    changes.hidden.length > 0;
  if (!changedSomething) return;

  const dayEntries = getEntriesForCurrentDay();
  entriesDayKey = dayKey;
  nextEntryId += 1;
  const entry: MediaUndoEntry = {
    ...changes,
    count: getChangeCount(kind, changes),
    id: nextEntryId,
    kind,
  };
  dayEntries.push(entry);
  if (dayEntries.length > MEDIA_UNDO_LIMIT) dayEntries.shift();

  // Another day or profile shown, or the setting turned off: the history
  // goes, and so does the notification offering to undo the last change.
  dayWatcher ??= watch([getDayKey, isMediaUndoEnabled], clearMediaUndoHistory);

  log('Media list change recorded for undo', 'mediaList', 'log', {
    count: entry.count,
    kind,
    undoable: dayEntries.length,
  });
  showUndoNotification(entry);
};

const commitPendingChange = () => {
  const change = pendingChange;
  pendingChange = undefined;
  if (!change) return;
  try {
    recordChange(change);
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { kind: change.kind, name: 'commitPendingChange' } },
    });
  }
};

/**
 * Makes a change to the selected day's media list, recording how to undo it
 * when undo is turned on. Everything changed until Vue has applied it all
 * counts as one change: a drag between two sections updates each of them on
 * its own, in the same update.
 * @param kind What the change is, for the message offering to undo it.
 * @param change Makes the change.
 * @returns What `change` returns.
 */
export const trackMediaListChange = <T>(
  kind: MediaUndoKind,
  change: () => T,
): T => {
  const startsChange = !pendingChange && isMediaUndoEnabled();
  if (startsChange) {
    const day = getSelectedDay();
    if (day) {
      pendingChange = { before: captureLayout(day), dayKey: getDayKey(), kind };
    }
  }
  try {
    return change();
  } finally {
    // After the change, which queues Vue's update: this waits for it.
    if (startsChange && pendingChange) void nextTick(commitPendingChange);
  }
};

/** Puts the changed sections' items back in their place and order. */
const restoreSections = (
  day: DateInfo,
  entry: MediaUndoEntry,
  now: DayLayout,
) => {
  if (!entry.sections.size) return;
  const restoredIds = new Set([...entry.sections.values()].flat());
  // An item still in the day wins over the one the change took away.
  const itemsById = new Map([...entry.removed, ...now.items]);

  for (const section of day.mediaSections) {
    const sectionId = getSectionId(section);
    const before = sectionId ? entry.sections.get(sectionId) : undefined;
    const items = section.items ?? [];
    // Items added since the change stay, after the ones put back.
    const others = items.filter((item) => !restoredIds.has(item.uniqueId));
    if (before) {
      section.items = [
        ...before.flatMap((id) => itemsById.get(id) ?? []),
        ...others,
      ];
    } else if (others.length !== items.length) {
      section.items = others;
    }
  }
};

const findTopLevelItem = (day: DateInfo, uniqueId: string) => {
  for (const section of day.mediaSections) {
    const item = section.items?.find((media) => media.uniqueId === uniqueId);
    if (item) return item;
  }
};

/** Gives the moved items their part or paragraph again. */
const restorePlaces = (day: DateInfo, entry: MediaUndoEntry) => {
  for (const [id, place] of entry.places) {
    const item = findTopLevelItem(day, id);
    if (!item) continue;
    delete item.originalTag;
    delete item.partParagraph;
    delete item.tag;
    Object.assign(
      item,
      Object.fromEntries(
        Object.entries(place).filter(([, value]) => value !== undefined),
      ),
    );
  }
};

/** Puts the rearranged groups' children back in their order. */
const restoreChildrenOrder = (day: DateInfo, entry: MediaUndoEntry) => {
  for (const [groupId, before] of entry.children) {
    const group = findTopLevelItem(day, groupId);
    if (!group?.children?.length) continue;
    const childrenById = new Map(
      group.children.map((child) => [child.uniqueId, child]),
    );
    const others = group.children.filter(
      (child) => !before.includes(child.uniqueId),
    );
    group.children = [
      ...before.flatMap((id) => childrenById.get(id) ?? []),
      ...others,
    ];
  }
};

/**
 * Shows the given items and children again.
 * @returns How many of them are still in the day.
 */
const showItems = (day: DateInfo, ids: string[]) => {
  const wanted = new Set(ids);
  let found = 0;
  const show = (item: MediaItem) => {
    if (!wanted.has(item.uniqueId)) return;
    item.hidden = false;
    found++;
  };
  for (const section of day.mediaSections) {
    for (const item of section.items ?? []) {
      show(item);
      item.children?.forEach(show);
    }
  }
  return found;
};

/** The items the entry would put back that are nowhere in the day anymore. */
const getMissingItems = (entry: MediaUndoEntry, now: DayLayout) =>
  [...entry.sections.values()]
    .flat()
    .filter((id) => !now.items.has(id) && !entry.removed.has(id));

const hasMissingSection = (entry: MediaUndoEntry, now: DayLayout) =>
  [...entry.sections.keys()].some((sectionId) => !now.sections.has(sectionId));

const saveWatchedLayoutIfNeeded = (day: DateInfo) => {
  const hasWatchedMedia = day.mediaSections.some((section) =>
    section.items?.some((item) => item.source === 'watched'),
  );
  if (hasWatchedMedia) void saveWatchedMediaLayout(day.mediaSections);
};

/**
 * Undoes one change.
 * @returns Whether it could be undone.
 */
const applyUndo = (entry: MediaUndoEntry) => {
  const day = getSelectedDay();
  if (!day?.mediaSections) return false;
  const now = captureLayout(day);

  const missingItems = getMissingItems(entry, now);
  if (missingItems.length || hasMissingSection(entry, now)) {
    log('Media list change no longer undoable', 'mediaList', 'warn', {
      kind: entry.kind,
      missingItems: missingItems.length,
      sections: [...entry.sections.keys()].filter(
        (sectionId) => !now.sections.has(sectionId),
      ),
    });
    return false;
  }

  restoreSections(day, entry, now);
  restorePlaces(day, entry);
  restoreChildrenOrder(day, entry);
  const shownCount = showItems(day, entry.hidden);
  const rearranged =
    entry.sections.size > 0 || entry.children.size > 0 || entry.places.size > 0;
  if (!rearranged && !shownCount) {
    log('Hidden media items no longer in the list', 'mediaList', 'warn', {
      hidden: entry.hidden.length,
    });
    return false;
  }

  if (rearranged) {
    globalThis.dispatchEvent(new CustomEvent(MEDIA_LIST_RESTORED_EVENT));
  }
  if (entry.sections.size) saveWatchedLayoutIfNeeded(day);
  log('Media list change undone', 'mediaList', 'log', { kind: entry.kind });
  return true;
};

const notifyUndoFailed = () => {
  createTemporaryNotification({
    group: 'media-undo-failed',
    message: t('media-undo-failed'),
    type: 'warning',
  });
};

/**
 * Undoes the last change to the media list, or the one given if it's still
 * the last (its notification's Undo button).
 * @param entryId The change to undo, if only that one.
 * @returns Whether a change was undone.
 */
export const undoMediaListChange = (entryId?: number): boolean => {
  const dayEntries = getEntriesForCurrentDay();
  const entry = dayEntries.at(-1);
  if (!entry || (entryId !== undefined && entry.id !== entryId)) return false;

  dayEntries.pop();
  dismissUndoNotification?.();
  dismissUndoNotification = undefined;
  try {
    if (applyUndo(entry)) return true;
    notifyUndoFailed();
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { kind: entry.kind, name: 'undoMediaListChange' } },
    });
  }
  return false;
};

/**
 * Ctrl+Z (Cmd+Z on a Mac) in the media list: undoes the last change, and
 * says so, or that there's nothing left to undo for the day.
 */
export const undoMediaListChangeFromShortcut = () => {
  if (!getEntriesForCurrentDay().length) {
    createTemporaryNotification({
      group: 'media-undo-nothing',
      message: t('media-undo-nothing'),
      timeout: FEEDBACK_TIMEOUT_MS,
      type: 'info',
    });
    return;
  }
  if (!undoMediaListChange()) return;
  createTemporaryNotification({
    group: 'media-undo-done',
    message: t('media-undo-done'),
    timeout: FEEDBACK_TIMEOUT_MS,
    type: 'positive',
  });
};

/** How many changes can be undone for the day shown. */
export const getUndoableMediaChangeCount = () =>
  getEntriesForCurrentDay().length;
