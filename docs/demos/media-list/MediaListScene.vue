<template>
  <!-- A sample meeting's media list, as the media calendar shows it: for the
       docs' screenshots (see ../screenshots.mjs). -->
  <div class="demo-media-list q-pa-md">
    <MediaList
      v-for="section in sections"
      :key="`${section.config.uniqueId}-${section.items?.length}`"
      :media-list="section"
      :open-import-menu="ignore"
    />
  </div>
</template>

<script setup lang="ts">
import MediaList from 'components/media/MediaList.vue';
import { useCurrentStateStore } from 'stores/current-state';
import { computed } from 'vue';

import type { DemoOptions } from '../_harness/protocol';

import { seedSampleMeeting } from '../zoom-display-setup/program';

const props = defineProps<{ options: DemoOptions }>();

seedSampleMeeting(props.options.meeting);

const currentState = useCurrentStateStore();
const sections = computed(
  () => currentState.selectedDateObject?.mediaSections ?? [],
);

// Adding media isn't part of the demo.
const ignore = () => undefined;
</script>

<style lang="scss" scoped>
.demo-media-list {
  margin: 0 auto;
  max-width: 1100px;
}
</style>
