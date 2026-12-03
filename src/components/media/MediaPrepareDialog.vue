<template>
  <BaseDialog v-model="open" :dialog-id="'media-prepare-' + media.uniqueId">
    <q-card class="medium-overlay media-prepare round-card">
      <q-card-section
        class="row items-center no-wrap text-bigger text-semibold text-primary q-pb-none"
      >
        <div class="icon-chip q-mr-sm">
          <q-icon name="mmm-tune" size="xs" />
        </div>
        {{ t('media-prepare') }}
      </q-card-section>
      <q-card-section class="q-pb-sm">
        <div class="text-subtitle1 ellipsis">
          {{ title }}
          <q-tooltip :delay="500">{{ title }}</q-tooltip>
        </div>
      </q-card-section>
      <q-card-section class="q-pt-none">
        <div class="media-prepare__stage">
          <!-- No file to show (missing, say): its start and end can still be
               set, by typing them or with the green bar. -->
          <div
            v-if="!hasMedia"
            class="media-prepare__error column items-center justify-center text-center text-white q-pa-md"
          >
            <q-icon color="notice-warning" name="mmm-file-missing" size="2em" />
            <div class="q-mt-sm">{{ t('media-item-missing-explain') }}</div>
          </div>
          <div
            v-else-if="kind === 'image'"
            ref="imageViewport"
            class="media-prepare__viewport"
            :class="{
              'media-prepare__viewport--zoomed': isZoomed,
              'media-prepare__viewport--panning': isPanning,
            }"
            @lostpointercapture="endPan"
            @pointercancel="endPan"
            @pointerdown="startPan"
            @pointermove="movePan"
            @pointerup="endPan"
            @wheel="zoomWithWheel"
          >
            <img
              alt=""
              class="media-prepare__content"
              draggable="false"
              :src="src"
              :style="{ transform: imageTransform }"
              @error="loadError = true"
            />
          </div>
          <!-- //NOSONAR: a muted picture for the operator to find a frame in, with nothing to caption --><video
            v-else-if="kind === 'video'"
            ref="mediaElement"
            class="media-prepare__content"
            disableRemotePlayback
            muted
            playsinline
            preload="auto"
            :src="src"
            @error="loadError = true"
            @loadedmetadata="onLoadedMetadata"
            @pause="onPause"
            @play="onPlay"
            @seeked="syncPosition"
            @timeupdate="syncPosition"
          />
          <template v-else>
            <img
              v-if="thumbnailUrl"
              alt=""
              class="media-prepare__content"
              draggable="false"
              :src="thumbnailUrl"
            />
            <div
              v-else
              class="media-prepare__content media-prepare__audio-fallback"
            >
              <q-icon color="white" name="mmm-music-note" size="4rem" />
            </div>
            <audio
              ref="mediaElement"
              muted
              preload="auto"
              :src="src"
              @error="loadError = true"
              @loadedmetadata="onLoadedMetadata"
              @seeked="syncPosition"
              @timeupdate="syncPosition"
            />
          </template>
          <div
            v-if="loadError"
            class="media-prepare__error column items-center justify-center text-white"
          >
            <q-icon color="notice-warning" name="mmm-warning" size="2em" />
            <div class="q-mt-sm">
              {{
                t(
                  kind === 'image'
                    ? 'unable-to-load-image'
                    : 'media-cannot-play-here',
                )
              }}
            </div>
          </div>
          <div class="media-prepare__not-live row items-center no-wrap">
            <q-icon class="q-mr-xs" name="mmm-eye" />
            {{ t('media-prepare-not-live') }}
          </div>
          <!-- As on its thumbnail (the showImagePanButtons setting). -->
          <ImagePanArrows
            v-if="showPanArrows"
            class="absolute-top-right q-ma-sm"
            @pan="panImageByArrow"
          />
        </div>
      </q-card-section>

      <q-card-section v-if="kind === 'image'" class="q-pt-none">
        <div class="row items-center no-wrap q-gutter-x-sm">
          <q-btn
            :aria-label="t('zoom-out')"
            color="primary"
            :disable="!isZoomed"
            flat
            icon="mmm-minus"
            round
            @click="zoomBy(1 / BUTTON_ZOOM_FACTOR)"
          >
            <q-tooltip :delay="500">{{ t('zoom-out') }}</q-tooltip>
          </q-btn>
          <div class="media-prepare__zoom-level text-center">
            {{ zoomPercent }}
          </div>
          <q-btn
            :aria-label="t('zoom-in')"
            color="primary"
            :disable="zoomPan.zoom >= MAX_ZOOM"
            flat
            icon="mmm-plus"
            round
            @click="zoomBy(BUTTON_ZOOM_FACTOR)"
          >
            <q-tooltip :delay="500">{{ t('zoom-in') }}</q-tooltip>
          </q-btn>
          <q-btn
            :aria-label="t('reset-zoom')"
            color="warning"
            :disable="!isZoomed"
            flat
            icon="mmm-reset"
            round
            @click="resetZoom"
          >
            <q-tooltip :delay="500">{{ t('reset-zoom') }}</q-tooltip>
          </q-btn>
          <div class="col text-caption text-dark-grey">
            {{ t('media-prepare-image-hint') }}
          </div>
        </div>
      </q-card-section>

      <q-card-section v-else class="q-pt-none">
        <div class="row items-center no-wrap q-gutter-x-xs">
          <q-btn
            v-if="kind === 'video'"
            :aria-label="playing ? t('pause') : t('media-prepare-play-here')"
            class="btn-tonal"
            color="primary"
            :disable="!hasMedia"
            flat
            :icon="playing ? 'mmm-pause' : 'mmm-play'"
            round
            @click="togglePlayback"
          >
            <q-tooltip :delay="500">
              {{ playing ? t('pause') : t('media-prepare-play-here') }}
            </q-tooltip>
          </q-btn>
          <q-btn
            :aria-label="stepBackLabel"
            color="primary"
            :disable="!hasMedia"
            flat
            icon="mmm-left"
            round
            @click="stepBy(-1)"
          >
            <q-tooltip :delay="500">{{ stepBackLabel }}</q-tooltip>
          </q-btn>
          <q-btn
            :aria-label="stepForwardLabel"
            color="primary"
            :disable="!hasMedia"
            flat
            icon="mmm-right"
            round
            @click="stepBy(1)"
          >
            <q-tooltip :delay="500">{{ stepForwardLabel }}</q-tooltip>
          </q-btn>
          <div class="media-prepare__time q-ml-sm">
            {{ formatPreciseTime(position) }} /
            {{ formatPreciseTime(duration) }}
          </div>
          <q-space />
          <div v-if="kind === 'video'" class="text-caption text-dark-grey">
            {{ frameRateLabel }}
            <q-tooltip v-if="!frameRate" :delay="500" max-width="320px">
              {{ t('media-prepare-frame-rate-estimated-explain') }}
            </q-tooltip>
          </div>
          <q-icon color="dark-grey" name="mmm-volume-off" size="xs">
            <q-tooltip :delay="500">{{ t('media-prepare-muted') }}</q-tooltip>
          </q-icon>
        </div>
        <q-slider
          v-model="scrubPosition"
          color="primary"
          :disable="!hasMedia"
          label
          :label-value="formatPreciseTime(position)"
          :max="duration || 1"
          :min="0"
          :step="0"
          track-color="accent-300"
        />
        <!-- The part that plays on screen: its handles drag (or, focused,
             step with the arrow keys) the start and the end. -->
        <q-range
          ref="trimRange"
          class="media-prepare__trim"
          color="positive"
          :disable="!canTrim"
          label
          :left-label-value="formatPreciseTime(trimDraft.min)"
          :left-thumb-aria-label="t('media-prepare-start')"
          :max="duration || 1"
          :min="0"
          :model-value="trimDraft"
          :right-label-value="formatPreciseTime(trimDraft.max)"
          :right-thumb-aria-label="t('media-prepare-end')"
          :step="0"
          track-color="accent-200"
          @change="commitTrimRange"
          @update:model-value="previewTrimDrag"
        />
        <div class="row items-center q-mt-sm q-col-gutter-sm">
          <div class="col-auto row items-center no-wrap">
            <q-input
              v-model="startText"
              class="media-prepare__time-input"
              dense
              :disable="!canTrim"
              :label="t('media-prepare-start')"
              outlined
              stack-label
              @change="applyTypedStart"
            />
            <q-btn
              class="btn-tonal q-ml-sm"
              color="primary"
              :disable="!canTrim || !hasMedia"
              flat
              :label="t('media-prepare-start-here')"
              no-caps
              rounded
              @click="setStartHere"
            />
          </div>
          <q-space />
          <div class="col-auto media-prepare__time text-dark-grey">
            {{
              t('media-prepare-length', { time: formatPreciseTime(trimLength) })
            }}
          </div>
          <q-space />
          <div class="col-auto row items-center no-wrap">
            <q-btn
              class="btn-tonal q-mr-sm"
              color="primary"
              :disable="!canTrim || !hasMedia"
              flat
              :label="t('media-prepare-end-here')"
              no-caps
              rounded
              @click="setEndHere"
            />
            <q-input
              v-model="endText"
              class="media-prepare__time-input"
              dense
              :disable="!canTrim"
              :label="t('media-prepare-end')"
              outlined
              stack-label
              @change="applyTypedEnd"
            />
          </div>
          <div class="col-auto">
            <q-btn
              color="negative"
              :disable="!trimIsSet"
              flat
              :label="t('reset')"
              no-caps
              rounded
              @click="resetTrim"
            />
          </div>
        </div>
        <div class="text-caption text-dark-grey q-mt-sm">
          {{
            t(
              kind === 'video'
                ? 'media-prepare-keyboard-hint-video'
                : 'media-prepare-keyboard-hint-audio',
            )
          }}
        </div>
      </q-card-section>

      <q-card-actions align="right" class="q-px-md q-pb-md">
        <q-btn
          v-if="hasChanges"
          flat
          :label="t('media-prepare-undo')"
          no-caps
          @click="undoChanges"
        />
        <q-space />
        <div
          v-if="playState === 'blocked'"
          class="text-caption text-dark-grey q-mr-sm"
        >
          {{ t('media-prepare-show-on-screen-blocked') }}
        </div>
        <q-btn flat :label="t('close')" @click="open = false" />
        <q-btn
          v-if="playState !== 'unavailable'"
          color="primary"
          :disable="playState !== 'ready'"
          icon="mmm-media-display-active"
          :label="t('media-prepare-show-on-screen')"
          rounded
          unelevated
          @click="showOnScreen"
        />
      </q-card-actions>
    </q-card>
  </BaseDialog>
