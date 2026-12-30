<template>
  <!--
    What some media goes with: a workbook part ("4. Following Up", "4 min."),
    paragraphs of the study article ("Paragraph 6"), or neither ("Boxes and
    other media"). A part is listed without media too, and has its button to
    show it from Zoom, once Zoom is set up.
  -->
  <div
    class="media-part-label row no-wrap items-center"
    :class="{
      'media-part-label--drop': canDrop,
      'media-part-label--drop-over': canDrop && isDraggedOver,
      'zoom-on-tv': live,
    }"
    @dragleave="onDragLeave"
    @dragover="onDragOver"
    @drop="onDrop"
  >
    <div class="col text-weight-bold">{{ title }}</div>
    <div v-if="minutes" class="q-ml-sm text-caption text-no-wrap">
      {{ t('minutes-short', { minutes }) }}
    </div>
    <ZoomPartButton
      v-if="
        zoomPart && selectedDateObject && canShowZoomParts(selectedDateObject)
      "
      class="q-ml-sm"
      :day="selectedDateObject"
      :next="isNextZoomPart"
      :part="zoomPart"
    />
    <MediaPartMenu
      v-if="listedPlace && selectedDateObject"
      :day="selectedDateObject"
      :live="live"
      :place="listedPlace"
      :section-id="sectionId"
      :title="title"
      :zoom-part="zoomPart"
    />
  </div>
</template>

<script setup lang="ts">
import type { MediaSectionIdentifier, MeetingProgramPart } from 'src/types';

import { storeToRefs } from 'pinia';
import {
  draggedMediaIds,
  setMediaTitleTarget,
} from 'src/composables/useMediaDragAndDrop';
import { FOOTNOTE_TARGET_PARAGRAPH } from 'src/constants/jw';
import {
  getTitledParts,
  getTitlePlace,
  type ListedPlace,
} from 'src/helpers/media-place';
import { getProgramPart } from 'src/helpers/meeting-program';
import { canShowZoomParts } from 'src/helpers/zoom-on-tv';
import { formatZoomPartName, type ZoomPartEntry } from 'src/helpers/zoom-parts';
import { useCurrentStateStore } from 'stores/current-state';
import { useZoomOnTvStore } from 'stores/zoom-on-tv';
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

import MediaPartMenu from './MediaPartMenu.vue';
import ZoomPartButton from './ZoomPartButton.vue';

const props = defineProps<{
  isNextZoomPart?: boolean;
  other?: boolean;
  paragraphs?: string;
  part?: MeetingProgramPart;
  sectionId: MediaSectionIdentifier;
  /** The part, when it can be shown from Zoom. */
  zoomPart?: ZoomPartEntry;
}>();

const { t } = useI18n();
const { selectedDateObject } = storeToRefs(useCurrentStateStore());
const zoomOnTv = useZoomOnTvStore();

const live = computed(
  () =>
    !!props.zoomPart &&
    !!selectedDateObject.value &&
    zoomOnTv.isLive(selectedDateObject.value, props.zoomPart.part),
);

// What its menu is about: none for a part the workbook doesn't name.
const listedPlace = computed<ListedPlace | undefined>(() => {
  const { other, paragraphs } = props;
  if (other || paragraphs) return { other, paragraphs };
  const part =
    props.part ??
    getTitledParts(selectedDateObject.value).find(
      (titled) => titled.part === props.zoomPart?.part,
    );
  return part && { part };
});

const title = computed(() => {
  if (props.part) return props.part.title;
  if (props.zoomPart) {
    return formatZoomPartName(
      t,
      props.zoomPart,
      selectedDateObject.value ?? undefined,
    );
  }
  if (props.other) return t('boxes-and-other-media');
  const value = props.paragraphs ?? '';
  if (value === String(FOOTNOTE_TARGET_PARAGRAPH)) return t('footnote');
  return /^\d+$/.test(value)
    ? t('paragraph-number', { value })
    : t('paragraph-numbers', { value });
});

// The length set in the meeting timer, if the user changed it there: not that
// of other parts, when they gave the section another number of them.
const minutes = computed(() => {
  if (!props.part) return props.zoomPart?.minutes;
  const day = selectedDateObject.value;
  const { minutes: planned, part } = props.part;
  if (!getProgramPart(day, part)) return planned;
  return day?.timerPartDurations?.[part] ?? planned;
});

// ---------------------------------------------------------------------------
// Dropping media on the title: the only way to an empty part
// ---------------------------------------------------------------------------

const canDrop = computed(
  () => !!listedPlace.value && draggedMediaIds.value.length > 0,
);
const isDraggedOver = ref(false);

const onDragOver = (event: DragEvent) => {
  if (!canDrop.value) return;
  // Allows the drop, and keeps the list as it is under the title.
  event.preventDefault();
  event.stopPropagation();
  isDraggedOver.value = true;
};

const onDragLeave = ({ currentTarget, relatedTarget }: DragEvent) => {
  const isInside =
    currentTarget instanceof Node &&
    relatedTarget instanceof Node &&
    currentTarget.contains(relatedTarget);
  if (!isInside) isDraggedOver.value = false;
};

// Not stopped: the list ends the drag, then moves the media here.
const onDrop = (event: DragEvent) => {
  if (!canDrop.value || !listedPlace.value) return;
  event.preventDefault();
  setMediaTitleTarget({
    place: getTitlePlace(listedPlace.value),
    sectionId: props.sectionId,
  });
};

watch(canDrop, () => {
  isDraggedOver.value = false;
});
</script>
