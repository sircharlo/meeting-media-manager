<template>
  <div
    :aria-label="t('resize-timer-panel')"
    aria-orientation="vertical"
    :aria-valuemax="maxWidth"
    :aria-valuemin="MIN_TIMER_PANEL_WIDTH"
    :aria-valuenow="panelWidth"
    class="timer-panel-resizer"
    :class="{ 'timer-panel-resizer--dragging': dragStart }"
    role="separator"
    tabindex="0"
    @dblclick="resetWidth"
    @keydown.left.prevent="setWidth(panelWidth + KEY_STEP)"
    @keydown.right.prevent="setWidth(panelWidth - KEY_STEP)"
    @lostpointercapture="stopDrag"
    @pointerdown.left.prevent="startDrag"
    @pointermove="drag"
  >
    <q-tooltip
      v-if="!dragStart"
      anchor="center left"
      :delay="700"
      self="center right"
    >
      {{ t('resize-timer-panel') }}
    </q-tooltip>
  </div>
</template>

<script setup lang="ts">
import { useTimerPanel } from 'src/composables/useTimerPanel';
import { MIN_TIMER_PANEL_WIDTH } from 'src/constants/timer-panel';
import { onBeforeUnmount, ref } from 'vue';
import { useI18n } from 'vue-i18n';

// The panel's edge: dragged, or moved with the arrow keys.
const KEY_STEP = 20;

const { t } = useI18n();

const {
  cancelDrag,
  dragWidth,
  finishDrag,
  maxWidth,
  panelWidth,
  resetWidth,
  setWidth,
} = useTimerPanel();

const dragStart = ref<null | { width: number; x: number }>(null);

const startDrag = (event: PointerEvent) => {
  // Keeps following the pointer when it leaves the edge, or the window.
  (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  dragStart.value = { width: panelWidth.value, x: event.clientX };
};

const drag = (event: PointerEvent) => {
  if (!dragStart.value) return;
  // The panel is on the right: it grows to the left.
  dragWidth(dragStart.value.width + dragStart.value.x - event.clientX);
};

const stopDrag = () => {
  dragStart.value = null;
  finishDrag();
};

onBeforeUnmount(cancelDrag);
</script>

<style scoped>
.timer-panel-resizer {
  bottom: 0;
  cursor: ew-resize;
  left: 0;
  position: absolute;
  top: 0;
  touch-action: none;
  width: 8px;
  /* Above the list of parts, which would take the pointer. */
  z-index: 10;
}

.timer-panel-resizer::before {
  background: var(--q-primary);
  bottom: 0;
  content: '';
  left: 0;
  opacity: 0;
  position: absolute;
  top: 0;
  transition: opacity 0.15s;
  width: 3px;
}

.timer-panel-resizer:hover::before,
.timer-panel-resizer:focus-visible::before,
.timer-panel-resizer--dragging::before {
  opacity: 1;
}

.timer-panel-resizer:focus-visible {
  outline: none;
}
</style>
