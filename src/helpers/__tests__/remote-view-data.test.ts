import type { TimerData } from 'src/types';

import { describe, expect, it } from 'vitest';

import { isRemoteViewOn, toRemoteViewData } from '../remote-view-data';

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