</template>

<script setup lang="ts">
import type { QRange } from 'quasar';
import type { MediaItem, MediaPrepareKind, RelativeZoomPan } from 'src/types';

import { useEventListener, useRafFn, watchImmediate } from '@vueuse/core';
import BaseDialog from 'components/dialog/BaseDialog.vue';
import ImagePanArrows from 'components/media/ImagePanArrows.vue';
import {
  getMeasuredFrameRate,
  rememberFrameRate,
} from 'src/helpers/media-frame-rates';
import {
  lockToDominantAxis,
  panArrowOffset,
  type PanDirection,
} from 'src/helpers/thumbnail-zoom-pan';
import { log } from 'src/shared/vanilla';
import { pad } from 'src/utils/general';
import { snapToStandardFrameRate, watchVideoFrameRate } from 'src/utils/media';
import { formatTime } from 'src/utils/time';
import {
  computed,
  nextTick,
  onBeforeUnmount,
  ref,
  useTemplateRef,
  watch,
} from 'vue';
import { useI18n } from 'vue-i18n';

type CustomDuration = NonNullable<MediaItem['customDuration']>;
// What a field gives on a change, and the green bar's handles.
type FieldValue = null | number | string;
interface RangeValue {
  max: null | number;
  min: null | number;
}
type TrimEdge = 'end' | 'start';

