import type { SettingsValues } from 'src/types';

import { settingsDefinitions } from 'src/constants/settings';
import { isImage } from 'src/utils/media';

type PartialSettings = null | Partial<SettingsValues> | undefined;

/**
 * Whether a setting is on (or set), with the settings it depends on on too.
 * Same as `isSettingInEffect` in `src/utils/settings.ts`, kept here without
 * that module's dependencies on the stores and Electron APIs.
 */
const isInEffect = (
  settings: PartialSettings,
  settingId: keyof SettingsValues,
) => {
  if (!settings?.[settingId]) return false;
  const { depends } = settingsDefinitions[settingId] ?? {};
  if (!depends) return true;
  const dependencies = Array.isArray(depends) ? depends : [depends];
  return dependencies.every((dependency) => !!settings[dependency]);
};

/**
 * Whether the option to share images via OBS Studio and other media via Zoom
 * is on (with OBS Studio set up for it). While it is on, OBS Studio's media
 * scene and Zoom's media sharing may stay on together: the option lifts their
 * conflict (see `disableWhenUnless` in the settings definitions).
 */
export const isMediaSplitOptionOn = (settings: PartialSettings) =>
  isInEffect(settings, 'obsSplitMediaWithZoom');

/**
 * Whether media is split between the integrations right now: the option is
 * on, OBS Studio has a media scene to show images, and Zoom actually shares
 * media (the Zoom Meeting Manager's automated sharing or the older
 * screen-sharing shortcut).
 */
export const isMediaSplitBetweenObsAndZoom = (settings: PartialSettings) =>
  isMediaSplitOptionOn(settings) &&
  isInEffect(settings, 'obsMediaScene') &&
  (isInEffect(settings, 'zoomMeetingManagerAutomateMediaSharing') ||
    (!!settings?.zoomEnable && !!settings.zoomScreenShareShortcut));

/**
 * Whether media at this URL goes to OBS Studio's media or image scene:
 * always, except when media is split between the integrations and this is
 * not an image (then Zoom shares it instead). No URL (a mirrored website)
 * stays with OBS Studio, as before.
 */
export const isMediaShownInObs = (
  settings: PartialSettings,
  url: null | string | undefined,
) => !url || !isMediaSplitBetweenObsAndZoom(settings) || isImage(url);

/** What Zoom's media screen share must do when the playing media changes. */
export type ZoomShareChange = 'none' | 'start' | 'stop';

/**
 * What Zoom's media screen share must do as the playing media changes:
 * 'start' when the new media goes to Zoom and the old one did not (a video
 * after an image), 'stop' when the old media went to Zoom and the new one
 * does not (an image after a video, or media stopping), and 'none'
 * otherwise, or while media is not split between the integrations.
 */
export const getZoomShareChange = (
  settings: PartialSettings,
  previousUrl: null | string | undefined,
  nextUrl: null | string | undefined,
): ZoomShareChange => {
  if (!isMediaSplitBetweenObsAndZoom(settings)) return 'none';
  const sharesBefore = !!previousUrl && !isImage(previousUrl);
  const sharesNow = !!nextUrl && !isImage(nextUrl);
  if (sharesBefore === sharesNow) return 'none';
  return sharesNow ? 'start' : 'stop';
};
