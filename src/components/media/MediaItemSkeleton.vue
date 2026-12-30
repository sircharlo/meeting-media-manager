<template>
  <q-item class="items-center justify-center">
    <div class="row full-width items-center justify-center">
      <div class="col-shrink">
        <q-skeleton
          class="rounded-borders media-thumbnail-frame"
          :height="height"
          type="rect"
          :width="width"
        />
      </div>
      <div class="col q-px-md">
        <q-skeleton height="16px" type="text" width="70%" />
        <q-skeleton class="q-mt-xs" height="14px" type="text" width="40%" />
      </div>
      <div class="col-shrink">
        <q-skeleton size="40px" type="QBtn" />
      </div>
    </div>
  </q-item>
</template>

<script setup lang="ts">
import { useThumbnailSize } from 'src/composables/useMediaListSize';

const { height, width } = useThumbnailSize();
</script>
