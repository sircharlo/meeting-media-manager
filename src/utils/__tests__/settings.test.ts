import type {
  SettingsItemAction,
  SettingsItemOption,
  SettingsItemRule,
} from 'src/types';

import { settingsDefinitions } from 'src/constants/settings';
import { resetFeatureNudgesForCurrentProfile } from 'src/helpers/feature-nudges';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  areValueDependenciesMet,
  getBlockingSettingReasons,
  getBlockingSettings,
  getDateOptions,
  getMissingNeed,
  getRules,
  meetingTime,
  performActions,
  portNumberValidator,
} from '../settings';

// Mock error catcher
vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: vi.fn(),
}));

vi.mock('src/helpers/feature-nudges', () => ({
  resetFeatureNudgesForCurrentProfile: vi.fn(),
}));

// Mock date utilities
vi.mock('src/utils/date', () => ({
  getDateDiff: vi.fn(),
  getSpecificWeekday: vi.fn(),
  isInPast: vi.fn(),
}));

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Settings Utilities', () => {
  describe('portNumberValidator', () => {
    it('should validate valid port numbers', () => {
      expect(portNumberValidator('80')).toBe(true);
      expect(portNumberValidator('443')).toBe(true);
      expect(portNumberValidator('3000')).toBe(true);
      expect(portNumberValidator('65535')).toBe(true);
    });

    it('should reject invalid port numbers', () => {
      expect(portNumberValidator('0')).toBe(false);
      expect(portNumberValidator('65536')).toBe(false);
      expect(portNumberValidator('-1')).toBe(false);
      expect(portNumberValidator('abc')).toBe(false);
      expect(portNumberValidator('80.5')).toBe(false);
    });

    it('should reject empty or null values', () => {
      expect(portNumberValidator('')).toBe(false);
      expect(portNumberValidator(null as unknown as string)).toBe(false);
      expect(portNumberValidator(undefined as unknown as string)).toBe(false);
    });
  });

  describe('getDateOptions', () => {
    it('should return coTuesdays function for coTuesdays option', () => {
      const options: SettingsItemOption[] = ['coTuesdays'];
      const result = getDateOptions(options);
      expect(typeof result).toBe('function');
    });

    it('should return futureDate function for futureDate option', () => {
      const options: SettingsItemOption[] = ['futureDate'];
      const result = getDateOptions(options);
      expect(typeof result).toBe('function');
    });

    it('should return undefined for unknown options', () => {
      const options = ['unknownOption'];
      const result = getDateOptions(options as SettingsItemOption[]);
      expect(result).toBeUndefined();
    });

    it('should return undefined for empty options', () => {
      const result = getDateOptions([]);
      expect(result).toBeUndefined();
    });

    it('should return undefined for undefined options', () => {
      const result = getDateOptions(undefined);
      expect(result).toBeUndefined();
    });

    it('should return first valid function when multiple options provided', () => {
      const options: SettingsItemOption[] = ['coTuesdays', 'futureDate'];
      const result = getDateOptions(options);
      expect(typeof result).toBe('function');
    });
  });

  describe('getRules', () => {
    it('should return required rule for notEmpty rule', () => {
      const rules: SettingsItemRule[] = ['notEmpty'];
      const result = getRules(rules, false);
      expect(Array.isArray(result)).toBe(true);
      expect(result?.length).toBe(1);
    });

    it('should return port number rule for portNumber rule', () => {
      const rules: SettingsItemRule[] = ['portNumber'];
      const result = getRules(rules, false);
      expect(Array.isArray(result)).toBe(true);
      expect(result?.length).toBe(1);
    });

    it.each([
      ['123 4567 8901', true],
      ['123-456-7890', true],
      ['https://us02web.zoom.us/j/12345678901?pwd=abc123', true],
      // Empty is down to notEmpty.
      ['', true],
      ['https://zoom.us/my/kingdom-hall', false],
      ['12345', false],
    ])(
      'accepts %j as a Zoom meeting ID: %s (MMM-V2-3MW)',
      (value, accepted) => {
        const [rule] = getRules(['zoomMeetingId'], false) ?? [];
        expect(typeof rule).toBe('function');
        const validate = rule as (value: string) => boolean | string;
        expect(validate(value) === true).toBe(accepted);
      },
    );

    it('should return multiple rules when multiple rules provided', () => {
      const rules: SettingsItemRule[] = ['notEmpty', 'portNumber'];
      const result = getRules(rules, false);
      expect(Array.isArray(result)).toBe(true);
      expect(result?.length).toBe(2);
    });

    it('should return undefined for unknown rules', () => {
      const rules = ['unknownRule'];
      const result = getRules(rules as SettingsItemRule[], false);
      expect(result).toBeUndefined();
    });

    it('should return undefined for empty rules', () => {
      const result = getRules([], false);
      expect(result).toBeUndefined();
    });

    it('should return undefined for undefined rules', () => {
      const result = getRules(undefined, false);
      expect(result).toBeUndefined();
    });

    it('should not return required rule when media fetching is disabled and regular rule is present', () => {
      const rules: SettingsItemRule[] = ['notEmpty', 'regular'];
      const result = getRules(rules, true);
      expect(result).toBeUndefined();
    });
  });

  describe('performActions', () => {
    it('should dispatch obsConnect event for obsConnect action', () => {
      const dispatchEventSpy = vi.spyOn(globalThis, 'dispatchEvent');
      const actions: SettingsItemAction[] = ['obsConnect'];

      performActions(actions);

      expect(dispatchEventSpy).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({
          type: 'obsConnectFromSettings',
        }),
      );
    });

    it("resets the current profile's feature suggestions", () => {
      performActions(['resetFeatureNudges']);

      expect(resetFeatureNudgesForCurrentProfile).toHaveBeenCalledOnce();
    });

    it('should handle multiple actions', () => {
      const dispatchEventSpy = vi.spyOn(globalThis, 'dispatchEvent');
      const actions: SettingsItemAction[] = ['obsConnect', 'obsConnect']; // Duplicate to test multiple calls

      performActions(actions);

      expect(dispatchEventSpy).toHaveBeenCalledTimes(2);
    });

    it('should handle unknown actions gracefully', () => {
      const actions = ['unknownAction'];

      expect(() =>
        performActions(actions as SettingsItemAction[]),
      ).not.toThrow();
    });

    it('should handle empty actions array', () => {
      expect(() => performActions([])).not.toThrow();
    });

    it('should handle undefined actions', () => {
      expect(() => performActions(undefined)).not.toThrow();
    });
  });

  describe('areValueDependenciesMet', () => {
    it('shows the AM/PM switch only with a 12-hour clock', () => {
      expect(
        areValueDependenciesMet(
          { timerHourFormat: '12h' },
          'timerClockShowAmPm',
        ),
      ).toBe(true);
      expect(
        areValueDependenciesMet(
          { timerHourFormat: '24h' },
          'timerClockShowAmPm',
        ),
      ).toBe(false);
      expect(areValueDependenciesMet(null, 'timerClockShowAmPm')).toBe(false);
    });

    it('holds for settings that wait on no other value', () => {
      expect(
        areValueDependenciesMet(
          { timerHourFormat: '24h' },
          'timerClockShowSeconds',
        ),
      ).toBe(true);
    });
  });

  describe('getMissingNeed', () => {
    it("names the Zoom Meeting Manager, then its raised-hand helper, for the remote view's raised hands (#11760)", () => {
      expect(getMissingNeed({}, 'remoteViewShowHands')).toBe(
        'zoomMeetingManagerEnable',
      );
      // The helper left on doesn't count while the Meeting Manager is off
      expect(
        getMissingNeed(
          { zoomMeetingManagerHandAlert: true },
          'remoteViewHandsAsList',
        ),
      ).toBe('zoomMeetingManagerEnable');
      expect(
        getMissingNeed(
          { zoomMeetingManagerEnable: true },
          'remoteViewShowHands',
        ),
      ).toBe('zoomMeetingManagerHandAlert');
    });

    it('locks a setting that is on too, as its value only waits', () => {
      expect(
        getMissingNeed({ remoteViewShowHands: true }, 'remoteViewShowHands'),
      ).toBe('zoomMeetingManagerEnable');
    });

    it('needs nothing more once the raised-hand helper is on', () => {
      const helperOn = {
        zoomMeetingManagerEnable: true,
        zoomMeetingManagerHandAlert: true,
      };
      expect(getMissingNeed(helperOn, 'remoteViewShowHands')).toBeUndefined();
      expect(getMissingNeed(helperOn, 'remoteViewHandsAsList')).toBeUndefined();
    });

    it('needs nothing for settings without needs, or before settings load', () => {
      expect(getMissingNeed({}, 'remoteViewShowCountdown')).toBeUndefined();
      expect(getMissingNeed(null, 'remoteViewShowHands')).toBeUndefined();
    });

    it('only links to settings shown wherever the setting itself is', () => {
      for (const [settingId, definition] of Object.entries(
        settingsDefinitions,
      )) {
        for (const need of definition.needs ?? []) {
          const needed = settingsDefinitions[need];
          expect(needed, `${settingId} needs ${need}`).toBeDefined();
          expect(needed?.hidden, `${need} is hidden`).toBeFalsy();
          expect(needed?.type, `${need} isn't a toggle`).toBe('toggle');
          for (const platform of definition.platforms ?? [
            'darwin',
            'linux',
            'win32',
          ]) {
            expect(
              needed?.platforms ?? [platform],
              `${need} isn't shown on ${platform}`,
            ).toContain(platform);
          }
        }
      }
    });
  });

  describe('getBlockingSettings', () => {
    it('names the other Zoom integration while it is on', () => {
      expect(
        getBlockingSettings({ zoomEnable: true }, 'zoomMeetingManagerEnable'),
      ).toEqual(['zoomEnable']);
      expect(
        getBlockingSettings(
          { zoomEnable: true },
          'zoomMeetingManagerSetupAssistant',
        ),
      ).toEqual(['zoomEnable']);
      expect(
        getBlockingSettings({ zoomMeetingManagerEnable: true }, 'zoomEnable'),
      ).toEqual(['zoomMeetingManagerEnable']);
    });

    it('blocks nothing while the other integration is off', () => {
      expect(
        getBlockingSettings({ zoomEnable: false }, 'zoomMeetingManagerEnable'),
      ).toEqual([]);
      expect(
        getBlockingSettings(
          { zoomMeetingManagerEnable: true },
          'obsMediaScene',
        ),
      ).toEqual([]);
      expect(getBlockingSettings(undefined, 'zoomEnable')).toEqual([]);
    });

    // Both would show the media in Zoom: OBS Studio by switching to its media
    // scene, Zoom by sharing the media window. Everything else (OBS Studio's
    // camera scene and recording, the Meeting Manager's launching, muting,
    // camera and raised hands) works together.
    const obsWithMediaScene = {
      obsEnable: true,
      obsMediaScene: 'Media',
      obsPassword: 'secret',
      obsPort: '4455',
    };

    it('keeps the OBS Studio media scene and Zoom media sharing apart', () => {
      expect(
        getBlockingSettings({ zoomEnable: true }, 'obsMediaScene'),
      ).toEqual(['zoomEnable']);
      expect(
        getBlockingSettings(
          {
            zoomMeetingManagerAutomateMediaSharing: true,
            zoomMeetingManagerEnable: true,
          },
          'obsMediaScene',
        ),
      ).toEqual(['zoomMeetingManagerAutomateMediaSharing']);
      expect(getBlockingSettings(obsWithMediaScene, 'zoomEnable')).toEqual([
        'obsMediaScene',
      ]);
      expect(
        getBlockingSettings(
          obsWithMediaScene,
          'zoomMeetingManagerAutomateMediaSharing',
        ),
      ).toEqual(['obsMediaScene']);
    });

    it('lets the OBS Studio media scene and Zoom media sharing work together with the media split option on', () => {
      const split = { ...obsWithMediaScene, obsSplitMediaWithZoom: true };
      expect(getBlockingSettings(split, 'zoomEnable')).toEqual([]);
      expect(
        getBlockingSettings(split, 'zoomMeetingManagerAutomateMediaSharing'),
      ).toEqual([]);

      // With no media scene chosen yet, the option lifts the blockers on it.
      const zoomSharing = {
        obsEnable: true,
        obsPassword: 'secret',
        obsPort: '4455',
        obsSplitMediaWithZoom: true,
        zoomEnable: true,
        zoomMeetingManagerAutomateMediaSharing: true,
        zoomMeetingManagerEnable: true,
      };
      expect(getBlockingSettings(zoomSharing, 'obsMediaScene')).toEqual([]);
      // With the option off (the default), the conflict stays.
      expect(
        getBlockingSettings(
          { ...zoomSharing, obsSplitMediaWithZoom: false },
          'obsMediaScene',
        ),
      ).toEqual(['zoomEnable', 'zoomMeetingManagerAutomateMediaSharing']);
      expect(
        getBlockingSettings(
          { ...obsWithMediaScene, obsSplitMediaWithZoom: false },
          'zoomEnable',
        ),
      ).toEqual(['obsMediaScene']);
      // The option only counts while OBS Studio is set up.
      expect(
        getBlockingSettings(
          { ...zoomSharing, obsEnable: false },
          'obsMediaScene',
        ),
      ).toEqual(['zoomEnable', 'zoomMeetingManagerAutomateMediaSharing']);

      // The other Zoom integration still excludes the Meeting Manager.
      expect(
        getBlockingSettings(
          { ...split, zoomEnable: true },
          'zoomMeetingManagerEnable',
        ),
      ).toEqual(['zoomEnable']);
    });

    it('lets OBS Studio without a media scene work alongside Zoom sharing', () => {
      const obsWithoutMediaScene = {
        ...obsWithMediaScene,
        obsMediaScene: null,
      };
      expect(getBlockingSettings(obsWithoutMediaScene, 'zoomEnable')).toEqual(
        [],
      );
      expect(
        getBlockingSettings(
          obsWithoutMediaScene,
          'zoomMeetingManagerAutomateMediaSharing',
        ),
      ).toEqual([]);
      expect(getBlockingSettings({ zoomEnable: true }, 'obsEnable')).toEqual(
        [],
      );
      // A media scene left over while OBS Studio is off doesn't count
      expect(
        getBlockingSettings(
          { ...obsWithMediaScene, obsEnable: false },
          'zoomEnable',
        ),
      ).toEqual([]);
    });

    it("doesn't let OBS Studio block the rest of the Zoom Meeting Manager", () => {
      expect(
        getBlockingSettings(obsWithMediaScene, 'zoomMeetingManagerEnable'),
      ).toEqual([]);
      // Media sharing only counts while the Meeting Manager itself is on
      expect(
        getBlockingSettings(
          {
            zoomMeetingManagerAutomateMediaSharing: true,
            zoomMeetingManagerEnable: false,
          },
          'obsMediaScene',
        ),
      ).toEqual([]);
    });

    it('says to turn a blocking toggle off, and to clear a blocking scene', () => {
      expect(
        getBlockingSettingReasons(obsWithMediaScene, 'zoomEnable'),
      ).toEqual([
        {
          messageKey: 'setting-unavailable-while-set',
          setting: 'obsMediaScene',
        },
      ]);
      expect(
        getBlockingSettingReasons({ zoomEnable: true }, 'obsMediaScene'),
      ).toEqual([
        {
          messageKey: 'setting-unavailable-while-enabled',
          setting: 'zoomEnable',
        },
      ]);
    });

    it('never locks a scene that is set, so it can be cleared', () => {
      expect(
        getBlockingSettings(
          { ...obsWithMediaScene, zoomEnable: true },
          'obsMediaScene',
        ),
      ).toEqual([]);
    });

    it('never locks a toggle that is on, so it can be turned off', () => {
      expect(
        getBlockingSettings(
          { zoomEnable: true, zoomMeetingManagerEnable: true },
          'zoomEnable',
        ),
      ).toEqual([]);
    });
  });

  describe('meetingTime', () => {
    it('should validate valid meeting times', () => {
      expect(meetingTime(9, 30)).toBe(true);
      expect(meetingTime(19, 0)).toBe(true);
      expect(meetingTime(14, 15)).toBe(true);
    });

    it('should reject times outside valid range (8-22 hours)', () => {
      expect(meetingTime(7, 0)).toBe(false);
      expect(meetingTime(23, 0)).toBe(false);
      expect(meetingTime(6, 30)).toBe(false);
      expect(meetingTime(22, 45)).toBe(false);
    });

    it('should handle null minutes', () => {
      expect(meetingTime(9, null)).toBe(true);
      expect(meetingTime(7, null)).toBe(false);
    });

    it('should handle edge cases', () => {
      expect(meetingTime(8, 0)).toBe(true);
      expect(meetingTime(22, 0)).toBe(true);
      expect(meetingTime(8, 5)).toBe(true);
      expect(meetingTime(21, 55)).toBe(true);
    });
  });
});