const props = defineProps<{
  kind: MediaPrepareKind;
  media: MediaItem;
  /** A zoomed-in picture's pan arrows (the showImagePanButtons setting). */
  panArrows?: boolean;
  /** Shift keeps a dragged picture on one axis (enableImagePanAxisLock). */
  panAxisLock?: boolean;
  /**
   * Whether "Show on screen" can start it now, as its play button could
   * ('ready'), can't while other media plays ('blocked'), or isn't offered:
   * no media display, or nothing to play.
   */
  playState: 'blocked' | 'ready' | 'unavailable';
  /** The file (or stream) its play button would show; '' when it has none. */
  src: string;
  /** An audio file's cover picture, when it has one. */
  thumbnailUrl?: string;
  title: string;
  /** An image's zoom and pan: its thumbnail's. */
  zoomPan: RelativeZoomPan;
}>();

const emit = defineEmits<{
  play: [];
  'update:customDuration': [value: CustomDuration | undefined];
  'update:zoomPan': [value: RelativeZoomPan];
}>();

const open = defineModel<boolean>({ required: true });

const { t } = useI18n();

// Most JW videos are 23.976 fps: the step until the video's own frame rate
// is measured, which takes playing it for about a second.
const FALLBACK_FRAME_RATE = 24;
// An audio file has no frames: a step moves it this much.
const AUDIO_STEP_SECONDS = 0.1;
// With Shift, the arrow keys move this much.
const BIG_STEP_SECONDS = 1;
// Floating-point slack when working out which frame a time falls in.
const FRAME_INDEX_EPSILON = 1e-6;
const ARROW_DIRECTIONS: Partial<Record<string, number>> = {
  ArrowLeft: -1,
  ArrowRight: 1,
};
// The thumbnail's own limit.
const MAX_ZOOM = 5;
const BUTTON_ZOOM_FACTOR = 1.25;
const MAX_WHEEL_ZOOM_STEP = 0.1;

