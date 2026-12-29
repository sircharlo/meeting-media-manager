<template>
  <!-- The media list with the row of buttons at the bottom of M³'s window,
       laid out as the app's main layout does: for the docs' screenshots of
       the buttons and their menus (see ../screenshots.mjs). -->
  <q-layout view="hHh LpR fFf">
    <q-page-container>
      <MediaListScene :options="options" />
    </q-page-container>
    <q-footer class="q-pb-sm bg-transparent" style="left: 50% !important">
      <ZoomOnTvBar />
      <ActionIsland />
    </q-footer>
  </q-layout>
</template>

<script setup lang="ts">
import ActionIsland from 'components/ui/ActionIsland.vue';
import ZoomOnTvBar from 'components/ui/ZoomOnTvBar.vue';

import type { DemoOptions } from '../_harness/protocol';

import MediaListScene from '../media-list/MediaListScene.vue';

defineProps<{ options: DemoOptions }>();
</script>
