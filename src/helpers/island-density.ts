/** How close the action island's buttons are to each other. */
export type IslandDensity = 'compact' | 'normal' | 'tight';

interface IslandContent {
  buttons: number;
  /** The width of the buttons' icons and texts, without the space around them. */
  contentWidth: number;
  separators: number;
}

interface Spacing {
  /** On each side of a button's content. */
  button: number;
  gap: number;
  /** At each end of the island. */
  island: number;
  separator: number;
}

// The same as in src/css/app.scss (.action-island).
const SPACINGS: Record<IslandDensity, Spacing> = {
  compact: { button: 8, gap: 6, island: 10, separator: 1 },
  normal: { button: 16, gap: 16, island: 16, separator: 1 },
  tight: { button: 4, gap: 4, island: 8, separator: 0 },
};

export const getIslandWidth = (
  density: IslandDensity,
  { buttons, contentWidth, separators }: IslandContent,
) => {
  const { button, gap, island, separator } = SPACINGS[density];
  const shownSeparators = separator ? separators : 0;
  const gaps = Math.max(0, buttons + shownSeparators - 1);
  return (
    contentWidth +
    buttons * 2 * button +
    shownSeparators * separator +
    gaps * gap +
    2 * island
  );
};

/** The roomiest the island can be in this width. */
export const getIslandDensity = (
  availableWidth: number,
  content: IslandContent,
): IslandDensity => {
  const roomiest = (['normal', 'compact'] as const).find(
    (density) => getIslandWidth(density, content) <= availableWidth,
  );
  return roomiest ?? 'tight';
};
