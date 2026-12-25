import type { ValidationRule } from 'quasar';
import type {
  SettingsItemAction,
  SettingsItemOption,
  SettingsItemRule,
  SettingsValues,
} from 'src/types';

import { settingsDefinitions } from 'src/constants/settings';
import { syncMeetingScheduleManually } from 'src/helpers/congregation-schedule';
import { errorCatcher } from 'src/helpers/error-catcher';
import { resetFeatureNudgesForCurrentProfile } from 'src/helpers/feature-nudges';
import { keepMediaInOneIntegration } from 'src/helpers/media-sharing-transition';
import { isZoomSetupNeeded } from 'src/helpers/zoom';
import { getDateDiff, getSpecificWeekday, isInPast } from 'src/utils/date';
import { parseZoomMeetingId } from 'src/utils/zoom';

const requiredRule: ValidationRule = (val: boolean | string) =>
  (val?.toString() && val?.toString().length > 0) || '';

export const portNumberValidator = (val: string): boolean => {
  if (typeof val !== 'string' || val.trim() === '') return false;
  const num = Number(val);
  return Number.isInteger(num) && num > 0 && num < 65_536;
};

const portNumberRule: ValidationRule = (val: string) =>
  portNumberValidator(val) || '';

// A meeting ID M³ can read (see parseZoomMeetingId), with its spaces or
// dashes, or in an invitation link: Zoom, given anything else, opens nothing
// (MMM-V2-3MW). Empty is down to notEmpty.
const zoomMeetingIdRule: ValidationRule = (val: null | string) =>
  !val?.trim() || !!parseZoomMeetingId(val) || '';

const coTuesdays = (lookupDate: string) => {
  try {
    if (!lookupDate) return false;
    return (
      new Date(lookupDate).getDay() === 2 &&
      getDateDiff(lookupDate, getSpecificWeekday(new Date(), 0), 'days') >= 0
    );
  } catch (error) {
    errorCatcher(error);
    return false;
  }
};

export const getDateOptions = (options: SettingsItemOption[] | undefined) => {
  try {
    const filteredOptions =
      options
        ?.map((option) => {
          if (option === 'coTuesdays') {
            return coTuesdays;
          } else if (option === 'futureDate') {
            return (lookupDate: string) => !isInPast(lookupDate);
          } else {
            return undefined;
          }
        })
        .filter((fn): fn is (d: string) => boolean => !!fn) || [];
    return filteredOptions.length > 0 ? filteredOptions[0] : undefined;
  } catch (error) {
    errorCatcher(error);
    return undefined;
  }
};

// Whether a setting is on (or set), with the settings it depends on on too.
export const isSettingInEffect = (
  settings: Partial<SettingsValues>,
  settingId: keyof SettingsValues,
): boolean => {
  if (!settings[settingId]) return false;
  const depends = settingsDefinitions[settingId]?.depends;
  if (!depends) return true;
  const dependencies = Array.isArray(depends) ? depends : [depends];
  return dependencies.every((dependency) => !!settings[dependency]);
};

/**
 * Whether the settings this one only means something with (see
 * `dependsOnValue`) are set that way, e.g. AM/PM with a 12-hour clock.
 */
export const areValueDependenciesMet = (
  settings: null | Partial<SettingsValues> | undefined,
  settingId: keyof SettingsValues,
): boolean =>
  Object.entries(settingsDefinitions[settingId]?.dependsOnValue ?? {}).every(
    ([key, value]) => settings?.[key as keyof SettingsValues] === value,
  );

/**
 * The settings (see `disableWhen`) that make this one unavailable right now,
 * e.g. the other Zoom integration, as both would drive Zoom's screen sharing.
 */
export const getBlockingSettings = (
  settings: null | Partial<SettingsValues> | undefined,
  settingId: keyof SettingsValues,
): (keyof SettingsValues)[] => {
  const { disableWhen, disableWhenUnless } =
    settingsDefinitions[settingId] ?? {};
  if (!settings || !disableWhen) return [];
  // A setting that is on (or set, like a scene) can always be turned off
  // (or cleared), even if both ended up on.
  if (settings[settingId]) return [];
  const blockers = Array.isArray(disableWhen) ? disableWhen : [disableWhen];
  return blockers.filter((blocker) => {
    if (!isSettingInEffect(settings, blocker)) return false;
    const unless = disableWhenUnless?.[blocker];
    return !unless || !isSettingInEffect(settings, unless);
  });
};

