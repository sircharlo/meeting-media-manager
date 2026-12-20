<template>
  <BaseDialog v-model="open" :dialog-id="dialogId">
    <q-card class="media-versions round-card">
      <q-card-section class="row items-center no-wrap q-pb-none">
        <div class="icon-chip text-primary text-bigger q-mr-md">
          <q-icon name="mmm-media-language" size="xs" />
        </div>
        <div class="col media-versions__heading">
          <div class="text-bigger text-semibold text-primary">
            {{ t('media-versions-compare') }}
          </div>
          <div class="text-dark-grey ellipsis">{{ title }}</div>
        </div>
        <q-btn
          :aria-label="t('close')"
          class="self-start"
          dense
          flat
          icon="mmm-clear"
          round
          size="sm"
          @click="open = false"
        />
      </q-card-section>

      <q-card-section class="q-pb-sm">
        <NoticeBanner
          class="q-mb-none"
          dense
          :icon="summary.icon"
          :type="summary.type"
        >
          <div class="text-weight-medium">{{ summary.title }}</div>
          <div class="text-caption">{{ summary.explanation }}</div>
        </NoticeBanner>
      </q-card-section>

      <q-card-section class="q-pt-none q-pb-sm">
        <div class="media-versions__films">
          <div
            v-for="film in films"
            :key="film.kind"
            class="media-versions__film"
            :class="{ 'media-versions__film--in-use': film.inUse }"
            :data-version="film.kind"
          >
            <div class="media-versions__stage">
              <!-- //NOSONAR: a muted picture for the operator to compare with the other version's, with nothing to caption --><video
                :ref="(element) => setStage(film.kind, element)"
                disableRemotePlayback
                muted
                playsinline
                :poster="getCover(film)"
                preload="auto"
                :src="open ? film.previewUrl : undefined"
                @timeupdate="followPlayback(film.kind)"
              />
              <div
                v-if="position > film.duration"
                class="media-versions__over column flex-center text-white"
              >
                <q-icon name="mmm-stop" size="2em" />
                {{ t('media-version-over') }}
              </div>
              <q-badge
                class="media-versions__runtime"
                :class="film.longerBy ? 'bg-notice-warning' : undefined"
              >
                {{ formatTime(film.duration) }}
                <template v-if="film.longerBy">
                  · {{ t('media-version-longer', { time: film.longerBy }) }}
                </template>
              </q-badge>
            </div>
            <div class="media-versions__details row items-center">
              <div class="col media-versions__name">
                <div class="text-semibold ellipsis">{{ film.name }}</div>
                <div v-if="film.date" class="text-caption text-dark-grey">
                  {{ t('media-version-file-date', { date: film.date }) }}
                </div>
              </div>
              <div
                v-if="film.inUse"
                class="media-versions__in-use row items-center no-wrap text-notice-positive text-semibold"
              >
                <q-icon class="q-mr-xs" name="mmm-check" size="1.3em" />
                {{ t('media-version-in-use') }}
              </div>
              <q-btn
                v-else
                color="primary"
                :disable="locked || switching"
                :label="t('media-version-use')"
                :loading="switching"
                no-caps
                unelevated
                @click="emit('use', film.kind)"
              >
                <template #loading><LiquidSpinner /></template>
              </q-btn>
            </div>
          </div>
        </div>
      </q-card-section>

      <q-card-section class="row items-center no-wrap q-py-none">
        <q-btn
          :aria-label="playing ? t('pause') : t('play')"
          class="btn-tonal q-mr-md"
          color="primary"
          flat
          :icon="playing ? 'mmm-pause' : 'mmm-play'"
          round
          size="sm"
          @click="togglePlayback"
        >
          <q-tooltip :delay="500">{{ t('media-versions-play') }}</q-tooltip>
        </q-btn>
        <q-slider
          class="col"
          :label-value="formatTime(position)"
          :max="longestDuration"
          :min="0"
          :model-value="position"
          :step="0.1"
          @update:model-value="(value) => seek(value ?? 0)"
        />
        <div class="media-versions__time text-caption text-right q-ml-md">
          {{ formatTime(position) }}
        </div>
      </q-card-section>

      <q-card-section class="q-pt-sm">
        <div class="media-versions__strip">
          <button
            v-for="moment in moments"
            :key="moment.time"
            :aria-label="formatTime(moment.time)"
            class="media-versions__moment"
            :class="{
              'media-versions__moment--current': moment === currentMoment,
            }"
            type="button"
            @click="seek(moment.time)"
          >
            <template v-for="kind in KINDS" :key="kind">
              <span
                v-if="kind === 'local'"
                class="media-versions__match"
                :class="getMatchClass(moment)"
              >
                <q-icon
                  v-if="moment.matches !== null"
                  :name="moment.matches ? 'mmm-check' : 'mmm-clear'"
                />
              </span>
              <span class="media-versions__picture">
                <img
                  v-if="typeof moment[kind] === 'object'"
                  alt=""
                  draggable="false"
                  :src="moment[kind].url"
                />
                <q-skeleton
                  v-else-if="moment[kind] === 'loading'"
                  class="fit"
                  square
                />
                <q-icon
                  v-else
                  :name="
                    moment[kind] === 'ended' ? 'mmm-minus' : 'mmm-image-broken'
                  "
                />
              </span>
            </template>
            <span class="media-versions__moment-time">
              {{ formatTime(moment.time) }}
            </span>
          </button>
        </div>
        <div class="text-caption text-dark-grey text-center q-mt-xs">
          {{ picturesCaption }}
          <template v-if="!comparing"> · {{ rowsCaption }}</template>
        </div>
      </q-card-section>
    </q-card>
  </BaseDialog>
