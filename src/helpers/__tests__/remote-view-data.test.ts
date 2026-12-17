import type { MediaItem, TimerData } from 'src/types';

import { clockState } from 'src/utils/correct-time';
import { describe, expect, it } from 'vitest';

import {
  createRemoteViewGate,
  isRemoteViewOn,
  toPlayingItem,
  toRemoteViewData,
  toRemoteViewMedia,
} from '../remote-view-data';

const running: TimerData = {
  handAlertActive: true,
  handAlertNames: ['Sophie R.'],
  mode: 'countdown',
  paused: false,
  running: true,
  time: '04:12',
  timerCurrentPartLabel: 'Public Talk',
  timerElapsedSeconds: 48,
  timerPartTargetSeconds: 300,
};

const zoomHands = {
  remoteViewShowHands: true,
  zoomMeetingManagerEnable: true,
  zoomMeetingManagerHandAlert: true,
};

describe('isRemoteViewOn', () => {
  it('needs the remote view on and something to show', () => {
    expect(isRemoteViewOn({ remoteViewEnable: false })).toBe(false);
    expect(
      isRemoteViewOn({
        remoteViewEnable: true,
        remoteViewShowCountdown: false,
        remoteViewShowTimer: true,
      }),
    ).toBe(false);
    expect(
      isRemoteViewOn({ remoteViewEnable: true, remoteViewShowCountdown: true }),
    ).toBe(true);
    expect(isRemoteViewOn({ remoteViewEnable: true, ...zoomHands })).toBe(true);
  });
});

describe('toRemoteViewData', () => {
  it("passes on how far off the computer's clock is, which the page follows", () => {
    const settings = { remoteViewEnable: true };
    expect(
      toRemoteViewData(running, settings).clockCorrectionMs,
    ).toBeUndefined();
    clockState.value = { correctionMs: 240_000, tooFarOff: false };
    expect(toRemoteViewData(running, settings).clockCorrectionMs).toBe(240_000);
    clockState.value = { correctionMs: 0, tooFarOff: false };
  });

  it("keeps the device's screen on unless M3's setting says not to", () => {
    expect(
      toRemoteViewData(running, { remoteViewEnable: true }).keepAwake,
    ).toBe(true);
    expect(
      toRemoteViewData(running, {
        remoteViewEnable: true,
        remoteViewKeepAwake: false,
      }).keepAwake,
    ).toBe(false);
  });

  it("doesn't send the timer window's colors", () => {
    const sent = JSON.parse(
      JSON.stringify(
        toRemoteViewData(
          {
            ...running,
            timerBackgroundColor: '#123456',
            timerOvertimeBackgroundColor: '#ff0000',
            timerOvertimeIndicator: true,
            timerOvertimeTextColor: '#00ff00',
            timerTextColor: '#abcdef',
          },
          { enableTimerDisplay: true, remoteViewShowTimer: true },
        ),
      ),
    ) as Record<string, unknown>;
    expect(
      Object.keys(sent).filter((key) => /Color|Indicator/.test(key)),
    ).toEqual([]);
    expect(sent).toMatchObject({ running: true, time: '04:12' });
  });

  it('passes the part being timed when the remote view shows the timer', () => {
    const data = toRemoteViewData(running, {
      enableTimerDisplay: true,
      remoteViewCountdownMinutes: 10,
      remoteViewFocusLayout: true,
      remoteViewShowCountdown: true,
      remoteViewShowTimer: true,
    });
    expect(data).toMatchObject({
      countdownMinutes: 10,
      focusLayout: true,
      handAlertActive: true,
      handAlertNames: ['Sophie R.'],
      running: true,
      time: '04:12',
      timerCurrentPartLabel: 'Public Talk',
    });
  });

  it('leaves the part out without the timer, but keeps the countdown', () => {
    const data = toRemoteViewData(running, {
      enableTimerDisplay: false,
      remoteViewCountdownMinutes: 7,
      remoteViewShowCountdown: true,
      remoteViewShowTimer: true,
    });
    expect(data).toMatchObject({
      countdownMinutes: 7,
      running: false,
      time: '',
      timerCurrentPartLabel: '',
    });
    // Neither the timer nor Zoom's hands: no hands either.
    expect(data.handAlertActive).toBe(false);
    expect(data.handAlertNames).toEqual([]);
  });

  it("shows Zoom's hands with the timer off", () => {
    const data = toRemoteViewData(running, {
      enableTimerDisplay: false,
      ...zoomHands,
    });
    expect(data.handAlertActive).toBe(true);
    expect(data.handAlertNames).toEqual(['Sophie R.']);
    expect(data.running).toBe(false);
  });

  it('passes on whether raised hands should always use the list', () => {
    expect(toRemoteViewData(running, { ...zoomHands }).handsAsList).toBe(false);
    expect(
      toRemoteViewData(running, { ...zoomHands, remoteViewHandsAsList: true })
        .handsAsList,
    ).toBe(true);
  });

  it('has no countdown when it is turned off', () => {
    const data = toRemoteViewData(running, {
      remoteViewCountdownMinutes: 10,
      remoteViewShowCountdown: false,
    });
    expect(data.countdownMinutes).toBe(0);
  });
});

