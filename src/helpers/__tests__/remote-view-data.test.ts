import type { TimerData } from 'src/types';

import { describe, expect, it } from 'vitest';

import {
  createRemoteViewGate,
  isRemoteViewOn,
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

  it('has no countdown when it is turned off', () => {
    const data = toRemoteViewData(running, {
      remoteViewCountdownMinutes: 10,
      remoteViewShowCountdown: false,
    });
    expect(data.countdownMinutes).toBe(0);
  });
});

describe('toRemoteViewMedia', () => {
  const playing = {
    action: 'play' as const,
    currentPosition: 70,
    currentPositionUpdatedAt: Date.now() - 2000,
    duration: 222,
    pan: { x: 0, y: 0 },
    playbackConfirmedToken: 3,
    playbackRate: 1,
    playToken: 3,
    url: 'file:///media/clip.mp4',
    zoom: 1,
  };

  it('carries a playing video on to now, with its file and speed', () => {
    const media = toRemoteViewMedia(playing, 'Sample clip');
    expect(media).toMatchObject({
      duration: 222,
      kind: 'video',
      paused: false,
      rate: 1,
      source: 'file:///media/clip.mp4',
      title: 'Sample clip',
      view: undefined,
    });
    expect(media?.position).toBeGreaterThanOrEqual(71.9);
    expect(media?.position).toBeLessThan(73);

    // Twice as fast: twice as far since the media window's last report.
    const fast = toRemoteViewMedia({ ...playing, playbackRate: 2 });
    expect(fast?.rate).toBe(2);
    expect(fast?.position).toBeGreaterThanOrEqual(73.9);

    expect(toRemoteViewMedia({ ...playing, action: 'pause' })).toMatchObject({
      paused: true,
      position: 70,
    });
    // Never past its end.
    expect(
      toRemoteViewMedia({ ...playing, currentPosition: 230 })?.position,
    ).toBe(222);
  });

  it('waits for the media window to really play a video', () => {
    // Asked to play, not playing yet: the device waits at the start.
    expect(
      toRemoteViewMedia({
        ...playing,
        currentPosition: 0,
        playbackConfirmedToken: 2,
      }),
    ).toMatchObject({ paused: true, position: 0 });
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
    rate: 1,
    source: 'file:///media/clip.mp4',
  };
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
    expect(gate(data(), 0)).toBe(true);
    // The same, the video carried on as expected: nothing to send.
    expect(gate(data({ ...video, position: 10.5 }), 500)).toBe(false);
    expect(gate(data({ ...video, position: 13 }), 3000)).toBe(false);
    // The timer's time changes: sent.
    expect(gate(data({ ...video, position: 13.2 }, '04:11'), 3200)).toBe(true);
    expect(gate(data({ ...video, position: 13.7 }, '04:11'), 3700)).toBe(false);
    // Five seconds on: the position, for the device to check it's in step.
    expect(gate(data({ ...video, position: 18.2 }, '04:11'), 8200)).toBe(true);
    // A seek on M3.
    expect(gate(data({ ...video, position: 60 }, '04:11'), 8400)).toBe(true);
    // Paused, sped up, stopped: each sent at once.
    const paused = { ...video, paused: true, position: 60.3 };
    expect(gate(data(paused, '04:11'), 8700)).toBe(true);
    // Paused, nothing moves: no periodic sends.
    expect(gate(data(paused, '04:11'), 20_000)).toBe(false);
    // Moved while paused.
    expect(gate(data({ ...paused, position: 30 }, '04:11'), 20_100)).toBe(true);
    expect(
      gate(data({ ...video, position: 30, rate: 2 }, '04:11'), 20_200),
    ).toBe(true);
    expect(gate(data(null, '04:11'), 20_300)).toBe(true);
  });

  it("doesn't resend a still picture, but sends its zoom", () => {
    const gate = createRemoteViewGate();
    const picture = {
      duration: 0,
      kind: 'image' as const,
      paused: false,
      position: 0,
      rate: 1,
      source: 'file:///media/slide.jpg',
      view: { x: 0, y: 0, zoom: 1 },
    };
    expect(gate(data(picture), 0)).toBe(true);
    expect(gate(data(picture), 60_000)).toBe(false);
    expect(
      gate(data({ ...picture, view: { x: 0.1, y: 0, zoom: 2 } }), 60_100),
    ).toBe(true);
    // Forced: sent anyway (a page that has nothing yet).
    expect(
      gate(data({ ...picture, view: { x: 0.1, y: 0, zoom: 2 } }), 60_200, true),
    ).toBe(true);
  });
});
