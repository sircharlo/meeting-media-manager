<template>
  <q-page-container
    class="vertical-middle overflow-hidden"
    padding
    style="
      align-content: center;
      height: 100vh;
      -webkit-app-region: drag;
      background-color: black;
    "
  >
    <!-- Base yeartext layer - always visible with black background -->
    <div
      v-if="fontsSet && !mediaPlayerCustomBackground && !cameraStreamId"
      class="base-layer"
      :class="{ 'blank-screen': isTransitioning }"
    >
      <!-- eslint-disable next-line vue/no-v-html -->
      <div
        id="yeartext"
        class="center"
        :lang="currentLangSymbol"
        :style="yeartextStyle"
        v-html="sanitize(yeartext || '')"
      />
      <div
        v-if="!hideMediaLogo && jwIconsFontLoaded"
        id="yeartextLogoContainer"
        class="jw-icon"
      >
        <p id="yeartextLogo">
          {{ getJwIconFromKeyword('tv-logo') }}
        </p>
      </div>
    </div>

    <!-- Custom background layer - always visible when set -->
    <div
      v-if="mediaPlayerCustomBackground && !cameraStreamId"
      class="base-layer"
      :class="{ 'blank-screen': isTransitioning }"
    >
      <q-img
        class="fit-snugly"
        fit="contain"
        no-spinner
        :src="mediaPlayerCustomBackground"
      />
    </div>

    <!-- Camera background layer -->
    <div v-if="cameraStreamId" class="camera-layer">
      <video
        ref="cameraElement"
        autoplay
        class="fit-snugly"
        muted
        playsinline
      />
    </div>

    <!-- Display layer 1 -->
    <div
      class="display-layer"
      :class="{
        'is-live': displayLayer1.isLive,
        'is-outgoing': displayLayer1.isOutgoing,
        'is-audio': isAudio(displayLayer1.url),
      }"
    >
      <q-img
        v-if="isImage(displayLayer1.url)"
        id="mediaImage1"
        class="fit-snugly"
        fit="contain"
        no-spinner
        :src="displayLayer1.url"
        @load="handleImageLoad(1)"
      />
      <video
        v-else-if="
          isVideo(displayLayer1.url) || (videoStreaming && displayLayer1.isLive)
        "
        :key="displayLayer1.url"
        ref="mediaElement1"
        class="fit-snugly"
        disableRemotePlayback
        :muted="isSlideshowDisplayVideo(displayLayer1.url)"
        preload="metadata"
        :src="displayLayer1.url || undefined"
        @canplay="handleVideoCanPlay()"
        @ended="endOrLoop()"
        @error="handleMediaError(1)"
        @loadedmetadata="playMedia()"
        @pause="handleVideoPause()"
        @seeked="handleVideoSeeked()"
      >
        <track
          v-if="mediaPlayerSubtitlesUrl && subtitlesVisible"
          default
          kind="subtitles"
          :src="mediaPlayerSubtitlesUrl"
        />
      </video>
      <audio
        v-else-if="isAudio(displayLayer1.url) && !videoStreaming"
        ref="mediaElement1"
        style="display: none"
        @ended="endOrLoop()"
        @error="handleMediaError(1)"
        @loadedmetadata="playMedia()"
      >
        <source :src="displayLayer1.url" />
      </audio>
    </div>

    <!-- Display layer 2 -->
    <div
      class="display-layer"
      :class="{
        'is-live': displayLayer2.isLive,
        'is-outgoing': displayLayer2.isOutgoing,
        'is-audio': isAudio(displayLayer2.url),
      }"
    >
      <q-img
        v-if="isImage(displayLayer2.url)"
        id="mediaImage2"
        class="fit-snugly"
        fit="contain"
        no-spinner
        :src="displayLayer2.url"
        @load="handleImageLoad(2)"
      />
      <video
        v-else-if="isVideo(displayLayer2.url)"
        :key="displayLayer2.url"
        ref="mediaElement2"
        class="fit-snugly"
        disableRemotePlayback
        :muted="isSlideshowDisplayVideo(displayLayer2.url)"
        preload="metadata"
        :src="displayLayer2.url"
        @canplay="handleVideoCanPlay()"
        @ended="endOrLoop()"
        @error="handleMediaError(2)"
        @loadedmetadata="playMedia()"
        @pause="handleVideoPause()"
        @seeked="handleVideoSeeked()"
      >
        <track
          v-if="mediaPlayerSubtitlesUrl && subtitlesVisible"
          default
          kind="subtitles"
          :src="mediaPlayerSubtitlesUrl"
        />
      </video>
      <audio
        v-else-if="isAudio(displayLayer2.url)"
        ref="mediaElement2"
        style="display: none"
        @ended="endOrLoop()"
        @error="handleMediaError(2)"
        @loadedmetadata="playMedia()"
      >
        <source :src="displayLayer2.url" />
      </audio>
    </div>

    <audio
      v-if="slideshowAudioUrl"
      ref="slideshowAudioElement"
      loop
      :src="slideshowAudioUrl"
      style="display: none"
      @loadedmetadata="playSlideshowAudio()"
    />
  </q-page-container>
</template>

<script setup lang="ts">
import type { MediaPositionReport, SeekRequest } from 'src/types';

import {
  useBroadcastChannel,
  watchDeep,
  watchImmediate,
  whenever,
} from '@vueuse/core';
import DOMPurify from 'dompurify';
import { useQuasar } from 'quasar';
import { MEDIA_STOP_FADE_DURATION_SECONDS } from 'src/constants/media';
import { errorCatcher } from 'src/helpers/error-catcher';
import {
  getJwIconFromKeyword,
  loadYeartextFont,
  setElementFont,
} from 'src/helpers/fonts';
import {
  IDENTITY_ZOOM_PAN,
  isZoomPanSpringAtRest,
  restingZoomPanSpring,
  stepZoomPanSpring,
  zoomPanFromBroadcast,
  zoomPanToCss,
  type ZoomPanTransform,
} from 'src/helpers/media-window-zoom-pan';
import { createTemporaryNotification } from 'src/helpers/notifications';
import {
  createPlaybackRecovery,
  isAudioOutputError,
  type PlaybackRecovery,
} from 'src/helpers/playback-recovery';
import { log } from 'src/shared/vanilla';
import { latestOnly, sleep } from 'src/utils/general';
import { mmmIconMapFn } from 'src/utils/icon-map';
import {
  isAudio,
  isDamagedMediaError,
  isExpectedMediaAccessError,
  isGpuDecodeError,
  isImage,
  isNoDecoderError,
  isVideo,
  stopMediaStreamTracks,
  watchVideoFrameRate,
} from 'src/utils/media';
import { useJwStore } from 'stores/jw';
import {
  computed,
  type CSSProperties,
  onBeforeUnmount,
  onMounted,
  ref,
  type Ref,
  useTemplateRef,
  watch,
} from 'vue';
import { useI18n } from 'vue-i18n';

const { sanitize } = DOMPurify;

const { t } = useI18n();

const { getScreenAccessStatus, PLATFORM } = globalThis.electronApi;

const $q = useQuasar();

$q.iconMapFn = mmmIconMapFn;

// UX-11 (full-audit-2026-09-05.md): clearing an element's src as part of
// deliberate teardown below can fire a spurious `error` event on some
// engines, even though nothing actually failed to play. Tracked in a
// WeakSet (no manual removal needed - entries fall out once the element
// itself is garbage-collected) so handleMediaError can tell that apart from
// a genuine mid-playback failure.
const elementsBeingCleanedUp = new WeakSet<HTMLMediaElement>();

