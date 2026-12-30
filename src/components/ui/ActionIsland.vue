<template>
  <div id="actionIsland" class="flex" style="justify-content: center">
    <q-chip
      class="action-island"
      :class="`action-island--${density}`"
      color="primary"
      :ripple="false"
      rounded
      size="xl"
    >
      <div ref="buttons" class="action-island__buttons">
        <DownloadStatus v-model="downloadPopup" />
        <q-separator class="bg-semi-white-24" vertical />
        <MusicButton v-model="musicPopup" />
        <SubtitlesButton />
        <ObsStatus v-model="obsPopup" />
        <RecordingStatus v-model="recordingPopup" />
        <TimerButton v-model="timerPopup" />
        <RemoteViewButton v-model="remoteViewPopup" />
        <q-separator class="bg-semi-white-24" vertical />
        <MediaDisplayButton v-model="displayPopup" />
        <ZoomMeetingManagerButton v-model="zoomMeetingManagerPopup" />
        <template v-if="DevActionsButton">
          <q-separator class="bg-semi-white-24" vertical />
          <DevActionsButton v-model="devPopup" />
        </template>
      </div>
      <DialogDownloadsPopup v-model="downloadPopup" />
      <DialogBackgroundMusicPopup v-model="musicPopup" />
      <DialogObsPopup v-model="obsPopup" />
      <DialogRecordingPopup v-model="recordingPopup" />
      <DialogDisplayPopup v-model="displayPopup" dialog-id="display-popup" />
      <DialogZoomMeetingManagerPopup v-model="zoomMeetingManagerPopup" />
      <!-- In the timer panel instead, when it's shown -->
      <DialogTimerPopup
        v-if="!isTimerDocked"
        v-model="timerPopup"
        dialog-id="timer-popup"
      />
      <DialogRemoteViewPopup v-model="remoteViewPopup" />
      <DialogDevActionsPopup v-if="DialogDevActionsPopup" v-model="devPopup" />
    </q-chip>
  </div>
</template>

<script setup lang="ts">
import { useResizeObserver, whenever } from '@vueuse/core';
import DownloadStatus from 'components/media/DownloadStatus.vue';
import MediaDisplayButton from 'components/media/MediaDisplayButton.vue';
import MusicButton from 'components/media/MusicButton.vue';
import ObsStatus from 'components/media/ObsStatus.vue';
import RecordingStatus from 'components/media/RecordingStatus.vue';
import RemoteViewButton from 'components/media/RemoteViewButton.vue';
import SubtitlesButton from 'components/media/SubtitlesButton.vue';
import TimerButton from 'components/media/TimerButton.vue';
import ZoomMeetingManagerButton from 'components/media/ZoomMeetingManagerButton.vue';
import { useTimerPanel } from 'src/composables/useTimerPanel';
import { getIslandDensity } from 'src/helpers/island-density';
import { useZoomDisplaySetupStore } from 'stores/zoom-display-setup';
import {
  computed,
  defineAsyncComponent,
  ref,
  useTemplateRef,
  watch,
} from 'vue';

import DialogBackgroundMusicPopup from '../dialog/DialogBackgroundMusicPopup.vue';
import DialogDisplayPopup from '../dialog/DialogDisplayPopup.vue';
import DialogDownloadsPopup from '../dialog/DialogDownloadsPopup.vue';
import DialogObsPopup from '../dialog/DialogObsPopup.vue';
import DialogRecordingPopup from '../dialog/DialogRecordingPopup.vue';
import DialogRemoteViewPopup from '../dialog/DialogRemoteViewPopup.vue';
import DialogTimerPopup from '../dialog/DialogTimerPopup.vue';
import DialogZoomMeetingManagerPopup from '../dialog/DialogZoomMeetingManagerPopup.vue';

// The Dev actions button and its popup: dev builds only. Production builds
// leave them out altogether, since import.meta.env.DEV is false there.
const DevActionsButton = import.meta.env.DEV
  ? defineAsyncComponent(() => import('components/dev/DevActionsButton.vue'))
  : null;
const DialogDevActionsPopup = import.meta.env.DEV
  ? defineAsyncComponent(
      () => import('components/dev/DialogDevActionsPopup.vue'),
    )
  : null;

const { availableWidth = Infinity } = defineProps<{
  /** The width the island has to fit in. */
  availableWidth?: number;
}>();

// Measured without the space around the buttons, which the density changes:
// measuring what it decides could go back and forth between two of them.
const buttons = useTemplateRef<HTMLElement>('buttons');
const content = ref({ buttons: 0, contentWidth: 0, separators: 0 });

useResizeObserver(buttons, () => {
  if (!buttons.value) return;
  const contents = [
    ...buttons.value.querySelectorAll(':scope > .q-btn > .q-btn__content'),
  ];
  content.value = {
    buttons: contents.length,
    contentWidth: contents.reduce(
      (total, element) => total + element.getBoundingClientRect().width,
      0,
    ),
    separators: buttons.value.querySelectorAll(':scope > .q-separator').length,
  };
});

const density = computed(() => getIslandDensity(availableWidth, content.value));

const { isTimerDocked } = useTimerPanel();
const zoomDisplaySetup = useZoomDisplaySetupStore();

// Popups
const downloadPopup = ref(false);
const musicPopup = ref(false);
const obsPopup = ref(false);
const recordingPopup = ref(false);
const displayPopup = ref(false);
const zoomMeetingManagerPopup = ref(false);
const timerPopup = ref(false);
const remoteViewPopup = ref(false);
const devPopup = ref(false);

const popups = {
  devPopup,
  displayPopup,
  downloadPopup,
  musicPopup,
  obsPopup,
  recordingPopup,
  remoteViewPopup,
  timerPopup,
  zoomMeetingManagerPopup,
} as const;

// Define a type for the keys of the `popups` object
type PopupKey = keyof typeof popups;

function setActivePopup(activePopup: PopupKey) {
  Object.keys(popups).forEach((key) => {
    popups[key as PopupKey].value = key === activePopup;
  });
}

// Watch each popup and update the others when any one is set to true
Object.keys(popups).forEach((popup) => {
  whenever(popups[popup as PopupKey], () => {
    setActivePopup(popup as PopupKey);
  });
});

// The Zoom display setup's tour points at the Hide button in the media
// display's menu (see ZoomDisplaySetupTour): the menu opens for those
// steps, and closes once the tour is over. Not with a part, whose button is
// in the media list.
watch(
  () => zoomDisplaySetup.tourStep,
  (step, previous) => {
    if (zoomDisplaySetup.tourPart) return;
    if (step !== null && step > 0) {
      displayPopup.value = true;
    } else if (step === null && previous !== null && previous > 0) {
      displayPopup.value = false;
    }
  },
);

// Opening the menu by hand on the tour's first step moves the tour on.
whenever(displayPopup, () => {
  if (zoomDisplaySetup.tourPart) return;
  if (zoomDisplaySetup.tourStep === 0) zoomDisplaySetup.tourStep = 1;
});
</script>
