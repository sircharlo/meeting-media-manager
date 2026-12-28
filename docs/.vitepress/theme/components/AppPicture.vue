<template>
  <!-- A picture of the app within a page: <AppPicture name="prepare" />. -->
  <AppScreenshot :alt="text[ALTS[name]]" class="app-picture" :name="name" />
</template>

<script setup lang="ts">
import { useDocsText } from '../text.ts';
import AppScreenshot from './AppScreenshot.vue';

/** What each picture shows, for those who can't see it (docs/locales). */
const ALTS = {
  'item-menu': 'shotItemMenu',
  'main-window': 'shotMainWindow',
  'media-display': 'shotMediaDisplay',
  prepare: 'shotPrepare',
} as const;

defineProps<{
  /** The picture's name in docs/demos/screenshots.mjs. */
  name: keyof typeof ALTS;
}>();

const { text } = useDocsText();
</script>

<style scoped>
.app-picture {
  margin: 24px 0;
}
</style>
