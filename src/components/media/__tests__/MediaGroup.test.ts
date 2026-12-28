import { enableAutoUnmount, mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { MEDIA_LIST_RESTORED_EVENT } from 'src/helpers/media-undo';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { afterEach, describe, expect, it } from 'vitest';
import { nextTick, reactive } from 'vue';

import MediaGroup from '../MediaGroup.vue';

installQuasarPlugin();
installPinia();

const CONG_ID = '00000000-0000-4000-8000-000000000001';

const mockElement = {
  children: [
    {
      title: 'Child 1',
      type: 'media' as const,
      uniqueId: 'child-1',
    },
  ],
  title: 'Test Group',
  type: 'media' as const,
  uniqueId: 'test-group-1',
};

const findMenuItem = (label: string) =>
  [...document.body.querySelectorAll<HTMLElement>('.q-item__label')]
    .find((el) => el.textContent?.trim() === label)
    ?.closest<HTMLElement>('[role="menuitem"]');

// Move up/Move down sit in the "..." menu's "Move" submenu, as on a media
// item.
const openMoveSubmenu = async (wrapper: ReturnType<typeof mount>) => {
  await wrapper.get('button[aria-label="More options"]').trigger('click');
  await nextTick();
  findMenuItem('Move')?.click();
  await nextTick();
  await nextTick();
};

// UX-6 (full-audit-2026-09-04.md): reordering was previously drag-and-drop
// only (a pointer-driven handle with no tabindex/keyboard handler). The
// keyboard-accessible alternative for a group's own position in the
// top-level list was two header buttons; it's now the "..." menu, like a
// media item's, since those buttons looked just like the expand chevron.
// q-menu teleports its content to document.body: the menu tests attach
// there to reach it, so clear it between tests.
afterEach(() => {
  document.body.innerHTML = '';
});
// Unmounting clears an open menu's transition timer (see MediaItem.test).
// Registered after the hook above so it runs first.
enableAutoUnmount(afterEach);

describe('MediaGroup header actions', () => {
  it('has no separate move buttons in the header', () => {
    const wrapper = mount(MediaGroup, {
      props: {
        canMoveDown: true,
        canMoveUp: true,
        element: mockElement,
        expanded: false,
      },
    });

    expect(wrapper.find('button[aria-label="Move up"]').exists()).toBe(false);
    expect(wrapper.find('button[aria-label="Move down"]').exists()).toBe(false);
    expect(wrapper.find('button[aria-label="More options"]').exists()).toBe(
      true,
    );
  });

  it('disables Move up but not Move down per canMoveUp/canMoveDown, and emits move() on click', async () => {
    const wrapper = mount(MediaGroup, {
      attachTo: document.body,
      props: {
        canMoveDown: true,
        canMoveUp: false,
        element: mockElement,
        expanded: false,
      },
    });

    await openMoveSubmenu(wrapper);

    const moveUpItem = findMenuItem('Move up');
    const moveDownItem = findMenuItem('Move down');

    expect(moveUpItem?.getAttribute('aria-disabled')).toBe('true');
    expect(moveDownItem?.getAttribute('aria-disabled')).toBeNull();

    moveDownItem?.click();
    await nextTick();

    expect(wrapper.emitted('move')).toEqual([[1]]);
  });

  it('disables Move down at the end of the list and emits move(-1) for Move up', async () => {
    const wrapper = mount(MediaGroup, {
      attachTo: document.body,
      props: {
        canMoveDown: false,
        canMoveUp: true,
        element: mockElement,
        expanded: false,
      },
    });

    await openMoveSubmenu(wrapper);

    expect(findMenuItem('Move down')?.getAttribute('aria-disabled')).toBe(
      'true',
    );

    findMenuItem('Move up')?.click();
    await nextTick();

    expect(wrapper.emitted('move')).toEqual([[-1]]);
  });

  it('does not toggle the expansion panel when clicking the "..." button', async () => {
    const wrapper = mount(MediaGroup, {
      attachTo: document.body,
      props: {
        canMoveDown: true,
        canMoveUp: true,
        element: mockElement,
        expanded: false,
      },
    });

    await wrapper.get('button[aria-label="More options"]').trigger('click');

    expect(wrapper.emitted('update:expanded')).toBeUndefined();
  });

  it.each([false, true])(
    'shows the drag icon only when the "show drag handle" setting is on (%s)',
    (showMediaDragHandle) => {
      useCongregationSettingsStore().congregations = {
        [CONG_ID]: { ...defaultSettings, showMediaDragHandle },
      };
      useCurrentStateStore().currentCongregation = CONG_ID;

      const wrapper = mount(MediaGroup, {
        props: { element: mockElement, expanded: false },
      });

      expect(
        wrapper.find('.group-header-actions .media-drag-handle').exists(),
      ).toBe(showMediaDragHandle);
    },
  );

  // The whole header is the group's drag handle, like a media item's row,
  // since the drag icon can be turned off.
  it('makes the whole header the drag handle', () => {
    const wrapper = mount(MediaGroup, {
      props: { element: mockElement, expanded: false },
    });

    const header = wrapper.get('.q-expansion-item__container > .q-item');
    expect(header.classes()).toContain('section-drag-handle');
  });
});

describe('MediaGroup, after an undo', () => {
  it("takes its children's order from the store again", async () => {
    const element = reactive({
      ...mockElement,
      children: ['child-1', 'child-2', 'child-3'].map((uniqueId) => ({
        title: uniqueId,
        type: 'media' as const,
        uniqueId,
      })),
    });
    const wrapper = mount(MediaGroup, {
      props: { element, expanded: true },
    });

    // As an undo does: the store's children, in their earlier order.
    element.children = [...element.children].reverse();
    globalThis.dispatchEvent(new CustomEvent(MEDIA_LIST_RESTORED_EVENT));
    await nextTick();
    await nextTick();

    const reported = wrapper.emitted('update:children-order')?.at(-1)?.[0] as
      typeof element.children | undefined;
    expect(reported?.map((child) => child.uniqueId)).toEqual([
      'child-3',
      'child-2',
      'child-1',
    ]);
  });
});

describe('MediaGroup, hidden', () => {
  const group = () => document.body.querySelector('.media-children');

  it('goes away when hidden from its menu, opened by a right-click on its header', async () => {
    const element = reactive({
      ...mockElement,
      children: mockElement.children.map((child) => ({ ...child })),
      hidden: false,
    });
    const wrapper = mount(MediaGroup, {
      attachTo: document.body,
      props: {
        element,
        expanded: false,
        // As the media list does (see MediaList.vue).
        'onUpdate:hidden': (hidden: boolean) => {
          element.hidden = hidden;
        },
      },
    });

    await wrapper
      .get('.q-expansion-item__container > .q-item')
      .trigger('contextmenu');
    await nextTick();
    findMenuItem('Hide from media list')?.click();
    await nextTick();

    expect(element.hidden).toBe(true);
    expect(group()).toBeNull();
    // Its items stay as they were, for "Show hidden media" to bring back.
    expect(element.children.every((child) => !('hidden' in child))).toBe(true);
  });

  it.each([
    { hidden: true, name: 'is hidden itself', shown: false },
    { hidden: false, name: 'has an item shown', shown: true },
  ])('shows only while it $name', ({ hidden, shown }) => {
    mount(MediaGroup, {
      attachTo: document.body,
      props: { element: { ...mockElement, hidden }, expanded: false },
    });

    expect(!!group()).toBe(shown);
  });

  it('goes away once all its items are hidden', () => {
    mount(MediaGroup, {
      attachTo: document.body,
      props: {
        element: {
          ...mockElement,
          children: mockElement.children.map((child) => ({
            ...child,
            hidden: true,
          })),
        },
        expanded: false,
      },
    });

    expect(group()).toBeNull();
  });
});

describe('MediaGroup, in a meeting part', () => {
  it("has the part's title and length in its header", () => {
    const wrapper = mount(MediaGroup, {
      props: {
        element: mockElement,
        expanded: false,
        part: {
          begin: 1,
          end: 2,
          minutes: 4,
          part: 'ayfm-2' as const,
          title: '5. Another Visit',
        },
      },
    });
    expect(wrapper.get('.media-part-label').text()).toContain(
      '5. Another Visit',
    );
    expect(wrapper.get('.media-part-label').text()).toContain('4 min.');
  });

  it('opens when one of its items starts playing', async () => {
    const wrapper = mount(MediaGroup, {
      props: {
        element: {
          ...mockElement,
          children: mockElement.children.map((child) => ({
            ...child,
            fileUrl: 'file:///C:/media/a.jpg',
          })),
        },
        expanded: false,
      },
    });
    expect(wrapper.emitted('update:expanded')).toBeUndefined();

    // The same picture, playing from another part: not this group's.
    Object.assign(useCurrentStateStore().mediaPlaying, {
      uniqueId: 'child-1@ayfm-2',
      url: 'file:///C:/media/a.jpg',
    });
    await nextTick();
    expect(wrapper.emitted('update:expanded')).toBeUndefined();

    useCurrentStateStore().mediaPlaying.uniqueId = 'child-1';
    await nextTick();
    expect(wrapper.emitted('update:expanded')).toEqual([[true]]);
  });
});
