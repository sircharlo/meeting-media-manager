<template>
  <!-- The parts of the selected day's meeting presented from Zoom, any day
       (the Zoom display setup asks on the day itself): each part ticked has
       its two steps in the media list (see zoom-part-steps.ts). -->
  <BaseDialog v-model="dialogValue" :dialog-id="dialogId" persistent>
    <q-card class="round-card zoom-part-steps-dialog">
      <q-card-section
        class="row items-center no-wrap text-bigger text-semibold text-primary"
      >
        <div class="icon-chip q-mr-sm">
          <q-icon name="mmm-video-meeting" size="xs" />
        </div>
        {{ t('zoom-part-steps') }}
      </q-card-section>

      <q-card-section class="q-pt-none">
        <p class="q-mb-none">{{ t('zoom-part-steps-dialog-explain') }}</p>
        <ZoomPartPicker
          v-if="meeting"
          v-model="parts"
          :lac-count="lacCount"
          :options="partOptions"
        />
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat :label="t('cancel')" @click="dialogValue = false" />
        <q-btn color="primary" :label="t('save')" @click="save" />
      </q-card-actions>
    </q-card>
  </BaseDialog>
</template>

<script setup lang="ts">
import { whenever } from '@vueuse/core';
import BaseDialog from 'components/dialog/BaseDialog.vue';
import ZoomPartPicker from 'components/dialog/ZoomPartPicker.vue';
import { storeToRefs } from 'pinia';
import { isCoWeek, isMwMeetingDay, isWeMeetingDay } from 'src/helpers/date';
import { MEDIA_LIST_RESTORED_EVENT } from 'src/helpers/media-undo';
import { defaultPartCounts } from 'src/helpers/meeting-parts';
import {
  getInitialZoomParts,
  getZoomPartOptions,
  syncZoomPartSteps,
  type ZoomPartChoice,
} from 'src/helpers/zoom-part-steps';
import { log } from 'src/shared/vanilla';
import { useCurrentStateStore } from 'stores/current-state';
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps<{
  dialogId: string;
  modelValue: boolean;
}>();

const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>();

const { t } = useI18n();
const { selectedDateObject } = storeToRefs(useCurrentStateStore());

const dialogValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

/** The selected day's meeting, if it's a meeting day. */
const meeting = computed((): 'mw' | 'we' | null => {
  const date = selectedDateObject.value?.date;
  if (!date) return null;
  if (isMwMeetingDay(date)) return 'mw';
  if (isWeMeetingDay(date)) return 'we';
  return null;
});

const lacCount = computed(
  () => selectedDateObject.value?.timerPartCounts?.lac ?? defaultPartCounts.lac,
);

const partOptions = computed(() =>
  meeting.value
    ? getZoomPartOptions(meeting.value, {
        counts: selectedDateObject.value?.timerPartCounts,
        coWeek: isCoWeek(selectedDateObject.value?.date),
      })
    : [],
);

const parts = ref<ZoomPartChoice[]>([]);

// Parts unticked lose their steps; those ticked get theirs, at the end of
// their section (or around its media, for the parts with a section of their
// own and the study).
const save = () => {
  const day = selectedDateObject.value;
  if (day) {
    const { added, removed } = syncZoomPartSteps(
      day.mediaSections,
      parts.value,
    );
    log('Zoom part steps changed', 'mediaList', 'log', { added, removed });
    if (added.length || removed.length) {
      globalThis.dispatchEvent(new CustomEvent(MEDIA_LIST_RESTORED_EVENT));
    }
  }
  dialogValue.value = false;
};

// Each time it opens, it starts from the day's steps.
whenever(
  () => props.modelValue,
  () => {
    parts.value = meeting.value
      ? getInitialZoomParts(
          selectedDateObject.value?.mediaSections,
          meeting.value,
          partOptions.value,
        )
      : [];
  },
  { immediate: true },
);
</script>

<style lang="scss" scoped>
.zoom-part-steps-dialog {
  max-width: 980px;
  width: 92vw;
}
</style>
