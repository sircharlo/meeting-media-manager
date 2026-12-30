import type { DateInfo, MediaItem } from 'src/types';

import { describe, expect, it } from 'vitest';

import {
  findSectionMovedTo,
  getKeptMediaOrder,
  insertMediaInOrder,
  isInFetchedOrder,
  keepMediaOrder,
} from '../media-order';

const media = (
  uniqueId: string,
  sortOrderOriginal: MediaItem['sortOrderOriginal'],
  changes: Partial<MediaItem> = {},
): MediaItem => ({
  sortOrderOriginal,
  source: 'dynamic',
  title: uniqueId,
  type: 'media',
  uniqueId,
  ...changes,
});
const own = (id: string) => media(id, 'tgw-0', { source: 'additional' });
const watched = (id: string, order = Number.MAX_SAFE_INTEGER) =>
  media(id, order, { source: 'watched' });
const ids = (items: MediaItem[]) => items.map(({ uniqueId }) => uniqueId);

const createDay = (...sections: MediaItem[][]) =>
  ({
    date: new Date(2027, 0, 6),
    mediaSections: sections.map((items, index) => ({
      config: { uniqueId: ['tgw', 'ayfm', 'lac'][index] },
      items,
    })),
    status: 'complete',
  }) as DateInfo;

/** What a refresh does: takes the fetched media off, then lists it again. */
const refresh = (items: MediaItem[]) => {
  const day = createDay(items);
  keepMediaOrder(day);
  // A second refresh before the media is back changes nothing.
  const left = items.filter((item) => item.source !== 'dynamic');
  Object.assign(day.mediaSections[0] ?? {}, { items: left });
  keepMediaOrder(day);
  items
    .filter((item) => item.source === 'dynamic')
    .sort((a, b) => Number(a.sortOrderOriginal) - Number(b.sortOrderOriginal))
    .forEach((item) =>
      insertMediaInOrder(left, item, getKeptMediaOrder(day, 'tgw')),
    );
  return ids(left);
};

describe('isInFetchedOrder', () => {
  it('tells when the user moved media', () => {
    expect(isInFetchedOrder([media('a', 1), own('x'), media('b', 2)])).toBe(
      true,
    );
    expect(isInFetchedOrder([media('b', 2), media('a', 1)])).toBe(false);
  });
});

describe('insertMediaInOrder', () => {
  it("puts fetched media after the media before it and the user's own", () => {
    const items = [media('a', 1), own('x'), media('c', 3)];
    insertMediaInOrder(items, media('b', 2));
    expect(ids(items)).toEqual(['a', 'x', 'b', 'c']);
  });

  it('lists watched files by title at the end, without moving the others', () => {
    const items = [media('b', 2), own('x'), media('a', 1)];
    for (const id of ['file 10', 'file 2']) {
      insertMediaInOrder(items, watched(id));
    }
    expect(ids(items)).toEqual(['b', 'x', 'a', 'file 2', 'file 10']);
  });

  it('gives a watched file the place it was saved with', () => {
    const items = [media('a', 1), media('b', 2), watched('z', 2.5)];
    insertMediaInOrder(items, watched('w', 1.5));
    insertMediaInOrder(items, watched('y', 2.25));
    expect(ids(items)).toEqual(['a', 'w', 'b', 'y', 'z']);
  });
});

describe('keepMediaOrder', () => {
  it.each([
    ['the order of the program', [media('a', 1), media('b', 2), own('x')]],
    [
      'the order the user gave it',
      [media('c', 3), own('x'), media('a', 1), own('y'), media('b', 2)],
    ],
    ['an own item first', [own('x'), media('a', 1), media('b', 2)]],
    [
      'a repeat of the same media',
      [
        media('a@2', 5, { pubMediaId: 'pm', repeatOf: 'a' }),
        own('x'),
        media('a', 1, { pubMediaId: 'pm' }),
      ],
    ],
  ])('keeps %s through a refresh', (_name, items) => {
    expect(refresh(items)).toEqual(ids(items));
  });
});

describe('findSectionMovedTo', () => {
  const moved = media('a', 1, { originalSection: 'tgw' });

  it('finds the section, also once the media was taken off to be fetched', () => {
    const day = createDay([], [], [moved]);
    expect(findSectionMovedTo(day, moved, 'tgw')?.config.uniqueId).toBe('lac');

    keepMediaOrder(day);
    Object.assign(day.mediaSections[2] ?? {}, { items: [] });
    expect(findSectionMovedTo(day, moved, 'tgw')?.config.uniqueId).toBe('lac');
  });

  it('leaves media in its own section, and new media, to the program', () => {
    expect(
      findSectionMovedTo(createDay([moved], [], [moved]), moved, 'tgw'),
    ).toBeUndefined();
    expect(findSectionMovedTo(createDay([]), moved, 'tgw')).toBeUndefined();
  });
});

describe("the user's media in a part", () => {
  it('stays after the media fetched later for the parts before it', () => {
    const items = [
      media('a', 1),
      media('mine', 'tgw-0', { partParagraph: 5, source: 'additional' }),
    ];
    insertMediaInOrder(items, media('b', 2));
    expect(ids(items)).toEqual(['a', 'b', 'mine']);
  });
});
