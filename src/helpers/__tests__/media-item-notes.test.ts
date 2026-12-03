import type { DateInfo, MediaItem } from 'src/types';

import { MEDIA_ITEM_NOTE_MAX_LENGTH } from 'src/constants/media';
import { describe, expect, it } from 'vitest';

import {
  keepMediaItemNotes,
  normalizeMediaItemNote,
  restoreKeptMediaNotes,
  setMediaItemNote,
  withNoteOf,
} from '../media-item-notes';

const media = (overrides: Partial<MediaItem>): MediaItem => ({
  title: 'A picture',
  type: 'media',
  uniqueId: 'item-1',
  ...overrides,
});

const dayWith = (...items: MediaItem[]): DateInfo => ({
  date: new Date(2026, 11, 6),
  mediaSections: [
    { config: { uniqueId: 'pt' }, items },
    { config: { uniqueId: 'wt' }, items: [] },
  ],
  status: 'complete',
});

describe('normalizeMediaItemNote', () => {
  it('keeps a note on one line, without surrounding spaces', () => {
    expect(normalizeMediaItemNote('  When he says\n“harvest”  ')).toBe(
      'When he says “harvest”',
    );
  });

  it('cuts a note down to the maximum length', () => {
    expect(normalizeMediaItemNote('a'.repeat(500))).toHaveLength(
      MEDIA_ITEM_NOTE_MAX_LENGTH,
    );
  });
});

describe('setMediaItemNote', () => {
  it('adds, changes and removes the note, leaving the title as it is', () => {
    const item = media({});
    const day = dayWith(item);

    expect(setMediaItemNote(day, 'item-1', ' Show at “harvest” ')).toBe(true);
    expect(item).toMatchObject({
      note: 'Show at “harvest”',
      title: 'A picture',
    });

    setMediaItemNote(day, 'item-1', 'After the second scripture');
    expect(item.note).toBe('After the second scripture');

    setMediaItemNote(day, 'item-1', '   ');
    expect(item).not.toHaveProperty('note');
    expect(item.title).toBe('A picture');
  });

  it('finds an item in a group', () => {
    const child = media({ uniqueId: 'child-1' });
    const day = dayWith(
      media({ children: [child], title: 'Group', uniqueId: 'group-1' }),
    );

    expect(setMediaItemNote(day, 'child-1', 'Second picture')).toBe(true);
    expect(child.note).toBe('Second picture');
  });

  it('says when there is no such item', () => {
    expect(setMediaItemNote(dayWith(media({})), 'other', 'x')).toBe(false);
    expect(setMediaItemNote(null, 'item-1', 'x')).toBe(false);
  });
});

describe('withNoteOf', () => {
  it("gives the replacement the replaced item's note", () => {
    const replacement = media({ title: 'Fetched again' });

    expect(withNoteOf(media({ note: 'Cue' }), replacement)).toEqual({
      ...replacement,
      note: 'Cue',
    });
    expect(withNoteOf(media({}), replacement)).toBe(replacement);
  });
});

describe('keepMediaItemNotes and restoreKeptMediaNotes', () => {
  it('gives items read or fetched again the notes of those they replace', () => {
    const day = dayWith();
    keepMediaItemNotes(day, [
      media({ note: 'Fetched cue', pubMediaId: 'w_202610_1', uniqueId: 'a' }),
      media({ note: 'Watched cue', uniqueId: 'watched-1' }),
      media({ uniqueId: 'no-note' }),
    ]);

    expect(day.keptMediaNotes).toEqual([
      { mediaId: 'w_202610_1', note: 'Fetched cue' },
      { mediaId: 'watched-1', note: 'Watched cue' },
    ]);

    // The fetched item's uniqueId can change (its file was downloaded since):
    // its pubMediaId stays the same.
    const fetched = media({ pubMediaId: 'w_202610_1', uniqueId: 'b' });
    restoreKeptMediaNotes(day, fetched);
    expect(fetched.note).toBe('Fetched cue');
    expect(day.keptMediaNotes).toEqual([
      { mediaId: 'watched-1', note: 'Watched cue' },
    ]);

    const watched = media({ uniqueId: 'watched-1' });
    restoreKeptMediaNotes(day, watched);
    expect(watched.note).toBe('Watched cue');
    expect(day).not.toHaveProperty('keptMediaNotes');
  });

  it("keeps a group's children's notes", () => {
    const day = dayWith();
    keepMediaItemNotes(day, [
      media({
        children: [media({ note: 'Child cue', pubMediaId: 'p-2' })],
        uniqueId: 'group-1',
      }),
    ]);

    const child = media({ pubMediaId: 'p-2', uniqueId: 'child' });
    restoreKeptMediaNotes(day, media({ children: [child], uniqueId: 'g' }));

    expect(child.note).toBe('Child cue');
  });

  it('keeps the latest note of an item taken off twice', () => {
    const day = dayWith();
    keepMediaItemNotes(day, [media({ note: 'Old' })]);
    keepMediaItemNotes(day, [media({ note: 'New' })]);

    expect(day.keptMediaNotes).toEqual([{ mediaId: 'item-1', note: 'New' }]);
  });

  it("doesn't replace a note the new item already has", () => {
    const day = dayWith();
    keepMediaItemNotes(day, [media({ note: 'Kept' })]);
    const item = media({ note: 'Its own' });

    restoreKeptMediaNotes(day, item);

    expect(item.note).toBe('Its own');
  });
});
