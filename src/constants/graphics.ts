import type { GraphicsMode } from 'src/types/settings';

/**
 * The graphics modes, in the order they trade acceleration for stability.
 * Shared with the main process so the list and its validation stay in sync.
 */
export const GRAPHICS_MODE_MIGRATION = '26.12.1 graphicsMode';

export const GRAPHICS_SETTINGS_ROUTE = '/settings/graphicsMode';

export const GRAPHICS_MODES: readonly GraphicsMode[] = [
  'full',
  'software-ui',
  'all-software',
];

export const GRAPHICS_MODE_LABEL_KEYS: Record<GraphicsMode, string> = {
  'all-software': 'graphicsMode-all-software',
  full: 'graphicsMode-full',
  'software-ui': 'graphicsMode-software-ui',
};

export const GRAPHICS_MODE_EXPLAIN_KEYS: Record<GraphicsMode, string> = {
  'all-software': 'graphicsMode-all-software-explain',
  full: 'graphicsMode-full-explain',
  'software-ui': 'graphicsMode-software-ui-explain',
};
