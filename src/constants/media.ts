import type { MediaSectionIdentifier } from 'src/types';

export const FULL_HD = { height: 1080, width: 1920 };
export const MEDIA_STOP_FADE_DURATION_SECONDS = 0.3;

// A note on a media item is a short cue for the operator (a word the speaker
// will say, an instruction), shown under the item's title.
export const MEDIA_ITEM_NOTE_MAX_LENGTH = 200;

export const JPG_EXTENSIONS = ['jpg', 'jpeg', 'jfif', 'pjpeg', 'pjp'];

export const PURE_IMG_EXTENSIONS = [
  'apng',
  'avif',
  'gif',
  'png',
  'webp',
  'bmp',
  'ico',
  'cur',
].concat(JPG_EXTENSIONS);

export const HEIC_EXTENSIONS = ['heic'];
export const SVG_EXTENSIONS = ['svg'];

export const IMG_EXTENSIONS = [
  ...PURE_IMG_EXTENSIONS,
  ...HEIC_EXTENSIONS,
  ...SVG_EXTENSIONS,
];

export const AUDIO_EXTENSIONS = ['mp3', 'wav', 'ogg', 'flac', 'm4a'];
export const VIDEO_EXTENSIONS = ['mp4', 'm4v', 'mov', 'mkv', 'avi', 'webm'];

// Audio codecs Chromium can't decode, as music-metadata names them (e.g. AC3
// in Matroska, AC-3 in MP4). A video whose only audio is one of these plays
// silently, with no error event; an audio-only file won't load at all.
export const UNPLAYABLE_AUDIO_CODEC_PATTERN = /adpcm|alac|ac-?3|dts|ec-?3/i;

// Video containers Chromium doesn't open at all, whatever they hold.
export const UNPLAYABLE_VIDEO_CONTAINERS = ['avi'];

export const PDF_EXTENSIONS = ['pdf'];
export const ZIP_EXTENSIONS = ['zip'];
export const JWPUB_EXTENSIONS = ['jwpub'];
export const JWL_PLAYLIST_EXTENSIONS = ['jwlplaylist'];

export const OTHER_EXTENSIONS = [
  ...PDF_EXTENSIONS,
  ...ZIP_EXTENSIONS,
  ...JWPUB_EXTENSIONS,
  ...JWL_PLAYLIST_EXTENSIONS,
];

export const standardSections: MediaSectionIdentifier[] = [
  'ayfm',
  'circuit-overseer',
  'lac',
  'tgw',
  'wt',
];

// Standard sections for different meeting types
export const WE_MEETING_SECTIONS: MediaSectionIdentifier[] = ['pt', 'wt'];
export const MW_MEETING_SECTIONS: MediaSectionIdentifier[] = [
  'tgw',
  'ayfm',
  'lac',
];
export const CO_WEEK_ADDITIONAL_SECTION: MediaSectionIdentifier =
  'circuit-overseer';

// Synthetic identifier standing in for all custom/imported sections
// (imported-media, custom-*), whose real uniqueId is generated per section
// and can't be enumerated ahead of time in a settings picker.
export const CUSTOM_MEDIA_SECTIONS_ID: MediaSectionIdentifier =
  'custom-sections';

// Helper function to get sections for a meeting type
export function getMeetingSections(
  meeting: 'mw' | 'we' | null,
  isCoWeek = false,
): MediaSectionIdentifier[] {
  if (!meeting) return [];

  const baseSections =
    meeting === 'we' ? WE_MEETING_SECTIONS : MW_MEETING_SECTIONS;

  if (isCoWeek) {
    return [...baseSections, CO_WEEK_ADDITIONAL_SECTION];
  }

  return baseSections;
}