// The operator's notes are for the operator: the speaker at the lectern
// sees the media's title, never its note.
describe('toPlayingItem', () => {
  const picture: MediaItem = {
    customDuration: { max: 0, min: 2 },
    note: 'Show when the speaker says “harvest”',
    repeat: true,
    title: 'A field ready for harvest',
    type: 'media',
    uniqueId: 'picture-1',
  };

  it("keeps the item's title, trim and repeat, never its note", () => {
    expect(toPlayingItem(picture)).toEqual({
      customDuration: { max: 0, min: 2 },
      repeat: true,
      title: 'A field ready for harvest',
    });
    expect(toPlayingItem(undefined)).toBeUndefined();
  });

  it("sends the page nothing of the playing item's note", () => {
    const data = toRemoteViewData(
      running,
      { remoteViewEnable: true, remoteViewShowMedia: true },
      toRemoteViewMedia(
        {
          action: 'play',
          currentPosition: 0,
          currentPositionUpdatedAt: 0,
          duration: 0,
          pan: { x: 0, y: 0 },
          playbackConfirmedToken: 1,
          playbackRate: 1,
          playToken: 1,
          url: 'file:///media/field.jpg',
          zoom: 1,
        },
        toPlayingItem(picture),
      ),
    );

    expect(data.media?.title).toBe('A field ready for harvest');
    expect(JSON.stringify(data)).not.toContain('speaker says');
  });
});

