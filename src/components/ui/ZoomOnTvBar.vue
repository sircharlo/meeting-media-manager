<template>
  <!--
    While the TV shows Zoom (or nothing M³ puts there), says so above the
    action island, wherever the media list is scrolled to, with the button to
    show the media display again.
  -->
  <div v-if="shown" class="zoom-on-tv-bar zoom-on-tv row no-wrap items-center">
    <q-icon
      class="zoom-on-tv-bar__icon"
      :name="live ? 'mmm-video-meeting' : 'mmm-media-display-inactive'"
      size="24px"
    />
    <div class="zoom-on-tv-bar__text">
      <div class="text-weight-bold" role="status">{{ title }}</div>
      <div class="ellipsis text-caption">{{ detail }}</div>
    </div>
    <q-btn
      v-if="next && nextName"
      class="zoom-on-tv-bar__next"
      :label="t('zoom-on-tv-go-on-to', { part: nextName })"
      no-caps
      outline
      @click="goOn"
    />
    <q-btn
      class="zoom-on-tv-bar__show"
      icon="mmm-media-display-active"
      :label="t('show-media-display')"
      no-caps
      unelevated
      @click="showMediaDisplayAgain"
    />
  </div>
</template>

<script setup lang="ts">
import { useIntervalFn, watchDebounced, watchImmediate } from '@vueuse/core';
import { storeToRefs } from 'pinia';
import {
  getLiveZoomDay,
  getZoomPartAfterLive,
  isZoomSetUp,
  showMediaDisplayAgain,
  showZoomPart,
} from 'src/helpers/zoom-on-tv';
import { formatZoomPartName, getDayZoomParts } from 'src/helpers/zoom-parts';
import { formatTime } from 'src/utils/time';
import { useCurrentStateStore } from 'stores/current-state';
import { useZoomDisplaySetupStore } from 'stores/zoom-display-setup';
import { useZoomOnTvStore } from 'stores/zoom-on-tv';
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

// Between the end of a part's media and the media display hiding again.
const SHOWN_FOR_GOOD_MS = 500;

const { t } = useI18n();
const {
  currentCongregation,
  currentLangObject,
  currentSettings,
  mediaPlaying,
  mediaWindowVisible,
} = storeToRefs(useCurrentStateStore());
const setup = useZoomDisplaySetupStore();
const store = useZoomOnTvStore();
const { live } = storeToRefs(store);

const now = ref(Date.now());
/** Since when the media display is hidden. */
const hiddenSince = ref(Date.now());

// Hidden without a part on Zoom: said when Zoom is set up, since it may be
// behind. Not in sign languages, whose media display is often hidden.
const hiddenOnly = computed(
  () =>
    !live.value &&
    !mediaWindowVisible.value &&
    isZoomSetUp() &&
    !currentLangObject.value?.isSignLanguage,
);

const shown = computed(
  () =>
    !!currentSettings.value?.enableMediaDisplayButton &&
    // The Zoom display setup and its tour hide the media display themselves.
    setup.meeting === null &&
    (!!live.value || (hiddenOnly.value && !setup.tourActive)),
);

const day = computed(() => getLiveZoomDay());
const name = computed(() =>
  live.value ? formatZoomPartName(t, live.value, day.value) : '',
);
const minutes = computed(
  () =>
    getDayZoomParts(day.value).find(({ part }) => part === live.value?.part)
      ?.minutes,
);

const next = computed(() => getZoomPartAfterLive());
const nextName = computed(() =>
  next.value ? formatZoomPartName(t, next.value, day.value) : '',
);

const title = computed(() => {
  if (!live.value) return t('zoom-on-tv-hidden');
  return t(mediaWindowVisible.value ? 'zoom-on-tv-media' : 'zoom-on-tv');
});

const detail = computed(() => {
  const since = live.value?.since ?? hiddenSince.value;
  const elapsed = formatTime((now.value - since) / 1000);
  if (!live.value) return t('zoom-on-tv-hidden-for', { time: elapsed });
  if (mediaWindowVisible.value) {
    return `${t('zoom-on-tv-media-explain')} · ${name.value}`;
  }
  const time = minutes.value
    ? t('zoom-on-tv-time', { minutes: minutes.value, time: elapsed })
    : elapsed;
  return `${name.value} · ${time}`;
});

const goOn = () => {
  if (day.value && next.value) showZoomPart(day.value, next.value);
};

const { pause, resume } = useIntervalFn(
  () => {
    now.value = Date.now();
  },
  1000,
  { immediate: false },
);

onBeforeUnmount(() => store.finish());

watch(mediaWindowVisible, (visible) => {
  if (!visible) hiddenSince.value = Date.now();
});

watchImmediate([shown, () => live.value?.since], ([isShown]) => {
  now.value = Date.now();
  if (isShown) resume();
  else pause();
});

// Shown again some other way (the media display's menu, a shortcut, a
// website…), with no media of the part on: the part is over.
watchDebounced(
  () =>
    !!live.value &&
    mediaWindowVisible.value &&
    !mediaPlaying.value.url &&
    live.value.since,
  (shownForGood) => {
    if (shownForGood) store.finish();
  },
  { debounce: SHOWN_FOR_GOOD_MS },
);

watch(currentCongregation, () => store.reset());
</script>

<style lang="scss" scoped>
.zoom-on-tv-bar {
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  gap: 8px 12px;
  margin: 0 auto 10px;
  max-width: min(760px, calc(100vw - 90px));
  padding: 8px 14px;
  width: max-content;
}

.zoom-on-tv-bar__text {
  flex: 1 1 auto;
  min-width: 0;
  padding-right: 12px;
}

.zoom-on-tv-bar__next {
  max-width: 260px;
}

.zoom-on-tv-bar__show {
  flex: 0 0 auto;
  background: #fff;
  color: #7a3a06;
  font-weight: 600;
}

@media (max-width: 700px) {
  .zoom-on-tv-bar {
    flex-wrap: wrap;
    width: auto;
  }

  .zoom-on-tv-bar__text {
    flex-basis: 100%;
  }

  .zoom-on-tv-bar__icon {
    display: none;
  }

  .zoom-on-tv-bar .q-btn {
    flex: 1 1 auto;
  }
}
</style>
