import type { SettingsValues } from 'src/types';

import { ZOOM_MEETING_ID_PATTERN } from 'src/constants/zoom';

/**
 * Whether the setup assistant learned what Zoom's microphone and camera
 * buttons say in both states (Zoom only names them in the user's language),
 * which the meeting automations need.
 */
export const areZoomButtonsLearned = (
  settings: null | Partial<SettingsValues> | undefined,
) =>
  !!(
    settings?.zoomMicOnTitle &&
    settings.zoomMicOffTitle &&
    settings.zoomVideoOnTitle &&
    settings.zoomVideoOffTitle
  );

// A Zoom version's release numbers, before its build: "6.5.12" in
// "6.5.12.14128".
const ZOOM_RELEASE = /^(\d+)\.(\d+)\.(\d+)/;

/**
 * A Zoom version as Zoom shows it, without its build number: "6.5.12" for
 * "6.5.12.14128". As it is if it doesn't read as a version.
 */
export const zoomReleaseOf = (version: string) =>
  ZOOM_RELEASE.exec(version)?.[0] ?? version;

/**
 * Whether Zoom `version` ("6.5.12.14128") is an older release than `than`
 * ("7.2.1"), comparing their first three numbers. False if either doesn't
 * read as a version.
 */
export const isOlderZoomVersion = (version: string, than: string) => {
  const mine = ZOOM_RELEASE.exec(version);
  const theirs = ZOOM_RELEASE.exec(than);
  if (!mine || !theirs) return false;
  for (let part = 1; part <= 3; part++) {
    const difference = Number(mine[part]) - Number(theirs[part]);
    if (difference !== 0) return difference < 0;
  }
  return false;
};

// Zoom meeting IDs are 9 to 11 digits ("123 4567 8901"); invitation links
// carry them after /j/ or /s/ (https://us02web.zoom.us/j/12345678901?pwd=...).
const MEETING_LINK = /\/(?:j|s|wc(?:\/join)?)\/(\d{9,11})(?:\D|$)/;

/**
 * The meeting ID in what a user typed or pasted: the ID itself (with any
 * spaces, dashes or dots), or a Zoom invitation link. Null if there isn't
 * one.
 */
export const parseZoomMeetingId = (
  input: null | string | undefined,
): null | string => {
  const text = (input ?? '').trim();
  if (!text) return null;
  const fromLink = MEETING_LINK.exec(text)?.[1];
  if (fromLink) return fromLink;
  const digits = text.replaceAll(/[\s\-.]/g, '');
  return ZOOM_MEETING_ID_PATTERN.test(digits) ? digits : null;
};

/**
 * Clears a profile's Zoom meeting ID when there's no meeting ID in it (see
 * parseZoomMeetingId), such as a personal link's name: M³ never hands Zoom
 * anything else, and Settings then asks for one, as it does for a profile
 * with none. True if it cleared one.
 */
export const clearUnusableZoomMeetingId = (
  profile: Partial<Pick<SettingsValues, 'zoomMeetingManagerMeetingId'>>,
) => {
  const typed = profile.zoomMeetingManagerMeetingId;
  if (typeof typed !== 'string' || !typed.trim()) return false;
  if (parseZoomMeetingId(typed)) return false;
  profile.zoomMeetingManagerMeetingId = null;
  return true;
};

// Long enough for an invitation link with its passcode.
const MEETING_ID_SHAPE_MAX_LENGTH = 80;

/**
 * What a typed meeting ID looks like, without what it says, for logs and
 * error reports: each digit as a 9 and each letter as an a ("999 9999 9999",
 * "aaaaa://aa99aaa.aaaa.aa/a/99999999999"). Null if nothing was typed.
 */
export const describeZoomMeetingIdShape = (
  input: null | string | undefined,
): null | string => {
  const text = (input ?? '').trim();
  if (!text) return null;
  const shape = text.replaceAll(/\d/g, '9').replaceAll(/\p{L}/gu, 'a');
  return shape.length > MEETING_ID_SHAPE_MAX_LENGTH
    ? `${shape.slice(0, MEETING_ID_SHAPE_MAX_LENGTH)}…`
    : shape;
};
