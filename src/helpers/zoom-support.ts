import type { SettingsValues } from 'src/types';

import { Platform } from 'quasar';
import { settingsDefinitions } from 'src/constants/settings';

// What the Zoom Meeting Manager does depends on the system: everything on
// Windows, and on macOS, so far, everything but raised hands, the window
// layout and the daily check.
// The settings' `platforms` say which is which, so a feature that comes to
// macOS only has to be added there.

/** Whether M³ runs on macOS, where its Zoom helper does less than on Windows. */
export const isZoomOnMac = () => !!Platform.is.mac;

/** Whether M³ can do on this system what a Zoom setting turns on. */
export const isZoomSettingSupported = (settingId: keyof SettingsValues) =>
  !isZoomOnMac() ||
  !!settingsDefinitions[settingId]?.platforms?.includes('darwin');

/**
 * Whether a Zoom setting is on, and M³ can do what it turns on: a profile set
 * up on Windows can have one on that isn't there on macOS, where neither the
 * settings page nor the setup assistant shows it.
 */
export const isZoomSettingOn = (
  settings: null | Partial<SettingsValues> | undefined,
  settingId: keyof SettingsValues,
) => !!settings?.[settingId] && isZoomSettingSupported(settingId);