// "1:02:03.5", "02:03.5" or "123.5" seconds, with a point or a comma.
const TYPED_TIME = /^\d+(?::\d+){0,2}(?:[.,]\d+)?$/;

const mediaElement = useTemplateRef<HTMLMediaElement>('mediaElement');
const imageViewport = useTemplateRef<HTMLElement>('imageViewport');
const trimRange = useTemplateRef<QRange>('trimRange');

const position = ref(0);
const elementDuration = ref(0);
const playing = ref(false);
const loadError = ref(false);
const frameRate = ref<number>();
let stopFrameRateWatch: (() => void) | undefined;

const hasMedia = computed(() => !!props.src);
const duration = computed(() => props.media.duration || elementDuration.value);

// The item's start and end, as its duration badge and the media window have
// them: an end of 0 means the end of the media.
const trimStart = computed(() => props.media.customDuration?.min ?? 0);
const trimEnd = computed(
  () => props.media.customDuration?.max || duration.value, // NOSONAR: 0 means to the end
);
// It takes the item's own duration, as the duration badge does.
const canTrim = computed(() => !!props.media.duration);
const trimIsSet = computed(
  () =>
    !!props.media.duration &&
    (trimStart.value > 0 || trimEnd.value < props.media.duration),
);
// How long it plays on screen.
const trimLength = computed(() => Math.max(trimEnd.value - trimStart.value, 0));

// The green bar's handles while they're dragged, and the typed start and
// end while they're edited: the item's own start and end otherwise.
const trimDraft = ref({ max: 0, min: 0 });
const startText = ref('');
const endText = ref('');

// What the view opened with, for "Undo changes".
const openedWith = ref<{ trim: string; zoomPan: string }>();
const currentTrimJson = () =>
  JSON.stringify(props.media.customDuration ?? null);
const hasChanges = computed(
  () =>
    !!openedWith.value &&
    (openedWith.value.trim !== currentTrimJson() ||
      openedWith.value.zoomPan !== JSON.stringify(props.zoomPan)),
);

const frameRateLabel = computed(() =>
  frameRate.value
    ? t('media-prepare-frame-rate', {
        rate: Number(frameRate.value.toFixed(3)),
      })
    : t('media-prepare-frame-rate-estimated', { rate: FALLBACK_FRAME_RATE }),
);

const stepBackLabel = computed(() =>
  props.kind === 'video'
    ? t('media-prepare-previous-frame')
    : t('media-prepare-step-back'),
);

const stepForwardLabel = computed(() =>
  props.kind === 'video'
    ? t('media-prepare-next-frame')
    : t('media-prepare-step-forward'),
);

