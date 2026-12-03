import type {
  MediaSectionWithConfig,
  RemoteViewData,
  RemoteViewMedia,
  SettingsValues,
  TimerData,
} from 'src/types';
import type { MediaPlayingState } from 'stores/current-state';

import { isAudio, isImage, isVideo } from 'src/utils/media';

// What the remote view's page gets (see src-electron/main/remote-view.ts),
// built from the timer's broadcast and the remote view's settings. Kept apart
// from remote-view.ts so the timer can use it without importing that.

type RemoteViewSettings = Partial<
  Pick<
    SettingsValues,
    | 'enableTimerDisplay'
    | 'remoteViewCountdownMinutes'
    | 'remoteViewEnable'
    | 'remoteViewFocusLayout'
    | 'remoteViewKeepAwake'
    | 'remoteViewShowCountdown'
    | 'remoteViewShowHands'
    | 'remoteViewShowMedia'
    | 'remoteViewShowTimer'
    | 'zoomMeetingManagerEnable'
    | 'zoomMeetingManagerHandAlert'
  >
>;

/** Whether the remote view shows the part being timed. */
export const remoteViewShowsTimer = (settings?: null | RemoteViewSettings) =>
  !!settings?.enableTimerDisplay && !!settings.remoteViewShowTimer;

/** Whether the remote view shows the hands Zoom reports. */
export const remoteViewShowsZoomHands = (
  settings?: null | RemoteViewSettings,
) =>
  !!settings?.remoteViewShowHands &&
  !!settings.zoomMeetingManagerEnable &&
  !!settings.zoomMeetingManagerHandAlert;

/** Whether the remote view is on and has something to show. */
export const isRemoteViewOn = (settings?: null | RemoteViewSettings) =>
  !!settings?.remoteViewEnable &&
  (remoteViewShowsTimer(settings) ||
    remoteViewShowsZoomHands(settings) ||
    !!settings.remoteViewShowCountdown ||
    !!settings.remoteViewShowMedia);

/** Whether the remote view shows the media window's pictures and videos. */
export const remoteViewShowsMedia = (settings?: null | RemoteViewSettings) =>
  isRemoteViewOn(settings) && !!settings?.remoteViewShowMedia;

type PlayingMedia = Pick<
  MediaPlayingState,
  | 'action'
  | 'currentPosition'
  | 'currentPositionUpdatedAt'
  | 'duration'
  | 'pan'
  | 'playbackConfirmedToken'
  | 'playbackRate'
  | 'playToken'
  | 'url'
  | 'zoom'
>;

const kindOf = (url: string): null | RemoteViewMedia['kind'] => {
  if (isImage(url)) return 'image';
  if (isVideo(url)) return 'video';
  if (isAudio(url)) return 'audio';
  return null;
};

/**
 * The title of a day's media item (or of a group's), for the page: its title
 * only, never the operator's note on it (MediaItem.note), which the speaker
 * and the audience don't see.
 * @param sections The day's media sections
 * @param uniqueId The item's uniqueId, e.g. the item playing
 * @returns The title, or undefined when there's no such item
 */
export const findMediaItemTitle = (
  sections: MediaSectionWithConfig[] | undefined,
  uniqueId: string | undefined,
) => {
  if (!uniqueId) return undefined;
  for (const section of sections ?? []) {
    for (const item of section.items ?? []) {
      const found = [item, ...(item.children ?? [])].find(
        (candidate) => candidate.uniqueId === uniqueId,
      );
      if (found) return found.title;
    }
  }
  return undefined;
};

/**
 * What the media window shows, for the page: a picture or a video the device
 * plays itself (from the file, see remote-view-media.ts), or a song's title
 * and time left. Null for anything else (a website, a camera, nothing).
 */
