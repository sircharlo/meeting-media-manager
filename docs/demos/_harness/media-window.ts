import type { MediaItem, MediaPositionReport, SeekRequest } from 'src/types';

import { useBroadcastChannel } from '@vueuse/core';
import { MEDIA_STOP_FADE_DURATION_SECONDS } from 'src/constants/media';
import { triggerMediaWindowAutoHide } from 'src/helpers/mediaWindowAutoHide';
import { stopZoomSharingAfterMedia } from 'src/helpers/zoom';
import { isImage, isVideo, readPositionReport } from 'src/utils/media';
import {
  type MediaPlayingState,
  useCurrentStateStore,
} from 'stores/current-state';
import { onScopeDispose, reactive, readonly, watch } from 'vue';

import { tellDocsPage } from './docs-page';
import {
  DEMO_MESSAGES,
  type DemoMediaDisplay,
  NO_MEDIA_DISPLAYED,
} from './protocol';

// M³'s media page (MediaCalendarPage.vue) and media window
// (MediaPlayerPage.vue) aren't in the demos, only its media list. Its items
// play by setting the current state's mediaPlaying (its url and action), and
// tell the media window where to seek and whether to repeat over the app's
// BroadcastChannels (seek-to, repeat). This stands in for both pages, as far
// as the TV and the media list need: what the media window shows (told to
// the docs page, see protocol.ts), and a video's progress, reported as the
// media window reports it (current-time, media-duration), applied to
// mediaPlaying as the media page applies it, and its end, taken as the media
// page takes it. A video is its thumbnail here, and its playback a clock: no
// file, no sound.

/** As often as the media window reports where a playing video is. */
const REPORT_INTERVAL_MS = MEDIA_STOP_FADE_DURATION_SECONDS * 1000;

/** mediaPlaying once its media has ended, as the media page sets it. */
const atRest = (): MediaPlayingState => ({
  action: '',
  currentPosition: 0,
  currentPositionUpdatedAt: 0,
  duration: 0,
  pan: { x: 0, y: 0 },
  playbackConfirmedToken: 0,
  playbackRate: 1,
  playToken: 0,
  seekTo: 0,
  shouldLoop: false,
  slideshowAudioUrl: '',
  subtitlesUrl: '',
  uniqueId: '',
  url: '',
  zoom: 1,
});

/**
 * Starts the media window: what it shows, from what plays. Call it from the
 * demo's root component.
 */
export const startMediaWindow = () => {
  const currentState = useCurrentStateStore();
  const display = reactive<DemoMediaDisplay>({ ...NO_MEDIA_DISPLAYED });

  // Its video: where it was, and since when it plays on from there.
  const video = { duration: 0, playingSince: 0, position: 0, url: '' };
  let reports: ReturnType<typeof setInterval> | undefined;

  const { data: repeat } = useBroadcastChannel<boolean, boolean>({
    name: 'repeat',
  });
  const { data: seekRequest } = useBroadcastChannel<SeekRequest, SeekRequest>({
    name: 'seek-to',
  });

  const positionNow = () => {
    if (!video.playingSince) return video.position;
    const played = (Date.now() - video.playingSince) / 1000;
    return Math.min(video.position + played, video.duration);
  };

  // Where the video is, as the media page takes the media window's report.
  const reportPosition = (time: number) => {
    const report = readPositionReport({
      at: Date.now(),
      time,
    } satisfies MediaPositionReport);
    const { mediaPlaying } = currentState;
    if (!report || mediaPlaying.url !== video.url) return;
    mediaPlaying.currentPosition = report.time;
    mediaPlaying.currentPositionUpdatedAt = report.at;
  };

  const pause = () => {
    video.position = positionNow();
    video.playingSince = 0;
    clearInterval(reports);
    reports = undefined;
  };

  // At its end, a video plays again when it repeats; or else it's over, and
  // the media page puts what played to rest.
  const end = () => {
    pause();
    if (repeat.value) {
      video.position = 0;
      reportPosition(0);
      play();
      return;
    }
    triggerMediaWindowAutoHide(false);
    stopZoomSharingAfterMedia();
    currentState.mediaPlaying = atRest();
  };

  const reportOrEnd = () => {
    const time = positionNow();
    if (time >= video.duration) end();
    else reportPosition(time);
  };

  function play() {
    if (video.playingSince) return;
    video.playingSince = Date.now();
    reports = setInterval(reportOrEnd, REPORT_INTERVAL_MS);
  }

  /** A media list item, by its id. */
  const findItem = (uniqueId: string): MediaItem | undefined => {
    const sections = currentState.selectedDateObject?.mediaSections ?? [];
    const items = sections.flatMap((section) => section.items ?? []);
    return [...items, ...items.flatMap((item) => item.children ?? [])].find(
      (item) => item.uniqueId === uniqueId,
    );
  };

  // A file to show: a picture at once; a video, its length known (as the
  // media window reads it from the file), from its start.
  const load = (url: string) => {
    pause();
    video.url = '';
    if (isImage(url)) {
      Object.assign(display, { kind: 'image', picture: url, playing: false });
      return;
    }
    const item = isVideo(url)
      ? findItem(currentState.mediaPlaying.uniqueId)
      : undefined;
    if (!item) {
      Object.assign(display, NO_MEDIA_DISPLAYED);
      return;
    }
    Object.assign(video, { duration: item.duration ?? 0, position: 0, url });
    currentState.mediaPlaying.duration = video.duration;
    reportPosition(0);
    Object.assign(display, {
      kind: 'video',
      picture: item.thumbnailUrl ?? '',
      playing: false,
    });
  };

  watch(
    () =>
      [
        currentState.mediaPlaying.url,
        currentState.mediaPlaying.action,
      ] as const,
    ([url, action], [oldUrl]) => {
      if (url !== oldUrl) load(url);
      if (!video.url) return;
      if (action === 'play') {
        play();
      } else if (video.playingSince) {
        pause();
        reportPosition(video.position);
      }
      display.playing = action === 'play';
    },
  );

  // Where the media list's time bar sends it (a paused video's).
  watch(seekRequest, (request) => {
    if (!request || !video.url) return;
    video.position = Math.min(Math.max(request.position, 0), video.duration);
    if (video.playingSince) video.playingSince = Date.now();
    reportPosition(video.position);
  });

  onScopeDispose(pause);

  // The TV, on the docs page: the media window, unless it's hidden (Zoom's
  // window then), and what it shows.
  watch(
    () => currentState.mediaWindowVisible,
    (visible) => tellDocsPage({ type: DEMO_MESSAGES.mediaWindow, visible }),
    { immediate: true },
  );
  watch(
    display,
    () => tellDocsPage({ ...display, type: DEMO_MESSAGES.mediaDisplay }),
    { immediate: true },
  );

  return readonly(display);
};
