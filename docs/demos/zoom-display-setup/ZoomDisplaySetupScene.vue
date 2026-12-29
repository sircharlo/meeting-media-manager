<template>
  <!-- Today's media list, as the media calendar shows it, and the setup
       over it, with the bar that says when Zoom is on the TV: all the app's
       own components. -->
  <div class="demo-media-list q-pa-md">
    <MediaList
      v-for="section in sections"
      :key="`${section.config.uniqueId}-${section.items?.length}`"
      :media-list="section"
      :open-import-menu="ignore"
    />
  </div>
  <div class="demo-zoom-bar"><ZoomOnTvBar /></div>
  <DialogZoomDisplaySetup />
  <ZoomDisplaySetupTour />
</template>

<script setup lang="ts">
import DialogZoomDisplaySetup from 'components/dialog/DialogZoomDisplaySetup.vue';
import MediaList from 'components/media/MediaList.vue';
import ZoomDisplaySetupTour from 'components/ui/ZoomDisplaySetupTour.vue';
import ZoomOnTvBar from 'components/ui/ZoomOnTvBar.vue';
import {
  askZoomDisplaySetup,
  runZoomDisplaySetupAgain,
} from 'src/helpers/zoom-display-setup';
import { useCurrentStateStore } from 'stores/current-state';
import { useZoomDisplaySetupStore } from 'stores/zoom-display-setup';
import { computed, onMounted, watch } from 'vue';

import type { DemoOptions } from '../_harness/protocol';

import { seedSampleMeeting } from './program';

const props = defineProps<{ options: DemoOptions }>();

seedSampleMeeting(props.options.meeting);

const currentState = useCurrentStateStore();
const setup = useZoomDisplaySetupStore();

const sections = computed(
  () => currentState.selectedDateObject?.mediaSections ?? [],
);

// Adding media isn't part of the demo.
const ignore = () => undefined;

// Without a part picked, its tour points at the media display button, which
// isn't in the demo: it ends at once, and the closing screen follows.
watch(
  () => setup.tourStep,
  (step) => {
    if (step !== null && !setup.tourPart) setup.endTour();
  },
);

// As M³ asks before a meeting, or (with ?start=parts) as the menus open it
// again: from its parts.
onMounted(() => {
  const { meeting, start } = props.options;
  if (start === 'parts' && runZoomDisplaySetupAgain()) return;
  askZoomDisplaySetup({ key: `demo:${meeting}`, meeting });
});
</script>

<style lang="scss" scoped>
.demo-media-list {
  margin: 0 auto;
  max-width: 1100px;
  // Clear of the bar below.
  padding-bottom: 90px;
}

.demo-zoom-bar {
  bottom: 8px;
  left: 0;
  position: fixed;
  right: 0;
  z-index: 4000;
}
</style>