/**
 * Why a setting is unavailable, one entry per blocking setting, with the
 * i18n key that says what to do about it: a blocking toggle is turned off,
 * a blocking value (like an OBS Studio scene) is cleared.
 */
export const getBlockingSettingReasons = (
  settings: null | Partial<SettingsValues> | undefined,
  settingId: keyof SettingsValues,
) =>
  getBlockingSettings(settings, settingId).map((setting) => ({
    messageKey:
      settingsDefinitions[setting]?.type === 'toggle'
        ? 'setting-unavailable-while-enabled'
        : 'setting-unavailable-while-set',
    setting,
  }));

/**
 * The first setting (see `needs`) still to turn on before this one works,
 * e.g. the Zoom Meeting Manager, then its raised-hand helper, for the remote
 * view's raised hands. Unlike a `disableWhen` blocker, it locks the setting
 * even while it's on: that value clashes with nothing, it only waits.
 */
export const getMissingNeed = (
  settings: null | Partial<SettingsValues> | undefined,
  settingId: keyof SettingsValues,
): keyof SettingsValues | undefined => {
  if (!settings) return undefined;
  return settingsDefinitions[settingId]?.needs?.find(
    (need) => !isSettingInEffect(settings, need),
  );
};

export const getRules = (
  rules: SettingsItemRule[] | undefined,
  disableMediaFetching: boolean | undefined,
) => {
  try {
    const filteredRules: ValidationRule[] =
      rules
        ?.map((rule): undefined | ValidationRule => {
          if (rule === 'notEmpty') {
            return !rules.includes('regular') || !disableMediaFetching
              ? requiredRule
              : undefined;
          } else if (rule === 'portNumber') {
            return portNumberRule;
          } else if (rule === 'zoomMeetingId') {
            return zoomMeetingIdRule;
          } else {
            return undefined;
          }
        })
        .filter((r): r is ValidationRule => !!r) || [];
    return filteredRules.length ? filteredRules : undefined;
  } catch (error) {
    errorCatcher(error);
    return undefined;
  }
};

export const performActions = (actions: SettingsItemAction[] | undefined) => {
  actions?.forEach((action) => {
    try {
      if (action === 'obsConnect') {
        globalThis.dispatchEvent(
          new CustomEvent<undefined>('obsConnectFromSettings'),
        );
      } else if (action === 'syncMeetingSchedule') {
        void syncMeetingScheduleManually();
      } else if (action === 'openCongregationLookup') {
        globalThis.dispatchEvent(
          new CustomEvent<undefined>('openCongregationLookup'),
        );
      } else if (action === 'openZoomSetupAssistant') {
        globalThis.dispatchEvent(new CustomEvent('openZoomSetupAssistant'));
      } else if (action === 'openZoomWindowLayout') {
        globalThis.dispatchEvent(
          new CustomEvent('openZoomSetupAssistant', {
            detail: { step: 'layout' },
          }),
        );
      } else if (action === 'openRemoteViewPairing') {
        globalThis.dispatchEvent(new CustomEvent('openRemoteViewPairing'));
      } else if (action === 'resetFeatureNudges') {
        resetFeatureNudgesForCurrentProfile();
      } else if (action === 'keepMediaInOneIntegration') {
        keepMediaInOneIntegration();
      } else if (action === 'openZoomSetupAssistantIfNeeded') {
        // Turning the Zoom Meeting Manager on opens the assistant, unless
        // it was already set up (so finishing the assistant, which turns
        // it on, doesn't open it again).
        if (isZoomSetupNeeded()) {
          globalThis.dispatchEvent(new CustomEvent('openZoomSetupAssistant'));
        }
      }
    } catch (error) {
      errorCatcher(error);
    }
  });
};

export const meetingTime = (hr: number, min: null | number) => {
  try {
    if (hr < 8 || hr > 22 || (hr === 22 && min && min > 30)) {
      return false;
    }
    if (min !== null && min % 5 !== 0) {
      return false;
    }
    return true;
  } catch (error) {
    errorCatcher(error);
    return false;
  }
};

export const getTimeOptions = (options: SettingsItemOption[] | undefined) => {
  try {
    if (!options) return undefined;
    const filteredOptions = options
      ?.map((option) => {
        if (option === 'meetingTime') {
          return meetingTime;
        } else {
          return undefined;
        }
      })
      .filter((fn): fn is (hr: number, min: null | number) => boolean => !!fn);
    if (!filteredOptions) return undefined;
    return filteredOptions && filteredOptions.length > 0
      ? filteredOptions[0]
      : undefined;
  } catch (error) {
    errorCatcher(error);
    return undefined;
  }
};
