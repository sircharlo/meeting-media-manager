<template>
  <!-- A picture of the app in the page's language and theme, taken when the
       site is built (docs/demos/screenshots.mjs). -->
  <div class="app-screenshot">
    <img
      v-for="theme in THEMES"
      :key="theme"
      :alt="alt"
      :class="`app-screenshot__${theme}`"
      height="600"
      :loading="eager ? 'eager' : 'lazy'"
      :src="withBase(`/shots/${lang}/${name}-${theme}.webp`)"
      width="900"
    />
  </div>
</template>

<script setup lang="ts">
import { withBase } from 'vitepress';

import { useDocsText } from '../text.ts';

defineProps<{
  alt: string;
  /** Loads it with the page, for a picture at its top. */
  eager?: boolean;
  /** The demo it's taken from. */
  name: string;
}>();

const THEMES = ['light', 'dark'];
const { lang } = useDocsText();
</script>

<style scoped>
.app-screenshot {
  border-radius: 14px;
  box-shadow: var(--m3-shadow-large);
  overflow: hidden;
}

.app-screenshot img {
  display: block;
  height: auto;
  /* Not the text's margin around images. */
  margin: 0;
  width: 100%;
}

.app-screenshot .app-screenshot__dark,
.dark .app-screenshot .app-screenshot__light {
  display: none;
}

.dark .app-screenshot .app-screenshot__dark {
  display: block;
}
</style>
