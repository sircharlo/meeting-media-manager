import type {
  JwLangCode,
  JwLanguage,
  MediaItemsMediatorItem,
  MediaVersion,
  MediaVersions,
} from 'src/types';

const language = (
  langcode: JwLangCode,
  symbol: string,
  vernacularName: string,
  hasWebContent: boolean,
) =>
  ({
    hasWebContent,
    isSignLanguage: false,
    langcode,
    name: vernacularName,
    symbol,
    vernacularName,
  }) as JwLanguage;

/** French with its Canadian variant, and English without any. */
export const LANGUAGES_WITH_VARIANT = [
  language('E', 'en', 'English', true),
  language('F', 'fr', 'Français', true),
  language('FCA', 'fr-ca', 'Français (Canada)', false),
];

/** A video as the website lists it in a language. */
export const createWebsiteVideo = (
  lang: JwLangCode,
  duration: number,
  {
    checksum = `checksum-${lang}`,
    languages = ['F', 'FCA'],
    pub = 'whkh',
    track = 1,
  }: {
    checksum?: string;
    languages?: JwLangCode[];
    pub?: string;
    track?: number;
  } = {},
) =>
  ({
    availableLanguages: languages,
    duration,
    files: [240, 360, 720].map((height) => ({
      checksum,
      filesize: height * 1000,
      frameHeight: height,
      label: `${height}p`,
      modifiedDatetime: '2026-11-06T14:10:39.000Z',
      progressiveDownloadURL: `https://cdn.test/${pub}_${lang}_0${track}_r${height}P.mp4`,
      subtitles: { url: `https://cdn.test/${pub}_${lang}_0${track}.vtt` },
    })),
    guid: `${pub}-${lang}`,
    images: {},
    languageAgnosticNaturalKey: `pub-${pub}_${track}_VIDEO`,
    primaryCategory: 'VODMinistryTools',
    title: `${pub} (${lang})`,
  }) as unknown as MediaItemsMediatorItem;

const version = (lang: JwLangCode, duration: number): MediaVersion => ({
  duration,
  filesize: 720_000,
  lang,
  modified: '2026-11-06T14:10:39.000Z',
  previewUrl: `https://cdn.test/whkh_${lang}_01_r360P.mp4`,
  subtitled: true,
  thumbnailUrl: `https://cdn.test/whkh_${lang}.jpg`,
  title: `whkh (${lang})`,
  url: `https://cdn.test/whkh_${lang}_01_r720P.mp4`,
});

/** A video's versions: the same film, unless told otherwise. */
export const createMediaVersions = (
  overrides: Partial<MediaVersions> = {},
  durations: { local?: number; standard?: number } = {},
): MediaVersions => ({
  key: 'pub-whkh_1_VIDEO',
  local: version('FCA', durations.local ?? 105),
  sameFilm: true,
  standard: version('F', durations.standard ?? 105),
  using: 'local',
  ...overrides,
});

/** The same video as two different films, with the media language's in use. */
export const createDifferentFilms = (overrides: Partial<MediaVersions> = {}) =>
  createMediaVersions(
    { sameFilm: false, using: 'standard', ...overrides },
    { local: 145 },
  );
