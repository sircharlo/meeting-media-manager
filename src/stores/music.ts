import type { JwLangCode, MediaItem, SongItem } from 'src/types';

import {
  useBroadcastChannel,
  useEventListener,
  useIntervalFn,
  useMediaControls,
  watchImmediate,
  whenever,
} from '@vueuse/core';
import { i18n } from 'boot/i18n';
import { defineStore, storeToRefs } from 'pinia';
import { AUTO_START_WINDOW_HOURS } from 'src/constants/date';
import { MEDIA_STOP_FADE_DURATION_SECONDS } from 'src/constants/media';
import {
  enrichSongsWithMetadata,
  fetchSongLibrary,
  formatRemainingTime,
  getNextSongFromQueue,
  prepareMeetingDaySongQueue,
} from 'src/helpers/background-music';
import {
  getTodaysMeetingStartDateTime,
  remainingTimeBeforeMeetingStart,
} from 'src/helpers/date';
import { getDemoSongLibrary } from 'src/helpers/demo-mode';
import { errorCatcher } from 'src/helpers/error-catcher';
import {
  downloadBackgroundMusic,
  isSongbookDownloadFailed,
} from 'src/helpers/jw-media';
import { getMusicStartMeetingConflict } from 'src/helpers/meeting-quick-actions';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { automateZoomSettingsOnMusicStart } from 'src/helpers/zoom';
import { log } from 'src/shared/vanilla';
import { clockState, correctNow } from 'src/utils/correct-time';
import { sleep } from 'src/utils/general';
import { formatTime } from 'src/utils/time';
import { useCurrentStateStore } from 'stores/current-state';
import { useDemoModeStore } from 'stores/demo-mode';
import { useMeetingQuickActionsStore } from 'stores/meeting-quick-actions';
import { computed, ref, watch } from 'vue';

export interface BackgroundMusicAction {
  action: 'start' | 'stop';
  fadeSeconds?: number;
  reason?: string;
  requestedAt: number;
}

export interface BackgroundMusicState {
  playing: boolean;
  state: MusicState;
}

export type MusicState =
  '' | 'music.error' | 'music.playing' | 'music.starting' | 'music.stopping';

/** What playMusic found when it had no song to play. */
interface NoSongFound {
  /** Songs in the songbook's library, before any were left out. */
  librarySongs: number;
  online: boolean;
  queueLength: number;
  /**
   * The songbook's song list couldn't be downloaded (and none was saved
   * earlier): there's no song for want of a connection, shown in the
   * download status, not because of M³.
   */
  songbookDownloadFailed: boolean;
}

/**
 * No song to play, even after waiting for the song library to appear. Its
 * message is the one these were reported under (MMM-V2-3N2).
 */
class NoSongToPlayError extends Error {
  constructor(readonly found: NoSongFound) {
    super('No next song found');
  }
}

const IGNORABLE_PLAYBACK_ERROR_MESSAGES = [
  'removed from the document',
  'new load request',
  'interrupted by a call to pause',
  // Chromium's audio output failing mid-playback, typically because the
  // output device changed or disappeared - the file itself is fine, and the
  // store already retries (MMM-V2-3K2).
  'AUDIO_RENDERER_ERROR',
];
export const isIgnorablePlaybackError = (message?: null | string) =>
  !!message &&
  IGNORABLE_PLAYBACK_ERROR_MESSAGES.some((msg) => message.includes(msg));

// Kept in src/constants so the Zoom helpers, which this store imports, can
// use it too; re-exported for the existing importers.
export { AUTO_START_WINDOW_HOURS } from 'src/constants/date';

const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : '';

const getDebugTimestamp = () => new Date().toISOString();

const getElapsedMilliseconds = (startedAt: number) => {
  return Math.round(performance.now() - startedAt);
};