export const toRemoteViewMedia = (
  playing: PlayingMedia,
  title?: string,
): null | RemoteViewMedia => {
  if (!playing.url) return null;
  const kind = kindOf(playing.url);
  if (!kind) return null;
  const timed = kind !== 'image';
  // A video plays on the device once it really plays in the media window
  // (its position seen moving), not as soon as it's asked to. A new play
  // request starts with no token (0) until the media page issues one, so
  // that's not playing yet either (as for the media preview).
  const started =
    playing.playToken > 0 &&
    playing.playbackConfirmedToken === playing.playToken;
  const paused = playing.action !== 'play' || (timed && !started);
  const rate = playing.playbackRate || 1;
  const duration = timed ? playing.duration || 0 : 0;
  const position = timed ? playing.currentPosition || 0 : 0;
  return {
    duration,
    kind,
    paused,
    position: duration ? Math.min(position, duration) : position,
    // The position is the media window's last report: the page carries it
    // on from when it came, by M3's clock, whatever the delay since.
    positionAt:
      timed && !paused && playing.currentPositionUpdatedAt
        ? playing.currentPositionUpdatedAt
        : Date.now(),
    rate,
    source: kind === 'audio' ? undefined : playing.url,
    title: title || undefined,
    view:
      kind === 'image'
        ? {
            x: playing.pan?.x ?? 0,
            y: playing.pan?.y ?? 0,
            zoom: playing.zoom || 1,
          }
        : undefined,
  };
};

// A video's position counts as moved on M3 (a seek) this far off from where
// it should be by now.
const REMOTE_VIEW_JUMP_S = 1;
// How often a playing video's position is sent anyway, for the device to
// check it's still in step.
const REMOTE_VIEW_SYNC_MS = 5000;

// What the page draws, less a playing video's position: the page carries
// that on by itself. A paused one's is what it shows, so any seek while
// paused is sent, however small.
const remoteViewKey = (data: RemoteViewData) =>
  JSON.stringify({
    ...data,
    media: data.media && {
      ...data.media,
      position: data.media.paused ? data.media.position : undefined,
      positionAt: undefined,
    },
  });

const positionBy = (media: RemoteViewMedia, now: number) =>
  media.paused
    ? media.position
    : media.position +
      (Math.max(0, now - media.positionAt) / 1000) * (media.rate || 1);

/**
 * Whether the page needs this data, for a sender called whenever anything
 * might have changed: when what it shows changes (the time the timer shows,
 * at most once a second; the media played, paused, stopped, sped up, zoomed
 * or moved; a hand), when a video's position jumps (a seek on M3), and every
 * 5 seconds while a video plays. Otherwise the page carries on by itself.
 */
export const createRemoteViewGate = () => {
  let lastKey: null | string = null;
  let lastMedia: null | RemoteViewMedia = null;
  let lastSentAt = 0;
  return (data: RemoteViewData, now = Date.now(), force = false) => {
    const key = remoteViewKey(data);
    const media = data.media ?? null;
    const timed = !!media && media.kind !== 'image';
    const jumped =
      timed &&
      !!lastMedia &&
      Math.abs(positionBy(media, now) - positionBy(lastMedia, now)) >
        REMOTE_VIEW_JUMP_S;
    const due =
      timed && !media.paused && now - lastSentAt >= REMOTE_VIEW_SYNC_MS;
    if (!force && key === lastKey && !jumped && !due) return false;
    lastKey = key;
    lastMedia = media;
    lastSentAt = now;
    return true;
  };
};

/**
 * The page's data: the timer's state only when the remote view shows the
 * timer, the raised hands when it shows Zoom's (or the timer's, whose hand
 * alert the operator can also switch on by hand), the countdown to the
 * meeting whether or not the timer is on, and the media when it shows it.
 */
export const toRemoteViewData = (
  timerData: TimerData,
  settings?: null | RemoteViewSettings,
  media: null | RemoteViewMedia = null,
): RemoteViewData => {
  const showTimer = remoteViewShowsTimer(settings);
  const showHands = showTimer || remoteViewShowsZoomHands(settings);
  const timerPart: TimerData = showTimer
    ? timerData
    : {
        ...timerData,
        paused: false,
        running: false,
        time: '',
        timerCurrentPartLabel: '',
        timerElapsedSeconds: 0,
      };
  return {
    ...timerPart,
    countdownMinutes: settings?.remoteViewShowCountdown
      ? settings.remoteViewCountdownMinutes || 0
      : 0,
    focusLayout: !!settings?.remoteViewFocusLayout,
    handAlertActive: showHands && !!timerData.handAlertActive,
    handAlertNames: showHands ? (timerData.handAlertNames ?? []) : [],
    keepAwake: settings?.remoteViewKeepAwake !== false,
    media: remoteViewShowsMedia(settings) ? media : null,
    // The remote view has a look of its own (a black screen, for now): the
    // timer window's colors don't apply to it, so they aren't sent.
    timerBackgroundColor: undefined,
    timerOvertimeBackgroundColor: undefined,
    timerOvertimeIndicator: undefined,
    timerOvertimeTextColor: undefined,
    timerTextColor: undefined,
  };
};
