import type { DateInfo, MediaItem, MeetingProgram } from 'src/types';

import { describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ isCoWeek: vi.fn(() => false) }));

vi.mock('src/helpers/date', () => ({ isCoWeek: mocks.isCoWeek }));

import {
  getDayPartCounts,
  getMediaPartPlaces,
  getMediaProgramPart,
  getProgramLanguages,
  getProgramPart,
  getProgramPartCounts,
  getWrittenLanguage,
  parseArticleColor,
  parseMidweekParts,
  parsePartMinutes,
} from '../meeting-program';

const heading = (pid: number, color: string, text: string) =>
  `<h3 id="p${pid}" data-pid="${pid}" class="du-fontSize--base du-color--${color}">${text}</h3>`;
const paragraph = (pid: number, text: string) =>
  `<p id="p${pid}" data-pid="${pid}">${text}</p>`;

const WEEK = [
  '<h2 id="p3" data-pid="3" class="du-color--teal-700">SECTION ONE</h2>',
  heading(4, 'teal-700', '<strong>1. First Talk</strong>'),
  paragraph(5, '(10 min.)'),
  paragraph(6, 'A picture'),
  heading(7, 'teal-700', '2. Second Talk'),
  paragraph(8, '(10 min.)'),
  heading(9, 'teal-700', '3. Reading'),
  paragraph(10, '(4 min.) Some verses'),
  '<h2 id="p11" data-pid="11" class="du-color--gold-700">SECTION TWO</h2>',
  heading(12, 'gold-700', '4. A Visit (part 2)'),
  paragraph(13, '(3 min.) HOUSE TO HOUSE'),
  heading(14, 'gold-700', '5. Another Visit'),
  paragraph(15, '(5 min.)'),
  '<h2 id="p16" data-pid="16" class="du-color--maroon-600">SECTION THREE</h2>',
  heading(17, 'maroon-600', 'Song 99'),
  heading(18, 'maroon-600', '6. A Discussion'),
  paragraph(19, '(15 min.) Discussion.'),
  heading(20, 'maroon-600', '7. A Study'),
  paragraph(21, '(30 min.)'),
  paragraph(22, 'Its picture'),
  '<h3 id="p23" data-pid="23">Last Words (3 min.)</h3>',
  paragraph(24, 'Not a part'),
];
const page = (lines: string[]) =>
  `<html><body>${lines.join('\n')}</body></html>`;

const readProgram = (): MeetingProgram => {
  const result = parseMidweekParts(page(WEEK));
  if ('found' in result) throw new Error(result.found);
  return { lang: 'E', meeting: 'mw', parts: result.parts };
};

const createDay = (changes: Partial<DateInfo> = {}): DateInfo => ({
  date: new Date(2026, 9, 13),
  mediaSections: [],
  program: readProgram(),
  status: 'complete',
  ...changes,
});

const media = (paragraphNumber: number, changes: Partial<MediaItem> = {}) =>
  ({
    sortOrderOriginal: paragraphNumber,
    source: 'dynamic',
    ...changes,
  }) as MediaItem;

describe('parsePartMinutes', () => {
  it.each([
    ['(10 min.) Discussion', 10],
    ['（10分）', 10],
    ['\u200F(\u0661\u0665 د)', 15],
    ['(4 min)', 4],
  ])('reads %s', (text, minutes) => {
    expect(parsePartMinutes(text)).toBe(minutes);
  });

  it.each(['', 'A talk (10 min.)', '(Matthew)', '(1 2)'])(
    'finds no minutes in "%s"',
    (text) => {
      expect(parsePartMinutes(text)).toBeNull();
    },
  );
});