// Resumes playback when the audio output or the video decoder fails
// mid-playback (see handleMediaError).
const playbackRecovery = createPlaybackRecovery();

/**
 * Robustly cleans up a media element to prevent renderer crashes.
 * @param element The HTMLAudioElement or HTMLVideoElement to clean up.
 */
const cleanupMediaElement = (element: HTMLMediaElement | null | undefined) => {
  if (!element) return;
  elementsBeingCleanedUp.add(element);

  log(
    '🎬 [cleanupMediaElement] Cleaning up media element',
    'mediaPlayer',
    'log',
  );

  try {
    // Stop playback
    element.pause();

    stopMediaStreamTracks(element.srcObject);

    // Clear sources to free up internal buffers/decoders
    element.src = '';
    element.removeAttribute('src');
    element.srcObject = null;

    // Remove all event listeners
    element.oncanplay = null;
    element.oncanplaythrough = null;
    element.ontimeupdate = null;
    element.onended = null;
    element.onpause = null;
    element.onerror = null;
    element.onloadedmetadata = null;
    element.onloadeddata = null;
    element.onplaying = null;
    element.onwaiting = null;
    element.onstalled = null;
    element.onseeking = null;
    element.onseeked = null;

    // Force a load to finalize clearing the previous source
    element.load();
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'cleanupMediaElement' } },
    });
  }
};

const IMAGE_DECODE_TIMEOUT_MS = 500;

// Waits for an image to be decoded (ready to paint without jank), capped by a
// timeout so a slow/failed decode can't hang the crossfade indefinitely.
const waitForImageDecode = (url: string): Promise<void> => {
  const img = new Image();
  img.src = url;

  const decodeAttempt =
    typeof img.decode === 'function'
      ? img.decode().catch(() => undefined)
      : Promise.resolve();

  const fallback = new Promise<void>((resolve) => {
    setTimeout(resolve, IMAGE_DECODE_TIMEOUT_MS);
  });

  return Promise.race([decodeAttempt, fallback]);
};

const isEnding = ref(false);

// Display layer state management. `isOutgoing` keeps a layer that just
// stopped being live fully shown under the one fading in over it, so a
// crossfade never lets the background through (see crossfadeToNewMedia).
const displayLayer1 = ref({
  isLive: false,
  isOutgoing: false,
  token: 0,
  url: '',
});

const displayLayer2 = ref({
  isLive: false,
  isOutgoing: false,
  token: 0,
  url: '',
});

const stopHoldingOutgoingLayers = () => {
  displayLayer1.value.isOutgoing = false;
  displayLayer2.value.isOutgoing = false;
};

const mediaElement1 = useTemplateRef<HTMLAudioElement | HTMLVideoElement>(
  'mediaElement1',
);
const mediaElement2 = useTemplateRef<HTMLAudioElement | HTMLVideoElement>(
  'mediaElement2',
);
const cameraElement = useTemplateRef<HTMLVideoElement>('cameraElement');
const slideshowAudioElement = useTemplateRef<HTMLAudioElement>(
  'slideshowAudioElement',
);

const videoStreaming = ref(false);

const { data: mediaPlayerCustomBackground } = useBroadcastChannel<
  string | undefined,
  string | undefined
>({
  name: 'custom-background',
});

const { data: subtitlesVisible } = useBroadcastChannel<boolean, boolean>({
  name: 'subtitles-visible',
});

const { data: mediaPlayerSubtitlesUrl } = useBroadcastChannel<
  string | undefined,
  string | undefined
>({
  name: 'subtitles-url',
});

const { data: seekToData } = useBroadcastChannel<
  SeekRequest | undefined,
  SeekRequest | undefined
>({
  name: 'seek-to',
});

const { data: playbackRateData } = useBroadcastChannel<
  number | undefined,
  number | undefined
>({
  name: 'playback-rate',
});

const { data: mediaCustomDuration } = useBroadcastChannel<
  string | undefined,
  string | undefined
>({
  name: 'custom-duration',
});

const { data: mediaRepeat } = useBroadcastChannel<string, boolean>({
  name: 'repeat',
});

const { data: mediaRepeatNow } = useBroadcastChannel<number, number>({
  name: 'media-repeat-now',
});

const { data: mediaPlayingUrl } = useBroadcastChannel<string, string>({
  name: 'media-url',
});

const { data: slideshowAudioUrl } = useBroadcastChannel<string, string>({
  name: 'slideshow-audio-url',
});

const { post: postPositionReport } = useBroadcastChannel<
  MediaPositionReport,
  MediaPositionReport
>({
  name: 'current-time',
});
// The position goes with when it was read here: the main window gets it a
// moment later, and the media preview and the remote view count from when it
// was true (see readPositionReport).
const postCurrentTime = (time: number) =>
  postPositionReport({ at: Date.now(), time });

// The playing file's duration, with the url it belongs to. A new object each
// time: the main window takes in every report, also the same duration again
// for the same file played again (a bare number, unchanged, wasn't taken in,
// and the duration stayed at the 0 each play starts with); and a late report
// for the previous file can't be taken for this one's.
const { post: postDuration } = useBroadcastChannel<
  { duration: number; url: string },
  { duration: number; url: string }
>({
  name: 'media-duration',
});

// The playing video's frame rate, for the main window's media preview,
// which captures this window at half of it (see getCaptureFrameRate).
const { post: postFrameRate } = useBroadcastChannel<
  { frameRate: number; url: string },
  { frameRate: number; url: string }
>({
  name: 'media-frame-rate',
});

const { data: mediaAction } = useBroadcastChannel<string, string>({
  name: 'main-window-media-action',
});

const handleImageLoad = (layer: 1 | 2) => {
  // Image loaded - apply current zoom/pan state if available
  if (zoomPanState.value && Object.keys(zoomPanState.value).length > 0) {
    // Skip animation on initial load
    skipZoomPanAnimation.value = true;
    applyZoomPanState(zoomPanState.value);
    return;
  }

  // No active zoom/pan for this item. The image element (mediaImage1/2) is
  // reused across different images - only its `src` changes - so without an
  // explicit reset here, a transform left over from a previous image can
  // stay visually applied to this brand-new one until the next real
  // zoom/pan broadcast arrives.
  const imageElem = document.getElementById(`mediaImage${layer}`);
  if (!imageElem) return;
  if (imageElem === zoomPanElement) {
    snapZoomPan(imageElem, IDENTITY_ZOOM_PAN);
  } else {
    imageElem.style.transform = '';
  }
};

// The image's zoom and pan follow the main window's thumbnail on a spring
// (see media-window-zoom-pan.ts), stepped once a frame, rather than on a CSS
// transition: a transition restarts from a standstill on every update, so
// the steady stream of them a drag or a pinch sends moves in pulses, and it
// can't zoom about a fixed point.
let zoomPanElement: HTMLElement | null = null;
let zoomPanTarget: ZoomPanTransform = { ...IDENTITY_ZOOM_PAN };
let zoomPanSpring = restingZoomPanSpring(IDENTITY_ZOOM_PAN);
let zoomPanFrame: null | number = null;
let zoomPanFrameTime = 0;
const skipZoomPanAnimation = ref(false);

const renderZoomPan = () => {
  if (!zoomPanElement) return;
  zoomPanElement.style.transform = zoomPanToCss(zoomPanSpring.current);
};