describe('toRemoteViewMedia', () => {
  const reportedAt = Date.now() - 2000;
  const playing = {
    action: 'play' as const,
    currentPosition: 70,
    currentPositionUpdatedAt: reportedAt,
    duration: 222,
    pan: { x: 0, y: 0 },
    playbackConfirmedToken: 3,
    playbackRate: 1,
    playToken: 3,
    url: 'file:///media/clip.mp4',
    zoom: 1,
  };

  it("gives a playing video's last report and when it came, its file and speed", () => {
    const media = toRemoteViewMedia(playing, { title: 'Sample clip' });
    expect(media).toMatchObject({
      duration: 222,
      kind: 'video',
      paused: false,
      // The page carries it on from then, by M3's clock.
      position: 70,
      positionAt: reportedAt,
      rate: 1,
      source: 'file:///media/clip.mp4',
      title: 'Sample clip',
      view: undefined,
    });
    expect(toRemoteViewMedia({ ...playing, playbackRate: 2 })?.rate).toBe(2);

    // Paused, the report's time too: the gate carries a report read before
    // the pause on to it (see createRemoteViewGate).
    const paused = toRemoteViewMedia({ ...playing, action: 'pause' });
    expect(paused).toMatchObject({
      paused: true,
      position: 70,
      positionAt: reportedAt,
    });
    // Never past its end.
    expect(
      toRemoteViewMedia({ ...playing, currentPosition: 230 })?.position,
    ).toBe(222);
  });

  it('waits for the media window to really play a video', () => {
    // Just asked to play: no token yet, until the media page issues one.
    expect(
      toRemoteViewMedia({
        ...playing,
        currentPosition: 0,
        playbackConfirmedToken: 0,
        playToken: 0,
      }),
    ).toMatchObject({ paused: true, position: 0, starting: true });
    // Asked to play, not playing yet: the device waits at the start, without
    // showing it as paused.
    expect(
      toRemoteViewMedia({
        ...playing,
        currentPosition: 0,
        playbackConfirmedToken: 2,
      }),
    ).toMatchObject({ paused: true, position: 0, starting: true });
    expect(
      toRemoteViewMedia({ ...playing, action: 'pause' })?.starting,
    ).toBeUndefined();
    // A picture has nothing to wait for.
    expect(
      toRemoteViewMedia({
        ...playing,
        playbackConfirmedToken: 2,
        url: 'file:///media/slide.jpg',
      }),
    ).toMatchObject({ kind: 'image', paused: false });
  });

  it('gives a picture its zoom and pan, and a song only its time', () => {
    expect(
      toRemoteViewMedia({
        ...playing,
        pan: { x: 0.1, y: -0.2 },
        url: 'file:///media/slide.jpg',
        zoom: 2.5,
      }),
    ).toMatchObject({
      duration: 0,
      kind: 'image',
      position: 0,
      source: 'file:///media/slide.jpg',
      view: { x: 0.1, y: -0.2, zoom: 2.5 },
    });
    expect(
      toRemoteViewMedia({ ...playing, url: 'file:///media/song.mp3' }),
    ).toMatchObject({ kind: 'audio', source: undefined });
  });

  it("gives a video's trim and repeat, as the media window plays it", () => {
    expect(
      toRemoteViewMedia(playing, {
        customDuration: { max: 200, min: 12.5 },
        repeat: true,
      }),
    ).toMatchObject({ end: 200, loop: true, start: 12.5 });
    // A trim's end of 0, or at the end, is the file's end; no trim, no repeat.
    expect(
      toRemoteViewMedia(playing, { customDuration: { max: 0, min: 0 } }),
    ).toMatchObject({ end: undefined, loop: undefined, start: undefined });
    expect(
      toRemoteViewMedia(playing, { customDuration: { max: 222, min: 0 } })?.end,
    ).toBeUndefined();
    // Repeated by the section's repeat.
    expect(toRemoteViewMedia({ ...playing, shouldLoop: true })?.loop).toBe(
      true,
    );
    // A picture has neither.
    expect(
      toRemoteViewMedia(
        { ...playing, url: 'file:///media/slide.jpg' },
        { customDuration: { max: 5, min: 1 }, repeat: true },
      ),
    ).toMatchObject({ end: undefined, loop: undefined, start: undefined });
  });

  it('has nothing for a website or an empty media window', () => {
    expect(
      toRemoteViewMedia({ ...playing, action: 'mirroringWebsite', url: '' }),
    ).toBeNull();
    expect(toRemoteViewMedia({ ...playing, action: '', url: '' })).toBeNull();
  });

  it('only goes to the page while the remote view shows media', () => {
    const media = toRemoteViewMedia(playing);
    expect(
      toRemoteViewData(
        running,
        { remoteViewEnable: true, remoteViewShowMedia: true },
        media,
      ).media,
    ).toEqual(media);
    expect(
      toRemoteViewData(
        running,
        { remoteViewEnable: true, remoteViewShowCountdown: true },
        media,
      ).media,
    ).toBeNull();
    expect(
      toRemoteViewData(running, { remoteViewShowMedia: true }, media).media,
    ).toBeNull();
  });
});