const formatClockTime = (date: Date) =>
  date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export const useMusicStore = defineStore('music', () => {
  // The store can be instantiated outside component setup (e.g. the dev-menu
  // boot file and demo-mode helpers), where `useI18n()` would throw. Use the
  // global i18n composer instead, like other non-component code.
  const t = i18n.global.t;
  const currentState = useCurrentStateStore();
  const demoMode = useDemoModeStore();
  const quickActions = useMeetingQuickActionsStore();
  const {
    currentCongregation,
    currentSettings,
    isSelectedDayToday,
    mediaIsActivelyPlaying,
    selectedDateObject,
    selectedDayMeetingType,
  } = storeToRefs(currentState);

  const getClockDate = () =>
    new Date(demoMode.enabled ? demoMode.now : correctNow());

  const MEETING_STOP_BUFFER_SECONDS = computed(
    () => currentSettings.value?.meetingStopBufferSeconds ?? 60,
  );

  // Lazily create the audio element on first use so the store doesn't
  // create DOM elements during module import (before Pinia install).
  const musicPlayer = ref<HTMLAudioElement | null>(null);
  const handleMusicPlayerError = (event: Event) => {
    if (!(event.target instanceof HTMLAudioElement)) return;
    logAudioEventTiming(event);
    if (musicState.value === 'music.stopping' || musicState.value === '') {
      return;
    }
    musicState.value = 'music.error';
    scheduleAutoStartRetry();
    const mediaError = event.target.error;
    if (mediaError?.message && !isIgnorablePlaybackError(mediaError.message)) {
      errorCatcher(new Error(mediaError.message), {
        contexts: {
          fn: { code: mediaError.code, name: 'handleMusicPlayerError' },
        },
      });
    }
  };
  const ensureMusicPlayer = (): HTMLAudioElement => {
    if (!musicPlayer.value) {
      musicPlayer.value = document.createElement('audio');
      musicPlayer.value.style.display = 'none';
      document.body.appendChild(musicPlayer.value);
      musicPlayer.value.addEventListener('ended', () => {
        handleMusicEnded().catch((error: unknown) => {
          errorCatcher(error, {
            contexts: { fn: { name: 'handleMusicEnded' } },
          });
        });
      });
      musicPlayer.value.addEventListener('error', handleMusicPlayerError);
    }
    return musicPlayer.value;
  };
  const musicPlayerSource = ref<HTMLSourceElement>(
    document.createElement('source'),
  );
  // Deliberately NOT passing `src` here. useMediaControls' own `src` option
  // expects a URL string (or {src,type,media}) and, when given ANY object -
  // including a raw <source> element like musicPlayerSource - destructures
  // {src,type,media} off it, wipes out every existing <source> child of the
  // target, and injects its own brand-new <source> built from those fields.
  // That watchEffect fires once the (lazily-created) audio element first
  // becomes non-null, which happens inside playMusic() itself now -
  // immediately AFTER we've just appendChild()'d our real, manually-managed
  // musicPlayerSource. The result: VueUse's watcher removes the source we
  // just attached (before its .src is even set) and replaces it with an
  // empty dummy one, so playback never has a real source to load - audio
  // element sits in the DOM with nothing playable, and musicState never
  // leaves 'music.starting' since 'playing'/'durationchange' never fire.
  // Song swapping is already handled entirely manually elsewhere (playMusic,
  // handleMusicEnded set musicPlayerSource.value.src + call .load()), so
  // useMediaControls doesn't need to manage sources at all here.
  const {
    currentTime,
    duration,
    playing: musicPlaying,
    volume,
  } = useMediaControls(musicPlayer);

  const timeUntilMeeting = ref(remainingTimeBeforeMeetingStart(getClockDate()));
  const musicAlreadyStoppedManually = ref(false);

  const musicState = ref<MusicState>('');
  // A start the user asked for, waiting for them to confirm it (its reason,
  // for the logs) since the meeting may not be over yet.
  const pendingMusicStart = ref<null | string>(null);

  const musicPlayingTitle = ref('');
  const songList = ref<SongItem[]>([]);
  const shouldLoopQueue = ref(true);
  const initialStartOffset = ref(0);
  const musicStartId = ref(0);
  const musicStartTiming = ref<null | {
    id: number;
    reason: string;
    startedAt: number;
  }>(null);

  // ─── Diagnostic logging ────────────────────────────────────────────────────
  const logMusicStartTiming = (
    message: string,
    type: 'debug' | 'info' | 'warn' = 'debug',
    details?: Record<string, unknown>,
  ) => {
    const timing = musicStartTiming.value;
    const elapsed = timing
      ? ` +${getElapsedMilliseconds(timing.startedAt)}ms`
      : '';
    const startId = timing ? ` #${timing.id}` : '';
    const reason = timing ? ` ${timing.reason}` : '';

    log(
      `[${getDebugTimestamp()}]${elapsed}${startId}${reason} ${message}`,
      'backgroundMusic',
      type,
      details,
    );
  };

  const logMusicStartStep = (
    message: string,
    stepStartedAt: number,
    details?: Record<string, unknown>,
  ) => {
    logMusicStartTiming(
      `${message} (step ${getElapsedMilliseconds(stepStartedAt)}ms)`,
      'debug',
      details,
    );
  };

  const logAudioEventTiming = (event: Event) => {
    if (!(event.target instanceof HTMLAudioElement)) return;

    logMusicStartTiming(`audio event: ${event.type}`, 'debug', {
      currentSrc: event.target.currentSrc,
      currentTime: event.target.currentTime,
      duration: event.target.duration,
      networkState: event.target.networkState,
      paused: event.target.paused,
      readyState: event.target.readyState,
      volume: event.target.volume,
    });
  };

  // Diagnostic audio event listeners
  useEventListener(
    musicPlayer,
    ['loadstart', 'loadedmetadata', 'loadeddata', 'canplay', 'playing'],
    logAudioEventTiming,
    { passive: true },
  );

  // ─── Computed ──────────────────────────────────────────────────────────────

  const isMeetingToday = computed(
    () => isSelectedDayToday.value && !!selectedDayMeetingType.value,
  );

  const isMeetingStartTimeInPast = computed(() => timeUntilMeeting.value <= 0);

  const shouldAutoStart = computed(() => {
    if (
      !currentSettings.value?.enableMusicButton ||
      !currentSettings.value?.autoStartMusic
    )
      return false;
    if (!isMeetingToday.value || musicPlaying.value) return false;
    if (musicAlreadyStoppedManually.value) return false;
    const timeUntil = timeUntilMeeting.value;
    return (
      timeUntil > MEETING_STOP_BUFFER_SECONDS.value * 1.5 &&
      timeUntil <= AUTO_START_WINDOW_HOURS * 3600
    );
  });

  // What keeps playMusic() from starting anything at all.
  const musicStartBlocked = computed(
    () =>
      !currentSettings.value?.enableMusicButton ||
      musicPlaying.value ||
      mediaIsActivelyPlaying.value ||
      musicState.value === 'music.starting' ||
      musicState.value === 'music.stopping',
  );

  const shouldAutoStop = computed(() => {
    if (!musicPlaying.value && musicState.value !== 'music.starting')
      return false;
    return (
      isMeetingToday.value &&
      timeUntilMeeting.value <= MEETING_STOP_BUFFER_SECONDS.value &&
      !isMeetingStartTimeInPast.value
    );
  });

  const currentSongRemainingTime = computed(() => {
    if (musicPlaying.value)
      return formatTime(duration.value - currentTime.value);
    return t('music.not-playing');
  });

  const timeUntilMusicStops = computed(() => {
    if (!isMeetingToday.value || isMeetingStartTimeInPast.value) return '';
    return formatRemainingTime(
      timeUntilMeeting.value - MEETING_STOP_BUFFER_SECONDS.value,
    );
  });

  const shouldShowMeetingCountdown = computed(
    () =>
      musicState.value !== 'music.stopping' && !isMeetingStartTimeInPast.value,
  );

  const displayStatusText = computed(() => {
    switch (musicState.value) {
      case 'music.error':
        return '';
      case 'music.playing':
        if (!isMeetingToday.value || isMeetingStartTimeInPast.value)
          return currentSongRemainingTime.value;
        return timeUntilMusicStops.value;
      case 'music.starting':
        return t('music.starting');
      case 'music.stopping':
        return t('music.stopping');
      default:
        return t('music.not-playing');
    }
  });

  // ─── Clock-time computeds ──────────────────────────────────────────────────

  const meetingStartDateTime = computed(() =>
    isMeetingToday.value ? getTodaysMeetingStartDateTime(getClockDate()) : null,
  );

  const musicStopDateTime = computed(() => {
    const start = meetingStartDateTime.value;
    if (!start) return null;
    return new Date(start.getTime() - MEETING_STOP_BUFFER_SECONDS.value * 1000);
  });

  const autoStartDateTime = computed(() => {
    const start = meetingStartDateTime.value;
    if (!start || !currentSettings.value?.autoStartMusic) return null;
    return new Date(start.getTime() - AUTO_START_WINDOW_HOURS * 3600 * 1000);
  });

  // ─── Summary row computeds ─────────────────────────────────────────────────

  const summaryText = computed(() => {
    switch (musicState.value) {
      case 'music.error':
        return t('background-music-error');
      case 'music.playing':
        if (isMeetingStartTimeInPast.value)
          return t('background-music-playing');
        return musicStopDateTime.value
          ? t('background-music-stops-at', {
              time: formatClockTime(musicStopDateTime.value),
            })
          : t('background-music-playing');
      case 'music.starting':
        return t('music.starting');
      case 'music.stopping':
        return t('music.stopping');
      default:
        return autoStartDateTime.value &&
          autoStartDateTime.value.getTime() > getClockDate().getTime()
          ? t('background-music-auto-starts-at', {
              time: formatClockTime(autoStartDateTime.value),
            })
          : t('background-music-idle');
    }
  });

  const summaryIcon = computed(() =>
    musicState.value === 'music.error' ? 'mmm-warning' : 'mmm-music-note',
  );

  const summaryColor = computed(() =>
    musicState.value === 'music.error' ? 'warning' : 'primary',
  );

  // ─── Actions ───────────────────────────────────────────────────────────────

  const SONG_LIBRARY_RETRY_TIMEOUT_MS = 2 * 60 * 1000;
  const SONG_LIBRARY_RETRY_INTERVAL_MS = 15 * 1000;
  const AUTO_START_ERROR_COOLDOWN_MS = SONG_LIBRARY_RETRY_TIMEOUT_MS;
  let autoStartRetryTimer: ReturnType<typeof setTimeout> | undefined;
  let activeFadeId = 0;

  const scheduleAutoStartRetry = () => {
    clearTimeout(autoStartRetryTimer);
    autoStartRetryTimer = setTimeout(() => {
      autoStartRetryTimer = undefined;
      if (shouldAutoStart.value && musicState.value === 'music.error') {
        log('Retrying auto-start after cooldown', 'backgroundMusic', 'info');
        void playMusic('auto');
      }
    }, AUTO_START_ERROR_COOLDOWN_MS);
  };

  /**
   * Puts a failed playMusic() start in the error state, reports it and
   * schedules a retry - unless a newer start or a stop has replaced it.
   */
  const handleMusicStartFailure = (
    error: unknown,
    reason: string,
    isStale: () => boolean,
  ) => {
    if (isStale()) return;
    musicState.value = 'music.error';
    logMusicStartTiming('start failed', 'warn');
    const found = error instanceof NoSongToPlayError ? error.found : undefined;
    if (found?.songbookDownloadFailed) {
      log(
        'No song to play: the songbook could not be downloaded, and none was saved before',
        'backgroundMusic',
        'warn',
        found,
      );
    } else {
      errorCatcher(error, {
        contexts: {
          fn: {
            lang: currentSettings.value?.lang,
            name: 'playMusic',
            pub: currentState.currentSongbook?.pub,
            reason,
            ...found,
          },
        },
      });
    }
    scheduleAutoStartRetry();
  };

  /**
   * What playMusic found when it had no song to play.
   * @param librarySongs The song library's size at the last attempt.
   * @param lang The language the songbook was asked for in.
   */
  const noSongToPlay = (librarySongs: number, lang: JwLangCode) =>
    new NoSongToPlayError({
      librarySongs,
      online: currentState.online,
      queueLength: songList.value.length,
      songbookDownloadFailed:
        !librarySongs && !demoMode.enabled && isSongbookDownloadFailed(lang),
    });

  /**
   * Seeks the first song to the offset that lines it up with the meeting
   * time (0 outside a meeting day's queue).
   * @returns The offset, in seconds.
   */
  const applyInitialStartOffset = () => {
    const startTime = initialStartOffset.value;
    if (startTime > 0) {
      log(
        `Starting ${startTime.toFixed(1)}s into first song to align with meeting time`,
        'backgroundMusic',
        'info',
      );
    }
    const seekStartedAt = performance.now();
    currentTime.value = startTime;
    logMusicStartStep('initial currentTime applied', seekStartedAt, {
      startTime,
    });
    return startTime;
  };

  async function playMusic(reason = 'manual') {
    clearTimeout(autoStartRetryTimer);
    activeFadeId += 1;
    autoStartRetryTimer = undefined;

    musicStartTiming.value = {
      id: musicStartId.value + 1,
      reason,
      startedAt: performance.now(),
    };
    const thisStartId = musicStartTiming.value.id;
    musicStartId.value = thisStartId;
    const isStale = () => musicStartId.value !== thisStartId;

    try {
      logMusicStartTiming('start requested', 'debug', {
        enableMusicButton: currentSettings.value?.enableMusicButton,
        hasMusicPlayer: !!musicPlayer.value,
        musicPlaying: musicPlaying.value,
      });

      if (musicStartBlocked.value) {
        logMusicStartTiming('playback conditions not met', 'debug', {
          enableMusicButton: currentSettings.value?.enableMusicButton,
          mediaIsActivelyPlaying: mediaIsActivelyPlaying.value,
          musicPlaying: musicPlaying.value,
          musicState: musicState.value,
        });
        return;
      }

      log('Starting background music', 'backgroundMusic', 'info');
      musicState.value = 'music.starting';
      logMusicStartTiming('state set to music.starting');

      const downloadStepStartedAt = performance.now();
      downloadBackgroundMusic();
      logMusicStartStep(
        'download background music check dispatched',
        downloadStepStartedAt,
      );

      songList.value = [];
      const player = ensureMusicPlayer();
      player.appendChild(musicPlayerSource.value);
      volume.value = 0;
      logMusicStartTiming('audio source attached and volume set to 0');

      const lang = currentSettings.value?.lang || 'E';
      // The last attempt's library size, for when no song is found.
      let librarySongs = 0;
      const buildQueueAndGetNextSongUrl = async () => {
        if (!currentSettings.value) return '';

        const fetchLibraryStartedAt = performance.now();
        const rawSongLibrary = demoMode.enabled
          ? getDemoSongLibrary()
          : await fetchSongLibrary(lang);
        librarySongs = rawSongLibrary.length;
        logMusicStartStep('song library fetched', fetchLibraryStartedAt, {
          songs: rawSongLibrary.length,
        });

        const enrichMetadataStartedAt = performance.now();
        const enrichedSongs = enrichSongsWithMetadata(rawSongLibrary);
        logMusicStartStep('song metadata enriched', enrichMetadataStartedAt, {
          songs: enrichedSongs.length,
        });

        const timeBeforeMeetingStart =
          timeUntilMeeting.value - MEETING_STOP_BUFFER_SECONDS.value;
        logMusicStartTiming('queue preparation started', 'debug', {
          isMeetingToday: isMeetingToday.value,
          timeBeforeMeetingStart,
        });

        if (isMeetingToday.value && timeBeforeMeetingStart > 0) {
          const meetingQueueStartedAt = performance.now();
          const selectedDayMedia = Object.values(
            selectedDateObject.value?.mediaSections ?? {},
          ).flatMap((section) => (section.items ?? []) as MediaItem[]);

          const { queue, startOffsetSeconds } = prepareMeetingDaySongQueue(
            enrichedSongs,
            {
              currentSettings: currentSettings.value,
              selectedDayMedia,
              timeBeforeMeetingStart,
            },
          );

          songList.value = queue;
          initialStartOffset.value = startOffsetSeconds;
          shouldLoopQueue.value = false;
          logMusicStartStep(
            'meeting day song queue prepared',
            meetingQueueStartedAt,
            {
              queueLength: queue.length,
              selectedDayMedia: selectedDayMedia.length,
              startOffsetSeconds,
            },
          );
        } else {
          songList.value = enrichedSongs;
          initialStartOffset.value = 0;
          shouldLoopQueue.value = true;
          logMusicStartTiming('non-meeting song queue prepared', 'debug', {
            queueLength: songList.value.length,
          });
        }

        const nextSongStartedAt = performance.now();
        const { nextSongUrl } = await getNextSongFromQueue(
          songList.value,
          (title) => {
            musicPlayingTitle.value = title;
          },
          shouldLoopQueue.value,
        );
        logMusicStartStep('next song selected', nextSongStartedAt, {
          hasNextSongUrl: !!nextSongUrl,
          title: musicPlayingTitle.value,
        });

        return nextSongUrl;
      };

      const retryDeadline = performance.now() + SONG_LIBRARY_RETRY_TIMEOUT_MS;
      let nextSongUrl = await buildQueueAndGetNextSongUrl();
      while (!nextSongUrl && performance.now() < retryDeadline) {
        if (isStale()) return;
        logMusicStartTiming(
          'song library empty, waiting for songs to appear',
          'debug',
        );
        await sleep(SONG_LIBRARY_RETRY_INTERVAL_MS); // NOSONAR: sequential - polls until ready
        if (isStale()) return;
        nextSongUrl = await buildQueueAndGetNextSongUrl(); // NOSONAR: sequential - polls until ready
      }

      if (isStale()) return;
      if (!nextSongUrl) throw noSongToPlay(librarySongs, lang);

      musicPlayerSource.value.src = nextSongUrl;
      log(`Playing music from ${nextSongUrl}`, 'backgroundMusic', 'info');

      const loadStartedAt = performance.now();
      logMusicStartTiming('audio load requested');
      musicPlayer.value?.load();
      logMusicStartStep('audio load call returned', loadStartedAt);

      const startTime = applyInitialStartOffset();

      const playStartedAt = performance.now();
      logMusicStartTiming('audio play requested');
      try {
        await musicPlayer.value?.play();
        if (isStale()) {
          musicPlayer.value?.pause();
          return;
        }
      } catch (error) {
        if (isIgnorablePlaybackError(getErrorMessage(error))) {
          logMusicStartTiming('audio play interrupted (ignorable)', 'debug');
          return;
        }
        throw error;
      }
      logMusicStartStep('audio play promise resolved', playStartedAt);
      log(`Music started at ${startTime} seconds`, 'backgroundMusic', 'info');

      // The stop deadline can already have been crossed when a manual start
      // finishes its asynchronous library/download setup. The reactive
      // auto-stop watcher only observes the false -> true transition, so a
      // manual start made after that transition would otherwise escape the
      // deadline forever. Re-check immediately after playback starts; the
      // configured deadline wins even for a manual start.
      if (shouldAutoStop.value) {
        log(
          'Stopping music because the meeting stop deadline has passed',
          'backgroundMusic',
          'info',
        );
        stopMusic(false, 5);
        return;
      }

      const targetVolume = (currentSettings.value?.musicVolume ?? 100) / 100;
      log(`Fading to volume level ${targetVolume}`, 'backgroundMusic', 'info');
      logMusicStartTiming('fade in starting', 'debug', { targetVolume });
      fadeToVolumeLevel(targetVolume, 1);
    } catch (error) {
      handleMusicStartFailure(error, reason, isStale);
    }
  }

  function stopMusic(manualStop = false, fadeSeconds = 5) {
    musicStartId.value += 1;
    activeFadeId += 1;
    clearTimeout(autoStartRetryTimer);
    autoStartRetryTimer = undefined;
    try {
      log('Stopping background music', 'backgroundMusic', 'info');
      if (!musicPlayer.value || musicPlayer.value.paused) {
        musicState.value = '';
        musicPlayer.value?.pause();
        log('Music already stopped or no player', 'backgroundMusic', 'info');
        return;
      }

      musicState.value = 'music.stopping';
      fadeToVolumeLevel(0, fadeSeconds);
    } catch (error) {
      errorCatcher(error);
    } finally {
      if (manualStop) {
        log('Music stopped manually', 'backgroundMusic', 'info');
        musicAlreadyStoppedManually.value = true;
      }
    }
  }

  /**
   * Starts background music for the user (a button, the shortcut, a
   * notification) - straight away, unless that would cut into today's
   * meeting, since starting music also runs the before/after-meeting Zoom
   * settings. In the last moments before the meeting music is stopped anyway,
   * so the user is only told why it doesn't start; from the meeting's start
   * until a minute after its last song, they're asked to confirm first.
   */
  const requestMusicStart = (reason: string) => {
    if (musicStartBlocked.value) {
      log('Music start request ignored', 'backgroundMusic', 'debug', {
        musicState: musicState.value,
        reason,
      });
      return;
    }
    const conflict = getMusicStartMeetingConflict(
      getClockDate(),
      MEETING_STOP_BUFFER_SECONDS.value,
      quickActions.getTodaysLastSongEndedAt(),
    );
    if (conflict === 'final-approach') {
      log(
        'Music start refused: meeting about to start',
        'backgroundMusic',
        'info',
        {
          reason,
        },
      );
      createTemporaryNotification({
        caption: t('background-music-meeting-about-to-start-explain'),
        group: 'background-music-start-guard',
        message: t('background-music-meeting-about-to-start'),
        type: 'info',
      });
      return;
    }
    if (conflict === 'meeting') {
      log('Music start waiting for confirmation', 'backgroundMusic', 'info', {
        reason,
      });
      pendingMusicStart.value = reason;
      return;
    }
    void playMusic(reason);
  };

  const confirmPendingMusicStart = () => {
    const reason = pendingMusicStart.value;
    pendingMusicStart.value = null;
    if (reason !== null) void playMusic(reason);
  };

  const cancelPendingMusicStart = () => {
    pendingMusicStart.value = null;
  };

  let dismissMusicAfterMeetingPrompt: (() => void) | undefined;

  /**
   * Once today's last song has ended, offers to start background music when
   * the concluding prayer is over - unless the after-meeting panel, which has
   * a button for that, is showing.
   */
  const offerMusicAfterLastSong = () => {
    if (!isMeetingToday.value || !isMeetingStartTimeInPast.value) return;
    if (musicStartBlocked.value) return;
    if (
      currentSettings.value?.enableMeetingQuickActions &&
      !quickActions.dismissedAfterPanel
    ) {
      return;
    }
    dismissMusicAfterMeetingPrompt?.();
    dismissMusicAfterMeetingPrompt = createTemporaryNotification({
      actions: [
        {
          color: 'white',
          handler: () => requestMusicStart('after-meeting-prompt'),
          label: t('quick-actions-play-music'),
        },
        { color: 'white', icon: 'close', round: true },
      ],
      group: 'background-music-after-meeting-prompt',
      icon: 'mmm-music-note',
      message: t('background-music-after-meeting-prompt'),
      timeout: 0,
      type: 'info',
    });
  };

  async function handleMusicEnded() {
    if (
      !musicPlayer.value ||
      !musicPlayerSource.value ||
      musicState.value !== 'music.playing'
    )
      return;

    const endOperationId = musicStartId.value;
    const { nextSongUrl } = await getNextSongFromQueue(
      songList.value,
      (title) => {
        musicPlayingTitle.value = title;
      },
      shouldLoopQueue.value,
    );

    if (
      endOperationId !== musicStartId.value ||
      (musicState.value as MusicState) === 'music.stopping'
    ) {
      return;
    }

    if (!nextSongUrl) {
      log(
        'Song queue exhausted, stopping background music',
        'backgroundMusic',
        'info',
      );
      musicState.value = '';
      return;
    }

    musicPlayerSource.value.src = nextSongUrl;
    log(
      'Advancing to next background music track',
      'backgroundMusic',
      'debug',
      {
        nextSongUrl,
        title: musicPlayingTitle.value,
      },
    );
    musicPlayer.value?.load();
    musicPlayer.value?.play().catch((error: Error) => {
      if (!isIgnorablePlaybackError(error.message)) {
        errorCatcher(error, {
          contexts: { fn: { name: 'handleMusicEnded' } },
        });
      }
    });
  }

  const fadeToVolumeLevel = (targetVolume: number, fadeSeconds: number) => {
    log(
      `Fading to volume level ${targetVolume} over ${fadeSeconds} seconds`,
      'backgroundMusic',
      'info',
    );

    if (!musicPlayer.value) return;
    targetVolume = Math.min(Math.max(targetVolume, 0), 1);
    const fadeId = ++activeFadeId;

    try {
      const initialVolume = Math.min(musicPlayer.value.volume, 1);
      const volumeChange = targetVolume - initialVolume;
      const startTime = performance.now();

      function updateVolume(currentTime: number) {
        try {
          if (!musicPlayer.value || fadeId !== activeFadeId) return;
          const elapsedTime = currentTime - startTime;
          const progress = Math.min(elapsedTime / (fadeSeconds * 1000), 1);
          musicPlayer.value.volume = Math.min(
            Math.max(initialVolume + volumeChange * progress, 0),
            1,
          );
          if (progress < 1) {
            requestAnimationFrame(updateVolume);
          } else if (musicPlayer.value.volume === 0) {
            musicPlayer.value.pause();
            musicState.value = '';
          } else {
            logMusicStartTiming('fade completed', 'debug', {
              targetVolume,
            });
          }
        } catch {
          if (musicPlayer.value) {
            musicPlayer.value.volume = targetVolume;
          }
        }
      }

      requestAnimationFrame(updateVolume);
    } catch (error) {
      errorCatcher(error);
    }
  };

  const toggleMusicListener = () => {
    try {
      if (!currentSettings.value?.enableMusicButton) return;
      if (musicPlaying.value) {
        stopMusic();
      } else {
        log('Music start requested manually', 'backgroundMusic', 'info');
        requestMusicStart('manual-shortcut');
        // The shortcut works from any app: bring M³ forward to ask.
        if (pendingMusicStart.value !== null) {
          globalThis.electronApi.focusMainWindow();
        }
      }
    } catch (error) {
      errorCatcher(error);
    }
  };

  // BroadcastChannels
  const { post: postBackgroundMusicState } = useBroadcastChannel<
    BackgroundMusicState,
    BackgroundMusicState
  >({ name: 'background-music-state' });

  const { data: backgroundMusicAction } = useBroadcastChannel<
    BackgroundMusicAction,
    BackgroundMusicAction
  >({ name: 'background-music-action' });

  const { data: volumeData } = useBroadcastChannel<number, number>({
    name: 'volume-setter',
  });

  // Listen for external music actions
  watch(
    () => backgroundMusicAction.value?.requestedAt,
    () => {
      const action = backgroundMusicAction.value;
      if (action?.action === 'stop') {
        stopMusic(true, action.fadeSeconds ?? MEDIA_STOP_FADE_DURATION_SECONDS);
      } else if (action?.action === 'start') {
        requestMusicStart(action.reason ?? 'external');
      }
    },
  );

  // Post state changes
  watchImmediate(
    () => [musicPlaying.value, musicState.value] as const,
    ([playing, state]) => {
      postBackgroundMusicState({ playing, state });
    },
  );

  // Volume setter
  whenever(
    () => volumeData.value,
    (val) => {
      try {
        if (!musicPlayer.value || !Number.isInteger(val) || val < 0) return;
        volume.value = Math.min(Math.max(val / 100, 0), 1);
      } catch (error) {
        errorCatcher(error);
      }
    },
  );

  // When playing changes
  whenever(
    () => musicPlaying.value && duration.value > 0,
    () => {
      // Each new song plays again too: only a start counts for Zoom.
      const started = musicState.value === 'music.starting';
      musicState.value = 'music.playing';
      dismissMusicAfterMeetingPrompt?.();
      dismissMusicAfterMeetingPrompt = undefined;
      if (started) void automateZoomSettingsOnMusicStart();
    },
  );

  // Toggle music event
  useEventListener(globalThis, 'toggleMusic', toggleMusicListener, {
    passive: true,
  });

  // Keep meeting deadlines independent of audio currentTime. Auto-start must
  // still fire when the clock enters its window while music is idle.
  useIntervalFn(() => {
    timeUntilMeeting.value = remainingTimeBeforeMeetingStart(getClockDate());
  }, 1000);

  watch(
    () => demoMode.now,
    () => {
      timeUntilMeeting.value = remainingTimeBeforeMeetingStart(getClockDate());
    },
  );

  // Time changes
  watch(
    () => [currentTime.value, selectedDateObject.value?.date],
    (values, oldValues) => {
      const [, newSelectedDate] = values;
      const [, oldSelectedDate] = oldValues || [];
      timeUntilMeeting.value = remainingTimeBeforeMeetingStart(getClockDate());
      if (oldSelectedDate !== newSelectedDate) {
        musicAlreadyStoppedManually.value = false;
        if (musicState.value === 'music.error') {
          musicState.value = '';
        }
      }
    },
    { immediate: true },
  );

  // Auto-start
  watchImmediate(
    () => [shouldAutoStart.value, musicState.value],
    ([shouldStart, state]) => {
      if (
        shouldStart &&
        state !== 'music.starting' &&
        state !== 'music.stopping' &&
        state !== 'music.playing' &&
        state !== 'music.error'
      ) {
        log('Auto-starting background music', 'backgroundMusic', 'info');
        void playMusic('auto');
      }
    },
  );

  // Auto-stop
  const autoStopMusic = () => {
    if (musicState.value === 'music.stopping') return;
    log(
      'Auto-stopping background music before meeting',
      'backgroundMusic',
      'info',
    );
    stopMusic(false, 5);
  };
  watch(shouldAutoStop, (shouldStop) => {
    if (shouldStop) autoStopMusic();
  });

  // Learning that the computer's clock is slow can take the time from before
  // the music's last minute (see shouldAutoStop) to after the meeting started.
  watch(clockState, () => {
    const wasBeforeMeeting = timeUntilMeeting.value > 0;
    timeUntilMeeting.value = remainingTimeBeforeMeetingStart(getClockDate());
    if (
      wasBeforeMeeting &&
      isMeetingToday.value &&
      isMeetingStartTimeInPast.value &&
      musicPlaying.value
    ) {
      autoStopMusic();
    }
  });

  // Settings/congregation changes
  watch(
    () =>
      [
        currentSettings.value?.enableMusicButton,
        currentCongregation.value,
        selectedDateObject.value?.date,
        selectedDayMeetingType.value,
      ] as const,
    ([musicEnabled, newCongregation, newDate, newMeetingType], oldValues) => {
      const [, oldCongregation, oldDate, oldMeetingType] = oldValues;
      if (
        !musicEnabled ||
        (newCongregation && oldCongregation !== newCongregation) ||
        newDate !== oldDate ||
        newMeetingType !== oldMeetingType
      ) {
        stopMusic();
      }
    },
  );

  // Source changes are loaded explicitly by the serialized playback path.
  // Keeping a second watcher here causes duplicate load events and can abort a
  // just-started play request on some Chromium versions.

  return {
    autoStartDateTime,
    cancelPendingMusicStart,
    confirmPendingMusicStart,
    currentSongRemainingTime,
    displayStatusText,
    duration,
    formatClockTime,
    // Exposed so play/stop buttons (popup + meeting quick-action panels) can
    // disable manual starts while the main meeting media is actively playing.
    mediaIsActivelyPlaying,
    meetingStartDateTime,
    musicPlayer,
    musicPlaying,
    musicPlayingTitle,
    musicState,
    musicStopDateTime,
    offerMusicAfterLastSong,
    pendingMusicStart,
    playMusic,
    requestMusicStart,
    shouldShowMeetingCountdown,
    songList,
    stopMusic,
    summaryColor,
    summaryIcon,
    summaryText,
    timeUntilMusicStops,
    volume,
  };
});