</template>

<script setup lang="ts">
import type { MediaVersionKind, MediaVersions, NoticeType } from 'src/types';

import { watchImmediate } from '@vueuse/core';
import BaseDialog from 'components/dialog/BaseDialog.vue';
import LiquidSpinner from 'components/ui/LiquidSpinner.vue';
import NoticeBanner from 'components/ui/NoticeBanner.vue';
import { storeToRefs } from 'pinia';
import { useLocale } from 'src/composables/useLocale';
import {
  type ComparedMoment,
  useVersionComparison,
} from 'src/composables/useVersionComparison';
import { getLanguageName } from 'src/helpers/language-variants';
import { getLocalDate } from 'src/utils/date';
import { formatTime } from 'src/utils/time';
import { useCurrentStateStore } from 'stores/current-state';
import { computed, onBeforeUnmount, ref, watch } from 'vue';

const props = defineProps<{
  dialogId: string;
  /** The video is playing: its version can't be changed. */
  locked?: boolean;
  /** Its version is being changed. */
  switching?: boolean;
  title: string;
  versions: MediaVersions;
}>();

const emit = defineEmits<{
  /** The version to use instead. */
  use: [kind: MediaVersionKind];
}>();

const open = defineModel<boolean>({ required: true });

const { dateLocale, t } = useLocale();
const { currentSettings } = storeToRefs(useCurrentStateStore());

// The media language's version first: the one the operator knows.
const KINDS = ['standard', 'local'] as const;

const { comparing, moments, start, stop, verdict } = useVersionComparison(
  () => props.versions,
);

const longestDuration = computed(() =>
  Math.max(props.versions.local.duration, props.versions.standard.duration),
);

const getOther = (kind: MediaVersionKind) =>
  kind === 'local' ? 'standard' : 'local';

const getLongerBy = (kind: MediaVersionKind) => {
  if (props.versions.sameFilm) return '';
  const difference =
    props.versions[kind].duration - props.versions[getOther(kind)].duration;
  return difference > 0 ? formatTime(Math.round(difference)) : '';
};

const films = computed(() =>
  KINDS.map((kind) => {
    const version = props.versions[kind];
    return {
      ...version,
      date:
        version.modified &&
        getLocalDate(
          new Date(version.modified),
          dateLocale.value,
          currentSettings.value?.localDateFormat,
        ),
      inUse: props.versions.using === kind,
      kind,
      longerBy: getLongerBy(kind),
      name: getLanguageName(version.lang),
    };
  }),
);

