import type {
  DateInfo,
  MediaItem,
  MediaSectionIdentifier,
  MeetingProgramPart,
} from 'src/types';

import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import { insertMediaInOrder, keepMediaOrder } from '../media-order';
import {
  getListedPlaceMedia,
  getOwnPlace,
  hasMediaPlaces,
  joinNeighborsPlace,
  moveMediaToPlace,
  returnMediaToPlace,
  showMediaAgain,
} from '../media-place';
import { clearMediaUndoHistory, undoMediaListChange } from '../media-undo';
import { getMediaPartPlaces } from '../meeting-program';

vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: vi.fn(),
}));

vi.mock('src/helpers/date', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  isCoWeek: () => false,
}));

installPinia({ stubActions: false });

const CONG_ID = 'cong-1';

const part = (
  id: MeetingProgramPart['part'],
  begin: number,
  end: number,
): MeetingProgramPart => ({ begin, end, minutes: 5, part: id, title: id });

const AYFM = part('ayfm-1', 20, 25);
const LAC_1 = part('lac-1', 40, 45);
const LAC_2 = part('lac-2', 50, 55);

const media = (
  uniqueId: string,
  sortOrderOriginal: number,
  originalSection: MediaSectionIdentifier,
  changes: Partial<MediaItem> = {},
): MediaItem => ({
  originalSection,
  sortOrderOriginal,
  source: 'dynamic',
  title: uniqueId,
  type: 'media',
  uniqueId,
  ...changes,
});

const setDay = (sections: Record<string, MediaItem[]>) => {
  useJwStore().lookupPeriod = {
    [CONG_ID]: [
      {
        date: new Date(2026, 10, 18),
        mediaSections: Object.entries(sections).map(([uniqueId, items]) => ({
          config: { uniqueId },
          items,
        })),
        program: { lang: 'E', meeting: 'mw', parts: [AYFM, LAC_1, LAC_2] },
        status: 'complete',
      } as DateInfo,
    ],
  };
};

const day = () => {
  const selected = useCurrentStateStore().selectedDateObject;
  if (!selected) throw new Error('No day');
  return selected;
};

const items = (sectionId: string) =>
  day().mediaSections.find(({ config }) => config.uniqueId === sectionId)
    ?.items ?? [];
const ids = (sectionId: string) =>
  items(sectionId).map(({ uniqueId }) => uniqueId);
const placeOf = (sectionId: string, uniqueId: string) =>
  getMediaPartPlaces(day(), items(sectionId), sectionId)[uniqueId];

const setMidweek = () =>
  setDay({
    ayfm: [media('visit', 21, 'ayfm')],
    lac: [
      media('song', 38, 'lac', { tag: { type: 'song', value: 1 } }),
      media('a', 41, 'lac'),
      media('b', 42, 'lac'),
      media('c', 51, 'lac'),
    ],
  });

const setStudy = () =>
  setDay({
    pt: [],
    wt: [
      media('p2', 2, 'wt', { tag: { type: 'paragraph', value: 2 } }),
      media('p5', 5, 'wt', { tag: { type: 'paragraph', value: 5 } }),
      media('box', 80, 'wt'),
    ],
  });

beforeEach(() => {
  clearMediaUndoHistory();
  useCongregationSettingsStore().congregations = {
    [CONG_ID]: { ...defaultSettings, enableMediaListUndo: true },
  };
  const currentState = useCurrentStateStore();
  currentState.currentCongregation = CONG_ID;
  currentState.selectedDate = '2026/11/18';
  setMidweek();
});

