import { useEventListener } from '@vueuse/core';
import {
  isMediaUndoEnabled,
  undoMediaListChangeFromShortcut,
} from 'src/helpers/media-undo';
import { isAnyDialogOpen } from 'src/utils/dialog-plugin';

// Where Ctrl+Z undoes typing, as usual.
const EDITABLE_SELECTOR =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"])';

const isEditable = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || !!target.closest(EDITABLE_SELECTOR));

// The Z key, by the letter it types (an AZERTY keyboard's Z is elsewhere),
// or by its place when it types no Latin letter (a Cyrillic keyboard).
const isZKey = ({ code, key }: KeyboardEvent) => {
  if (/^[a-z]$/i.test(key)) return key.toLowerCase() === 'z';
  return code === 'KeyZ';
};

// Cmd+Z on a Mac, Ctrl+Z elsewhere; not with Shift (redo) or Alt.
const isUndoShortcut = (event: KeyboardEvent) => {
  const isMac = globalThis.electronApi?.PLATFORM === 'darwin';
  const modifier = isMac
    ? event.metaKey && !event.ctrlKey
    : event.ctrlKey && !event.metaKey;
  return modifier && !event.shiftKey && !event.altKey && isZKey(event);
};

/**
 * Ctrl+Z (Cmd+Z on a Mac) undoes the last change to the media list, while
 * the component using this is shown, when undo is turned on (see
 * src/helpers/media-undo). Typing in a field keeps its own undo, and a
 * dialog keeps it for itself. The app menu's Undo (the same keys) then gets
 * nothing: it only ever undoes typing.
 */
export function useMediaUndoShortcut() {
  useEventListener(document, 'keydown', (event: KeyboardEvent) => {
    if (event.defaultPrevented || !isUndoShortcut(event)) return;
    if (isEditable(event.target) || isAnyDialogOpen()) return;
    if (!isMediaUndoEnabled()) return;

    event.preventDefault();
    // Holding the keys down doesn't undo one change after another.
    if (!event.repeat) undoMediaListChangeFromShortcut();
  });
}