// Hundredths are enough to tell frames apart, even at 60 fps.
const formatPreciseTime = (seconds: number) => {
  const time = Math.max(seconds || 0, 0);
  const whole = Math.floor(time);
  return `${formatTime(whole)}.${pad(Math.floor((time - whole) * 100))}`;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const syncPosition = () => {
  position.value = mediaElement.value?.currentTime ?? 0;
};

// Keeps the time bar moving smoothly while it plays: timeupdate only comes
// a few times a second.
const { pause: stopFollowingPlayback, resume: followPlayback } = useRafFn(
  syncPosition,
  { immediate: false },
);

const seek = (time: number) => {
  const element = mediaElement.value;
  if (!element) return;
  const target = clamp(time, 0, duration.value || Math.max(time, 0));
  element.currentTime = target;
  position.value = target;
};

const scrubPosition = computed({
  get: () => position.value,
  set: (value: null | number) => {
    if (value !== null) seek(value);
  },
});

// Shows that moment of the media, paused there.
const seekPaused = (time: number) => {
  mediaElement.value?.pause();
  seek(time);
};

// The time `steps` frames away (an audio file, tenths of a second), in the
// middle of that frame, which a rounding error either way still leaves in
// that frame.
const stepTime = (time: number, steps: number) => {
  if (props.kind !== 'video') return time + steps * AUDIO_STEP_SECONDS;
  const rate = frameRate.value ?? FALLBACK_FRAME_RATE;
  const frame = Math.floor(time * rate + FRAME_INDEX_EPSILON);
  return (frame + steps + 0.5) / rate;
};

const stepBy = (steps: number) => {
  const element = mediaElement.value;
  if (!element) return;
  seekPaused(stepTime(element.currentTime, steps));
};

const stepSeconds = (seconds: number) => {
  const element = mediaElement.value;
  if (!element) return;
  seekPaused(element.currentTime + seconds);
};

const stopWatchingFrameRate = () => {
  stopFrameRateWatch?.();
  stopFrameRateWatch = undefined;
};

const togglePlayback = () => {
  const element = mediaElement.value;
  if (!element) return;
  if (!element.paused) {
    element.pause();
    return;
  }
  // Never heard in the hall: this computer's speakers may be the hall's.
  element.muted = true;
  element.play().catch((error: unknown) => {
    log('The Prepare view could not play', 'mediaPlayback', 'warn', error);
  });
};

const onLoadedMetadata = () => {
  const element = mediaElement.value;
  if (!element) return;
  element.muted = true;
  elementDuration.value = Number.isFinite(element.duration)
    ? element.duration
    : 0;
  seek(trimStart.value);
};

const onPlay = () => {
  playing.value = true;
  followPlayback();
  const element = mediaElement.value;
  if (frameRate.value || !(element instanceof HTMLVideoElement)) return;
  stopWatchingFrameRate();
  stopFrameRateWatch = watchVideoFrameRate(element, (measured) => {
    const rate = snapToStandardFrameRate(measured);
    frameRate.value = rate;
    rememberFrameRate(props.src, rate);
  });
};

const onPause = () => {
  playing.value = false;
  stopFollowingPlayback();
  stopWatchingFrameRate();
  syncPosition();
};

const currentPosition = () =>
  clamp(
    mediaElement.value?.currentTime ?? position.value,
    0,
    props.media.duration ?? 0,
  );

// Puts the start, the end and their fields back to the item's own.
const syncTrimFields = () => {
  trimDraft.value = { max: trimEnd.value, min: trimStart.value };
  startText.value = formatPreciseTime(trimStart.value);
  endText.value = formatPreciseTime(trimEnd.value);
};

/**
 * Starts the item at `time`. A start after the end it had runs to the end
 * of the media instead.
 * @returns Whether that's a start it can have.
 */
const setStart = (time: number) => {
  const fullLength = props.media.duration;
  if (!fullLength || !Number.isFinite(time)) return false;
  const min = clamp(time, 0, fullLength);
  if (min >= fullLength) return false;
  const max = trimEnd.value > min ? trimEnd.value : fullLength;
  emit('update:customDuration', { max, min });
  return true;
};

/**
 * Ends the item at `time`. An end before the start it had starts at the
 * beginning instead.
 * @returns Whether that's an end it can have.
 */
const setEnd = (time: number) => {
  const fullLength = props.media.duration;
  if (!fullLength || !Number.isFinite(time)) return false;
  const max = clamp(time, 0, fullLength);
  if (max <= 0) return false;
  const min = trimStart.value < max ? trimStart.value : 0;
  emit('update:customDuration', { max, min });
  return true;
};

const setStartHere = () => {
  setStart(currentPosition());
};

const setEndHere = () => {
  setEnd(currentPosition());
};

const parseTypedTime = (text: string) => {
  const trimmed = text.trim();
  if (!TYPED_TIME.test(trimmed)) return Number.NaN;
  return trimmed
    .replaceAll(',', '.')
    .split(':')
    .reduce((total, part) => total * 60 + Number(part), 0);
};

// A typed start or end, applied on Enter or leaving the field, and shown:
// one it can't have puts the field back.
const applyTypedTime = (edge: TrimEdge, text: FieldValue) => {
  const time = parseTypedTime(String(text ?? ''));
  const applied = edge === 'start' ? setStart(time) : setEnd(time);
  const shown = clamp(time, 0, props.media.duration ?? 0);
  // Once the field has taken what was typed: set back in the same tick,
  // to what it showed before, it would keep showing what was typed.
  void nextTick(() => {
    if (!applied) {
      syncTrimFields();
    } else if (edge === 'start') {
      startText.value = formatPreciseTime(shown);
    } else {
      endText.value = formatPreciseTime(shown);
    }
  });
  if (applied) seekPaused(shown);
};

const applyTypedStart = (text: FieldValue) => {
  applyTypedTime('start', text);
};

const applyTypedEnd = (text: FieldValue) => {
  applyTypedTime('end', text);
};

// While a handle of the green bar is dragged: the media shows where it is.
const previewTrimDrag = (value: RangeValue) => {
  const min = value.min ?? 0;
  const max = value.max ?? duration.value;
  const moved = min === trimDraft.value.min ? max : min;
  trimDraft.value = { max, min };
  seekPaused(moved);
};

// Once it's let go of (or moved with Home, End or Page Up/Down).
const commitTrimRange = (value: RangeValue) => {
  const fullLength = props.media.duration;
  if (!fullLength) return;
  const min = clamp(value.min ?? 0, 0, fullLength);
  const max = clamp(value.max ?? fullLength, 0, fullLength);
  if (max <= min) {
    syncTrimFields();
    return;
  }
  emit('update:customDuration', { max, min });
};

// ←/→ on a focused handle of the green bar: that edge moves a frame (an
// audio file, a tenth of a second), or a second with Shift, and the media
// shows where it is. It never passes the other edge.
const nudgeTrimEdge = (edge: TrimEdge, direction: number, bigStep: boolean) => {
  const fullLength = props.media.duration;
  if (!fullLength) return;
  const from = edge === 'start' ? trimStart.value : trimEnd.value;
  const to = clamp(
    bigStep ? from + direction * BIG_STEP_SECONDS : stepTime(from, direction),
    0,
    fullLength,
  );
  if (edge === 'start' && to < trimEnd.value) {
    emit('update:customDuration', { max: trimEnd.value, min: to });
  } else if (edge === 'end' && to > trimStart.value) {
    emit('update:customDuration', { max: to, min: trimStart.value });
  } else {
    return;
  }
  seekPaused(to);
};

// Which edge a focused handle of the green bar is: the start's comes first.
const trimEdgeOf = (target: EventTarget | null): TrimEdge | undefined => {
  const root = trimRange.value?.$el as HTMLElement | undefined;
  if (!root || !(target instanceof Element) || !root.contains(target)) {
    return undefined;
  }
  const thumb = target.closest('[role="slider"]');
  const thumbs = [...root.querySelectorAll('[role="slider"]')];
  if (!thumb) return undefined;
  return thumbs.indexOf(thumb) === 0 ? 'start' : 'end';
};

const resetTrim = () => {
  emit('update:customDuration', undefined);
};

const undoChanges = () => {
  const opened = openedWith.value;
  if (!opened) return;
  if (opened.trim !== currentTrimJson()) {
    emit(
      'update:customDuration',
      (JSON.parse(opened.trim) as CustomDuration | null) ?? undefined,
    );
  }
  if (opened.zoomPan !== JSON.stringify(props.zoomPan)) {
    emit('update:zoomPan', JSON.parse(opened.zoomPan) as RelativeZoomPan);
  }
};

// Lets go of the file: no decoder is kept busy once the view is closed.
const release = () => {
  stopWatchingFrameRate();
  stopFollowingPlayback();
  playing.value = false;
  const element = mediaElement.value;
  if (!element) return;
  element.pause();
  element.removeAttribute('src');
  element.load();
};

const showOnScreen = () => {
  if (props.playState !== 'ready') return;
  release();
  open.value = false;
  emit('play');
};

// Image zoom and pan, as fractions of the frame (see RelativeZoomPan), so
// that the thumbnail and the media window show the same part of the image.
const isZoomed = computed(() => props.zoomPan.zoom > 1.01);
const zoomPercent = computed(() => `${Math.round(props.zoomPan.zoom * 100)}%`);
const imageTransform = computed(() => {
  const { pan, zoom } = props.zoomPan;
  return `translate(${pan.x * 100}%, ${pan.y * 100}%) scale(${zoom})`;
});

// At zoom z, the image can move half its overflow, (z - 1) / 2, either way:
// it always covers the frame.
const clampPan = (value: number, zoom: number) => {
  const limit = (zoom - 1) / 2;
  return clamp(value || 0, -limit, limit);
};

const updateZoomPan = (zoom: number, x: number, y: number) => {
  const nextZoom = clamp(zoom, 1, MAX_ZOOM);
  emit('update:zoomPan', {
    pan: { x: clampPan(x, nextZoom), y: clampPan(y, nextZoom) },
    zoom: nextZoom,
  });
};

// Zooms toward a point of the frame (as fractions from its centre), which
// stays where it is.
const zoomToward = (targetZoom: number, pointX: number, pointY: number) => {
  const { pan, zoom } = props.zoomPan;
  const nextZoom = clamp(targetZoom, 1, MAX_ZOOM);
  if (nextZoom === zoom) return;
  const growth = (nextZoom - zoom) / zoom;
  updateZoomPan(
    nextZoom,
    pan.x + growth * (pan.x - pointX),
    pan.y + growth * (pan.y - pointY),
  );
};

const zoomBy = (factor: number) => {
  zoomToward(props.zoomPan.zoom * factor, 0, 0);
};

const resetZoom = () => {
  updateZoomPan(1, 0, 0);
};

// A mouse wheel, or a touchpad pinch, zooms toward the pointer, in
// proportion to the scroll like the thumbnail does.
const zoomWithWheel = (event: WheelEvent) => {
  const rect = imageViewport.value?.getBoundingClientRect();
  if (!rect?.width || !rect.height) return;
  event.preventDefault();
  const delta = event.deltaY === 0 ? event.deltaX : event.deltaY;
  const step = clamp(-delta / 100, -MAX_WHEEL_ZOOM_STEP, MAX_WHEEL_ZOOM_STEP);
  zoomToward(
    props.zoomPan.zoom * Math.exp(step),
    (event.clientX - rect.left) / rect.width - 0.5,
    (event.clientY - rect.top) / rect.height - 0.5,
  );
};

const isPanning = ref(false);
let panDrag: null | {
  height: number;
  panAtStart: { x: number; y: number };
  pointerId: number;
  startX: number;
  startY: number;
  width: number;
} = null;

const startPan = (event: PointerEvent) => {
  if (!isZoomed.value || !event.isPrimary || event.button !== 0) return;
  const viewport = event.currentTarget as HTMLElement;
  const rect = viewport.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  event.preventDefault();
  viewport.setPointerCapture(event.pointerId);
  panDrag = {
    height: rect.height,
    panAtStart: { ...props.zoomPan.pan },
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    width: rect.width,
  };
  isPanning.value = true;
};

const movePan = (event: PointerEvent) => {
  const drag = panDrag;
  if (drag?.pointerId !== event.pointerId) return;
  const deltaX = event.clientX - drag.startX;
  const deltaY = event.clientY - drag.startY;
  // With Shift held (the enableImagePanAxisLock setting), along the axis
  // dragged along the most, in pixels, as on the thumbnail. Read on every
  // move, so pressing or letting go of Shift mid-drag takes effect at once.
  const move =
    event.shiftKey && props.panAxisLock
      ? lockToDominantAxis(deltaX, deltaY)
      : { x: deltaX, y: deltaY };
  updateZoomPan(
    props.zoomPan.zoom,
    drag.panAtStart.x + move.x / drag.width,
    drag.panAtStart.y + move.y / drag.height,
  );
};

const showPanArrows = computed(
  () =>
    props.kind === 'image' &&
    hasMedia.value &&
    !!props.panArrows &&
    isZoomed.value,
);

// A step of a pan arrow, in pixels of the picture as shown here: it moves
// across the screen as fast as on the thumbnail.
const panImageByArrow = (direction: PanDirection, step: number) => {
  const rect = imageViewport.value?.getBoundingClientRect();
  if (!rect?.width || !rect.height) return;
  const offset = panArrowOffset(direction, step);
  const { pan, zoom } = props.zoomPan;
  updateZoomPan(
    zoom,
    pan.x + offset.x / rect.width,
    pan.y + offset.y / rect.height,
  );
};

const endPan = (event: PointerEvent) => {
  if (panDrag?.pointerId !== event.pointerId) return;
  panDrag = null;
  isPanning.value = false;
};

const isTypingTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName));

