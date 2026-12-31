import { describe, expect, it } from 'vitest';

import {
  getIslandWidth,
  getOverflowingButtons,
  type IslandItem,
} from '../island-overflow';

const IDS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'];
const getItems = (changes: Record<string, Partial<IslandItem>> = {}) =>
  IDS.map((id) => ({ id, pinned: false, width: 24, ...changes[id] }));
const everything = getIslandWidth(
  IDS.map(() => 24),
  2,
);
/** What's left in the narrowest window. */
const NARROWEST = 500 - 2 * 36;

const getShown = (width: number, items: IslandItem[], recent = IDS) => {
  const overflowing = getOverflowingButtons(width, items, recent, 2);
  return items.filter(({ id }) => !overflowing.has(id));
};

describe('getOverflowingButtons', () => {
  it('shows every button while they fit', () => {
    expect(getShown(everything, getItems())).toHaveLength(IDS.length);
  });

  it('keeps the buttons used last, in their usual order', () => {
    const recent = ['h', 'b', 'g', 'a', 'c', 'd', 'e', 'f', 'i'];
    const shown = getShown(NARROWEST, getItems(), recent);

    expect(shown.map(({ id }) => id)).toEqual(['a', 'b', 'g', 'h']);
  });

  it('keeps the buttons in use, however long ago they were used', () => {
    const shown = getShown(
      NARROWEST,
      getItems({ h: { pinned: true }, i: { pinned: true, width: 70 } }),
    );
    expect(shown.map(({ id }) => id)).toEqual(['a', 'b', 'h', 'i']);
  });

  it('never makes the island wider than the window', () => {
    const items = getItems({ b: { width: 80 }, f: { width: 64 } });
    for (let width = NARROWEST; width < everything + 200; width += 7) {
      const shown = getShown(width, items);
      const hasMore = shown.length < items.length;
      const widths = shown.map((item) => item.width);
      const islandWidth = hasMore
        ? getIslandWidth([24, ...widths])
        : getIslandWidth(widths, 2);
      expect(islandWidth).toBeLessThanOrEqual(width);
    }
  });

  it('counts the text a button shows, such as the timer', () => {
    const items = getItems({ f: { width: 84 } });
    expect(getShown(everything, items).length).toBeLessThan(IDS.length);
  });

  it('puts a button that was never used last', () => {
    const shown = getShown(NARROWEST, getItems(), ['i', 'h', 'g', 'f']);
    expect(shown.map(({ id }) => id)).toEqual(['f', 'g', 'h', 'i']);
  });
});
