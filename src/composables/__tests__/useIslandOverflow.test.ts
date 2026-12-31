import { flushPromises, mount } from '@vue/test-utils';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import {
  type IslandButtonStatus,
  useIslandButton,
} from 'src/composables/useIslandButton';
import { useIslandOverflow } from 'src/composables/useIslandOverflow';
import {
  ISLAND_BUTTONS,
  type IslandButtonId,
} from 'src/constants/island-buttons';
import { useAppSettingsStore } from 'stores/app-settings';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, h, ref } from 'vue';

installPinia();

const ALL = ISLAND_BUTTONS.map(({ id }) => id);

const status = ref<IslandButtonStatus>('normal');
const clicked = vi.fn();

/** An island button, of which the recording's has the status above. */
const TestButton = defineComponent({
  setup: (_, { attrs }) => {
    const id = attrs['data-island-button'];
    useIslandButton(() => (id === 'recording' ? status.value : 'normal'));
    return () =>
      h('button', { class: 'q-btn', onClick: () => clicked(id) }, [
        h('span', { class: 'q-btn__content' }),
      ]);
  },
});

const mountIsland = async (width: number) => {
  let island: ReturnType<typeof useIslandOverflow> | undefined;
  const wrapper = mount(
    defineComponent({
      setup: () => {
        const buttons = ref<HTMLElement | null>(null);
        island = useIslandOverflow(buttons, width);
        const { attrsOf } = island;
        return () =>
          h(
            'div',
            { ref: buttons },
            ALL.map((id) => h(TestButton, attrsOf(id))),
          );
      },
    }),
    { attachTo: document.body },
  );
  await flushPromises();
  if (!island) throw new Error('The island was not set up');
  const { hasMore, openOverflowingButton, overflowingButtons } = island;
  return {
    hasMore,
    inMenu: () => overflowingButtons.value.map(({ id }) => id),
    openOverflowingButton,
    shown: () =>
      wrapper
        .findAll('.q-btn:not(.action-island__overflowing)')
        .map((button) => button.attributes('data-island-button')),
    wrapper,
  };
};

// Room for four buttons and "More".
const NARROW = 430;

beforeEach(() => {
  status.value = 'normal';
  clicked.mockClear();
  useAppSettingsStore().islandButtonsUsed = [];
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(
    new DOMRect(0, 0, 24, 24),
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('useIslandOverflow', () => {
  it('shows every button, without a menu, while they fit', async () => {
    const { hasMore, shown } = await mountIsland(1200);

    expect(hasMore.value).toBe(false);
    expect(shown()).toEqual(ALL);
  });

  it('puts what does not fit in the menu, still there but hidden', async () => {
    const { hasMore, inMenu, shown, wrapper } = await mountIsland(NARROW);

    expect(hasMore.value).toBe(true);
    expect(shown()).toEqual(['music', 'timer', 'display', 'zoom']);
    expect(inMenu()).toEqual(ALL.filter((id) => !shown().includes(id)));
    expect(wrapper.findAll('.q-btn')).toHaveLength(ALL.length);
  });

  it('gives a button chosen in the menu the place of another', async () => {
    const { openOverflowingButton, shown } = await mountIsland(NARROW);

    openOverflowingButton('obs');
    await flushPromises();

    expect(clicked).toHaveBeenCalledExactlyOnceWith('obs');
    expect(useAppSettingsStore().islandButtonsUsed[0]).toBe('obs');
    expect(shown()).toEqual(['music', 'obs', 'display', 'zoom']);
  });

  it('brings a button out of the menu while it is in use', async () => {
    const { shown } = await mountIsland(NARROW);
    expect(shown()).not.toContain('recording');

    status.value = 'live';
    await flushPromises();
    expect(shown()).toContain('recording');

    status.value = 'normal';
    await flushPromises();
    expect(shown()).not.toContain('recording');
  });

  it("always shows the media display's button", async () => {
    const others: IslandButtonId[] = ALL.filter((id) => id !== 'display');
    useAppSettingsStore().islandButtonsUsed = others;
    const { shown } = await mountIsland(NARROW);

    expect(shown()).toContain('display');
  });
});
