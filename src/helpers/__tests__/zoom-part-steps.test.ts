import type {
  DateInfo,
  MediaItem,
  MediaSectionWithConfig,
  MeetingProgramPart,
} from 'src/types';

import {
  countZoomPartsInSection,
  CUSTOM_ZOOM_PART_PREFIX,
  fitZoomStepSortOrders,
  formatZoomPartName,
  getZoomPartCandidates,
  getZoomPartLabel,
  getZoomPartLook,
  getZoomPartMediaRange,
  getZoomPartNumber,
  getZoomPartOptions,
  getZoomStepCoveredMedia,
  getZoomStepParts,
  isNextZoomStep,
  isZoomStep,
  keepZoomStepsInOrder,
  listZoomSteps,
  newZoomCustomPartId,
  removeZoomPartPair,
  sortZoomPartChoices,
  syncZoomPartSteps,
  type ZoomStepItem,
  zoomStepRuns,
} from 'src/helpers/zoom-part-steps';
import { afterEach, describe, expect, it } from 'vitest';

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

const section = (
  uniqueId: string,
  items: MediaItem[],
): MediaSectionWithConfig => ({ config: { uniqueId }, items });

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

/** The section's items, steps written as `hide:<part>` / `show:<part>`. */
const layout = (s: MediaSectionWithConfig | undefined) =>
  (s?.items ?? []).map((item) =>
    isZoomStep(item)
      ? `${item.zoomStep.action}:${item.zoomStep.part}`
      : item.uniqueId,
  );