const stopZoomPanAnimation = () => {
  if (zoomPanFrame !== null) cancelAnimationFrame(zoomPanFrame);
  zoomPanFrame = null;
  // On its own layer only while it moves: once it stops, it's drawn again at
  // its final size, so a zoomed-in image ends up sharp.
  if (zoomPanElement) zoomPanElement.style.willChange = '';
};

const snapZoomPan = (imageElem: HTMLElement, target: ZoomPanTransform) => {
  stopZoomPanAnimation();
  zoomPanElement = imageElem;
  zoomPanTarget = target;
  zoomPanSpring = restingZoomPanSpring(target);
  renderZoomPan();
};

const animateZoomPan = (time: number) => {
  zoomPanSpring = stepZoomPanSpring(
    zoomPanSpring,
    zoomPanTarget,
    (time - zoomPanFrameTime) / 1000,
  );
  zoomPanFrameTime = time;
  renderZoomPan();
  if (isZoomPanSpringAtRest(zoomPanSpring, zoomPanTarget)) {
    stopZoomPanAnimation();
    return;
  }
  zoomPanFrame = requestAnimationFrame(animateZoomPan);
};

const easeZoomPanTo = (imageElem: HTMLElement, target: ZoomPanTransform) => {
  // A layer this hasn't moved yet shows its image unzoomed (see
  // handleImageLoad), so that's where its spring starts.
  if (imageElem !== zoomPanElement) {
    snapZoomPan(imageElem, IDENTITY_ZOOM_PAN);
  }
  zoomPanTarget = target;
  // A running animation picks up the new target on its next frame.
  if (zoomPanFrame !== null || isZoomPanSpringAtRest(zoomPanSpring, target)) {
    return;
  }
  imageElem.style.willChange = 'transform';
  zoomPanFrameTime = performance.now();
  zoomPanFrame = requestAnimationFrame(animateZoomPan);
};

const applyZoomPanState = (zoomPanState: Record<string, number>) => {
  try {
    // Try to find the active image element matching the current media URL
    let imageElem: HTMLElement | null = null;
    if (displayLayer1.value.url === mediaPlayingUrl.value) {
      imageElem = document.getElementById('mediaImage1');
    } else if (displayLayer2.value.url === mediaPlayingUrl.value) {
      imageElem = document.getElementById('mediaImage2');
    }

    if (!imageElem) return;

    const target = zoomPanFromBroadcast(zoomPanState);
    if (skipZoomPanAnimation.value) {
      // Apply instantly without animation
      skipZoomPanAnimation.value = false;
      snapZoomPan(imageElem, target);
      return;
    }
    easeZoomPanTo(imageElem, target);
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'applyZoomPanState' } } });
  }
};

const { data: zoomPanState } = useBroadcastChannel<
  Record<string, number>,
  Record<string, number>
>({
  name: 'zoom-pan',
});

const { data: webStreamData } = useBroadcastChannel<
  'inactive' | 'mirroringWebsite' | 'previewingWebsite',
  'inactive' | 'mirroringWebsite' | 'previewingWebsite'
>({
  name: 'web-stream',
});

const { data: cameraStreamId } = useBroadcastChannel<string, string>({
  name: 'camera-stream',
});

const { post: postLastEndTimestamp } = useBroadcastChannel<number, number>({
  name: 'last-end-timestamp',
});

const { post: postGpuDecodeFailed } = useBroadcastChannel<number, number>({
  name: 'gpu-decode-failed',
});

const { post: postAudioOutputFailed } = useBroadcastChannel<number, number>({
  name: 'audio-output-failed',
});

const { post: postDamagedFile } = useBroadcastChannel<
  { at: number; url: string },
  { at: number; url: string }
>({
  name: 'media-file-damaged',
});

const { post: postNoDecoderHere } = useBroadcastChannel<
  { at: number; url: string },
  { at: number; url: string }
>({
  name: 'media-no-decoder-here',
});

const customMin = computed(() => {
  return (JSON.parse(mediaCustomDuration.value || '{}') || {})?.min || 0; // NOSONAR: '' is not valid JSON
});

const customMax = computed(() => {
  return (JSON.parse(mediaCustomDuration.value || '{}') || {})?.max; // NOSONAR: '' is not valid JSON
});

type DisplayLayerRef = typeof displayLayer1;

const getLayerElement = (
  layer: DisplayLayerRef,
): HTMLAudioElement | HTMLVideoElement | null => {
  return layer.value === displayLayer1.value
    ? mediaElement1.value
    : mediaElement2.value;
};

const getLayerForUrl = (url: string | undefined): DisplayLayerRef | null => {
  if (!url) return null;
  if (displayLayer1.value.url === url) return displayLayer1;
  if (displayLayer2.value.url === url) return displayLayer2;
  return null;
};

const getLiveLayer = (): DisplayLayerRef | null => {
  if (displayLayer1.value.isLive) return displayLayer1;
  if (displayLayer2.value.isLive) return displayLayer2;
  return null;
};

const getOtherLayer = (layer: DisplayLayerRef): DisplayLayerRef => {
  return layer.value === displayLayer1.value ? displayLayer2 : displayLayer1;
};

const getNextLayer = (newUrl: string): DisplayLayerRef => {
  const existingLayer = getLayerForUrl(newUrl);
  if (existingLayer) return existingLayer;

  const liveLayer = getLiveLayer();
  if (liveLayer) return getOtherLayer(liveLayer);

  if (!displayLayer1.value.url) return displayLayer1;
  if (!displayLayer2.value.url) return displayLayer2;

  return displayLayer1;
};

const isSlideshowDisplayVideo = (url: string) => {
  return (
    !!slideshowAudioUrl.value &&
    !!slideshowVideoUrl.value &&
    url === mediaPlayingUrl.value &&
    url === slideshowVideoUrl.value
  );
};

const cleanupLayerIfCurrent = (
  layer: DisplayLayerRef,
  token: number,
  url: string,
) => {
  if (layer.value.token !== token || layer.value.url !== url) {
    return;
  }

  cleanupMediaElement(getLayerElement(layer));
  layer.value.url = '';
};

const triggerSlideshowAudioPlay = () => {
  if (!slideshowAudioElement.value || mediaAction.value !== 'play') {
    return;
  }

  slideshowAudioElement.value.play().catch((error: Error) => {
    const ignoredErrors = [
      'removed from the document',
      'new load request',
      'interrupted by a call to pause',
    ];

    const shouldIgnore = ignoredErrors.some((msg) =>
      error.message.includes(msg),
    );

    if (!shouldIgnore) {
      errorCatcher(error, {
        contexts: { fn: { name: 'triggerSlideshowAudioPlay' } },
      });
    }
  });
};

const currentMediaElement: Ref<HTMLAudioElement | HTMLVideoElement | null> =
  computed(() => {
    const layer = getLayerForUrl(mediaPlayingUrl.value);
    if (layer) return getLayerElement(layer);

    const liveLayer = getLiveLayer();
    if (liveLayer) return getLayerElement(liveLayer);

    return mediaElement1.value || mediaElement2.value || null;
  });

