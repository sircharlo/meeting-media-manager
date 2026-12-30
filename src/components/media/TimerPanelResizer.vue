<template>
  <div
    class="timer-panel-resizer"
    :class="{ 'timer-panel-resizer--dragging': dragStart }"
  >
    <!-- For the keyboard; the edge itself is dragged. -->
    <input
      :aria-label="t('resize-timer-panel')"
      class="timer-panel-resizer__range"
      :max="maxWidth"
      :min="MIN_TIMER_PANEL_WIDTH"
      :step="KEY_STEP"
      type="range"
      :value="panelWidth"
      @input="onInput"
    />
    <div
      aria-hidden="true"
      class="timer-panel-resizer__edge"
      @dblclick="resetWidth"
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
  </div>
</template>

<script setup lang="ts">
import { useTimerPanel } from 'src/composables/useTimerPanel';
import { MIN_TIMER_PANEL_WIDTH } from 'src/constants/timer-panel';
import { onBeforeUnmount, ref } from 'vue';
import { useI18n } from 'vue-i18n';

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

const onInput = (event: Event) => {
  setWidth(Number((event.target as HTMLInputElement).value));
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
  left: 0;
  position: absolute;
  top: 0;
  width: 8px;
  z-index: 1;
}

.timer-panel-resizer__edge {
  cursor: ew-resize;
  height: 100%;
  touch-action: none;
}

.timer-panel-resizer__edge::before {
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

.timer-panel-resizer:hover .timer-panel-resizer__edge::before,
.timer-panel-resizer__range:focus-visible + .timer-panel-resizer__edge::before,
.timer-panel-resizer--dragging .timer-panel-resizer__edge::before {
  opacity: 1;
}

.timer-panel-resizer__range {
  height: 1px;
  margin: 0;
  opacity: 0;
  pointer-events: none;
  position: absolute;
  width: 1px;
}
</style>
