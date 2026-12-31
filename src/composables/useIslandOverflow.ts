import {
  useEventListener,
  useMutationObserver,
  useResizeObserver,
} from '@vueuse/core';
import { ISLAND_BUTTONS_IN_USE } from 'src/composables/useIslandButton';
import {
  DEFAULT_ISLAND_BUTTON_ORDER,
  ISLAND_BUTTONS,
  type IslandButtonId,
} from 'src/constants/island-buttons';
import { getOverflowingButtons } from 'src/helpers/island-overflow';
import { useAppSettingsStore } from 'stores/app-settings';
import {
  computed,
  type MaybeRefOrGetter,
  onMounted,
  provide,
  reactive,
  type Ref,
  shallowRef,
  toValue,
} from 'vue';

// Between the download, the main and the display buttons.
const SEPARATORS = 2;

// The media display's button is what hides or shows the TV. The one for the
// Dev actions, in dev builds only, isn't in the menu.
const ALWAYS_SHOWN = new Set(['dev', 'display']);

const BUTTON_SELECTOR = ':scope > .q-btn[data-island-button]';

/**
 * Which of the action island's buttons go in its "More" menu, for it to fit
 * the window: those that aren't in use and were used the longest ago. They
 * keep their order, so that a button is where it's expected to be.
 * @param container The element the buttons are in.
 * @param availableWidth The width the island has to fit in.
 */
export const useIslandOverflow = (
  container: Readonly<Ref<HTMLElement | null>>,
  availableWidth: MaybeRefOrGetter<number>,
) => {
  const appSettings = useAppSettingsStore();

  const inUse = reactive<Record<string, boolean>>({});
  provide(ISLAND_BUTTONS_IN_USE, inUse);

  // The buttons that are turned on in the settings, and their widths.
  const elements = shallowRef<HTMLElement[]>([]);
  const widths = shallowRef<Record<string, number>>({});

  const getId = (element: HTMLElement) => element.dataset.islandButton ?? '';

  const findButtons = () => {
    elements.value = [
      ...(container.value?.querySelectorAll<HTMLElement>(BUTTON_SELECTOR) ??
        []),
    ];
  };

  const contents = computed(() =>
    elements.value.flatMap((element) => {
      const content = element.querySelector<HTMLElement>(
        ':scope > .q-btn__content',
      );
      return content ? [content] : [];
    }),
  );

  // Without the space around the icon and text, which is always the same.
  const measure = () => {
    widths.value = Object.fromEntries(
      elements.value.map((element) => [
        getId(element),
        Math.ceil(
          element
            .querySelector(':scope > .q-btn__content')
            ?.getBoundingClientRect().width ?? 0,
        ),
      ]),
    );
  };

  onMounted(() => {
    findButtons();
    measure();
  });
  useMutationObserver(container, findButtons, { childList: true });
  useResizeObserver(contents, measure);

  const recent = computed(() => [
    ...new Set([
      ...appSettings.islandButtonsUsed,
      ...DEFAULT_ISLAND_BUTTON_ORDER,
    ]),
  ]);

  const overflowing = computed(() => {
    const ids = elements.value.map(getId);
    return getOverflowingButtons(
      toValue(availableWidth),
      ids.map((id) => ({
        id,
        pinned: ALWAYS_SHOWN.has(id) || !!inUse[id],
        width: widths.value[id] ?? 0,
      })),
      recent.value,
      ids.includes('dev') ? SEPARATORS + 1 : SEPARATORS,
    );
  });

  const hasMore = computed(() => overflowing.value.size > 0);

  const findButton = (id: string) =>
    elements.value.find((element) => getId(element) === id);

  const overflowingButtons = computed(() =>
    ISLAND_BUTTONS.filter(({ id }) => overflowing.value.has(id)).map(
      (button) => ({
        ...button,
        disabled: !!findButton(button.id)?.matches('.disabled'),
      }),
    ),
  );

  /** What each of the island's buttons takes, to be found and hidden. */
  const attrsOf = (id: 'dev' | IslandButtonId) => ({
    class: { 'action-island__overflowing': overflowing.value.has(id) },
    'data-island-button': id,
  });

  /** Does what the button does: what that is depends on its state. */
  const openOverflowingButton = (id: IslandButtonId) => findButton(id)?.click();

  // From the menu too, so that the button then has a place.
  useEventListener(container, 'click', (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLElement>('[data-island-button]');
    const used = ISLAND_BUTTONS.find(
      ({ id }) => button && id === getId(button),
    );
    if (!used) return;
    appSettings.islandButtonsUsed = [
      used.id,
      ...recent.value.filter((id) => id !== used.id),
    ];
  });

  return { attrsOf, hasMore, openOverflowingButton, overflowingButtons };
};
