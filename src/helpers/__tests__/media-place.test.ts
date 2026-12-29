import type { DateInfo, MediaItem, MeetingProgramPart } from 'src/types';

import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ isCoWeek: vi.fn(() => false) }));

vi.mock('src/helpers/date', () => ({
  isCoWeek: mocks.isCoWeek,
  isMwMeetingDay: () => true,
  isWeMeetingDay: () => false,
}));

import { addMediaInPlace, getMediaPlaceChoices } from '../media-place';
import { getMediaPartPlaces } from '../meeting-program';

const PARTS: MeetingProgramPart[] = [
  { begin: 40, end: 45, minutes: 15, part: 'lac-1', title: '7. A Part' },
  { begin: 50, end: 55, minutes: 30, part: 'cbs', title: '8. Bible Study' },
];
const [LAC, CBS] = PARTS as [MeetingProgramPart, MeetingProgramPart];

const media = (
  uniqueId: string,
  sortOrderOriginal: number,
  changes: Partial<MediaItem> = {},
): MediaItem => ({
  sortOrderOriginal,
  source: 'dynamic',
  title: uniqueId,
  type: 'media',
  uniqueId,
  ...changes,
});
const song = (id: string, order: number) =>
  media(id, order, { tag: { type: 'song', value: '1' } });
const paragraph = (id: string, order: number, value: string) =>
  media(id, order, { tag: { type: 'paragraph', value } });
const own = (id: string, changes: Partial<MediaItem> = {}) =>
  media(id, 0, {
    sortOrderOriginal: 'lac-0',
    source: 'additional',
    ...changes,
  });

const createDay = (section: 'lac' | 'wt', items: MediaItem[]) =>
  ({
    date: new Date(2027, 0, 6),
    mediaSections: [{ config: { uniqueId: section }, items }],
    program: { lang: 'E', meeting: 'mw', parts: PARTS },
    status: 'complete',
  }) as DateInfo;

const list = (day: DateInfo) => day.mediaSections[0]?.items ?? [];

/** Adds an item at the top of the section, as M³ does, in a place. */
const add = async (
  day: DateInfo,
  item: MediaItem,
  place: Parameters<typeof addMediaInPlace>[2],
) => {
  await addMediaInPlace(
    day,
    day.mediaSections[0]?.config.uniqueId ?? 'lac',
    place,
    () => list(day).unshift(item),
  );
  return list(day).map(({ uniqueId }) => uniqueId);
};

beforeEach(() => {
  mocks.isCoWeek.mockReturnValue(false);
});

describe('addMediaInPlace', () => {
  const lac = () => [song('s1', 39), media('a', 41), song('s2', 60)];

  it.each([
    ['the end of a part', { part: LAC }, ['s1', 'a', 'x', 's2']],
    ['a part without media', { part: CBS }, ['s1', 'a', 'x', 's2']],
    ['the beginning', { at: 'start' }, ['s1', 'x', 'a', 's2']],
    ['the end, before the last song', { at: 'end' }, ['s1', 'a', 'x', 's2']],
    ['no place', undefined, ['x', 's1', 'a', 's2']],
  ] as const)('puts media at %s', async (_name, place, expected) => {
    expect(await add(createDay('lac', lac()), own('x'), place)).toEqual(
      expected,
    );
  });

  it('puts it before the parts after its own', async () => {
    const day = createDay('lac', [song('s1', 39), media('study', 52)]);
    expect(await add(day, own('x'), { part: LAC })).toEqual([
      's1',
      'x',
      'study',
    ]);
  });

  it('shows it under the title of its part', async () => {
    const day = createDay('lac', lac());
    await add(day, own('x'), { part: CBS });
    expect(getMediaPartPlaces(day, list(day), 'lac')['x']).toMatchObject({
      first: true,
      last: true,
      part: { part: 'cbs' },
    });
  });

  it('leaves a song between the parts', async () => {
    const day = createDay('lac', lac());
    await add(day, song('x', 0), { part: LAC });
    expect(getMediaPartPlaces(day, list(day), 'lac')['x']).toBeUndefined();
  });

  it.each([
    ['6', ['s1', 'p6', 'x', 'p11', 'box', 's2']],
    ['8', ['s1', 'p6', 'x', 'p11', 'box', 's2']],
    ['15', ['s1', 'p6', 'p11', 'x', 'box', 's2']],
  ])('puts media with paragraph %s', async (paragraphs, expected) => {
    const day = createDay('wt', [
      song('s1', 1),
      paragraph('p6', 6, '6'),
      paragraph('p11', 11, '11-12'),
      media('box', 20),
      song('s2', 30),
    ]);
    expect(await add(day, own('x'), { paragraphs })).toEqual(expected);
    expect(list(day).find(({ uniqueId }) => uniqueId === 'x')?.tag).toEqual({
      type: 'paragraph',
      value: paragraphs,
    });
  });
});

describe('getMediaPartPlaces with media added to a part', () => {
  const titleOf = (items: MediaItem[], sectionId: 'ayfm' | 'lac' = 'lac') =>
    getMediaPartPlaces(createDay('lac', items), items, sectionId)['x']?.part
      ?.part;
  const added = own('x', { partParagraph: CBS.end });

  it('goes with the part it was moved in the middle of', () => {
    expect(titleOf([media('a', 41), added, media('b', 42)])).toBe('lac-1');
    expect(titleOf([media('a', 41), added, media('b', 52)])).toBe('cbs');
  });

  it('leaves its part once moved to another section', () => {
    expect(titleOf([added], 'ayfm')).toBeUndefined();
  });
});

describe('getMediaPlaceChoices', () => {
  it('lists the parts, those without media too', () => {
    const day = createDay('lac', [
      media('a', 41),
      media('b', 42, { hidden: true }),
    ]);
    expect(
      getMediaPlaceChoices(day, 'lac').map(({ count, title }) => [
        title,
        count,
      ]),
    ).toEqual([
      ['7. A Part', 1],
      ['8. Bible Study', 0],
    ]);
    expect(getMediaPlaceChoices(day, 'ayfm')).toEqual([]);
  });

  it("leaves the study out in the circuit overseer's week", () => {
    mocks.isCoWeek.mockReturnValue(true);
    expect(getMediaPlaceChoices(createDay('lac', []), 'lac')).toHaveLength(1);
  });

  it('lists the paragraphs with media, in order, without the footnotes', () => {
    const day = createDay('wt', [
      paragraph('b', 1, '11-12'),
      paragraph('a', 2, '6'),
      paragraph('a2', 3, '6'),
      paragraph('note', 4, '1500'),
    ]);
    expect(
      getMediaPlaceChoices(day, 'wt').map(({ count, paragraphs }) => [
        paragraphs,
        count,
      ]),
    ).toEqual([
      ['6', 2],
      ['11-12', 1],
    ]);
  });
});
