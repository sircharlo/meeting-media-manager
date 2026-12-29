import type { DateInfo, MediaItem, MeetingProgramPart } from 'src/types';

import {
  CUSTOM_ZOOM_PART_PREFIX,
  formatZoomPartName,
  getDayZoomParts,
  getInitialZoomParts,
  getZoomPartLabel,
  getZoomPartNumber,
  getZoomPartOptions,
  newZoomCustomPartId,
  placeZoomPartRows,
  sortZoomPartChoices,
  type ZoomPartEntry,
} from 'src/helpers/zoom-parts';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const meeting = vi.hoisted(() => ({ coWeek: false, kind: 'mw' }));

vi.mock('src/helpers/date', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  isCoWeek: () => meeting.coWeek,
  isMwMeetingDay: () => meeting.kind === 'mw',
  isWeMeetingDay: () => meeting.kind === 'we',
}));

const media = (
  uniqueId: string,
  order: number,
  extra: Partial<MediaItem> = {},
): MediaItem => ({
  sortOrderOriginal: order,
  title: uniqueId,
  type: 'media',
  uniqueId,
  ...extra,
});

const song = (uniqueId: string, order: number) =>
  media(uniqueId, order, { tag: { type: 'song', value: '1' } });

/** A day whose workbook was read: each part has 10 paragraphs, in order. */
const workbookDay = (): DateInfo => {
  const parts: [MeetingProgramPart['part'], string, number][] = [
    ['treasures', '1. A Talk', 10],
    ['gems', '2. Digging', 10],
    ['bible-reading', '3. Reading', 4],
    ['ayfm-1', '4. Starting a Conversation', 3],
    ['ayfm-2', '5. Following Up', 5],
    ['lac-1', '6. Local Needs', 15],
    ['cbs', '7. Bible Study', 30],
  ];
  return {
    date: new Date(2026, 0, 7),
    mediaSections: [],
    program: {
      lang: 'E',
      meeting: 'mw',
      parts: parts.map(([part, title, minutes], index) => ({
        begin: index * 10 + 1,
        end: index * 10 + 10,
        minutes,
        part,
        title,
      })),
    },
    status: 'complete',
  };
};

/** Media the workbook gives for its part number `n`. */
const partMedia = (uniqueId: string, n: number) =>
  media(uniqueId, (n - 1) * 10 + 5, { source: 'dynamic' });

beforeEach(() => {
  meeting.coWeek = false;
  meeting.kind = 'mw';
});

describe("the workbook's parts", () => {
  const t = (key: string) => key;

  it('gives the parts, their lengths and their titles', () => {
    const day = workbookDay();
    const options = getZoomPartOptions('mw', { day });
    expect(options.map(({ minutes, part }) => [part, minutes])).toEqual([
      ['treasures', 10],
      ['gems', 10],
      ['bible-reading', 4],
      ['ayfm-1', 3],
      ['ayfm-2', 5],
      ['lac-1', 15],
      ['cbs', 30],
    ]);
    expect(formatZoomPartName(t, { part: 'ayfm-1' }, day)).toBe(
      '4. Starting a Conversation',
    );
  });

  it('keeps the usual names without a title, or with another number of parts', () => {
    const untitled = workbookDay();
    untitled.program?.parts?.forEach((part) => (part.title = ''));
    expect(formatZoomPartName(t, { part: 'treasures' }, untitled)).toBe(
      'zoom-part-numbered',
    );

    const changed = workbookDay();
    changed.timerPartCounts = { ayfm: 3, lac: 1 };
    expect(formatZoomPartName(t, { part: 'ayfm-1' }, changed)).toBe(
      'zoom-part-numbered',
    );
    expect(
      getZoomPartOptions('mw', { day: changed }).find(
        ({ part }) => part === 'ayfm-1',
      )?.minutes,
    ).toBeUndefined();
  });
});

describe('getZoomPartOptions', () => {
  it('lists the midweek parts, with no length for parts that vary', () => {
    const options = getZoomPartOptions('mw', {
      day: { timerPartCounts: { ayfm: 4, lac: 1 } },
    });
    expect(options.map((o) => o.part)).toEqual([
      'treasures',
      'gems',
      'bible-reading',
      'ayfm-1',
      'ayfm-2',
      'ayfm-3',
      'ayfm-4',
      'lac-1',
      'cbs',
    ]);
    expect(options.find((o) => o.part === 'ayfm-2')?.minutes).toBeUndefined();
    expect(options.find((o) => o.part === 'lac-1')?.minutes).toBeUndefined();
    expect(options.find((o) => o.part === 'treasures')?.minutes).toBe(10);
    expect(options.some((o) => o.maybe)).toBe(false);
  });

  it('offers one more student part when the day has no count yet', () => {
    const options = getZoomPartOptions('mw', {});
    expect(options.filter((o) => o.section === 'ayfm')).toEqual([
      { part: 'ayfm-1', section: 'ayfm', student: true },
      { part: 'ayfm-2', section: 'ayfm', student: true },
      { part: 'ayfm-3', section: 'ayfm', student: true },
      { maybe: true, part: 'ayfm-4', section: 'ayfm', student: true },
    ]);
  });

  it("puts the circuit overseer's talks in his section in his week", () => {
    expect(
      getZoomPartOptions('mw', {
        coWeek: true,
        day: { timerPartCounts: { ayfm: 3, lac: 2 } },
      })
        .map((o) => `${o.part}@${o.section}`)
        .slice(-1),
    ).toEqual(['co-service-talk@circuit-overseer']);
    expect(getZoomPartOptions('we', { coWeek: true })).toEqual([
      { minutes: 30, part: 'public-talk', section: 'pt' },
      { minutes: 30, part: 'wt', section: 'wt' },
      { minutes: 30, part: 'co-final-talk', section: 'circuit-overseer' },
    ]);
  });
});

