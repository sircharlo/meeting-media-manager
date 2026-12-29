<template>
  <!--
    What some media goes with: a workbook part ("4. Following Up", "4 min."),
    paragraphs of the study article ("Paragraph 6"), or neither ("Boxes and
    other media").
  -->
  <div class="media-part-label row no-wrap items-baseline">
    <div class="col text-weight-bold">{{ title }}</div>
    <div v-if="part" class="q-ml-sm text-caption text-no-wrap">
      {{ t('minutes-short', { minutes }) }}
    </div>
  </div>
</template>

<script setup lang="ts">
import type { MeetingProgramPart } from 'src/types';

import { storeToRefs } from 'pinia';
import { FOOTNOTE_TARGET_PARAGRAPH } from 'src/constants/jw';
import { getProgramPart } from 'src/helpers/meeting-program';
import { useCurrentStateStore } from 'stores/current-state';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps<{
  other?: boolean;
  paragraphs?: string;
  part?: MeetingProgramPart;
}>();

const { t } = useI18n();
const { selectedDateObject } = storeToRefs(useCurrentStateStore());

const title = computed(() => {
  if (props.part) return props.part.title;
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
  if (!props.part) return undefined;
  const day = selectedDateObject.value;
  const { minutes: planned, part } = props.part;
  if (!getProgramPart(day, part)) return planned;
  return day?.timerPartDurations?.[part] ?? planned;
});
</script>