describe('createRemoteViewGate', () => {
  const video = {
    duration: 100,
    kind: 'video' as const,
    paused: false,
    position: 10,
    positionAt: 0,
    rate: 1,
    source: 'file:///media/clip.mp4',
  };
  // The media window's report at a time (this computer's clock).
  const at = (position: number, positionAt: number, more = {}) => ({
    ...video,
    position,
    positionAt,
    ...more,
  });
  const data = (media: unknown = video, time = '04:12') =>
    toRemoteViewData(
      { ...running, time },
      {
        enableTimerDisplay: true,
        remoteViewEnable: true,
        remoteViewShowMedia: true,
        remoteViewShowTimer: true,
      },
      media as never,
    );

  it("sends what changes, a video's jumps, and its position every 5 seconds", () => {
    const gate = createRemoteViewGate();
    const sends = (...args: Parameters<typeof gate>) => gate(...args) !== null;
    expect(sends(data(), 0)).toBe(true);
    // New reports, the video carried on as expected: nothing to send.
    expect(sends(data(at(10.5, 500)), 520)).toBe(false);
    expect(sends(data(at(13, 3000)), 3010)).toBe(false);
    // The timer's time changes: sent.
    expect(sends(data(at(13.2, 3200), '04:11'), 3210)).toBe(true);
    expect(sends(data(at(13.7, 3700), '04:11'), 3710)).toBe(false);
    // Five seconds on: the position, for the device to check it's in step.
    expect(sends(data(at(18.2, 8200), '04:11'), 8210)).toBe(true);
    // A seek on M3.
    expect(sends(data(at(60, 8400), '04:11'), 8410)).toBe(true);
    // Paused, sped up, stopped: each sent at once.
    const paused = at(60.3, 8700, { paused: true });
    expect(sends(data(paused, '04:11'), 8700)).toBe(true);
    // Paused, nothing moves: no periodic sends.
    expect(
      sends(data({ ...paused, positionAt: 20_000 }, '04:11'), 20_000),
    ).toBe(false);
    // Moved while paused.
    expect(sends(data(at(30, 20_100, { paused: true }), '04:11'), 20_100)).toBe(
      true,
    );
    // Even by less than a second, back to the start, say.
    expect(
      sends(data(at(0.4, 20_150, { paused: true }), '04:11'), 20_150),
    ).toBe(true);
    expect(sends(data(at(0, 20_160, { paused: true }), '04:11'), 20_160)).toBe(
      true,
    );
    expect(sends(data(at(0, 20_170, { paused: true }), '04:11'), 20_170)).toBe(
      false,
    );
    expect(sends(data(at(30, 20_200, { rate: 2 }), '04:11'), 20_200)).toBe(
      true,
    );
    expect(sends(data(null, '04:11'), 20_300)).toBe(true);
  });

  // The device brings its video back in step from 0.1 s off: M3's seeks of
  // less than a second, and the media window catching up after one, reach
  // it at once rather than with the 5-second check.
  it('sends a playing video moved by more than a tenth of a second', () => {
    const gate = createRemoteViewGate();
    const sends = (...args: Parameters<typeof gate>) => gate(...args) !== null;
    expect(sends(data(at(10, 0)), 0)).toBe(true);
    // Reports a frame or so off: nothing.
    expect(sends(data(at(10.53, 500)), 510)).toBe(false);
    expect(sends(data(at(10.97, 1000)), 1010)).toBe(false);
    // Moved back 0.3 s on M3.
    expect(sends(data(at(11.2, 1500)), 1510)).toBe(true);
    // The seek's own report goes before the video got there; once it's done
    // (0.25 s later), the media window reports the same place again.
    expect(sends(data(at(20, 2000)), 2010)).toBe(true);
    expect(sends(data(at(20, 2250)), 2260)).toBe(true);
    expect(sends(data(at(20.5, 2750)), 2760)).toBe(false);
  });

  it('carries a report read before a pause on to it', () => {
    const gate = createRemoteViewGate();
    expect(gate(data(at(10, 1000)), 1000)).not.toBeNull();
    // Paused in M3 250 ms after the media window's last report, read while
    // it played: the device pauses where it got to, not 250 ms back.
    const pausedAt = gate(data(at(10, 1000, { paused: true })), 1250);
    expect(pausedAt?.media).toMatchObject({ paused: true, position: 10.25 });
    // Still that report: nothing new.
    expect(gate(data(at(10, 1000, { paused: true })), 1500)).toBeNull();
    // The media window's own report, from when it paused: sent as it is.
    const exact = gate(data(at(10.27, 1270, { paused: true })), 1600);
    expect(exact?.media).toMatchObject({ position: 10.27 });
    // Resumed: M3 only knows it plays once its reports move, so the report
    // that says so is as it is.
    const resumed = gate(data(at(10.6, 2100)), 2110);
    expect(resumed?.media).toMatchObject({
      paused: false,
      position: 10.6,
      positionAt: 2100,
    });
  });

  it('carries a report read before a change of speed on to it, at the speed it played', () => {
    const gate = createRemoteViewGate();
    expect(gate(data(at(10, 1000)), 1000)).not.toBeNull();
    const faster = gate(data(at(10, 1000, { rate: 2 })), 1300);
    expect(faster?.media).toMatchObject({
      position: 10.3,
      positionAt: 1300,
      rate: 2,
    });
    // On from there at the new speed: the next report agrees.
    expect(gate(data(at(10.8, 1550, { rate: 2 })), 1560)).toBeNull();
  });

  it("doesn't resend a still picture, but sends its zoom", () => {
    const gate = createRemoteViewGate();
    const sends = (...args: Parameters<typeof gate>) => gate(...args) !== null;
    const picture = {
      duration: 0,
      kind: 'image' as const,
      paused: false,
      position: 0,
      rate: 1,
      source: 'file:///media/slide.jpg',
      view: { x: 0, y: 0, zoom: 1 },
    };
    expect(sends(data(picture), 0)).toBe(true);
    expect(sends(data(picture), 60_000)).toBe(false);
    expect(
      sends(data({ ...picture, view: { x: 0.1, y: 0, zoom: 2 } }), 60_100),
    ).toBe(true);
    // Forced: sent anyway (a page that has nothing yet).
    expect(
      sends(
        data({ ...picture, view: { x: 0.1, y: 0, zoom: 2 } }),
        60_200,
        true,
      ),
    ).toBe(true);
  });
});