interface Summary {
  explanation: string;
  icon: string;
  title: string;
  type: NoticeType;
}

const picturesDiffer = computed(
  () => verdict.value === 'different' || verdict.value === 'partly',
);

const summary = computed((): Summary => {
  const languages = {
    local: getLanguageName(props.versions.local.lang),
    standard: getLanguageName(props.versions.standard.lang),
  };

  if (props.versions.sameFilm) {
    return picturesDiffer.value
      ? {
          explanation: t('media-versions-same-length-explain'),
          icon: 'mmm-warning',
          title: t('media-versions-same-length'),
          type: 'warning',
        }
      : {
          explanation: t(
            props.versions.using === 'standard'
              ? 'media-versions-same-film-standard-explain'
              : 'media-versions-same-film-explain',
            languages,
          ),
          icon: 'mmm-check',
          title: t('media-versions-same-film'),
          type: 'positive',
        };
  }
  return {
    explanation: t(
      props.versions.using === 'local'
        ? 'media-versions-different-local-explain'
        : 'media-versions-different-explain',
      languages,
    ),
    icon: 'mmm-movie',
    title:
      verdict.value === 'different'
        ? t('media-versions-different-films')
        : t('media-versions-different-length'),
    type: 'warning',
  };
});

const picturesCaption = computed(() => {
  if (comparing.value) return t('media-versions-comparing');
  const compared = moments.value.filter(({ matches }) => matches !== null);
  if (!compared.length) return t('media-versions-no-pictures');
  return t('media-versions-matching', {
    matches: compared.filter(({ matches }) => matches).length,
    total: compared.length,
  });
});

const rowsCaption = computed(() =>
  t('media-versions-rows', {
    local: getLanguageName(props.versions.local.lang),
    standard: getLanguageName(props.versions.standard.lang),
  }),
);

const getMatchClass = ({ matches }: ComparedMoment) => {
  if (matches === null) return undefined;
  return matches ? 'bg-notice-positive' : 'bg-notice-negative';
};

// Both versions show the same moment, whichever way it's picked.
const stages: Partial<Record<MediaVersionKind, HTMLVideoElement>> = {};
const position = ref(0);
const playing = ref(false);
// Whether the operator has picked a moment, rather than the dialog.
const picked = ref(false);

const setStage = (kind: MediaVersionKind, element: unknown) => {
  stages[kind] = element instanceof HTMLVideoElement ? element : undefined;
};

const currentMoment = computed(() => {
  const half = longestDuration.value / moments.value.length / 2;
  return moments.value.find(
    ({ time }) => Math.abs(time - position.value) <= half,
  );
});

// What a version shows until its video has loaded that far.
const getCover = (film: { kind: MediaVersionKind; thumbnailUrl?: string }) => {
  const picture = position.value ? currentMoment.value?.[film.kind] : undefined;
  return typeof picture === 'object' ? picture.url : film.thumbnailUrl;
};

const pause = () => {
  playing.value = false;
  Object.values(stages).forEach((stage) => stage?.pause());
};

const showMoment = (time: number) => {
  pause();
  position.value = time;
  for (const kind of KINDS) {
    const stage = stages[kind];
    if (stage) {
      stage.currentTime = Math.min(time, props.versions[kind].duration);
    }
  }
};

const seek = (time: number) => {
  picked.value = true;
  showMoment(time);
};

// The same title can have the same cover for two different films: what tells
// them apart is the first moment that differs.
const firstDifference = computed(() =>
  props.versions.sameFilm && !picturesDiffer.value
    ? undefined
    : moments.value.find(({ matches }) => matches === false)?.time,
);

const togglePlayback = () => {
  if (playing.value) {
    pause();
    return;
  }
  const atEnd = position.value >= longestDuration.value - 0.5;
  seek(atEnd ? 0 : position.value);
  playing.value = true;
  for (const kind of KINDS) {
    if (position.value < props.versions[kind].duration) {
      // Refused when it's closed or sought meanwhile
      stages[kind]?.play().catch(() => undefined);
    }
  }
};

