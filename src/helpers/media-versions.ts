import type {
  JwLangCode,
  MediaItemsMediatorFile,
  MediaItemsMediatorItem,
  MediaVersion,
  MediaVersionKind,
  MediaVersions,
  PublicationFetcher,
  SavedMediaVersions,
} from 'src/types';

import { errorCatcher } from 'src/helpers/error-catcher';
import {
  getPreferredVariant,
  loadSystemRegion,
} from 'src/helpers/language-variants';
import { log } from 'src/shared/vanilla';
import { fetchMediaItem, fetchMediaItems } from 'src/utils/api';
import { findBestResolution, isMediaLink } from 'src/utils/jw';
import { getBestImageUrl } from 'src/utils/jw-images';
import { isSameFilm } from 'src/utils/language-variants';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';

type PublicationOfVideo = Omit<PublicationFetcher, 'langwritten'>;

/** Big enough to compare the pictures by eye, small enough to load fast. */
const PREVIEW_HEIGHT = 360;

/**
 * Where a video's versions are kept: by its ID on the website and the two
 * languages, since a profile can have another media language.
 */
const getSavedId = (key: string, lang: JwLangCode, localLang: JwLangCode) =>
  `${key}|${lang}|${localLang}`;

const getPreviewUrl = (files: MediaItemsMediatorFile[]) => {
  const byHeight = files.toSorted((a, b) => a.frameHeight - b.frameHeight);
  return (
    byHeight.find((file) => file.frameHeight >= PREVIEW_HEIGHT) ??
    byHeight.at(-1)
  )?.progressiveDownloadURL;
};

const toMediaVersion = (
  video: MediaItemsMediatorItem,
  lang: JwLangCode,
): (MediaVersion & { checksum: string }) | undefined => {
  const file = findBestResolution(
    video.files,
    useCurrentStateStore().currentSettings?.maxRes,
  );
  if (!file || isMediaLink(file) || !file.progressiveDownloadURL) {
    return undefined;
  }
  return {
    checksum: file.checksum,
    duration: video.duration,
    filesize: file.filesize,
    lang,
    modified: file.modifiedDatetime,
    previewUrl: getPreviewUrl(video.files) ?? file.progressiveDownloadURL,
    subtitled: !!file.subtitles?.url,
    thumbnailUrl: getBestImageUrl(video.images, 'md'),
    title: video.title,
    url: file.progressiveDownloadURL,
  };
};

const withVersionInUse = (
  saved: SavedMediaVersions | undefined,
): MediaVersions | undefined => {
  if (!saved) return undefined;
  const { chosen, versions } = saved;
  return {
    ...versions,
    using: chosen ?? (versions.sameFilm ? 'local' : 'standard'),
  };
};

const forgetMediaVersions = (savedId: string) => {
  const { mediaVersions } = useJwStore();
  // Most videos have none: no empty entry for each of them
  if (mediaVersions[savedId]) mediaVersions[savedId] = undefined;
};

// A pick made by hand holds as long as both films are the ones it was made
// between: the website replaces some with a new edition.
const getStillValidChoice = (
  saved: SavedMediaVersions | undefined,
  { local, standard }: Pick<MediaVersions, 'local' | 'standard'>,
) =>
  saved &&
  isSameFilm(saved.versions.local.duration, local.duration) &&
  isSameFilm(saved.versions.standard.duration, standard.duration)
    ? saved.chosen
    : undefined;

/**
 * A video's versions in the media language and in the profile's local variant,
 * with the one to use: the local one if it's the same film (it runs for as
 * long), unless the other one was picked by hand. They're kept, to know them
 * offline too.
 * @param video The video, in the media language
 * @param publication What it's fetched as, when it's from a publication
 * @returns The versions, or undefined when the website only has one
 */