describe('parseMidweekParts', () => {
  it('reads the parts, their lengths and their paragraphs', () => {
    expect(
      readProgram().parts?.map((p) => [
        p.part,
        p.title,
        p.minutes,
        p.begin,
        p.end,
      ]),
    ).toEqual([
      ['treasures', '1. First Talk', 10, 4, 6],
      ['gems', '2. Second Talk', 10, 7, 8],
      ['bible-reading', '3. Reading', 4, 9, 10],
      ['ayfm-1', '4. A Visit (part 2)', 3, 12, 13],
      ['ayfm-2', '5. Another Visit', 5, 14, 15],
      ['lac-1', '6. A Discussion', 15, 18, 19],
      ['cbs', '7. A Study', 30, 20, 22],
    ]);
  });

  it('says what it found when the week is not a usual one', () => {
    const result = parseMidweekParts(
      page(WEEK.filter((line) => !line.includes('3. Reading'))),
    );
    expect(result).toHaveProperty(
      'found',
      expect.stringContaining('tgw "1. First Talk" 10; tgw "2. Second Talk"'),
    );
  });

  it('refuses parts without a length', () => {
    expect(
      parseMidweekParts(
        page(WEEK.map((line) => line.replace('(5 min.)', 'Soon'))),
      ),
    ).toHaveProperty('found', expect.stringContaining('null'));
  });

  it('refuses a length that no part has', () => {
    expect(
      parseMidweekParts(
        page(WEEK.map((line) => line.replace('(5 min.)', '(500 min.)'))),
      ),
    ).toHaveProperty('found', expect.stringContaining('500'));
  });

  it('says so when there are no parts at all', () => {
    expect(parseMidweekParts('<p>Hi</p>')).toEqual({
      found: 'no parts in 9 characters',
    });
  });
});

describe('parseArticleColor', () => {
  const STYLES =
    '.du-bgColor--indigo-50{background-color:#EEEEFF}.du-bgColor--indigo-600{background-color:#3F3C6D !important;color:#fff}';
  const article = (name: string) =>
    `<header><div class="du-bgColor--${name} du-margin"></div></header><div class="du-bgColor--red-100"></div>`;

  it("gives the banner's color", () => {
    expect(parseArticleColor(article('indigo-600'), STYLES)).toEqual({
      color: '#3f3c6d',
    });
  });

  it('says what is missing', () => {
    expect(parseArticleColor(article('teal-500'), STYLES)).toEqual({
      found: 'no color for teal-500',
    });
    expect(parseArticleColor('<header></header>', STYLES)).toEqual({
      found: 'banner classes: ',
    });
  });
});

describe('getProgramLanguages', () => {
  it('takes the written language of a sign language', () => {
    expect(getWrittenLanguage('LSQ')).toBe('F');
    expect(getWrittenLanguage('F')).toBe('F');
  });

  it('ends with English, without its titles', () => {
    expect(getProgramLanguages(['LSQ', '', undefined, 'F', 'S'])).toEqual([
      { lang: 'F', useTitles: true },
      { lang: 'S', useTitles: true },
      { lang: 'E', useTitles: false },
    ]);
    expect(getProgramLanguages(['ASL', null])).toEqual([
      { lang: 'E', useTitles: true },
    ]);
  });
});

describe('the parts of a day', () => {
  it("counts the workbook's parts, unless the user chose", () => {
    const day = createDay();
    expect(getProgramPartCounts(day.program)).toEqual({ ayfm: 2, lac: 1 });
    expect(getDayPartCounts(day)).toEqual({ ayfm: 2, lac: 1 });
    expect(
      getDayPartCounts({ ...day, timerPartCounts: { ayfm: 4, lac: 1 } }),
    ).toEqual({ ayfm: 4, lac: 1 });
    expect(getDayPartCounts(createDay({ program: undefined }))).toBeUndefined();
  });

  it('leaves only the section the user gave other parts', () => {
    const day = createDay({ timerPartCounts: { ayfm: 4, lac: 1 } });
    expect(getProgramPart(day, 'ayfm-1')).toBeUndefined();
    expect(getProgramPart(day, 'lac-1')?.title).toBe('6. A Discussion');
    expect(getProgramPart(day, 'gems')?.title).toBe('2. Second Talk');
  });

  it('finds the part a media item comes from', () => {
    const day = createDay();
    expect(getMediaProgramPart(day, media(6))?.part).toBe('treasures');
    expect(getMediaProgramPart(day, media(13))?.part).toBe('ayfm-1');
    expect(getMediaProgramPart(day, media(22))?.part).toBe('cbs');
  });

  it('gives no part to songs and added media', () => {
    const day = createDay();
    expect(getMediaProgramPart(day, media(17))).toBeUndefined();
    expect(
      getMediaProgramPart(day, media(6, { source: 'additional' })),
    ).toBeUndefined();
  });

  it("gives no part to the study in the circuit overseer's week", () => {
    mocks.isCoWeek.mockReturnValueOnce(true);
    expect(getMediaProgramPart(createDay(), media(22))).toBeUndefined();
  });
});