// ←/→ step a frame (a second with Shift), or move the start or end on a
// focused handle of the green bar; Space plays or pauses. Caught before the
// time bars get them, which would move by their own steps instead.
const onArrowKey = (event: KeyboardEvent, direction: number) => {
  event.preventDefault();
  event.stopPropagation();
  const edge = trimEdgeOf(event.target);
  if (edge) {
    nudgeTrimEdge(edge, direction, event.shiftKey);
  } else if (event.shiftKey) {
    stepSeconds(direction * BIG_STEP_SECONDS);
  } else {
    stepBy(direction);
  }
};

const onKeydown = (event: KeyboardEvent) => {
  if (!open.value || props.kind === 'image') return;
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (isTypingTarget(event.target)) return;

  const direction = ARROW_DIRECTIONS[event.key];
  if (direction) {
    onArrowKey(event, direction);
    return;
  }

  // A focused button keeps Space for itself.
  if (
    event.key === ' ' &&
    props.kind === 'video' &&
    !event.repeat &&
    !(event.target instanceof HTMLButtonElement)
  ) {
    event.preventDefault();
    event.stopPropagation();
    togglePlayback();
  }
};

useEventListener(document, 'keydown', onKeydown, { capture: true });

onBeforeUnmount(release);

watchImmediate(open, (isOpen) => {
  if (!isOpen) {
    release();
    return;
  }
  loadError.value = false;
  elementDuration.value = 0;
  position.value = trimStart.value;
  frameRate.value = getMeasuredFrameRate(props.src);
  openedWith.value = {
    trim: currentTrimJson(),
    zoomPan: JSON.stringify(props.zoomPan),
  };
  syncTrimFields();
  // Opened again before the closing view was gone: its element, let go of
  // by release(), is still the one shown.
  const element = mediaElement.value;
  if (element && props.src && !element.getAttribute('src')) {
    element.src = props.src;
    element.load();
  }
});

