<template>
  <!-- Today's media list, as the media calendar shows it, and the setup
       over it: both the app's own components. -->
  <div class="demo-media-list q-pa-md">
    <MediaList
      v-for="section in sections"
      :key="`${section.config.uniqueId}-${section.items?.length}`"
      :media-list="section"
      :open-import-menu="ignore"
    />
  </div>
  <DialogZoomDisplaySetup />
</template>

<script setup lang="ts">
import DialogZoomDisplaySetup from 'components/dialog/DialogZoomDisplaySetup.vue';
import MediaList from 'components/media/MediaList.vue';
import {
  askZoomDisplaySetup,
  runZoomDisplaySetupAgain,
} from 'src/helpers/zoom-display-setup';
import { useCurrentStateStore } from 'stores/current-state';
import { useZoomDisplaySetupStore } from 'stores/zoom-display-setup';
import { computed, onMounted, watch } from 'vue';

import { tellDocsPage } from '../_harness/docs-page';
import { DEMO_MESSAGES, type DemoOptions } from '../_harness/protocol';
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

// The TV beside the demo, on the docs page, shows what the hall would: the
// media display, or Zoom's window once it's hidden.
watch(
  () => currentState.mediaWindowVisible,
  (visible) => tellDocsPage({ type: DEMO_MESSAGES.mediaWindow, visible }),
  { immediate: true },
);

// Its tour points at the media display button, which isn't in the demo: it
// ends at once, and the setup's closing screen follows.
watch(
  () => setup.tourStep,
  (step) => {
    if (step !== null) setup.endTour();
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
}
</style>