const triggerPlay = (force = false) => {
  if (!force && mediaAction.value !== 'play') {
    return;
  }

  if (!currentMediaElement.value) {
    return;
  }

  // For videos, ensure we're ready to play
  if (
    (isVideo(mediaPlayingUrl.value) || isAudio(mediaPlayingUrl.value)) &&
    currentMediaElement.value.readyState < 2
  ) {
    // Video not ready yet, wait a bit and try again
    setTimeout(() => {
      triggerPlay(force);
    }, 100);
    return;
  }

  log(
    `🎬 [triggerPlay] Attempting to play video: ${mediaPlayingUrl.value}, readyState: ${currentMediaElement.value.readyState}, paused: ${currentMediaElement.value.paused}`,
    'mediaPlayer',
    'log',
  );

  currentMediaElement.value.play().catch((error: Error) => {
    const ignoredErrors = [
      'removed from the document',
      'new load request',
      'interrupted by a call to pause',
    ];

    const shouldIgnore = ignoredErrors.some((msg) =>
      error.message.includes(msg),
    );

    if (!shouldIgnore) {
      errorCatcher(error, {
        contexts: { fn: { name: 'triggerPlay' } },
      });
    }
  });
};

const playMediaElement = (wasPaused = false, websiteStream = false) => {
  if (!currentMediaElement.value) {
    return;
  }

  log(
    '🎬 [playMediaElement] Setting up video playback',
    'mediaPlayer',
    'log',
    wasPaused,
    websiteStream,
    mediaAction.value,
  );

  if (wasPaused || websiteStream) {
    triggerPlay(websiteStream);
    triggerSlideshowAudioPlay();
  }

  currentMediaElement.value.oncanplaythrough = () => {
    log('🎬 [playMediaElement] Video can play through', 'mediaPlayer', 'log');
    triggerPlay(websiteStream);
    triggerSlideshowAudioPlay();
  };

  // For videos, add an additional check to ensure playback starts
  if (isVideo(mediaPlayingUrl.value) && mediaAction.value === 'play') {
    // Set up a fallback mechanism to ensure video starts playing
    const checkAndPlay = () => {
      const element = currentMediaElement.value;
      if (element && mediaAction.value === 'play' && element.paused) {
        log(
          '🎬 [playMediaElement] Fallback: triggering play',
          'mediaPlayer',
          'log',
        );
        triggerPlay();
      }
    };

    // Check after a short delay to allow the video to load
    setTimeout(checkAndPlay, 200);
    // Also check when the video becomes ready
    currentMediaElement.value.oncanplay = checkAndPlay;
  }
};

const playSlideshowAudio = () => {
  if (!slideshowAudioElement.value) {
    return;
  }

  slideshowAudioElement.value.currentTime = 0;
  triggerSlideshowAudioPlay();
};

const slideshowVideoUrl = ref('');

const endOrLoop = () => {
  log(
    '🎬 [endOrLoop] Video ended, repeat:',
    'mediaPlayer',
    'log',
    mediaRepeat.value,
  );
  if (mediaRepeat.value) {
    log('🎬 [endOrLoop] Looping video', 'mediaPlayer', 'log');
    if (currentMediaElement.value) {
      currentMediaElement.value.currentTime = customMin.value;
      playMediaElement();
      triggerSlideshowAudioPlay();
      // Re-arm the custom-duration boundary check: updateTime's rAF loop
      // bails out immediately while isEnding is true, and without this
      // reset the trim would only be honored on the very first loop -
      // subsequent iterations would play past customMax to the source's
      // natural end (or native `ended`) instead of looping within it.
      isEnding.value = false;
    }
  } else {
    log('🎬 [endOrLoop] Posting ended state', 'mediaPlayer', 'log');
    postLastEndTimestamp(Date.now());
    // Don't clear mediaCustomDuration immediately to avoid race condition
    // It will be cleared when the media state is handled by the main window
  }
};

/** Tells Sentry that playback failed but resumed, grouped by what failed. */
const reportPlaybackRecovery = (
  recovery: PlaybackRecovery,
  layer: 1 | 2,
  url: string,
) => {
  const isDecoder = recovery.cause === 'video-decoder';
  const message = isDecoder
    ? 'Video decoder failed: playback resumed'
    : 'Media audio output failed: playback resumed';
  errorCatcher(new Error(message), {
    contexts: {
      fn: {
        ...recovery,
        layer,
        name: 'handleMediaError',
        url,
      },
    },
    fingerprint: [
      isDecoder
        ? 'media-video-decoder-recovered'
        : 'media-audio-output-recovered',
    ],
    level: 'warning',
  });
};

// UX-11 (full-audit-2026-09-05.md): a corrupted file, an unsupported codec,
// or a cache-path change invalidating the source used to fire the native
// `error` event straight into the void - no auto-advance, no notification,
// no visual fallback, so a live meeting could sit on a stalled/blank screen
// indefinitely with no operator-visible signal anything had gone wrong.
const handleMediaError = (layer: 1 | 2) => {
  const element = layer === 1 ? mediaElement1.value : mediaElement2.value;
  if (!element || elementsBeingCleanedUp.has(element)) return;

  const layerRef = layer === 1 ? displayLayer1 : displayLayer2;

  // A live stream (website mirroring) renders this <video> with no url
  // while its srcObject is still being requested; an empty src attribute
  // makes Chromium fail resource selection with "Empty src attribute"
  // before the stream is even attached (MMM-V2-3J0). No file can have
  // failed without a url, so this is never a real playback error - and
  // it must not be treated as end-of-media either.
  if (!layerRef.value.url) return;

  // The audio output or the video decoder failed, not the file
  // (MMM-V2-3MH): the media playing now is loaded again and carries on where
  // it was (see playMedia).
  const recovery =
    element === currentMediaElement.value
      ? playbackRecovery.recover(element)
      : null;
  if (recovery) {
    reportPlaybackRecovery(recovery, layer, layerRef.value.url);
    return;
  }

  // The file itself is damaged, which only the user can fix: the main window
  // says so, instead of Sentry.
  const { url } = layerRef.value;
  if (isDamagedMediaError(element.error) && url.startsWith('file:')) {
    log(
      `Damaged media file, stopped at ${element.currentTime} s of ${element.duration} s: ${element.error?.message}`,
      'mediaPlayer',
      'warn',
      url,
    );
    postDamagedFile({ at: Date.now(), url });
    postLastEndTimestamp(Date.now());
    return;
  }

  // Tell the main window, which recommends what actually helps for a
  // decoder failure (see isGpuDecodeError). Still reported below and still
  // treated as end-of-media.
  if (isGpuDecodeError(element.error)) postGpuDecodeFailed(Date.now());
  // The sound still fails after the tries above, so the media ends here: the
  // main window says why, or it looks like M³ just skipped it (MMM-V2-3MH).
  if (isAudioOutputError(element.error)) postAudioOutputFailed(Date.now());
  // No decoder for the file at all: the main window offers to convert it.
  if (isNoDecoderError(element.error) && layerRef.value.url) {
    postNoDecoderHere({ at: Date.now(), url: layerRef.value.url });
  }

  const errorMessage = element.error?.message || 'Media playback error'; // NOSONAR: '' means no message
  errorCatcher(new Error(errorMessage), {
    contexts: {
      fn: {
        code: element.error?.code,
        layer,
        name: 'handleMediaError',
        url: layerRef.value.url,
      },
    },
  });

  // Never loop back into whatever just failed, even if repeat is on - treat
  // any playback error as an end-of-media signal so the main window's
  // existing end-of-media handling (MediaCalendarPage.vue's
  // lastEndTimestamp watcher) takes over instead of the display staying
  // stuck expecting content that will never arrive.
  postLastEndTimestamp(Date.now());
};

