import { mount } from '@vue/test-utils';
import { useMediaUndoShortcut } from 'src/composables/useMediaUndoShortcut';
import {
  isMediaUndoEnabled,
  undoMediaListChangeFromShortcut,
} from 'src/helpers/media-undo';
import { isAnyDialogOpen } from 'src/utils/dialog-plugin';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, h } from 'vue';

vi.mock('src/helpers/media-undo', () => ({
  isMediaUndoEnabled: vi.fn(() => true),
  undoMediaListChangeFromShortcut: vi.fn(),
}));

vi.mock('src/utils/dialog-plugin', () => ({
  isAnyDialogOpen: vi.fn(() => false),
}));

const Page = defineComponent({
  setup() {
    useMediaUndoShortcut();
    return () =>
      h('div', [
        h('input', { id: 'field' }),
        h('div', { contenteditable: 'true', id: 'editable' }),
        h('button', { id: 'button' }),
      ]);
  },
});

let wrapper: ReturnType<typeof mount>;

/** Presses keys on `target`, and returns the event. */
const press = (
  init: KeyboardEventInit,
  target: EventTarget = document.body,
) => {
  const event = new KeyboardEvent('keydown', {
    bubbles: true,
    cancelable: true,
    code: 'KeyZ',
    key: 'z',
    ...init,
  });
  target.dispatchEvent(event);
  return event;
};

const element = (id: string) => {
  const found = document.getElementById(id);
  if (!found) throw new Error(`No #${id}`);
  return found;
};

beforeEach(() => {
  vi.mocked(isMediaUndoEnabled).mockReturnValue(true);
  vi.mocked(isAnyDialogOpen).mockReturnValue(false);
  vi.mocked(undoMediaListChangeFromShortcut).mockClear();
  wrapper = mount(Page, { attachTo: document.body });
});

afterEach(() => {
  wrapper.unmount();
  globalThis.electronApi.PLATFORM = 'win32';
});

describe('useMediaUndoShortcut', () => {
  it('undoes with Ctrl+Z, instead of the app menu', () => {
    const event = press({ ctrlKey: true });

    expect(undoMediaListChangeFromShortcut).toHaveBeenCalledOnce();
    expect(event.defaultPrevented).toBe(true);
  });

  it('also works from a button', () => {
    press({ ctrlKey: true }, element('button'));

    expect(undoMediaListChangeFromShortcut).toHaveBeenCalledOnce();
  });

  it.each(['field', 'editable'])(
    'leaves Ctrl+Z to undo typing in a text field (%s)',
    (id) => {
      const event = press({ ctrlKey: true }, element(id));

      expect(undoMediaListChangeFromShortcut).not.toHaveBeenCalled();
      expect(event.defaultPrevented).toBe(false);
    },
  );

  it('does nothing while undo is turned off', () => {
    vi.mocked(isMediaUndoEnabled).mockReturnValue(false);

    const event = press({ ctrlKey: true });

    expect(undoMediaListChangeFromShortcut).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
  });

  it('does nothing while a dialog is open', () => {
    vi.mocked(isAnyDialogOpen).mockReturnValue(true);

    press({ ctrlKey: true });

    expect(undoMediaListChangeFromShortcut).not.toHaveBeenCalled();
  });

  it.each([
    ['Ctrl+Shift+Z', { ctrlKey: true, shiftKey: true }],
    ['Ctrl+Alt+Z', { altKey: true, ctrlKey: true }],
    ['Z alone', {}],
    ['Ctrl+Y', { code: 'KeyY', ctrlKey: true, key: 'y' }],
  ])('ignores %s', (_label, init) => {
    press(init);

    expect(undoMediaListChangeFromShortcut).not.toHaveBeenCalled();
  });

  it("goes by the letter typed, or by the key's place without a Latin one", () => {
    // AZERTY: the key in QWERTY's W place types a Z.
    press({ code: 'KeyW', ctrlKey: true, key: 'z' });
    // AZERTY: the key in QWERTY's Z place types a W.
    press({ code: 'KeyZ', ctrlKey: true, key: 'w' });
    // Cyrillic: the Z key types я.
    press({ code: 'KeyZ', ctrlKey: true, key: 'я' });

    expect(undoMediaListChangeFromShortcut).toHaveBeenCalledTimes(2);
  });

  it('undoes once while the keys are held down', () => {
    const event = press({ ctrlKey: true, repeat: true });

    expect(undoMediaListChangeFromShortcut).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(true);
  });

  it('uses Cmd+Z on a Mac', () => {
    globalThis.electronApi.PLATFORM = 'darwin';

    press({ ctrlKey: true });
    expect(undoMediaListChangeFromShortcut).not.toHaveBeenCalled();

    press({ metaKey: true });
    expect(undoMediaListChangeFromShortcut).toHaveBeenCalledOnce();
  });

  it('stops listening once the page is gone', () => {
    wrapper.unmount();

    press({ ctrlKey: true });

    expect(undoMediaListChangeFromShortcut).not.toHaveBeenCalled();
    wrapper = mount(Page, { attachTo: document.body });
  });
});
