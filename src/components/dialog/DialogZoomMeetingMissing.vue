<template>
  <!-- Shortly before the meeting, with no Zoom meeting open (see
       zoom-meeting-missing.ts). Without a meeting ID, M³ can't open it: the
       setting is offered instead, as in the Zoom popup. -->
  <ConfirmDialog
    v-model="open"
    :cancel-label="t('close')"
    :confirm-label="meetingId ? t('launch-zoom-meeting') : t('go-to-settings')"
    dialog-id="zoom-meeting-missing"
    icon="mmm-video-meeting"
    icon-color="warning"
    :message="t('zoom-meeting-missing-message')"
    persistent
    :title="t('zoom-meeting-missing-title')"
    @cancel="closeMissingMeetingWarning"
    @confirm="openMeeting"
  />
</template>

<script setup lang="ts">
import { useIntervalFn } from '@vueuse/core';
import ConfirmDialog from 'components/dialog/ConfirmDialog.vue';
import { storeToRefs } from 'pinia';
import { errorCatcher } from 'src/helpers/error-catcher';
import { getZoomMeetingIdToOpen, getZoomMeetingState } from 'src/helpers/zoom';
import { openMissingZoomMeeting } from 'src/helpers/zoom-meeting-day';
import { closeMissingMeetingWarning } from 'src/helpers/zoom-meeting-missing';
import { useZoomStateStore } from 'stores/zoom-state';
import { computed, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

// As often as the Zoom popup looks while it's open.
const LOOK_INTERVAL_MS = 5000;

const { t } = useI18n();
const router = useRouter();

const zoomState = useZoomStateStore();
const { meeting, meetingMissing } = storeToRefs(zoomState);

// Its buttons close it, the Zoom meeting opening, or the meeting starting.
const open = computed({
  get: () => meetingMissing.value,
  set: () => undefined,
});

const meetingId = computed(() => getZoomMeetingIdToOpen());

const openMeeting = () => {
  if (meetingId.value) {
    openMissingZoomMeeting();
    return;
  }
  closeMissingMeetingWarning();
  void router.push('/settings/zoomMeetingManagerMeetingId');
};

// Whether the meeting got opened in Zoom meanwhile: not left to the action
// island's Zoom button, which isn't there with the island's features off.
const { pause, resume } = useIntervalFn(
  () => {
    // A run looks at Zoom itself.
    if (zoomState.runActive) return;
    getZoomMeetingState().catch((error: unknown) => {
      errorCatcher(error, {
        contexts: { fn: { name: 'lookForMissingZoomMeeting' } },
      });
    });
  },
  LOOK_INTERVAL_MS,
  { immediate: false },
);

watch(
  meetingMissing,
  (isMissing) => {
    if (isMissing) resume();
    else pause();
  },
  { immediate: true },
);

watch(
  () => !!meeting.value?.found,
  (found) => {
    if (found) closeMissingMeetingWarning();
  },
);
</script>