describe('moving media to a part', () => {
  it("moves the meeting's media under the title of another part", () => {
    expect(moveMediaToPlace(day(), ['a'], 'lac', { part: LAC_2 })).toBe(1);

    expect(ids('lac')).toEqual(['song', 'b', 'c', 'a']);
    expect(placeOf('lac', 'a')?.part?.part).toBe('lac-2');
  });

  it('moves several items of different sections together, in order', () => {
    moveMediaToPlace(day(), ['c', 'visit'], 'lac', { part: LAC_1 });

    expect(ids('ayfm')).toEqual([]);
    expect(ids('lac')).toEqual(['song', 'a', 'b', 'visit', 'c']);
    expect(placeOf('lac', 'visit')?.part?.part).toBe('lac-1');
    expect(placeOf('lac', 'c')?.part?.part).toBe('lac-1');
  });

  it('goes with no part at the beginning of a section', () => {
    moveMediaToPlace(day(), ['c'], 'lac', { at: 'start' });

    expect(ids('lac')).toEqual(['song', 'c', 'a', 'b']);
    expect(placeOf('lac', 'c')).toBeUndefined();
  });

  it('leaves hidden media where it is', () => {
    const [, a] = items('lac');
    if (a) a.hidden = true;

    expect(moveMediaToPlace(day(), ['a'], 'ayfm', { part: AYFM })).toBe(0);
    expect(ids('lac')).toEqual(['song', 'a', 'b', 'c']);
  });

  it('can be undone, the part included', async () => {
    moveMediaToPlace(day(), ['a'], 'ayfm', { part: AYFM });
    await nextTick();
    await nextTick();
    expect(placeOf('ayfm', 'a')?.part?.part).toBe('ayfm-1');

    expect(undoMediaListChange()).toBe(true);

    expect(ids('ayfm')).toEqual(['visit']);
    expect(ids('lac')).toEqual(['song', 'a', 'b', 'c']);
    expect(placeOf('lac', 'a')?.part?.part).toBe('lac-1');
    expect(getOwnPlace(day(), 'a')).toBeUndefined();
  });

  it('can be undone when only the part changes, not the order', async () => {
    moveMediaToPlace(day(), ['b'], 'lac', { part: LAC_2 });
    moveMediaToPlace(day(), ['c'], 'lac', { part: LAC_2 });
    await nextTick();
    await nextTick();

    expect(undoMediaListChange()).toBe(true);
    expect(placeOf('lac', 'b')?.part?.part).toBe('lac-1');
  });

  it("returns the meeting's media to its own part", () => {
    expect(getOwnPlace(day(), 'a')).toBeUndefined();
    moveMediaToPlace(day(), ['a'], 'ayfm', { part: AYFM });
    expect(getOwnPlace(day(), 'a')).toMatchObject({
      part: { part: 'lac-1' },
      sectionId: 'lac',
    });

    returnMediaToPlace(day(), 'a');

    expect(ids('lac')).toEqual(['song', 'a', 'b', 'c']);
    expect(items('lac')[1]?.partParagraph).toBeUndefined();
    expect(getOwnPlace(day(), 'a')).toBeUndefined();
  });

  it('is at home again when moved back to its part', () => {
    moveMediaToPlace(day(), ['a'], 'ayfm', { part: AYFM });
    moveMediaToPlace(day(), ['a'], 'lac', { part: LAC_1 });

    expect(getOwnPlace(day(), 'a')).toBeUndefined();
  });

  it('stays in its new part once fetched again', () => {
    moveMediaToPlace(day(), ['a'], 'lac', { part: LAC_2 });
    keepMediaOrder(day());
    const kept = day().keptMediaOrder?.find(({ section }) => section === 'lac');
    const [lac] = day().mediaSections.filter(
      ({ config }) => config.uniqueId === 'lac',
    );
    if (!lac) throw new Error('No section');
    lac.items = [];

    for (const [id, order] of [
      ['a', 41],
      ['b', 42],
      ['c', 51],
    ] as const) {
      insertMediaInOrder(lac.items, media(id, order, 'lac'), kept);
    }

    expect(ids('lac')).toEqual(['b', 'c', 'a']);
    expect(placeOf('lac', 'a')?.part?.part).toBe('lac-2');
  });
});

describe('moving media to a paragraph', () => {
  beforeEach(setStudy);

  it('takes its tag, and gets its own back', () => {
    moveMediaToPlace(day(), ['p2'], 'wt', { paragraphs: '5' });
    expect(ids('wt')).toEqual(['p5', 'p2', 'box']);
    expect(placeOf('wt', 'p2')?.paragraphs).toBe('5');
    expect(getOwnPlace(day(), 'p2')).toEqual({
      paragraphs: '2',
      part: undefined,
      sectionId: 'wt',
    });

    returnMediaToPlace(day(), 'p2');
    expect(ids('wt')).toEqual(['p2', 'p5', 'box']);
    expect(items('wt')[0]?.tag?.value).toBe(2);
  });

  it('loses the tag it was given when it had none', () => {
    moveMediaToPlace(day(), ['box'], 'wt', { paragraphs: '2' });
    expect(placeOf('wt', 'box')?.paragraphs).toBe('2');

    returnMediaToPlace(day(), 'box');
    expect(items('wt').at(-1)).not.toHaveProperty('tag');
  });
});