afterEach(() => {
  zoomStepRuns.clear();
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

  it("puts a part's steps around its media, or before the parts that follow", () => {
    const sections = [
      section('tgw', [
        song('opening', 0),
        partMedia('talk', 1),
        partMedia('reading', 3),
      ]),
    ];
    syncZoomPartSteps(
      sections,
      [
        { part: 'treasures', section: 'tgw' },
        { part: 'bible-reading', section: 'tgw' },
      ],
      workbookDay(),
    );
    // The gems have no media, and the reading has its steps already.
    syncZoomPartSteps(
      sections,
      [
        { part: 'treasures', section: 'tgw' },
        { part: 'gems', section: 'tgw' },
        { part: 'bible-reading', section: 'tgw' },
      ],
      workbookDay(),
    );
    expect(layout(sections[0])).toEqual([
      'opening',
      'hide:treasures',
      'talk',
      'show:treasures',
      'hide:gems',
      'show:gems',
      'hide:bible-reading',
      'reading',
      'show:bible-reading',
    ]);
  });

  it("leaves a part's media out when the user said none goes with it", () => {
    const sections = [
      section('ayfm', [partMedia('first', 4), partMedia('second', 5)]),
    ];
    syncZoomPartSteps(
      sections,
      [{ mediaIds: [], part: 'ayfm-1', section: 'ayfm' }],
      workbookDay(),
    );
    expect(layout(sections[0])).toEqual([
      'first',
      'hide:ayfm-1',
      'show:ayfm-1',
      'second',
    ]);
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

describe('getZoomPartLook', () => {
  it('shows each kind of part as Zoom would, with its glyph', () => {
    expect(getZoomPartLook('bible-reading')).toEqual({
      icon: 'mmm-bible',
      jwKeyword: 'bible-reading',
      number: 3,
      scene: 'bible',
    });
    expect(getZoomPartLook('public-talk').scene).toBe('speaker');
    expect(getZoomPartLook('treasures').scene).toBe('speaker');
    expect(getZoomPartLook('wt')).toMatchObject({
      jwKeyword: 'wt',
      scene: 'brother',
    });
  });

  it('shows two students for a student part, with its number', () => {
    expect(getZoomPartLook('ayfm-3')).toEqual({
      icon: 'mmm-groups',
      jwKeyword: 'ayfm-part',
      number: 6,
      scene: 'two',
    });
  });

  it('numbers a Living as Christians part only when the counts are known', () => {
    expect(getZoomPartLook('lac-2', { ayfm: 3, lac: 2 })).toMatchObject({
      number: 8,
      scene: 'brother',
    });
    expect(getZoomPartLook('lac-1').number).toBeUndefined();
  });

  it("shows anyone for a part of the user's own", () => {
    expect(getZoomPartLook(`${CUSTOM_ZOOM_PART_PREFIX}abc`)).toEqual({
      icon: 'mmm-video-meeting',
      scene: 'person',
    });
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

describe('countZoomPartsInSection', () => {
  const options = getZoomPartOptions('mw', {
    day: { timerPartCounts: { ayfm: 3, lac: 1 } },
  });

  it("counts a section's parts, not the study nor a part that may not be there", () => {
    expect(countZoomPartsInSection('tgw', options, [])).toBe(3);
    expect(countZoomPartsInSection('lac', options, [])).toBe(1);
    expect(
      countZoomPartsInSection('ayfm', getZoomPartOptions('mw', {}), []),
    ).toBe(3);
  });

  it("adds the user's own parts picked in it", () => {
    expect(
      countZoomPartsInSection('lac', options, [
        {
          part: `${CUSTOM_ZOOM_PART_PREFIX}a`,
          partName: 'Interview',
          section: 'lac',
        },
        { part: 'cbs', section: 'lac' },
      ]),
    ).toBe(2);
  });
});

describe('syncZoomPartSteps', () => {
  it('puts the public talk between its opening song and the end, around its media', () => {
    const sections = [
      section('pt', [
        song('song', 1),
        media('slide-1', 2),
        media('slide-2', 3),
      ]),
    ];
    syncZoomPartSteps(sections, [{ part: 'public-talk', section: 'pt' }]);
    expect(layout(sections[0])).toEqual([
      'song',
      'hide:public-talk',
      'slide-1',
      'slide-2',
      'show:public-talk',
    ]);
  });

  it('puts the public talk right after its song when it has no media', () => {
    const sections = [section('pt', [song('song', 1)])];
    syncZoomPartSteps(sections, [{ part: 'public-talk', section: 'pt' }]);
    expect(layout(sections[0])).toEqual([
      'song',
      'hide:public-talk',
      'show:public-talk',
    ]);
  });

  it('keeps the Watchtower Study between its two songs', () => {
    const sections = [
      section('wt', [song('middle', 1), media('p1', 2), song('closing', 3)]),
    ];
    syncZoomPartSteps(sections, [{ part: 'wt', section: 'wt' }]);
    expect(layout(sections[0])).toEqual([
      'middle',
      'hide:wt',
      'p1',
      'show:wt',
      'closing',
    ]);
  });

  it('puts the Congregation Bible Study around its own media', () => {
    const sections = [
      section('lac', [
        song('middle', 1),
        media('lac-video', 2),
        media('study-1', 3, { cbs: true }),
        media('study-2', 4, { cbs: true }),
        song('closing', 5),
      ]),
    ];
    syncZoomPartSteps(sections, [{ part: 'cbs', section: 'lac' }]);
    expect(layout(sections[0])).toEqual([
      'middle',
      'lac-video',
      'hide:cbs',
      'study-1',
      'study-2',
      'show:cbs',
      'closing',
    ]);
  });

  it('puts a part around the media the user picked for it', () => {
    const sections = [
      section('tgw', [
        song('opening', 1),
        media('talk-1', 2),
        media('talk-2', 3),
        media('gem', 4),
      ]),
    ];
    syncZoomPartSteps(sections, [
      { mediaIds: ['talk-2', 'talk-1'], part: 'treasures', section: 'tgw' },
    ]);
    expect(layout(sections[0])).toEqual([
      'opening',
      'hide:treasures',
      'talk-1',
      'talk-2',
      'show:treasures',
      'gem',
    ]);
  });

  it('puts parts without picked media at the end of their section, in program order', () => {
    const sections = [section('ayfm', [media('video', 1)])];
    syncZoomPartSteps(sections, [
      { part: 'ayfm-1', section: 'ayfm' },
      { part: 'ayfm-3', section: 'ayfm' },
    ]);
    expect(layout(sections[0])).toEqual([
      'video',
      'hide:ayfm-1',
      'show:ayfm-1',
      'hide:ayfm-3',
      'show:ayfm-3',
    ]);
  });

  it('keeps the steps already there, and removes those of parts no longer picked', () => {
    const sections = [section('ayfm', [media('video', 1)])];
    syncZoomPartSteps(sections, [
      { part: 'ayfm-1', section: 'ayfm' },
      { part: 'ayfm-2', section: 'ayfm' },
    ]);
    const firstPair = getZoomStepParts(sections).get('ayfm-1')?.pairId;
    // The user moved ayfm-1's hide step to the top.
    const items = sections[0]?.items ?? [];
    const hide = items.splice(1, 1)[0] as MediaItem;
    items.unshift(hide);

    const result = syncZoomPartSteps(sections, [
      { part: 'ayfm-1', section: 'ayfm' },
      { part: 'gems', section: 'ayfm' },
    ]);

    expect(result).toEqual({ added: ['gems'], removed: ['ayfm-2'] });
    expect(getZoomStepParts(sections).get('ayfm-1')?.pairId).toBe(firstPair);
    expect(layout(sections[0])).toEqual([
      'hide:ayfm-1',
      'video',
      'show:ayfm-1',
      'hide:gems',
      'show:gems',
    ]);
  });

  it('keeps a custom part with its name', () => {
    const sections = [section('lac', [])];
    syncZoomPartSteps(sections, [
      { part: 'zoom-part-a', partName: 'Interview', section: 'lac' },
    ]);
    expect(listZoomSteps(sections).map(({ item }) => item.zoomStep)).toEqual([
      expect.objectContaining({ action: 'hide', partName: 'Interview' }),
      expect.objectContaining({ action: 'show', partName: 'Interview' }),
    ]);
  });
});

describe('syncZoomPartSteps, around the study and songs', () => {
  it('puts a Living as Christians part before the study, and its steps', () => {
    const sections = [
      section('lac', [
        song('middle', 1),
        media('video', 2),
        media('study', 3, { cbs: true }),
        song('closing', 4),
      ]),
    ];
    syncZoomPartSteps(sections, [{ part: 'cbs', section: 'lac' }]);
    syncZoomPartSteps(sections, [
      { part: 'cbs', section: 'lac' },
      { part: 'zoom-part-x', partName: 'Interview', section: 'lac' },
    ]);
    expect(layout(sections[0])).toEqual([
      'middle',
      'video',
      'hide:zoom-part-x',
      'show:zoom-part-x',
      'hide:cbs',
      'study',
      'show:cbs',
      'closing',
    ]);
  });

  it('puts the steps between the songs of a section with no media yet', () => {
    const sections = [
      section('lac', [song('middle', 1), song('closing', 2)]),
      section('pt', [song('opening', 3)]),
    ];
    syncZoomPartSteps(sections, [
      { part: 'lac-1', section: 'lac' },
      { part: 'public-talk', section: 'pt' },
    ]);
    expect(layout(sections[0])).toEqual([
      'middle',
      'hide:lac-1',
      'show:lac-1',
      'closing',
    ]);
    expect(layout(sections[1])).toEqual([
      'opening',
      'hide:public-talk',
      'show:public-talk',
    ]);
  });
});

describe('getZoomPartCandidates', () => {
  const tgw = section('tgw', [
    song('opening', 1),
    media('talk', 2),
    media('gem', 3),
  ]);

  it("offers a section's media between its songs, not dividers or steps", () => {
    const withDivider = section('tgw', [
      ...(tgw.items ?? []),
      { title: 'note', type: 'divider', uniqueId: 'divider' },
    ]);
    expect(
      getZoomPartCandidates(withDivider, 'treasures').map((i) => i.uniqueId),
    ).toEqual(['talk', 'gem']);
  });

  it('offers nothing for a part with a section of its own, or for the study', () => {
    expect(
      getZoomPartCandidates(section('pt', [media('a', 1)]), 'public-talk'),
    ).toEqual([]);
    expect(
      getZoomPartCandidates(
        section('lac', [media('study', 1, { cbs: true })]),
        'cbs',
      ),
    ).toEqual([]);
    expect(getZoomPartCandidates(section('ayfm', []), 'ayfm-1')).toEqual([]);
  });

  it("leaves the study's media out for the other Living as Christians parts", () => {
    const lac = section('lac', [
      media('video', 1),
      media('study', 2, { cbs: true }),
    ]);
    expect(getZoomPartCandidates(lac, 'lac-1').map((i) => i.uniqueId)).toEqual([
      'video',
    ]);
  });
});

describe('keepZoomStepsInOrder', () => {
  it('puts a show step that ended up before its hide step right after it', () => {
    const sections = [
      section('tgw', [media('a', 1)]),
      section('ayfm', [media('b', 10)]),
    ];
    syncZoomPartSteps(sections, [{ part: 'ayfm-1', section: 'ayfm' }]);
    // The show step dragged up into the section before.
    const ayfm = sections[1]?.items ?? [];
    const show = ayfm.splice(2, 1)[0] as MediaItem;
    sections[0]?.items?.unshift(show);

    const moved = keepZoomStepsInOrder(sections);

    expect(moved.map((item) => item.zoomStep.action)).toEqual(['show']);
    expect(layout(sections[0])).toEqual(['a']);
    expect(layout(sections[1])).toEqual(['b', 'hide:ayfm-1', 'show:ayfm-1']);
  });

  it('leaves steps in order alone, even far apart', () => {
    const sections = [
      section('tgw', [media('a', 1)]),
      section('ayfm', [media('b', 10)]),
    ];
    syncZoomPartSteps(sections, [{ part: 'ayfm-1', section: 'ayfm' }]);
    const ayfm = sections[1]?.items ?? [];
    const hide = ayfm.splice(1, 1)[0] as MediaItem;
    sections[0]?.items?.push(hide);

    expect(keepZoomStepsInOrder(sections)).toEqual([]);
    expect(layout(sections[0])).toEqual(['a', 'hide:ayfm-1']);
  });
});

describe('fitZoomStepSortOrders', () => {
  it('orders steps between their neighbours, so sorting keeps them there', () => {
    const items = [media('a', 1), media('b', 2)];
    const sections = [section('tgw', items)];
    syncZoomPartSteps(sections, [
      { mediaIds: ['b'], part: 'gems', section: 'tgw' },
    ]);
    const sorted = [...(sections[0]?.items ?? [])].sort(
      (x, y) => Number(x.sortOrderOriginal) - Number(y.sortOrderOriginal),
    );
    expect(sorted.map((i) => i.uniqueId)).toEqual(
      sections[0]?.items?.map((i) => i.uniqueId),
    );
  });

  it('orders steps at the top below the first item', () => {
    const items: MediaItem[] = [media('a', 5)];
    const sections = [section('tgw', items)];
    syncZoomPartSteps(sections, [
      { mediaIds: ['a'], part: 'gems', section: 'tgw' },
    ]);
    fitZoomStepSortOrders(sections[0]?.items);
    const [hide, first] = sections[0]?.items ?? [];
    expect(Number(hide?.sortOrderOriginal)).toBeLessThan(5);
    expect(first?.uniqueId).toBe('a');
  });
});

describe('getZoomStepCoveredMedia', () => {
  it("tells which media are between a part's steps", () => {
    const sections = [
      section('tgw', [media('a', 1), media('b', 2), media('c', 3)]),
    ];
    syncZoomPartSteps(sections, [
      { mediaIds: ['b'], part: 'gems', section: 'tgw' },
    ]);
    const covered = getZoomStepCoveredMedia(sections[0]);
    expect([...covered.keys()]).toEqual(['b']);
    expect(covered.get('b')?.part).toBe('gems');
  });
});

describe('getZoomPartMediaRange', () => {
  it('spans from the first media picked to the last, skipping steps', () => {
    const sections = [
      section('ayfm', [
        media('a', 1),
        media('b', 2),
        media('c', 3),
        media('d', 4),
      ]),
    ];
    syncZoomPartSteps(sections, [
      { mediaIds: ['b'], part: 'ayfm-1', section: 'ayfm' },
    ]);
    const items = sections[0]?.items ?? [];
    expect(getZoomPartMediaRange(items, ['c', 'a'])).toEqual(['a', 'b', 'c']);
    expect(getZoomPartMediaRange(items, [])).toEqual([]);
  });
});

describe('removeZoomPartPair', () => {
  it("removes both of a part's steps, wherever they are", () => {
    const sections = [section('tgw', []), section('ayfm', [])];
    syncZoomPartSteps(sections, [{ part: 'ayfm-1', section: 'ayfm' }]);
    const ayfm = sections[1]?.items ?? [];
    sections[0]?.items?.push(ayfm.shift() as MediaItem);
    const pairId = getZoomStepParts(sections).get('ayfm-1')?.pairId ?? '';

    expect(removeZoomPartPair(sections, pairId)).toBe(2);
    expect(listZoomSteps(sections)).toEqual([]);
  });
});

describe('isNextZoomStep', () => {
  it('points at the show step once its hide step ran', () => {
    const sections = [section('ayfm', [])];
    syncZoomPartSteps(sections, [{ part: 'ayfm-1', section: 'ayfm' }]);
    const [hide, show] = (sections[0]?.items ?? []) as ZoomStepItem[];
    if (!hide || !show) throw new Error('no steps');

    expect(isNextZoomStep(show)).toBe(false);
    zoomStepRuns.set(hide.uniqueId, 1000);
    expect(isNextZoomStep(show)).toBe(true);
    expect(isNextZoomStep(hide)).toBe(false);
    zoomStepRuns.set(show.uniqueId, 2000);
    expect(isNextZoomStep(show)).toBe(false);
  });
});
