<template>
  <!-- Hold-to-pan arrows on a zoomed-in image (the showImagePanButtons
       setting), on its thumbnail and in the Prepare view: for moving it in a
       straight line, which is easy to miss by dragging. pointerdown.stop: a
       press would otherwise also reach what's under them (the row's reorder
       drag, the picture's own panning). No context menu from a long press
       on a touch screen. -->
  <div class="row" @contextmenu.prevent.stop @pointerdown.stop>
    <div class="bg-semi-black row rounded-borders image-pan-arrows">
      <template v-for="(direction, index) in PAN_DIRECTIONS" :key="direction">
        <q-separator v-if="index > 0" class="bg-grey-8 q-my-xs" vertical />
        <q-badge
          color="transparent"
          style="padding: 5px; cursor: pointer"
          @pointercancel="stopArrowPan"
          @pointerdown="startArrowPan($event, direction)"
          @pointerleave="stopArrowPan"
          @pointerup="stopArrowPan"
        >
          <q-icon color="white" :name="`mmm-${direction}`" />
        </q-badge>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  PAN_DIRECTIONS,
  type PanDirection,
} from 'src/helpers/thumbnail-zoom-pan';
import { onBeforeUnmount } from 'vue';

const emit = defineEmits<{
  /** Move the view `step` pixels that way (see panArrowOffset). */
  pan: [direction: PanDirection, step: number];
}>();

// A press moves it 5px, then holding it down keeps it going, 1.5px a frame,
// from half a second on.
const PAN_ARROW_FIRST_STEP_PX = 5;
const PAN_ARROW_STEP_PX = 1.5;
const PAN_ARROW_HOLD_DELAY_MS = 500;

let panArrowTimeout: null | ReturnType<typeof setTimeout> = null;
let panArrowFrame: null | number = null;

const stopArrowPan = () => {
  if (panArrowTimeout !== null) {
    clearTimeout(panArrowTimeout);
    panArrowTimeout = null;
  }
  if (panArrowFrame !== null) {
    cancelAnimationFrame(panArrowFrame);
    panArrowFrame = null;
  }
};

// Pointer events rather than mouse ones, so an arrow can be held on a touch
// screen too. preventDefault suppresses the compatibility mouse events, so
// a media row's mouseup-driven selection doesn't fire on release.
const startArrowPan = (event: PointerEvent, direction: PanDirection) => {
  if (event.button !== 0) return;
  event.preventDefault();
  stopArrowPan();
  emit('pan', direction, PAN_ARROW_FIRST_STEP_PX);
  panArrowTimeout = setTimeout(() => {
    panArrowTimeout = null;
    const step = () => {
      emit('pan', direction, PAN_ARROW_STEP_PX);
      panArrowFrame = requestAnimationFrame(step);
    };
    step();
  }, PAN_ARROW_HOLD_DELAY_MS);
};

// The arrows can go away while one is held down (the zoom was reset, or the
// setting turned off), and then never get its pointerup.
onBeforeUnmount(stopArrowPan);
</script>

<style lang="scss" scoped>
// They sit on the image itself, which can be anything from white to black:
// a light halo stands them out from a dark image and a dark one from a light
// image, so one of the two always shows (as the thumbnail's zoom controls).
// Held down with a finger, an arrow keeps panning instead of the touch
// scrolling or selecting text.
.image-pan-arrows {
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.55),
    0 0 6px 2px rgba(0, 0, 0, 0.65);
  touch-action: none;
  user-select: none;

  :deep(.q-icon) {
    filter: drop-shadow(0 0 1px rgba(0, 0, 0, 0.9));
  }
}
</style>