// One version leads (the longer one, when their lengths differ): it's the one
// still playing at the end, and avoids both updating position when tied.
const leader = computed<MediaVersionKind>(() =>
  props.versions.local.duration > props.versions.standard.duration
    ? 'local'
    : 'standard',
);

const followPlayback = (kind: MediaVersionKind) => {
  const stage = stages[kind];
  if (!playing.value || !stage || kind !== leader.value) return;
  position.value = stage.currentTime;
  if (stage.ended) pause();
};

onBeforeUnmount(pause);

watchImmediate(open, (isOpen) => {
  if (!isOpen) {
    pause();
    stop();
    return;
  }
  position.value = 0;
  picked.value = false;
  void start();
});

watch(firstDifference, (time) => {
  if (time !== undefined && !picked.value) showMoment(time);
});
</script>

<style lang="scss" scoped>
// All of it shows at once, also in a small window: narrower when there's less
// height, which makes the pictures smaller. (A dialog is 75vh at most
// otherwise, see app.scss.)
.q-dialog__inner > .media-versions {
  max-height: 94vh;
  max-width: 92vw;
  width: clamp(480px, 120vh - 160px, 860px);
}

.media-versions__heading {
  min-width: 0;
}

.media-versions__films {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.media-versions__film {
  border: 1px solid color-mix(in srgb, currentColor 16%, transparent);
  border-radius: 0.9em;
  overflow: hidden;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

.media-versions__film--in-use {
  border-color: var(--q-primary);
  box-shadow: 0 0 0 1px var(--q-primary);
}

.media-versions__stage {
  aspect-ratio: 16 / 9;
  background: black;
  position: relative;
  width: 100%;

  video {
    display: block;
    height: 100%;
    object-fit: contain;
    width: 100%;
  }
}

.media-versions__over {
  background: rgba(0, 0, 0, 0.75);
  inset: 0;
  position: absolute;
}

.media-versions__runtime {
  background: rgba(0, 0, 0, 0.7);
  font-size: 0.85em;
  font-weight: 600;
  inset-block-end: 0.8em;
  inset-inline-end: 0.8em;
  padding: 0.4em 0.7em;
  position: absolute;
}

// As tall with or without its button, which goes below when there's no room
.media-versions__details {
  gap: 0.4em;
  min-height: 4em;
  padding: 0.6em 0.9em;
}

.media-versions__name {
  min-width: 8.5em;
}

.media-versions__in-use {
  white-space: nowrap;
}

.media-versions__runtime,
.media-versions__time {
  font-variant-numeric: tabular-nums;
}

.media-versions__strip {
  display: grid;
  gap: 6px;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
}

// The same moment in both versions, one over the other, with a mark between
// them: the same picture or not.
.media-versions__moment {
  background: transparent;
  border: 0;
  border-radius: 0.5em;
  color: inherit;
  cursor: pointer;
  display: block;
  font: inherit;
  padding: 3px;
  position: relative;

  &:hover {
    background: color-mix(in srgb, var(--q-primary) 14%, transparent);
  }
}

.media-versions__moment--current {
  background: color-mix(in srgb, var(--q-primary) 28%, transparent);
}

.media-versions__picture {
  align-items: center;
  aspect-ratio: 16 / 9;
  background: color-mix(in srgb, currentColor 8%, transparent);
  border-radius: 0.3em;
  display: flex;
  justify-content: center;
  overflow: hidden;

  img {
    display: block;
    height: 100%;
    object-fit: cover;
    width: 100%;
  }
}

.media-versions__match {
  align-items: center;
  border-radius: 1em;
  color: white;
  display: flex;
  font-size: 0.75em;
  height: 1.5em;
  justify-content: center;
  margin: 3px auto;
  width: 1.5em;
}

.media-versions__moment-time {
  display: block;
  font-size: 0.75em;
  font-variant-numeric: tabular-nums;
  margin-top: 2px;
  opacity: 0.7;
  text-align: center;
}
</style>
