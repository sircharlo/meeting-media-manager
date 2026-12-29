<template>
  <!--
    Shows a part presented from Zoom on the TV, then the media display again.
    Always the same button, whatever it does, so it keeps the focus.
  -->
  <div class="zoom-part-button row no-wrap items-center">
    <span v-if="doneAt" class="q-mr-xs text-caption text-no-wrap">
      {{ t('zoom-step-done-at', { time: doneAt }) }}
    </span>
    <q-btn
      :aria-label="t('zoom-step-label', { action, part: name })"
      :class="`zoom-part-button__btn zoom-part-button__btn--${look}`"
      :color="look === 'next' ? 'primary' : undefined"
      :data-zoom-part="part.part"
      dense
      :flat="look === 'quiet'"
      :icon="live ? 'mmm-media-display-active' : 'mmm-video-meeting'"
      :label="look === 'quiet' ? undefined : action"
      no-caps
      :outline="look === 'picked'"
      :round="look === 'quiet'"
      size="13px"
      :unelevated="look === 'live' || look === 'next'"
      @click.stop="run"
    >
      <q-tooltip v-if="look === 'quiet'" :delay="500">{{ action }}</q-tooltip>
    </q-btn>
  </div>
</template>

<script setup lang="ts">
import type { DateInfo } from 'src/types';

import { showMediaDisplayAgain, showZoomPart } from 'src/helpers/zoom-on-tv';
import { formatZoomPartName, type ZoomPartEntry } from 'src/helpers/zoom-parts';
import { useZoomOnTvStore } from 'stores/zoom-on-tv';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps<{
  day: DateInfo;
  /** Today's next part picked as presented from Zoom. */
  next?: boolean;
  part: ZoomPartEntry;
}>();

const { t } = useI18n();
const store = useZoomOnTvStore();

const live = computed(() => store.isLive(props.day, props.part.part));
const name = computed(() => formatZoomPartName(t, props.part, props.day));

const doneAt = computed(() => {
  const time = store.getDoneAt(props.day, props.part.part);
  if (!time || live.value) return '';
  return new Date(time).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
});

// Those picked stand out, the next one most of all; the others are there in
// case they turn out to be on Zoom.
const look = computed(() => {
  if (live.value) return 'live';
  if (props.next) return 'next';
  return props.part.picked && !doneAt.value ? 'picked' : 'quiet';
});

const action = computed(() => {
  if (live.value) return t('show-media-display');
  return t(doneAt.value ? 'zoom-on-tv-show-again' : 'zoom-on-tv-show');
});

const run = () => {
  if (live.value) showMediaDisplayAgain();
  else showZoomPart(props.day, props.part);
};
</script>

<style lang="scss" scoped>
.zoom-part-button {
  flex: 0 0 auto;
}

.zoom-part-button__btn {
  min-height: 30px;

  // The theme's tone for a button with a label (.q-btn's own is by color).
  &--next,
  &--picked,
  &--live {
    padding: 2px 10px;
  }

  &--live {
    background: #fff !important; /* NOSONAR: over the section header's button colors */
    color: #7a3a06 !important; /* NOSONAR: as above */
    font-weight: 600;
  }

  &:deep(.q-icon.on-left) {
    margin-right: 6px;
  }
}
</style>
