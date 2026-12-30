export const SORTER = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: 'base',
});

// Shared by the downloads popup's row-collapse animation and the
// meeting-check-status prune timer so the two can't drift apart.
export const DOWNLOAD_ROW_AUTO_COLLAPSE_MS = 4000;

// Below these widths of the media list itself (not of the window: the timer
// panel can take some of it), its rows are more compact - see
// useMediaListSize.
export const COMPACT_MEDIA_LIST_WIDTH = 640;
export const TINY_MEDIA_LIST_WIDTH = 420;
export const MINIMAL_MEDIA_LIST_WIDTH = 260;

// v-ripple options for a native <button>. The browser already turns Enter
// and Space into a click, so v-ripple's own key handling (Enter by default)
// would show a second ripple on top of the click's; and a keyboard click has
// no pointer position, so the ripple starts from the center.
export const NATIVE_BUTTON_RIPPLE = { center: true, keyCodes: [] as number[] };
