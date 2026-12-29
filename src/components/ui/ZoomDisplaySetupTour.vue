<template>
  <SpotlightTour
    v-model:step="tourStep"
    name="zoom-display-tour"
    :steps="steps"
  />
</template>

<script setup lang="ts">
import SpotlightTour from 'components/ui/SpotlightTour.vue';
import { storeToRefs } from 'pinia';
import { showMediaDisplayAgain } from 'src/helpers/zoom-on-tv';
import { formatZoomPartName } from 'src/helpers/zoom-parts';
import { useCurrentStateStore } from 'stores/current-state';
import { useZoomDisplaySetupStore } from 'stores/zoom-display-setup';
import { useZoomOnTvStore } from 'stores/zoom-on-tv';
import { computed, watch } from 'vue';
import { useI18n } from 'vue-i18n';

// After the Zoom display setup (see DialogZoomDisplaySetup): how to show
// Zoom's window on the TV when it's someone's turn on Zoom, on the real
// buttons. The action island opens the media display's menu for the steps
// pointing into it, and closes it at the end (see ActionIsland). When parts
// were picked, it's on the first one's button in the media list instead.

const { t } = useI18n();

const store = useZoomDisplaySetupStore();
const { tourPart, tourStep } = storeToRefs(store);
const { mediaWindowVisible, selectedDateObject } = storeToRefs(
  useCurrentStateStore(),
);
const zoomOnTv = useZoomOnTvStore();

const MEDIA_DISPLAY_TOGGLE = "[data-wizard-target='media-display-toggle']";
// The steps pointing at Hide, then at Show: the same button, relabelled.
const hideStep = computed(() => (tourPart.value ? 0 : 1));
const showStep = computed(() => hideStep.value + 1);

const getPartSteps = (part: string) => {
  const day = selectedDateObject.value ?? undefined;
  const choice = day?.zoomParts?.find((picked) => picked.part === part);
  const name = formatZoomPartName(t, choice ?? { part }, day);
  const selector = `[data-zoom-part='${part}']`;
  return [
    {
      body: [t('zoom-part-tour-show-body', { part: name })],
      scroll: true,
      selector,
      title: t('zoom-display-tour-button-title'),
    },
    {
      body: [t('zoom-part-tour-end-body')],
      scroll: true,
      selector,
      title: t('zoom-part-tour-end-title'),
    },
  ];
};

const getDisplaySteps = () => [
  {
    body: [t('zoom-display-tour-button-body')],
    selector: "[data-wizard-target='media-display-button']",
    title: t('zoom-display-tour-button-title'),
  },
  {
    body: [t('zoom-display-tour-hide-body')],
    selector: MEDIA_DISPLAY_TOGGLE,
    title: t('zoom-display-tour-hide-title'),
  },
  {
    body: [t('zoom-display-tour-show-body')],
    selector: MEDIA_DISPLAY_TOGGLE,
    title: t('zoom-display-tour-show-title'),
  },
];

const steps = computed(() =>
  tourPart.value ? getPartSteps(tourPart.value) : getDisplaySteps(),
);

// Clicking the button a step points at does what Next does: hiding the
// media display goes on to how to show it again, and showing it ends the
// tour.
watch(mediaWindowVisible, (visible) => {
  if (!visible && tourStep.value === hideStep.value) {
    tourStep.value = showStep.value;
  } else if (visible && tourStep.value === showStep.value) {
    store.endTour();
  }
});

// The part was only shown to try its button: the TV shows the media display
// again, however the tour ended, and the part is still to come.
watch(tourStep, (step, previous) => {
  const day = selectedDateObject.value;
  if (step !== null || previous === null || !tourPart.value || !day) return;
  if (zoomOnTv.isLive(day, tourPart.value)) showMediaDisplayAgain();
  zoomOnTv.forget(day, tourPart.value);
});
</script>
