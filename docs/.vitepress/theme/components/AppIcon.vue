<template>
  <!-- The app's own icon file, from the repo. -->
  <!-- eslint-disable-next-line vue/no-v-html -->
  <span aria-hidden="true" class="app-icon" v-html="svg" />
</template>

<script setup lang="ts">
defineProps<{
  /** An icon's SVG source (build/icons), imported with "?raw". */
  svg: string;
}>();
</script>

<style scoped>
.app-icon {
  display: inline-flex;
  flex: none;
  height: 1.25em;
  width: 1.25em;
}

.app-icon :deep(svg) {
  fill: currentcolor;
  height: 100%;
  width: 100%;
}

/* The files have a fill of their own, which the app's icon font drops. */
.app-icon :deep(svg :not([fill='none'])) {
  fill: currentcolor;
}
</style>
