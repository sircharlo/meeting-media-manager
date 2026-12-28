import type { DateInfo, MediaItem, MediaSectionIdentifier } from 'src/types';

import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ isCoWeek: vi.fn(() => false) }));

vi.mock('src/helpers/date', () => ({ isCoWeek: mocks.isCoWeek }));
vi.mock('src/helpers/media-sections', () => ({
  getOrCreateMediaSection: (
    sections: DateInfo['mediaSections'],
    id: MediaSectionIdentifier,
  ) => {
    let section = sections.find((s) => s.config.uniqueId === id);
    if (!section) {
      section = { config: { uniqueId: id }, items: [] };
      sections.push(section);
    }
    return section;
  },
}));

import { isInFetchedOrder, repeatMediaInParts } from '../part-repeats';

const PARTS = (
  [
    ['bible-reading', 10],
    ['ayfm-1', 20],
    ['ayfm-2', 30],
    ['cbs', 40],
  ] as const
).map(([part, begin], index) => ({
  begin,
  end: begin + 5,
  minutes: 4,
  part,
  title: `${index + 3}. Part`,
}));

const media = (
  uniqueId: string,
  sortOrderOriginal: number,
  changes: Partial<MediaItem> = {},
): MediaItem => ({
  fileUrl: `file:///C:/${uniqueId}.jpg`,
  sortOrderOriginal,
  source: 'dynamic',
  title: uniqueId,
  type: 'media',
  uniqueId,
  ...changes,
});

/** A lesson cited by the first ministry part, and again at `citedAt`. */
const lesson = (...citedAt: number[]) =>
  media('group-Lesson', 21, {
    children: ['a', 'b'].map((id, index) =>
      media(id, index, {
        citedAt: citedAt.map((paragraph) => ({ caption: 'Lesson', paragraph })),
        extractCaption: 'Lesson',
      }),
    ),
    extractCaption: 'Lesson',
  });

const createDay = (items: MediaItem[], titles = true): DateInfo => ({
  date: new Date(2027, 0, 6),
  mediaSections: [
    { config: { uniqueId: 'tgw' }, items: [] },
    { config: { uniqueId: 'ayfm' }, items },
    { config: { uniqueId: 'lac' }, items: [] },
  ],
  program: {
    lang: 'E',
    meeting: 'mw',
    parts: PARTS.map((part) => ({ ...part, title: titles ? part.title : '' })),
  },
  status: 'complete',
});

const ids = (day: DateInfo) =>
  day.mediaSections.map((section) =>
    section.items?.map((item) =>
      item.children
        ? `${item.uniqueId}(${item.children.map((c) => c.uniqueId).join()})`
        : item.uniqueId,
    ),
  );
const ayfm = (day: DateInfo) => day.mediaSections[1]?.items ?? [];

beforeEach(() => {
  mocks.isCoWeek.mockReturnValue(false);
});

describe('repeatMediaInParts', () => {
  it('lists the media two parts cite under both, in their order', () => {
    const day = createDay([lesson(31), media('c', 32)]);
    repeatMediaInParts(day);
    expect(ids(day)).toEqual([
      [],
      ['group-Lesson(a,b)', 'group-Lesson@ayfm-2(a@ayfm-2,b@ayfm-2)', 'c'],
      [],
    ]);
    expect(ayfm(day)[1]).toMatchObject({
      originalSection: 'ayfm',
      repeatOf: 'group-Lesson',
      sortOrderOriginal: 31,
    });
  });

  it("puts a repeat in its part's section", () => {
    const day = createDay([lesson(41)]);
    repeatMediaInParts(day);
    expect(ids(day)[2]).toEqual(['group-Lesson@cbs(a@cbs,b@cbs)']);
  });

  it('repeats nothing within a part, or where there is no part', () => {
    const day = createDay([lesson(22, 27)]);
    repeatMediaInParts(day);
    expect(ids(day)[1]).toEqual(['group-Lesson(a,b)']);
  });

  it("changes nothing without the parts' titles or a program", () => {
    const untitled = createDay([lesson(31)], false);
    repeatMediaInParts(untitled);
    expect(ids(untitled)[1]).toEqual(['group-Lesson(a,b)']);

    const without = createDay([lesson(31)]);
    delete without.program;
    repeatMediaInParts(without);
    expect(ids(without)[1]).toEqual(['group-Lesson(a,b)']);
  });

  it("repeats nothing in the study in the circuit overseer's week", () => {
    mocks.isCoWeek.mockReturnValue(true);
    const day = createDay([lesson(41)]);
    repeatMediaInParts(day);
    expect(ids(day)[2]).toEqual([]);
  });

  it("completes a group the other part already has, with the first's media", () => {
    const other = media('group-Other', 31, {
      children: [media('c', 0)],
      extractCaption: 'Other',
    });
    const shared = media('a', 21, {
      citedAt: [{ caption: 'Other', paragraph: 31 }],
    });
    const day = createDay([shared, other]);
    repeatMediaInParts(day);
    repeatMediaInParts(day);
    expect(ids(day)[1]).toEqual(['a', 'group-Other(c,a@ayfm-2)']);
  });

  it("keeps the repeats' place and what the user changed on them", () => {
    const day = createDay([lesson(31), media('c', 32, { hidden: true })]);
    repeatMediaInParts(day);
    const items = ayfm(day);
    const [first, repeat, last] = items;
    if (!first || !repeat?.children?.[0] || !last) throw new Error('No repeat');
    repeat.children[0].hidden = true;
    repeat.children.reverse();
    items.splice(0, 3, repeat, last, first);

    repeatMediaInParts(day);

    expect(ids(day)[1]).toEqual([
      'group-Lesson@ayfm-2(b@ayfm-2,a@ayfm-2)',
      'c',
      'group-Lesson(a,b)',
    ]);
    expect(ayfm(day)[0]?.children?.map((c) => !!c.hidden)).toEqual([
      false,
      true,
    ]);
    // Hiding it in one part leaves it in the other.
    expect(ayfm(day)[2]?.children?.some((c) => c.hidden)).toBe(false);
  });

  it('drops the repeats the parts no longer need', () => {
    const day = createDay([lesson(31)]);
    repeatMediaInParts(day);
    delete day.program;
    repeatMediaInParts(day);
    expect(ids(day)[1]).toEqual(['group-Lesson(a,b)']);
  });
});

describe('isInFetchedOrder', () => {
  it('tells when the user moved media', () => {
    const own = media('own', 0, { source: 'additional' });
    expect(
      isInFetchedOrder(createDay([media('a', 1), own, media('b', 2)])),
    ).toBe(true);
    expect(isInFetchedOrder(createDay([media('b', 2), media('a', 1)]))).toBe(
      false,
    );
  });
});