describe('dropping media among others', () => {
  /** Puts items in a section in the order given, as a drag does. */
  const drop = (sectionId: string, order: string[], dragged: string[]) => {
    const all = day().mediaSections.flatMap((section) => section.items ?? []);
    const list = order.flatMap(
      (id) => all.find(({ uniqueId }) => uniqueId === id) ?? [],
    );
    joinNeighborsPlace(day(), sectionId, list, dragged);
    for (const section of day().mediaSections) {
      section.items =
        section.config.uniqueId === sectionId
          ? list
          : section.items?.filter(({ uniqueId }) => !order.includes(uniqueId));
    }
  };
  const partOf = (sectionId: string, id: string) =>
    placeOf(sectionId, id)?.part?.part;

  it("joins the part whose media it's dropped among", () => {
    drop('lac', ['song', 'a', 'c', 'b'], ['c']);
    expect(partOf('lac', 'c')).toBe('lac-1');
  });

  it('joins the part above it, between two parts', () => {
    drop('lac', ['song', 'a', 'b', 'visit', 'c'], ['visit']);
    expect(partOf('lac', 'visit')).toBe('lac-1');
    expect(partOf('lac', 'c')).toBe('lac-2');
  });

  it('stays in its part when only its order there changes', () => {
    drop('lac', ['song', 'b', 'a', 'c'], ['b']);
    expect(partOf('lac', 'b')).toBe('lac-1');
    expect(items('lac').some((item) => item.partParagraph !== undefined)).toBe(
      false,
    );
  });

  it('goes with no part above the first title', () => {
    drop('lac', ['song', 'c', 'a', 'b'], ['c']);
    expect(placeOf('lac', 'c')).toBeUndefined();
    expect(partOf('lac', 'a')).toBe('lac-1');
  });

  it('changes nothing when dropped back where it was', () => {
    drop('lac', ['song', 'a', 'b', 'c'], ['c']);
    expect(partOf('lac', 'c')).toBe('lac-2');
  });

  it('takes the paragraph it is dropped under, but a song keeps its tag', () => {
    setStudy();
    drop('wt', ['p5', 'p2', 'box'], ['p2']);
    expect(placeOf('wt', 'p2')?.paragraphs).toBe('5');

    setMidweek();
    drop('lac', ['a', 'song', 'b', 'c'], ['song']);
    expect(items('lac')[1]?.tag?.type).toBe('song');
    expect(items('lac')[1]?.partParagraph).toBeUndefined();
  });
});

describe('getListedPlaceMedia', () => {
  it("finds a part's media, shown and hidden", () => {
    const [, a, b] = items('lac');
    if (a) a.hidden = true;

    const listed = getListedPlaceMedia(day(), 'lac', { part: LAC_1 });
    expect(listed.shown.map(({ uniqueId }) => uniqueId)).toEqual(['b']);
    expect(listed.hidden.map(({ uniqueId }) => uniqueId)).toEqual(['a']);

    if (b) b.hidden = true;
    showMediaAgain(getListedPlaceMedia(day(), 'lac', { part: LAC_1 }).hidden);
    expect(items('lac').some(({ hidden }) => hidden)).toBe(false);
  });

  it('tells the boxes from the paragraphs', () => {
    setStudy();
    const shown = (place: Parameters<typeof getListedPlaceMedia>[2]) =>
      getListedPlaceMedia(day(), 'wt', place).shown.map(
        ({ uniqueId }) => uniqueId,
      );

    expect(shown({ other: true })).toEqual(['box']);
    expect(shown({ paragraphs: '5' })).toEqual(['p5']);
  });
});

it('only divides the days that have parts or paragraphs', () => {
  expect(hasMediaPlaces(day())).toBe(true);
  day().program = undefined;
  expect(hasMediaPlaces(day())).toBe(false);
  setStudy();
  expect(hasMediaPlaces(day())).toBe(true);
});