const handleVideoPause = () => {
  log('⏸️ [handleVideoPause] Video paused', 'mediaPlayer', 'log');
  try {
    postCurrentTime(currentMediaElement.value?.currentTime ?? 0);
  } catch (e) {
    errorCatcher(e);
  }
};

// Its seek done, a video plays on from where it was sought to: reported
// again, from now. The seek's own report (see seekToLatest) goes before the
// video has got there, and the remote view's devices, which carry a video
// on from when its position was read, would otherwise run ahead of it by
// however long the seek took.
const handleVideoSeeked = () => {
  try {
    postCurrentTime(currentMediaElement.value?.currentTime ?? 0);
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'handleVideoSeeked' } } });
  }
};

const handleVideoCanPlay = () => {
  log(
    '🔄 [handleVideoCanPlay] Video can play',
    'mediaPlayer',
    'log',
    mediaAction.value,
    currentMediaElement.value?.paused,
    currentMediaElement.value?.readyState,
  );
  // Ensure video starts playing when it's ready, especially for videos that might not start immediately
  if (mediaAction.value === 'play' && !currentMediaElement.value?.paused) {
    // Video is already playing, no action needed
    return;
  }

  if (mediaAction.value === 'play' && currentMediaElement.value) {
    // Try to start playing if the action is 'play' but video isn't playing yet
    // Add a small delay to ensure the video is fully ready
    setTimeout(() => {
      if (mediaAction.value === 'play' && currentMediaElement.value?.paused) {
        log(
          '🎬 [handleVideoCanPlay] Triggering play after delay',
          'mediaPlayer',
          'log',
        );
        triggerPlay();
      }
    }, 50);
  }
};

const fadeOutDurationInSeconds = MEDIA_STOP_FADE_DURATION_SECONDS;
const fadeOutDurationInMilliseconds = fadeOutDurationInSeconds * 1000;

// When OBS integration is on, keep the yeartext layer blanked for this long
// after media stops before revealing it again, so it doesn't flash through
// while OBS is still mid-transition away from the media scene. Mirrors the
// 600ms delay MediaCalendarPage.vue uses for the opposite (media-starting)
// case.
const OBS_CAMERA_SCENE_REVEAL_DELAY_MS = 600;

let stopFrameRateWatch: (() => void) | undefined;

// Measures the frame rate once the video plays, and reports it with the url
// it belongs to, so a late report for the previous video can't be taken for
// this one's.
const watchFrameRate = (element: HTMLAudioElement | HTMLVideoElement) => {
  stopFrameRateWatch?.();
  stopFrameRateWatch = undefined;
  const url = mediaPlayingUrl.value;
  if (!url || !(element instanceof HTMLVideoElement)) return;

  stopFrameRateWatch = watchVideoFrameRate(element, (frameRate) => {
    postFrameRate({ frameRate, url });
  });
};

// The playing file's position goes to the main window from one
// requestAnimationFrame loop at a time. playMedia runs for every file (on its
// loadedmetadata), and each run used to start a loop of its own that only a
// trimmed file's end ever stopped: after a few files, several loops posted
// the position every 300 ms, each post updating the main window's media list.
let timeUpdateFrame = 0;

const stopTimeUpdates = () => {
  if (timeUpdateFrame) cancelAnimationFrame(timeUpdateFrame);
  timeUpdateFrame = 0;
};

const playMedia = () => {
  log(
    '🔄 [playMedia] Playing media',
    'mediaPlayer',
    'log',
    mediaAction.value,
    currentMediaElement.value?.paused,
  );
  try {
    const element = currentMediaElement.value;
    if (!element) {
      return;
    }

    // playMedia() runs on @loadedmetadata, so duration is already known here.
    // Guard against Infinity/NaN (e.g. a live/streaming source, or a file
    // that fails to report a real duration) - consumers (the media preview's
    // progress bar) treat 0 as "unknown" already.
    const { duration } = element;
    postDuration({
      duration: Number.isFinite(duration) ? duration : 0,
      url: mediaPlayingUrl.value,
    });
    watchFrameRate(element);

    stopTimeUpdates();
    let lastUpdate = 0;
    const updateInterval = fadeOutDurationInMilliseconds;

    const updateTime = () => {
      // Ending, stopped, or another file took over (its own playMedia runs
      // the loop now): stop. If this element plays on, its next timeupdate
      // starts the loop again.
      if (
        isEnding.value ||
        !mediaPlayingUrl.value ||
        currentMediaElement.value !== element
      ) {
        timeUpdateFrame = 0;
        return;
      }

      const { currentTime } = element;

      if (Date.now() - lastUpdate > updateInterval) {
        // Throttle time updates
        try {
          postCurrentTime(currentTime);
          lastUpdate = Date.now();
        } catch (e) {
          // The BroadcastChannel can close mid-flight if this window is
          // being torn down while a throttled update was already queued -
          // expected shutdown race, not a real failure.
          if (!(
            e instanceof Error && e.message.includes('Channel is closed')
          )) {
            errorCatcher(e);
          }
        }
      }

      if (
        mediaCustomDuration.value &&
        customMax.value &&
        currentTime >= customMax.value
      ) {
        isEnding.value = true;
        endOrLoop();
        // Reset so the ontimeupdate handler below is able to restart this
        // loop on the next native timeupdate event - needed for looped
        // (repeat) playback, where endOrLoop seeks back and keeps playing
        // instead of ending for good.
        timeUpdateFrame = 0;
        return;
      }

      timeUpdateFrame = requestAnimationFrame(updateTime);
    };

    element.ontimeupdate = () => {
      try {
        if (!timeUpdateFrame) {
          timeUpdateFrame = requestAnimationFrame(updateTime);
        }
      } catch (e) {
        errorCatcher(e);
      }
    };

    // Loaded again after a failure (see playbackRecovery): where it was, not
    // from the start.
    const resumeAt = playbackRecovery.takeResumeTime(element);
    element.currentTime = resumeAt ?? customMin.value;
    if (playbackRateData.value) {
      element.playbackRate = playbackRateData.value;
    }
    if (slideshowAudioElement.value && resumeAt === null) {
      slideshowAudioElement.value.currentTime = 0;
    }
    playMediaElement();
    triggerSlideshowAudioPlay();
  } catch (e) {
    errorCatcher(e);
  }
};

const isTransitioning = ref(false);