export const findVersionsOfVideo = async (
  video: MediaItemsMediatorItem,
  publication?: PublicationOfVideo,
): Promise<MediaVersions | undefined> => {
  try {
    await loadSystemRegion();
    const { currentSettings, online } = useCurrentStateStore();
    const jwStore = useJwStore();
    const lang = currentSettings?.lang;
    const localLang = getPreferredVariant()?.langcode;
    const key = video.languageAgnosticNaturalKey;
    if (!lang || !localLang || !key) return undefined;

    const savedId = getSavedId(key, lang, localLang);
    if (!video.availableLanguages?.includes(localLang)) {
      forgetMediaVersions(savedId);
      return undefined;
    }

    const saved = jwStore.mediaVersions[savedId];
    const localVideo = await fetchMediaItem(
      localLang,
      key,
      jwStore.urlVariables.mediator,
      online,
    );
    const localFile = localVideo && toMediaVersion(localVideo, localLang);
    const standardFile = toMediaVersion(video, lang);
    if (!localFile || !standardFile) return withVersionInUse(saved);

    const { checksum: localChecksum, ...local } = localFile;
    const { checksum: standardChecksum, ...standard } = standardFile;
    if (localChecksum && localChecksum === standardChecksum) {
      // The very same file, listed in both languages
      forgetMediaVersions(savedId);
      return undefined;
    }

    const sameFilm = isSameFilm(local.duration, standard.duration);
    const versions = {
      key,
      local,
      publication: publication ?? saved?.versions.publication,
      sameFilm,
      standard,
    };
    jwStore.mediaVersions[savedId] = {
      chosen: getStillValidChoice(saved, versions),
      versions,
    };
    log(
      '[findVersionsOfVideo] Found a local version',
      'mediaProcessing',
      'info',
      { key, local: local.duration, sameFilm, standard: standard.duration },
    );
    const found = withVersionInUse(jwStore.mediaVersions[savedId]);
    return found && { ...found, publication };
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          key: video.languageAgnosticNaturalKey,
          name: 'findVersionsOfVideo',
          publication,
        },
      },
    });
    return undefined;
  }
};

const isSamePublication = (a: PublicationOfVideo, b: PublicationOfVideo) =>
  (a.pub ?? '') === (b.pub ?? '') &&
  (a.issue ?? 0).toString() === (b.issue ?? 0).toString() &&
  (a.track ?? 0) === (b.track ?? 0) &&
  (!!a.pub || a.docid === b.docid);

const findSavedVersions = (
  publication: PublicationOfVideo,
  lang: JwLangCode,
  localLang: JwLangCode,
) =>
  withVersionInUse(
    Object.values(useJwStore().mediaVersions).find(
      (saved) =>
        saved?.versions.publication &&
        saved.versions.standard.lang === lang &&
        saved.versions.local.lang === localLang &&
        isSamePublication(saved.versions.publication, publication),
    ),
  );

/**
 * The versions of a publication's video (see findVersionsOfVideo), as last
 * found when the website can't be reached.
 * @param publication What it's fetched as
 * @returns The versions, or undefined when there's only one
 */
export const findVersionsOfPublication = async (
  publication: PublicationOfVideo,
): Promise<MediaVersions | undefined> => {
  await loadSystemRegion();
  const { currentSettings, online } = useCurrentStateStore();
  const lang = currentSettings?.lang;
  const localLang = getPreferredVariant()?.langcode;
  if (!lang || !localLang) return undefined;

  const response = await fetchMediaItems(
    { ...publication, langwritten: lang },
    useJwStore().urlVariables.mediator,
    online,
  );
  const video = response?.media?.[0];
  return video
    ? findVersionsOfVideo(video, publication)
    : findSavedVersions(publication, lang, localLang);
};

/**
 * Whether a publication's start, end and clips fit the version in use: they
 * were made for the media language's, so only for the same film.
 * @param versions The video's versions, if it has two
 * @returns Whether they do
 */
export const fitsPublicationTimes = (versions: MediaVersions | undefined) =>
  !versions || versions.sameFilm || versions.using === 'standard';

/**
 * Remembers the version picked by hand, for every time the video comes up.
 * @param versions The video's versions
 * @param using The one picked
 */
export const rememberMediaVersion = (
  versions: MediaVersions,
  using: MediaVersionKind,
) => {
  const { key, local, publication, sameFilm, standard } = versions;
  const { mediaVersions } = useJwStore();
  const savedId = getSavedId(key, standard.lang, local.lang);
  const saved = mediaVersions[savedId];
  mediaVersions[savedId] = {
    chosen: using,
    versions: saved?.versions ?? {
      key,
      local,
      publication,
      sameFilm,
      standard,
    },
  };
};

/**
 * Whether someone picked the version of a video to use, rather than M³.
 * @param versions The video's versions
 * @returns Whether it was picked by hand
 */
export const isVersionChosen = ({ key, local, standard }: MediaVersions) =>
  !!useJwStore().mediaVersions[getSavedId(key, standard.lang, local.lang)]
    ?.chosen;