describe('getZoomPartNumber', () => {
  const counts = { ayfm: 4, lac: 2 };

  it('numbers the Treasures and student parts as the workbook does', () => {
    expect(getZoomPartNumber('treasures')).toBe(1);
    expect(getZoomPartNumber('gems')).toBe(2);
    expect(getZoomPartNumber('bible-reading')).toBe(3);
    expect(getZoomPartNumber('ayfm-1')).toBe(4);
    expect(getZoomPartNumber('ayfm-4')).toBe(7);
  });

  it('numbers the Living as Christians parts and the study after the student parts, if the counts are known', () => {
    expect(getZoomPartNumber('lac-1', counts)).toBe(8);
    expect(getZoomPartNumber('lac-2', counts)).toBe(9);
    expect(getZoomPartNumber('cbs', counts)).toBe(10);
    expect(getZoomPartNumber('lac-1')).toBeUndefined();
    expect(getZoomPartNumber('cbs')).toBeUndefined();
  });

  it("doesn't number the other parts", () => {
    for (const part of [
      'public-talk',
      'wt',
      'co-service-talk',
      'zoom-part-x',
    ]) {
      expect(getZoomPartNumber(part, counts)).toBeUndefined();
    }
  });
});

describe('getZoomPartLabel', () => {
  it('names parts like the timer, with their number in the program', () => {
    expect(getZoomPartLabel('treasures')).toEqual({
      key: 'treasures-talk',
      number: 1,
    });
    expect(getZoomPartLabel('ayfm-2')).toEqual({
      key: 'zoom-part-student',
      number: 5,
    });
    expect(getZoomPartLabel('public-talk')).toEqual({ key: 'public-talk' });
    expect(getZoomPartLabel('zoom-part-x', 'Interview')).toEqual({
      key: '',
      name: 'Interview',
    });
  });

  it('names a Living as Christians part like the section once numbered, by its rank otherwise', () => {
    expect(getZoomPartLabel('lac-1', undefined, { ayfm: 3, lac: 1 })).toEqual({
      key: 'lac',
      number: 7,
    });
    expect(getZoomPartLabel('lac-2')).toEqual({
      key: 'lac-part-name',
      values: { part: 2 },
    });
  });

  it("formats a part's name with its number, or gives the user's own as is", () => {
    const t = (key: string, values: Record<string, unknown>) =>
      `${key}${JSON.stringify(values)}`;
    expect(formatZoomPartName(t, { part: 'ayfm-3' })).toBe(
      'zoom-part-numbered{"name":"zoom-part-student{}","number":6}',
    );
    expect(formatZoomPartName(t, { part: 'public-talk' })).toBe(
      'public-talk{}',
    );
    expect(
      formatZoomPartName(t, { part: 'zoom-part-x', partName: 'Interview' }),
    ).toBe('Interview');
  });
});

describe('sortZoomPartChoices', () => {
  it("puts the parts picked in program order, the user's own after their section's", () => {
    const options = getZoomPartOptions('mw', {
      day: { timerPartCounts: { ayfm: 3, lac: 2 } },
    });
    const custom = {
      part: newZoomCustomPartId(),
      partName: 'Interview',
      section: 'tgw' as const,
    };
    const sorted = sortZoomPartChoices(
      [
        { part: 'cbs', section: 'lac' },
        custom,
        { part: 'ayfm-2', section: 'ayfm' },
        { part: 'treasures', section: 'tgw' },
      ],
      options,
    );
    expect(sorted.map((c) => c.part)).toEqual([
      'treasures',
      custom.part,
      'ayfm-2',
      'cbs',
    ]);
    expect(custom.part.startsWith(CUSTOM_ZOOM_PART_PREFIX)).toBe(true);
  });
});