const crossfadeToNewMedia = (newUrl: string) => {
  log(
    '🎬 [crossfadeToNewMedia] Starting crossfade to:',
    'mediaPlayer',
    'log',
    newUrl,
  );

  const currentLiveLayer = getLiveLayer();
  const nextLayer = getNextLayer(newUrl);
  const nextLayerWasReused =
    nextLayer.value.url && nextLayer.value.url !== newUrl;

  // Each assignment invalidates pending fade-out cleanup for this layer. Without
  // this, an image fade-out can later clean up a video that reused the same DOM
  // layer before the timeout fired.
  nextLayer.value.token++;
  nextLayer.value.isOutgoing = false;
  if (nextLayerWasReused) {
    cleanupMediaElement(getLayerElement(nextLayer));
  }
  nextLayer.value.url = newUrl;

  // Skip zoom/pan animation when transitioning to new media
  if (isImage(newUrl)) {
    skipZoomPanAnimation.value = true;
  }

  // Fade in the new layer
  const startFadeIn = () => {
    if (nextLayer.value.url !== newUrl) {
      return;
    }

    nextLayer.value.isLive = true;
    if (!currentLiveLayer || currentLiveLayer.value === nextLayer.value) {
      isTransitioning.value = false;
      return;
    }

    // A true crossfade: the outgoing layer stays fully shown under the new
    // one while it fades in, rather than both fading at once, which lets the
    // background show through halfway. Audio has nothing to show, so what was
    // shown fades out as usual then.
    currentLiveLayer.value.isLive = false;
    currentLiveLayer.value.isOutgoing = !isAudio(newUrl);
    const oldUrl = currentLiveLayer.value.url;
    const oldToken = ++currentLiveLayer.value.token;

    // After transition completes, clean up only the layer/url that faded out.
    setTimeout(() => {
      if (currentLiveLayer.value.token === oldToken) {
        currentLiveLayer.value.isOutgoing = false;
      }
      if (oldUrl) {
        cleanupLayerIfCurrent(currentLiveLayer, oldToken, oldUrl);
      }
      isTransitioning.value = false;
    }, fadeOutDurationInMilliseconds); // Match the CSS transition duration
  };

  const hasOutgoingLayer =
    !!currentLiveLayer && currentLiveLayer.value !== nextLayer.value;

  if (isImage(newUrl) && hasOutgoingLayer) {
    // Wait for the new image to actually be decoded before starting the
    // crossfade, so the outgoing layer never fades out ahead of the
    // incoming one having pixels to show.
    void waitForImageDecode(newUrl).then(() => {
      setTimeout(startFadeIn, 50);
    });
  } else {
    // Small delay to ensure the new media starts loading
    setTimeout(startFadeIn, 50);
  }
};

// Handle clearing media (fade out current layer)
const clearCurrentMedia = () => {
  log('🎬 [clearCurrentMedia] Clearing current media', 'mediaPlayer', 'log');

  const currentLiveLayer = getLiveLayer();
  // Stopped mid-crossfade: what was fading out underneath fades out too,
  // instead of showing again as the live layer fades away.
  stopHoldingOutgoingLayers();

  if (currentLiveLayer?.value.url) {
    const clearingUrl = currentLiveLayer.value.url;
    const clearingToken = ++currentLiveLayer.value.token;

    // When OBS is enabled, hide the yeartext layer for a beat so it doesn't
    // flash through while OBS is still transitioning away from the media
    // scene (mirrors the entry-side delay in MediaCalendarPage.vue). Without
    // OBS, there's no scene transition to hide behind, so leave behavior as-is.
    if (obsEnabled.value && !isAudio(clearingUrl)) {
      isTransitioning.value = true;
      setTimeout(() => {
        isTransitioning.value = false;
      }, OBS_CAMERA_SCENE_REVEAL_DELAY_MS);
    }

    // Skip zoom/pan animation when clearing media
    if (isImage(clearingUrl)) {
      skipZoomPanAnimation.value = true;
      log(
        '🎬 [clearCurrentMedia] Skipping zoom/pan animation',
        'mediaPlayer',
        'log',
      );
    }

    // Fade out the current layer
    currentLiveLayer.value.isLive = false;

    // If the current media element is a video, fade out the volume over the next 300ms
    if (
      currentMediaElement.value &&
      (isVideo(clearingUrl) || isAudio(clearingUrl))
    ) {
      const videoElement = currentMediaElement.value as HTMLVideoElement;
      const initialVolume = videoElement.volume;
      const volumeStep = initialVolume / (fadeOutDurationInMilliseconds / 16); // 16ms intervals for smooth fade
      let currentVolume = initialVolume;

      const fadeOutInterval = setInterval(() => {
        currentVolume -= volumeStep;
        if (currentVolume <= 0) {
          currentVolume = 0;
          clearInterval(fadeOutInterval);
        }
        videoElement.volume = currentVolume;
      }, 16); // 60fps for smooth fade
    }

    // After transition completes, clear the URL
    setTimeout(() => {
      cleanupLayerIfCurrent(currentLiveLayer, clearingToken, clearingUrl);

      if (
        currentMediaElement.value &&
        (isVideo(clearingUrl) || isAudio(clearingUrl))
      ) {
        const videoElement = currentMediaElement.value as HTMLVideoElement;
        videoElement.volume = 1;
      }
    }, fadeOutDurationInMilliseconds); // Match the CSS transition duration
  }
};

const { data: urlVariables } = useBroadcastChannel<
  {
    base: string | undefined;
    mediator: string | undefined;
  },
  {
    base: string | undefined;
    mediator: string | undefined;
  }
>({
  name: 'url-variables',
});
const { data: online } = useBroadcastChannel<boolean, boolean>({
  name: 'online',
});

const { data: hideMediaLogo } = useBroadcastChannel<boolean, boolean>({
  name: 'hide-media-logo',
});

const { data: obsEnabled } = useBroadcastChannel<boolean, boolean>({
  name: 'obs-enabled',
});

const { post: postMediaPlayingAction } = useBroadcastChannel<string, string>({
  name: 'media-window-media-action',
});

const { data: yeartext } = useBroadcastChannel<
  null | string | undefined,
  null | string | undefined
>({
  name: 'yeartext',
});

// Receive current writing script and language code for yeartext font selection
const { data: currentScript } = useBroadcastChannel<string, string>({
  name: 'current-script',
});
const { data: currentLang } = useBroadcastChannel<string, string>({
  name: 'current-lang',
});
// For the yeartext's lang attribute, as on the website: some fonts have other
// letters or punctuation for some languages, such as the dash in Chinese.
const { data: currentLangSymbol } = useBroadcastChannel<string, string>({
  name: 'current-lang-symbol',
});

const jwStore = useJwStore();
const yeartextStyle = ref<CSSProperties>();

const ensureElementReady = async (
  getter: () => HTMLMediaElement | null | undefined,
  maxRetries = 50,
): Promise<boolean> => {
  let timeouts = 0;
  while (!getter()) {
    await sleep(100); // NOSONAR: sequential - polls until ready
    if (++timeouts > maxRetries) {
      return false;
    }
  }
  return true;
};

const ensureMediaElementReady = async (maxRetries = 50): Promise<boolean> => {
  return await ensureElementReady(() => currentMediaElement.value, maxRetries);
};

const notifyAccessDenied = (isCamera: boolean) => {
  createTemporaryNotification({
    caption: t(
      isCamera
        ? 'camera-access-required-explain'
        : 'screen-access-required-explain',
    ),
    message: t(isCamera ? 'camera-access-required' : 'screen-access-required'),
    noClose: true,
    timeout: 10_000,
    type: 'negative',
  });
};

const checkAccess = async () => {
  const status = await getScreenAccessStatus();
  return status === 'granted';
};

// Logs an expected failure of requestStream's permission-prompt probe and
// reports any other.
const reportMediaAccessProbeError = (error: unknown, isCamera: boolean) => {
  if (isExpectedMediaAccessError(error)) {
    log('Media access probe failed', 'mediaPlayer', 'warn', error);
    return;
  }
  errorCatcher(error, {
    contexts: {
      fn: {
        name: isCamera ? 'requestCameraAccess' : 'requestDisplayAccess',
      },
    },
  });
};

// Reports a failure to get requestStream's stream, except a busy/denied
// camera.
const reportStreamError = (error: unknown, isCamera: boolean) => {
  if (isCamera && isExpectedMediaAccessError(error)) return;
  errorCatcher(error, {
    contexts: {
      fn: { name: isCamera ? 'streamCamera' : 'streamDisplay' },
    },
  });
};

