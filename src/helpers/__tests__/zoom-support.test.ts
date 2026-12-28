import { Platform } from 'quasar';
import { afterEach, describe, expect, it } from 'vitest';

import {
  isZoomOnMac,
  isZoomSettingOn,
  isZoomSettingSupported,
} from '../zoom-support';

const platform = Platform.is as { mac?: boolean };
const wasMac = platform.mac;

const useMac = (mac: boolean) => {
  platform.mac = mac;
};

afterEach(() => {
  platform.mac = wasMac;
});

describe('Zoom features by system', () => {
  it('has every Zoom setting on Windows', () => {
    useMac(false);
    expect(isZoomOnMac()).toBe(false);
    expect(isZoomSettingSupported('zoomMeetingManagerHandAlert')).toBe(true);
    expect(
      isZoomSettingOn(
        { zoomMeetingManagerHandAlert: true },
        'zoomMeetingManagerHandAlert',
      ),
    ).toBe(true);
  });

  it.each([
    'zoomMeetingManagerAutoLaunchMeeting',
    'zoomMeetingManagerAutomateMediaSharing',
    'zoomMeetingManagerAutomateMeetingAudioSettings',
    'zoomMeetingManagerAutomatePostMeetingAudioSettings',
    'zoomMeetingManagerEnable',
    'zoomMeetingManagerHandAlert',
    'zoomMeetingManagerMuteHostMicDuringMedia',
    'zoomMeetingManagerStartupCheck',
  ] as const)('has %s on macOS', (setting) => {
    useMac(true);
    expect(isZoomSettingOn({ [setting]: true }, setting)).toBe(true);
    expect(isZoomSettingOn({ [setting]: false }, setting)).toBe(false);
    expect(isZoomSettingOn(null, setting)).toBe(false);
  });

  // Turned on in a profile set up on Windows.
  it('leaves the window layout alone on macOS, even turned on', () => {
    useMac(true);
    const setting = 'zoomMeetingManagerWindowLayout';
    expect(isZoomSettingOn({ [setting]: true } as never, setting)).toBe(false);
  });
});