describe('getInitialZoomParts', () => {
  const options = getZoomPartOptions('we', {});

  it("starts from the day's parts, or the public talk on the weekend", () => {
    const day: DateInfo = {
      date: new Date(2026, 0, 10),
      mediaSections: [],
      status: 'complete',
    };
    expect(getInitialZoomParts(day, 'we', options)).toEqual([
      { part: 'public-talk', section: 'pt' },
    ]);
    expect(getInitialZoomParts(day, 'mw', [])).toEqual([]);
    day.zoomParts = [{ part: 'wt', section: 'wt' }];
    expect(getInitialZoomParts(day, 'we', options)).toEqual(day.zoomParts);
  });
});

describe('getDayZoomParts', () => {
  const names = (parts: ZoomPartEntry[]) => parts.map(({ part }) => part);

  it("lists the workbook's parts, the user's own before the study", () => {
    const day = workbookDay();
    day.timerPartDurations = { 'ayfm-1': 6 };
    day.zoomParts = [
      { part: 'zoom-part-x', partName: 'Interview', section: 'lac' },
      { part: 'ayfm-1', section: 'ayfm' },
      // From when the program had more parts.
      { part: 'ayfm-4', section: 'ayfm' },
    ];
    const parts = getDayZoomParts(day);
    expect(names(parts)).toEqual([
      'treasures',
      'gems',
      'bible-reading',
      'ayfm-1',
      'ayfm-2',
      'lac-1',
      'zoom-part-x',
      'cbs',
    ]);
    expect(parts.find(({ part }) => part === 'ayfm-1')).toEqual({
      minutes: 6,
      part: 'ayfm-1',
      picked: true,
      section: 'ayfm',
      wholeSection: false,
    });
  });

  it('lists a part that may not be there only once picked', () => {
    const day: DateInfo = {
      date: new Date(2026, 0, 7),
      mediaSections: [],
      status: 'complete',
    };
    expect(names(getDayZoomParts(day))).not.toContain('ayfm-4');
    day.zoomParts = [{ part: 'ayfm-4', section: 'ayfm' }];
    expect(names(getDayZoomParts(day))).toContain('ayfm-4');
  });

  it('tells the parts that are a whole section, and nothing on a day without a meeting', () => {
    meeting.kind = 'we';
    meeting.coWeek = true;
    const day = workbookDay();
    expect(
      getDayZoomParts(day).map(({ part, wholeSection }) => [
        part,
        wholeSection,
      ]),
    ).toEqual([
      ['public-talk', true],
      ['wt', true],
      ['co-final-talk', true],
    ]);
    meeting.kind = '';
    expect(getDayZoomParts(day)).toEqual([]);
  });
});

describe('placeZoomPartRows', () => {
  /** Places all the section's parts, as `before: [parts]`. */
  const place = (
    day: DateInfo,
    items: MediaItem[],
    section: string,
    rows: string[],
  ) => {
    const entries = getDayZoomParts(day).filter((p) => p.section === section);
    const { before, end } = placeZoomPartRows(
      day,
      items,
      entries,
      entries.filter(({ part }) => rows.includes(part)),
    );
    return {
      before: Object.fromEntries(
        Object.entries(before).map(([id, parts]) => [
          id,
          parts.map(({ part }) => part),
        ]),
      ),
      end: end.map(({ part }) => part),
    };
  };

  it("puts a part without media before the next part's media", () => {
    expect(
      place(
        workbookDay(),
        [song('opening', 0), partMedia('talk', 1), partMedia('reading', 3)],
        'tgw',
        ['gems'],
      ),
    ).toEqual({ before: { reading: ['gems'] }, end: [] });
  });

  it('puts the parts after the last media at the end, before a closing song', () => {
    expect(
      place(workbookDay(), [partMedia('talk', 1)], 'tgw', [
        'gems',
        'bible-reading',
      ]),
    ).toEqual({ before: {}, end: ['gems', 'bible-reading'] });
    expect(
      place(
        workbookDay(),
        [song('middle', 0), media('mine', 1), song('closing', 99)],
        'lac',
        ['lac-1', 'cbs'],
      ),
    ).toEqual({ before: { closing: ['lac-1', 'cbs'] }, end: [] });
  });

  it('keeps the parts between the songs of a section with no media yet', () => {
    const day = workbookDay();
    expect(
      place(day, [song('middle', 0), song('closing', 99)], 'lac', ['lac-1']),
    ).toEqual({ before: { closing: ['lac-1'] }, end: [] });
    expect(place(day, [song('opening', 0)], 'tgw', ['gems'])).toEqual({
      before: {},
      end: ['gems'],
    });
    expect(place(day, [], 'ayfm', ['ayfm-1'])).toEqual({
      before: {},
      end: ['ayfm-1'],
    });
  });

  it('puts a part before the study without the workbook', () => {
    const day = workbookDay();
    delete day.program;
    expect(
      place(
        day,
        [
          song('middle', 0),
          media('video', 1),
          media('study', 2, { cbs: true }),
          song('closing', 3),
        ],
        'lac',
        ['lac-1'],
      ),
    ).toEqual({ before: { study: ['lac-1'] }, end: [] });
  });
});
