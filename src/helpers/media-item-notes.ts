import type { DateInfo, MediaItem } from 'src/types';

import { MEDIA_ITEM_NOTE_MAX_LENGTH } from 'src/constants/media';

/*
 * The operator's notes on media items (MediaItem.note): a short cue shown
 * under an item's title, in M³ only. A note belongs to its item, so it moves
 * and sorts with it; what's here keeps it when M³ replaces the item with a
 * rebuilt one.
 */

/** The item and its children, which can each have a note. */
const withChildren = (item: MediaItem) => [item, ...(item.children ?? [])];

/**
 * The id a note is kept under while its item is rebuilt: the pubMediaId of
 * an item from the meeting's publications, the same whenever the meeting is
 * fetched, or the uniqueId, which a watched file's item gets from the file.
 */
const noteIdOf = (item: MediaItem) => item.pubMediaId || item.uniqueId; // NOSONAR: '' falls back too

/**
 * A note as it's saved: on one line, without surrounding spaces, and no
 * longer than MEDIA_ITEM_NOTE_MAX_LENGTH.
 * @param note The text typed
 * @returns The note, or '' when there's nothing left of it
 */
export const normalizeMediaItemNote = (note: string) =>
  note.replaceAll(/\s+/g, ' ').trim().slice(0, MEDIA_ITEM_NOTE_MAX_LENGTH);

/**
 * Sets, changes or (with an empty note) removes the note of a day's media
 * item, wherever it is: in any section, or in a group.
 * @param day The selected day
 * @param uniqueId The item's uniqueId
 * @param note The note typed
 * @returns Whether the item was found
 */
export const setMediaItemNote = (
  day: DateInfo | null | undefined,
  uniqueId: string,
  note: string,
) => {
  const text = normalizeMediaItemNote(note);
  let found = false;
  for (const section of day?.mediaSections ?? []) {
    for (const item of (section.items ?? []).flatMap(withChildren)) {
      if (item.uniqueId !== uniqueId) continue;
      found = true;
      if (text) item.note = text;
      else delete item.note;
    }
  }
  return found;
};

/**
 * The item that replaces `existing`, with its note.
 * @param existing The item being replaced
 * @param replacement Its replacement, e.g. the item fetched again
 * @returns The replacement, with the note of `existing` if it had one
 */
export const withNoteOf = (
  existing: MediaItem,
  replacement: MediaItem,
): MediaItem =>
  existing.note ? { ...replacement, note: existing.note } : replacement;

/**
 * Keeps the notes of items M³ takes off a day's list, to give them to the
 * items that replace them (see restoreKeptMediaNotes): refreshing the
 * meeting media removes its items before fetching them again, and the
 * watched folder's items are read again from the folder.
 * @param day The day the items are taken from
 * @param items The items taken off the list
 */
export const keepMediaItemNotes = (day: DateInfo, items: MediaItem[]) => {
  for (const item of items.flatMap(withChildren)) {
    if (!item.note) continue;
    const mediaId = noteIdOf(item);
    day.keptMediaNotes = [
      ...(day.keptMediaNotes ?? []).filter((kept) => kept.mediaId !== mediaId),
      { mediaId, note: item.note },
    ];
  }
};

/**
 * Gives an item put back on a day's list (and its children) the notes kept
 * for them when the items they replace were taken off it.
 * @param day The day the item is added to
 * @param item The item added
 */
export const restoreKeptMediaNotes = (day: DateInfo, item: MediaItem) => {
  if (!day.keptMediaNotes?.length) return;
  const restoredIds = new Set<string>();
  for (const media of withChildren(item)) {
    const mediaId = noteIdOf(media);
    const kept = day.keptMediaNotes.find((entry) => entry.mediaId === mediaId);
    if (!kept) continue;
    media.note ??= kept.note;
    restoredIds.add(mediaId);
  }
  if (!restoredIds.size) return;
  const stillKept = day.keptMediaNotes.filter(
    (entry) => !restoredIds.has(entry.mediaId),
  );
  if (stillKept.length) day.keptMediaNotes = stillKept;
  else delete day.keptMediaNotes;
};