const requestStream = async (isCamera: boolean, deviceId?: string) => {
  const getMedia = () => {
    if (isCamera) {
      return navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { deviceId },
      });
    }
    return navigator.mediaDevices.getDisplayMedia({
      audio: false,
      video: PLATFORM === 'linux' ? { cursor: 'never' } : true,
    });
  };

  try {
    if (!(await checkAccess())) {
      try {
        const temp = await getMedia();
        temp.getTracks().forEach((track) => track.stop());
      } catch (e) {
        // This probe exists only to make the OS show its permission prompt;
        // it failing with a denied/unavailable source is an expected
        // outcome, and the checkAccess() below tells the user
        // (MMM-V2-3J5).
        reportMediaAccessProbeError(e, isCamera);
      }

      if (!(await checkAccess())) {
        notifyAccessDenied(isCamera);
        return null;
      }
    }

    return await getMedia();
  } catch (e) {
    // The camera path tells the user below; a busy/denied camera is
    // environmental, not a bug.
    reportStreamError(e, isCamera);
    if (isCamera) notifyAccessDenied(isCamera);
    return null;
  }
};

// Send request to main layout to get the current state, for when the media player window is first opened
const { post: postGetCurrentState } = useBroadcastChannel<string, string>({
  name: 'get-current-media-window-variables',
});

const fontsSet = ref(false);
const jwIconsFontLoaded = ref(false);

const loadFonts = async () => {
  try {
    await setElementFont('Wt-ClearText-Bold');
  } catch (e) {
    errorCatcher(e, {
      contexts: { fn: { fontName: 'Wt-ClearText-Bold', name: 'loadFonts' } },
    });
  }

  try {
    jwIconsFontLoaded.value = await setElementFont('jw-icons-all');
  } catch (e) {
    errorCatcher(e, {
      contexts: { fn: { fontName: 'jw-icons-all', name: 'loadFonts' } },
    });
    jwIconsFontLoaded.value = false;
  }

  fontsSet.value = true;
};

const clearWebsiteStream = () => {
  // cleanupMediaElement (not a manual pause/srcObject reset) so the
  // resulting `error` event on currentMediaElement is recognized as
  // deliberate teardown instead of reported as a real playback failure -
  // see the UX-11 note above elementsBeingCleanedUp.
  cleanupMediaElement(currentMediaElement.value);
  postMediaPlayingAction('');
  displayLayer1.value.isLive = false;
  displayLayer1.value.url = '';
};

const resetFailedWebsiteStream = (
  stream: MediaStream | null,
  ready: boolean,
) => {
  if (!ready && stream) {
    errorCatcher(new Error('Timed out waiting for media element'), {
      contexts: { fn: { name: 'streamDisplay' } },
    });
  }
  // stream is the freshly-created stream that never made it onto
  // currentMediaElement (ready/element check failed) - it's otherwise fully
  // orphaned and live, so it needs its own explicit stop, separate from
  // whatever's currently attached to the element below.
  stopMediaStreamTracks(stream);
  videoStreaming.value = false;
  postMediaPlayingAction('');
  cleanupMediaElement(currentMediaElement.value);
};

const shouldClearWebsiteStream = (
  newWebStreamData: typeof webStreamData.value,
  oldWebStreamData: typeof webStreamData.value,
) =>
  newWebStreamData !== 'previewingWebsite' &&
  (oldWebStreamData === 'mirroringWebsite' ||
    oldWebStreamData === 'previewingWebsite');

const startWebsiteMirrorStream = async () => {
  if (cameraStreamId.value) cameraStreamId.value = '';

  displayLayer1.value.isLive = true;
  displayLayer1.value.url = '';

  const stream = await requestStream(false);
  const ready = stream && (await ensureMediaElementReady(50));

  if (!stream || !ready || !currentMediaElement.value) {
    resetFailedWebsiteStream(stream, !!ready);
    return;
  }

  currentMediaElement.value.srcObject = stream;
  playMediaElement(false, true);
};

// Every request moves the media, the start (0) and a place sought before
// included: each one is a new message (see SeekRequest). Only the latest of
// a burst is applied (a drag on the time bar sends one per move), and its
// position goes back at once, not with the next throttled report (up to
// 300 ms later), so the main window's time bar and time follow the thumb.
const seekToLatest = latestOnly((position: number) => {
  const element = currentMediaElement.value;
  if (!element) return;
  element.currentTime = position;
  postCurrentTime(element.currentTime);
});
watch(seekToData, (request) => {
  if (request) seekToLatest(request.position);
});

whenever(
  () => playbackRateData.value,
  (newRate) => {
    if (currentMediaElement.value && newRate) {
      currentMediaElement.value.playbackRate = newRate;
    }
  },
);

whenever(
  () => mediaRepeatNow.value,
  () => {
    if (currentMediaElement.value) {
      log(
        '🎬 [mediaRepeatNow] Forcing replay of current item',
        'mediaPlayer',
        'log',
      );
      currentMediaElement.value.currentTime = customMin.value;
      playMediaElement();
    }
  },
);

whenever(
  () => mediaAction.value,
  (newMediaAction, oldMediaAction) => {
    if (newMediaAction === 'pause') {
      currentMediaElement.value?.pause();
      slideshowAudioElement.value?.pause();
    } else if (newMediaAction === 'play') {
      playMediaElement(oldMediaAction === 'pause');
      triggerSlideshowAudioPlay();
    }
  },
);

watch(
  () => slideshowAudioUrl.value,
  (newUrl, oldUrl) => {
    if (newUrl === oldUrl) return;

    if (!newUrl) {
      slideshowVideoUrl.value = '';
      slideshowAudioElement.value?.pause();
      return;
    }

    slideshowVideoUrl.value = isVideo(mediaPlayingUrl.value)
      ? mediaPlayingUrl.value
      : '';

    setTimeout(() => {
      if (!slideshowVideoUrl.value && isVideo(mediaPlayingUrl.value)) {
        slideshowVideoUrl.value = mediaPlayingUrl.value;
      }

      if (
        slideshowAudioUrl.value === newUrl &&
        mediaPlayingUrl.value === slideshowVideoUrl.value
      ) {
        playSlideshowAudio();
      }
    }, 50);
  },
);

watch(
  () => mediaCustomDuration.value,
  (newVal, oldVal) => {
    if (newVal !== oldVal && currentMediaElement.value) {
      log(
        '🎬 [mediaCustomDuration] Duration changed, seeking to:',
        'mediaPlayer',
        'log',
        customMin.value,
      );
      isEnding.value = false;
      currentMediaElement.value.currentTime = customMin.value;
    }
  },
);

