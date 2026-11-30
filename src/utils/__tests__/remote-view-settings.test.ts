import { defaultSettings } from 'src/constants/settings';
import { describe, expect, it } from 'vitest';

import { normalizeProfileSettings } from '../profile-settings';
import { moveTimerRemoteSettings } from '../remote-view-settings';

describe('moveTimerRemoteSettings', () => {
  it('turns the remote view on for a profile that used the timer remote', () => {
    const profile: Record<string, unknown> = {
      enableTimerDisplay: true,
      timerEnableMeetingCountdown: true,
      timerMeetingCountdownMinutes: 4,
      timerRemoteEnable: true,
      timerRemoteFocusLayout: true,
      timerRemotePort: '9000',
    };
    expect(moveTimerRemoteSettings(profile)).toBe(true);
    expect(profile).toEqual({
      enableTimerDisplay: true,
      remoteViewCountdownMinutes: 4,
      remoteViewEnable: true,
      remoteViewFocusLayout: true,
      remoteViewPort: '9000',
      remoteViewShowCountdown: true,
      remoteViewShowTimer: true,
      timerEnableMeetingCountdown: true,
      timerMeetingCountdownMinutes: 4,
    });
  });

  it('keeps it off where the timer remote was off, or the timer itself', () => {
    const remoteOff: Record<string, unknown> = {
      enableTimerDisplay: true,
      timerRemoteEnable: false,
      timerRemotePort: '8787',
    };
    expect(moveTimerRemoteSettings(remoteOff)).toBe(true);
    expect(remoteOff).toEqual({
      enableTimerDisplay: true,
      remoteViewPort: '8787',
    });

    const timerOff: Record<string, unknown> = {
      enableTimerDisplay: false,
      timerRemoteEnable: true,
    };
    moveTimerRemoteSettings(timerOff);
    expect(timerOff.remoteViewEnable).toBeUndefined();
    expect('timerRemoteEnable' in timerOff).toBe(false);
  });

  it('leaves a profile without timer remote settings alone', () => {
    const profile = { enableTimerDisplay: true, remoteViewEnable: false };
    expect(moveTimerRemoteSettings(profile)).toBe(false);
    expect(profile).toEqual({
      enableTimerDisplay: true,
      remoteViewEnable: false,
    });
  });
});

describe('importing a profile exported before the remote view', () => {
  it('moves its timer remote settings too', () => {
    const imported = normalizeProfileSettings({
      settings: {
        ...defaultSettings,
        enableTimerDisplay: true,
        timerRemoteEnable: true,
        timerRemotePort: '9100',
      },
    });
    expect(imported.remoteViewEnable).toBe(true);
    expect(imported.remoteViewPort).toBe('9100');
    expect('timerRemoteEnable' in imported).toBe(false);
  });
});
