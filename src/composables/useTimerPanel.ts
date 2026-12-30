import { useWindowSize } from '@vueuse/core';
import { storeToRefs } from 'pinia';
import {
  DEFAULT_TIMER_PANEL_WIDTH,
  MAX_TIMER_PANEL_WIDTH,
  MIN_TIMER_PANEL_WIDTH,
  TIMER_PANEL_WINDOW_MARGIN,
} from 'src/constants/timer-panel';
import { useAppSettingsStore } from 'stores/app-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { computed, ref } from 'vue';

// While its edge is dragged. Only the width it's left at is remembered.
const draggedWidth = ref<null | number>(null);

/**
 * The meeting timer's panel in the main window: whether it's shown, and how
 * wide it is. The width chosen is remembered as is, and only limited on
 * screen, so that a window made narrow for a while doesn't change it.
 */
export const useTimerPanel = () => {
  const { currentSettings } = storeToRefs(useCurrentStateStore());
  const { timerPanelWidth } = storeToRefs(useAppSettingsStore());
  const { width: windowWidth } = useWindowSize();

  const isTimerDocked = computed(
    () =>
      !!currentSettings.value?.enableTimerDisplay &&
      !!currentSettings.value?.timerDockedPanel,
  );

  const maxWidth = computed(() =>
    Math.min(
      MAX_TIMER_PANEL_WIDTH,
      Math.max(
        MIN_TIMER_PANEL_WIDTH,
        windowWidth.value - TIMER_PANEL_WINDOW_MARGIN,
      ),
    ),
  );

  const limitWidth = (width: number) =>
    Math.round(
      Math.min(maxWidth.value, Math.max(MIN_TIMER_PANEL_WIDTH, width)),
    );

  const panelWidth = computed(() =>
    limitWidth(draggedWidth.value ?? timerPanelWidth.value),
  );

  const dragWidth = (width: number) => {
    draggedWidth.value = limitWidth(width);
  };

  const cancelDrag = () => {
    draggedWidth.value = null;
  };

  const setWidth = (width: number) => {
    timerPanelWidth.value = limitWidth(width);
    draggedWidth.value = null;
  };

  /** Remembers the width the edge was dragged to, if it was. */
  const finishDrag = () => {
    if (draggedWidth.value !== null) setWidth(draggedWidth.value);
  };

  const resetWidth = () => {
    timerPanelWidth.value = DEFAULT_TIMER_PANEL_WIDTH;
    draggedWidth.value = null;
  };

  return {
    cancelDrag,
    dragWidth,
    finishDrag,
    isTimerDocked,
    maxWidth,
    panelWidth,
    resetWidth,
    setWidth,
    windowWidth,
  };
};
