import type {
  MediaItem,
  RemoteViewData,
  RemoteViewMedia,
  SettingsValues,
  TimerData,
} from 'src/types';
import type { MediaPlayingState } from 'stores/current-state';

import { isZoomSettingOn } from 'src/helpers/zoom-support';
import { clockState } from 'src/utils/correct-time';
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
    | 'remoteViewHandsAsList'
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
  isZoomSettingOn(settings, 'zoomMeetingManagerHandAlert');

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

/** The media item playing: its title, trim and repeat. */
type PlayingItem = Partial<
  Pick<MediaItem, 'customDuration' | 'repeat' | 'title'>
>;

type PlayingMedia = Partial<Pick<MediaPlayingState, 'shouldLoop'>> &
  Pick<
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

const NO_TRIM = { end: undefined, start: undefined };

/**
 * A trimmed video's or song's start and end (seconds into its file), as the
 * media window plays it; a trim's end of 0 is the file's own end.
 */
const trimOf = (item: PlayingItem | undefined, duration: number) => {
  const min = item?.customDuration?.min ?? 0;
  const max = item?.customDuration?.max ?? 0;
  return {
    end: max > 0 && (duration <= 0 || max < duration) ? max : undefined,
    start: min > 0 ? min : undefined,
  };
};

/**
 * What the page gets of the media item playing: its title, trim and repeat
 * only, never the operator's note on it (MediaItem.note), which the speaker
 * and the audience don't see.
 * @param item The media item playing
 * @returns Its title, trim and repeat, or undefined without an item
 */
export const toPlayingItem = (
  item: MediaItem | undefined,
): PlayingItem | undefined =>
  item && {
    customDuration: item.customDuration,
    repeat: item.repeat,
    title: item.title,
  };

/**
 * What the media window shows, for the page: a picture or a video the device
 * plays itself (from the file, see remote-view-media.ts), or a song's title
 * and time left. Null for anything else (a website, a camera, nothing).
 */
export const toRemoteViewMedia = (
  playing: PlayingMedia,
  item?: PlayingItem,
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
  const starting = timed && playing.action === 'play' && !started;
  const paused = playing.action !== 'play' || starting;
  const rate = playing.playbackRate || 1;
  const duration = timed ? playing.duration || 0 : 0;
  const position = timed ? playing.currentPosition || 0 : 0;
  const { end, start } = timed ? trimOf(item, duration) : NO_TRIM;
  return {
    duration,
    end,
    kind,
    loop: (timed && (!!item?.repeat || !!playing.shouldLoop)) || undefined,
    paused,
    position: duration ? Math.min(position, duration) : position,
    // The position is the media window's last report, with when it read it
    // (see readPositionReport): the page carries a playing video on from
    // then, by M3's clock, whatever the delay since.
    positionAt:
      timed && playing.currentPositionUpdatedAt
        ? playing.currentPositionUpdatedAt
        : Date.now(),
    rate,
    source: kind === 'audio' ? undefined : playing.url,
    start,
    starting: starting || undefined,
    title: item?.title || undefined,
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

// A playing video's position goes to the page once it strays this far from
// where the page has it (a seek on M3, the media window catching up after
// one, a stall): the page brings its video back in step from 0.1 s off (see
// remote-view-page.ts). The media window's reports are good to a frame or
// so.
const REMOTE_VIEW_DRIFT_S = 0.1;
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

const endOf = (media: RemoteViewMedia) => {
  if (media.end) return media.end;
  return media.duration > 0 ? media.duration : Number.POSITIVE_INFINITY;
};

const isNewPlayState = (
  state: null | Pick<RemoteViewMedia, 'paused' | 'rate' | 'source'>,
  media: RemoteViewMedia,
) =>
  !state ||
  state.source !== media.source ||
  state.paused !== media.paused ||
  state.rate !== media.rate;

/**
 * The media window reports a playing video's position every 300 ms or so,
 * with when it read it. A pause or a new speed is made in M3 before the
 * media window's next report: until then, the last report was read while
 * the video still played as before. It's carried on to the change at the
 * speed it played, rather than taking the device's video back by up to
 * 300 ms (and forward again once the media window's next report comes).
 * A start isn't: M3 only knows a video plays once its reports move.
 */
const createReportCarrier = () => {
  let state: null | Pick<RemoteViewMedia, 'paused' | 'rate' | 'source'> = null;
  // When the video was last paused or its speed changed, and how fast it
  // played until then.
  let change: null | { at: number; rate: number } = null;
  return (media: null | RemoteViewMedia, now: number) => {
    if (!media || media.kind === 'image') {
      state = null;
      change = null;
      return media;
    }
    if (isNewPlayState(state, media)) {
      change =
        state && !state.paused && state.source === media.source
          ? { at: now, rate: state.rate }
          : null;
      state = { paused: media.paused, rate: media.rate, source: media.source };
    }
    if (!change || media.positionAt >= change.at) return media;
    const carried =
      media.position + ((change.at - media.positionAt) / 1000) * change.rate;
    return {
      ...media,
      position: Math.min(carried, endOf(media)),
      positionAt: change.at,
    };
  };
};

/**
 * What the page needs of this data, for a sender called whenever anything
 * might have changed: the data to send, or null when the page carries on by
 * itself. Sent when what it shows changes (the time the timer shows, at
 * most once a second; the media played, paused, stopped, sped up, trimmed,
 * zoomed or moved; a hand), when a playing video's position strays from
 * where the page has it (a seek on M3), and every 5 seconds while a video
 * plays. A position read before a pause or a change of speed is carried on
 * to it (see createReportCarrier).
 */
export const createRemoteViewGate = () => {
  let lastKey: null | string = null;
  let lastMedia: null | RemoteViewMedia = null;
  let lastSentAt = 0;
  const carry = createReportCarrier();
  return (
    data: RemoteViewData,
    now = Date.now(),
    force = false,
  ): null | RemoteViewData => {
    const reported = data.media ?? null;
    const media = carry(reported, now);
    const update = media === reported ? data : { ...data, media };
    const key = remoteViewKey(update);
    const timed = !!media && media.kind !== 'image';
    const strayed =
      timed &&
      !!lastMedia &&
      Math.abs(positionBy(media, now) - positionBy(lastMedia, now)) >
        REMOTE_VIEW_DRIFT_S;
    const due =
      timed && !media.paused && now - lastSentAt >= REMOTE_VIEW_SYNC_MS;
    if (!force && key === lastKey && !strayed && !due) return null;
    lastKey = key;
    lastMedia = media;
    lastSentAt = now;
    return update;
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
    clockCorrectionMs: clockState.value.correctionMs || undefined,
    countdownMinutes: settings?.remoteViewShowCountdown
      ? settings.remoteViewCountdownMinutes || 0
      : 0,
    focusLayout: !!settings?.remoteViewFocusLayout,
    handAlertActive: showHands && !!timerData.handAlertActive,
    handAlertNames: showHands ? (timerData.handAlertNames ?? []) : [],
    handsAsList: !!settings?.remoteViewHandsAsList,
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