// The item's start or end changed (here, or from its menu's clips).
watch([trimStart, trimEnd], syncTrimFields);
</script>

<style lang="scss" scoped>
// Never mistaken for the live preview: a dashed green frame (green as in a
// studio's preview, where red is what's on air), with its label on it.
.media-prepare__stage {
  aspect-ratio: 16 / 9;
  background: black;
  border: 3px dashed var(--q-positive);
  border-radius: 0.75em;
  margin: 0 auto;
  overflow: hidden;
  position: relative;
  width: min(100%, calc(42vh * 16 / 9));
}

.media-prepare__content {
  display: block;
  height: 100%;
  object-fit: contain;
  transform-origin: center;
  user-select: none;
  width: 100%;
}

.media-prepare__viewport {
  height: 100%;
  overflow: hidden;
  width: 100%;
}

.media-prepare__viewport--zoomed {
  cursor: grab;
  touch-action: none;
}

.media-prepare__viewport--panning {
  cursor: grabbing;
}

.media-prepare__audio-fallback {
  align-items: center;
  display: flex;
  justify-content: center;
}

.media-prepare__error {
  background: rgba(0, 0, 0, 0.7);
  inset: 0;
  position: absolute;
}

.media-prepare__not-live {
  background: var(--q-positive);
  border-radius: 0.5em;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
  color: white;
  font-size: 0.85em;
  font-weight: 600;
  left: 0.6em;
  padding: 0.3em 0.7em;
  pointer-events: none;
  position: absolute;
  top: 0.6em;
}

.media-prepare__time {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.media-prepare__zoom-level {
  font-variant-numeric: tabular-nums;
  min-width: 3.5em;
}

// Wide enough for "1:00:00.00".
.media-prepare__time-input {
  font-variant-numeric: tabular-nums;
  width: 7.5em;
}
</style>
