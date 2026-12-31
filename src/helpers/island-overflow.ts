export interface IslandItem {
  id: string;
  /** Always worth showing: it's in use, or needs a look. */
  pinned: boolean;
  /** The width of its icon and text, without the space around them. */
  width: number;
}

// The same as in src/css/app.scss (.action-island).
const BUTTON_PADDING = 16;
const GAP = 16;
const ISLAND_PADDING = 16;
const SEPARATOR_WIDTH = 1;
const MORE_ICON_WIDTH = 24;

const getButtonWidth = (contentWidth: number) =>
  contentWidth + 2 * BUTTON_PADDING;

/** The width of the island with these buttons, side by side. */
export const getIslandWidth = (
  contentWidths: readonly number[],
  separators = 0,
) => {
  const buttons = contentWidths.reduce(
    (total, width) => total + getButtonWidth(width),
    0,
  );
  const gaps = Math.max(0, contentWidths.length + separators - 1) * GAP;
  return buttons + separators * SEPARATOR_WIDTH + gaps + 2 * ISLAND_PADDING;
};

/**
 * The buttons that go in the island's "More" menu: none while they all fit.
 * Otherwise those in use stay, then the ones used last, as many as fit beside
 * the "More" button. Without separators, which take a button's room.
 * @param availableWidth The width the island has to fit in.
 * @param items The island's buttons.
 * @param recent The buttons' ids, the one used last first.
 * @param separators How many separators there are between them.
 */
export const getOverflowingButtons = (
  availableWidth: number,
  items: readonly IslandItem[],
  recent: readonly string[],
  separators: number,
): Set<string> => {
  const widths = items.map((item) => item.width);
  if (getIslandWidth(widths, separators) <= availableWidth) return new Set();

  const getRank = ({ id, pinned }: IslandItem) => {
    const index = recent.indexOf(id);
    const position = index < 0 ? recent.length : index;
    return pinned ? position : position + recent.length + 1;
  };
  const byRank = items.toSorted((a, b) => getRank(a) - getRank(b));

  const overflowing = new Set<string>();
  const shown = [MORE_ICON_WIDTH];
  for (const { id, width } of byRank) {
    if (getIslandWidth([...shown, width]) <= availableWidth) shown.push(width);
    else overflowing.add(id);
  }
  return overflowing;
};