describe('getMediaPartPlaces', () => {
  const item = (id: string, pid: number, changes: Partial<MediaItem> = {}) =>
    media(pid, { uniqueId: id, ...changes });
  const own = (id: string, changes: Partial<MediaItem> = {}) =>
    item(id, 0, { source: 'additional', ...changes });
  /** "id:part", with [ and ] where a band starts and ends. */
  const describePlaces = (items: MediaItem[], day = createDay()) =>
    Object.entries(getMediaPartPlaces(day, items)).map(
      ([id, { first, last, part }]) =>
        `${first ? '[' : ''}${id}:${part?.part}${last ? ']' : ''}`,
    );

  it('puts the neighbors of a part together', () => {
    expect(
      describePlaces([
        item('a', 5),
        item('b', 6),
        item('song', 17, { tag: { type: 'song', value: 99 } }),
        item('c', 19),
      ]),
    ).toEqual(['[a:treasures', 'b:treasures]', '[c:lac-1]']);
  });

  it('gives a part with only a group its own band', () => {
    expect(
      describePlaces([
        item('g', 13, { children: [item('x', 0)] }),
        item('h', 15, { children: [item('y', 0)] }),
        item('i', 15),
      ]),
    ).toEqual(['[g:ayfm-1]', '[h:ayfm-2', 'i:ayfm-2]']);
  });

  it("keeps the user's media between two items of a part, not after them", () => {
    expect(
      describePlaces([
        own('u'),
        item('a', 5),
        own('v'),
        item('b', 6),
        own('w'),
      ]),
    ).toEqual(['[a:treasures', 'v:treasures', 'b:treasures]']);
  });

  it('starts over after a song or a divider', () => {
    for (const separator of [
      own('s', { tag: { type: 'song', value: 1 } }),
      own('s', { type: 'divider' }),
    ]) {
      expect(
        describePlaces([item('a', 5), own('u'), separator, item('b', 6)]),
      ).toEqual(['[a:treasures]', '[b:treasures]']);
    }
  });

  it('passes over hidden media', () => {
    expect(
      describePlaces([
        item('a', 5, { hidden: true }),
        item('b', 6),
        item('g', 13, { children: [item('x', 0, { hidden: true })] }),
      ]),
    ).toEqual(['[b:treasures]']);
  });

  it("puts the study's pictures under their paragraphs, not its songs", () => {
    const picture = (id: string, value: number | string) =>
      item(id, 0, { tag: { type: 'paragraph', value } });
    const places = getMediaPartPlaces(
      createDay({ program: undefined }),
      [
        own('song', { tag: { type: 'song', value: 16 } }),
        picture('a', 6),
        own('video'),
        picture('b', '6'),
        own('after'),
        picture('c', '9, 11-12'),
        item('box', 0),
      ],
      'wt',
    );
    expect(
      Object.entries(places).map(([id, { first, last, other, paragraphs }]) => [
        id,
        other ? 'other' : paragraphs,
        first,
        last,
      ]),
    ).toEqual([
      ['a', '6', true, false],
      ['video', '6', false, false],
      ['b', '6', false, true],
      ['c', '9, 11-12', true, true],
      ['box', 'other', true, true],
    ]);
  });

  it("gives the study's media no heading when it has no paragraphs at all", () => {
    expect(
      getMediaPartPlaces(createDay(), [item('a', 11), item('b', 19)], 'wt'),
    ).toEqual({});
  });

  it('gives none without a program or its titles', () => {
    expect(
      describePlaces([item('a', 5)], createDay({ program: undefined })),
    ).toEqual([]);
    const day = createDay();
    day.program?.parts?.forEach((part) => (part.title = ''));
    expect(describePlaces([item('a', 5)], day)).toEqual([]);
  });
});
