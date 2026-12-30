import { useElementSize, useWindowSize } from '@vueuse/core';
import {
  COMPACT_MEDIA_LIST_WIDTH,
  MINIMAL_MEDIA_LIST_WIDTH,
  TINY_MEDIA_LIST_WIDTH,
} from 'src/constants/general';
import { computed, inject, type InjectionKey, provide, type Ref } from 'vue';

const MEDIA_LIST_WIDTH: InjectionKey<Readonly<Ref<number>>> =
  Symbol('mediaListWidth');

const getSize = (width: Readonly<Ref<number>>) => {
  /** Smaller thumbnails and less space around everything. */
  const isCompact = computed(() => width.value < COMPACT_MEDIA_LIST_WIDTH);
  /** Smaller still, for the titles to keep some room. */
  const isTiny = computed(() => width.value < TINY_MEDIA_LIST_WIDTH);
  /** No room for thumbnails: only the titles and buttons. */
  const isMinimal = computed(() => width.value < MINIMAL_MEDIA_LIST_WIDTH);
  return { isCompact, isMinimal, isTiny };
};

/**
 * Measures the media list, for what's in it to fit its width: the window can
 * be wide, and the list narrow beside the timer panel.
 */
export const provideMediaListSize = (
  list: () => HTMLElement | null | undefined,
) => {
  const { width: windowWidth } = useWindowSize();
  const { width: measuredWidth } = useElementSize(list, undefined, {
    box: 'border-box',
  });
  // The window's until the list was measured.
  const width = computed(() => measuredWidth.value || windowWidth.value);
  provide(MEDIA_LIST_WIDTH, width);
  return getSize(width);
};

/** How much room the media list has. By the window's width outside of it. */
export const useMediaListSize = () =>
  getSize(inject(MEDIA_LIST_WIDTH, () => useWindowSize().width, true));

/** The size of the thumbnails (16:9) in the media list. */
export const useThumbnailSize = () => {
  const { isCompact, isTiny } = useMediaListSize();
  const size = computed(() => {
    if (isTiny.value) return { height: '45px', width: '80px' };
    if (isCompact.value) return { height: '56px', width: '100px' };
    return { height: '84px', width: '150px' };
  });
  return {
    height: computed(() => size.value.height),
    width: computed(() => size.value.width),
  };
};