// Reset ending flag when new media starts
watch(
  () => mediaPlayingUrl.value,
  (newUrl, oldUrl) => {
    log(
      '🔄 [mediaPlayingUrl] URL changed:',
      'mediaPlayer',
      'log',
      oldUrl,
      '->',
      newUrl,
    );
    isEnding.value = false;

    if (
      slideshowAudioUrl.value &&
      (!newUrl || newUrl !== slideshowVideoUrl.value)
    ) {
      slideshowAudioElement.value?.pause();
      slideshowVideoUrl.value = '';
    }

    if (oldUrl && newUrl && !isAudio(newUrl)) {
      isTransitioning.value = true;
    }

    // Handle crossfade logic
    if (newUrl && newUrl !== oldUrl) {
      // New media URL - start crossfade
      crossfadeToNewMedia(newUrl);
    } else if (!newUrl && oldUrl) {
      // Media URL cleared - fade out current media
      clearCurrentMedia();
    }

    // Clean up any existing event handlers when media URL changes
    if (currentMediaElement.value) {
      currentMediaElement.value.oncanplay = null;
      currentMediaElement.value.oncanplaythrough = null;

      // For videos, ensure the element is properly reset when URL changes
      if ((isVideo(newUrl) || isAudio(newUrl)) && newUrl !== oldUrl) {
        log(
          '🎬 [mediaPlayingUrl] Resetting video element for new URL',
          'mediaPlayer',
          'log',
        );
        // Pause current playback
        currentMediaElement.value.pause();
        // Reset current time
        currentMediaElement.value.currentTime = 0;
        // Force reload of the video
        currentMediaElement.value.load();
      }
    }
  },
);

watch(
  () =>
    [
      currentScript.value,
      currentLang.value,
      urlVariables.value?.mediator,
    ] as const,
  async ([script, lang]) => {
    if (script && urlVariables.value?.mediator) {
      // Sync urlVariables to jw store for CDN font URL resolution
      if (urlVariables.value.base) {
        jwStore.$patch({
          urlVariables: {
            base: urlVariables.value.base,
            mediator: urlVariables.value.mediator,
            pubMedia: jwStore.urlVariables?.pubMedia ?? '',
          },
        });
      }
      const style = await loadYeartextFont(script, lang);
      // A font can take a while to download: not over a later language's
      const isCurrent =
        script === currentScript.value && lang === currentLang.value;
      if (isCurrent) yeartextStyle.value = style;
    }
  },
);

// Not logged: a drag or a pinch sends one of these every frame.
watchDeep(
  () => zoomPanState.value,
  (newZoomPanState) => {
    applyZoomPanState(newZoomPanState);
  },
);

watch(
  () => webStreamData.value,
  async (newWebStreamData, oldWebStreamData) => {
    videoStreaming.value = newWebStreamData === 'mirroringWebsite';
    if (newWebStreamData !== 'mirroringWebsite') {
      if (shouldClearWebsiteStream(newWebStreamData, oldWebStreamData)) {
        clearWebsiteStream();
      }
      return;
    }

    await startWebsiteMirrorStream();
  },
);

watchImmediate(
  () => cameraStreamId.value,
  async (deviceId) => {
    log(
      `🎬 [cameraStreamId] Watcher triggered. DeviceId: ${deviceId}`,
      'mediaPlayer',
      'log',
    );
    if (!deviceId) {
      if (cameraElement.value) {
        cameraElement.value.pause();
        stopMediaStreamTracks(cameraElement.value.srcObject);
        cameraElement.value.srcObject = null;
      }
      return;
    }

    // Wait for the camera element to be available in the DOM (v-if)
    let retries = 0;
    while (!cameraElement.value && retries < 60) {
      await sleep(50); // NOSONAR: sequential - polls until ready
      retries++;
    }

    log(
      `🎬 [cameraStreamId] Element ready check. Element: ${!!cameraElement.value}, Retries: ${retries}`,
      'mediaPlayer',
      'log',
    );

    const stream = await requestStream(true, deviceId);
    const ready =
      !!stream && (await ensureElementReady(() => cameraElement.value, 40));

    if (!stream || !ready || !cameraElement.value) {
      log(
        `🎬 [cameraStreamId] Failed to initialize. Stream: ${!!stream}, Ready: ${ready}, Element: ${!!cameraElement.value}`,
        'mediaPlayer',
        'warn',
      );
      // stream is the freshly-requested camera stream that never made it
      // onto cameraElement (ready/element check failed) - fully orphaned
      // and live otherwise.
      stopMediaStreamTracks(stream);
      cameraElement.value?.pause();
      if (cameraElement.value?.srcObject) {
        stopMediaStreamTracks(cameraElement.value.srcObject);
        cameraElement.value.srcObject = null;
      }
      return;
    }

    log('🎬 [cameraStreamId] Setting stream to element', 'mediaPlayer', 'log');
    cameraElement.value.srcObject = stream;
    try {
      await cameraElement.value.play();
      log('🎬 [cameraStreamId] Camera stream started', 'mediaPlayer', 'log');
    } catch (e) {
      errorCatcher(e);
    }
  },
);

// Ensure display layers are not live if no media is playing on startup
watchImmediate(
  () => mediaPlayingUrl.value,
  (url) => {
    if (!url && !videoStreaming.value) {
      log(
        '🎬 [mediaPlayingUrl] No media playing, ensuring layers are not live',
        'mediaPlayer',
        'log',
      );
      displayLayer1.value.isLive = false;
      displayLayer2.value.isLive = false;
      stopHoldingOutgoingLayers();
    }
  },
);

// Listen for initial value updates from other components
watchImmediate(
  () => [
    urlVariables.value?.base,
    urlVariables.value?.mediator,
    online.value,
    yeartext.value,
  ],
  (oldValues, newValues) => {
    const somethingChanged = {
      onlineStatusChanged: oldValues?.[2] !== newValues?.[2],
      urlVariablesChanged:
        oldValues?.[0] !== newValues?.[0] || oldValues?.[1] !== newValues?.[1],
      yeartextChanged: oldValues?.[3] !== newValues?.[3],
      yeartextIsNowEmpty: !newValues?.[3] && !!oldValues?.[3],
    };
    if (
      somethingChanged.yeartextIsNowEmpty ||
      somethingChanged.onlineStatusChanged ||
      somethingChanged.urlVariablesChanged ||
      somethingChanged.yeartextChanged
    ) {
      log(
        '🔄 [MediaPlayerPage] Setting initial values',
        'mediaPlayer',
        'log',
        somethingChanged,
        oldValues,
        newValues,
      );
      postGetCurrentState(Date.now().toString());
      void loadFonts();
    }
  },
);

onMounted(() => {
  postGetCurrentState(Date.now().toString());
});

onBeforeUnmount(() => {
  log(
    '🎬 [MediaPlayerPage] onBeforeUnmount - cleaning up all media',
    'mediaPlayer',
    'log',
  );
  cleanupMediaElement(mediaElement1.value);
  cleanupMediaElement(mediaElement2.value);
  cleanupMediaElement(cameraElement.value);
  stopZoomPanAnimation();
  stopFrameRateWatch?.();
  stopTimeUpdates();
});
</script>

<style scoped>
.base-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: black;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.base-layer.blank-screen {
  display: none;
}

.camera-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: black;
  /* z-index must be an integer - 1.5 is invalid and gets dropped (auto) by
     Chromium. Above .base-layer (1) and tied with .display-layer (2), which
     resolves in .display-layer's favor via DOM order (it comes later in the
     template), matching the intended base < camera < display stacking. */
  z-index: 2;
}

.display-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: black;
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
  z-index: 2;
}

.display-layer.is-live {
  opacity: 1;
  z-index: 3;
}

/* Under the live layer (z-index 2 against 3) while that one fades in over it:
   see crossfadeToNewMedia. */
.display-layer.is-outgoing {
  opacity: 1;
}

/* Kept after .is-live (same specificity) so an audio layer stays invisible
   even while it's the live one. */
.display-layer.is-audio {
  background-color: green;
  opacity: 0;
}
</style>
