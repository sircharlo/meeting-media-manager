<template>
  <figure class="demo-tv-dock">
    <DemoTv
      :kind="display.kind"
      :label="label"
      :picture="display.picture"
      :playing="display.playing"
      :shows-zoom="showsZoom"
    />
    <figcaption>{{ caption }}</figcaption>
    <!-- Says what the TV now shows, for screen readers. -->
    <p aria-live="polite" class="demo-tv-dock__announce">{{ label }}</p>
  </figure>
  <!-- On a narrow screen, room to scroll the page's end out from under it
       (a wide one leaves it its corner). -->
  <div class="demo-tv-dock__room" />
</template>

<script setup lang="ts">
import { computed } from 'vue';

import DemoTv from './DemoTv.vue';
import { docsText } from './messages';
import { type DemoMediaDisplay, describeTv } from './protocol';

// The TV in the hall, for a demo opened on its own (on its docs page, the
// demo has one beside it: see ZoomSetupDemo.vue), docked in a corner, over
// the app's dialogs, as the Zoom setup asks to look at the TV. Clicks go
// through it.

const props = defineProps<{
  display: DemoMediaDisplay;
  /** Zoom's window, while the media display is hidden. */
  showsZoom: boolean;
}>();

const caption = docsText('demoTv');
const label = computed(() =>
  docsText(describeTv(props.showsZoom, props.display)),
);
</script>

<style scoped>
:global(:root) {
  --demo-tv-dock-width: clamp(180px, 22vw, 320px);
}

.demo-tv-dock {
  bottom: 16px;
  filter: drop-shadow(0 6px 16px rgb(0 0 0 / 35%));
  margin: 0;
  pointer-events: none;
  position: fixed;
  right: 16px;
  width: var(--demo-tv-dock-width);
  /* Over Quasar's dialogs (6000), under its tooltips and notifications. */
  z-index: 7000;
}

.demo-tv-dock figcaption {
  background: rgb(0 0 0 / 65%);
  border-radius: 4px;
  color: #fff;
  font-size: 12px;
  margin: 6px auto 0;
  padding: 2px 8px;
  text-align: center;
  width: fit-content;
}

.demo-tv-dock__announce {
  clip-path: inset(50%);
  height: 1px;
  margin: 0;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}

.demo-tv-dock__room {
  height: calc(var(--demo-tv-dock-width) * 9 / 16 + 56px);
}

/* A screen wide enough for both leaves the TV its corner: the media list
   never goes under it. */
@media (min-width: 1000px) {
  .demo-tv-dock__room {
    display: none;
  }

  :global(#q-app:has(> .demo-tv-dock)) {
    padding-right: calc(var(--demo-tv-dock-width) + 16px);
  }
}
</style>
