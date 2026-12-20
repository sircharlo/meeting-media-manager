import type { MediaItem, MediaVersion, MediaVersionKind } from 'src/types';

import { LONG_MEDIA_DURATION } from 'src/constants/jw';
import { getSubtitlesUrlOfPublication } from 'src/helpers/fs';
import { downloadFileIfNeeded } from 'src/helpers/jw-media';
import { rememberMediaVersion } from 'src/helpers/media-versions';
import { getPublicationDirectory, isFileUrl } from 'src/utils/fs';
import { useCurrentStateStore } from 'stores/current-state';

const getVersionDirectory = async (media: MediaItem, version: MediaVersion) => {
  const { dirname, fileUrlToPath } = globalThis.electronApi;
  const publication = media.versions?.publication;
  if (publication) {
    return getPublicationDirectory({
      ...publication,
      langwritten: version.lang,
    });
  }
  // A video added by hand is in its day's folder, whatever its language
  return isFileUrl(media.fileUrl)
    ? dirname(fileUrlToPath(media.fileUrl))
    : useCurrentStateStore().getDatedAdditionalMediaDirectory();
};

/**
 * Switches a video to its other version, and downloads it if needed. It can
 * be played meanwhile, from the website.
 * @param media The video's item
 * @param using The version to use
 * @returns What changes in the item, or undefined when there's nothing to do
 */
export const switchMediaVersion = async (
  media: MediaItem,
  using: MediaVersionKind,
): Promise<Partial<MediaItem> | undefined> => {
  const { versions } = media;
  if (!versions || versions.using === using) return undefined;
  const { basename, join, pathToFileURL } = globalThis.electronApi;
  const previous = versions[versions.using];
  const version = versions[using];
  rememberMediaVersion(versions, using);

  const directory = await getVersionDirectory(media, version);
  // A long video of the meeting's is only ever played from the website
  const streamOnly =
    !isFileUrl(media.fileUrl) && version.duration > LONG_MEDIA_DURATION;
  if (!streamOnly) {
    void downloadFileIfNeeded({
      dir: directory,
      lowPriority: false,
      meetingDate: useCurrentStateStore().selectedDate || undefined, // NOSONAR: '' means not set
      size: version.filesize,
      url: version.url,
    });
  }

  const current = {
    customDuration: media.customDuration,
    markers: media.markers,
  };
  const times = versions.sameFilm
    ? current
    : { customDuration: undefined, markers: undefined, ...versions.setAside };
  const switched = {
    ...versions,
    setAside: versions.sameFilm ? undefined : current,
    using,
  };

  return {
    ...times,
    duration: version.duration,
    filesize: version.filesize,
    fileUrl: streamOnly
      ? media.fileUrl
      : pathToFileURL(join(directory, basename(version.url))),
    streamUrl: version.url,
    subtitlesUrl: versions.publication
      ? await getSubtitlesUrlOfPublication(
          versions.publication,
          version.duration,
          switched,
        )
      : media.subtitlesUrl,
    thumbnailStreamUrl: version.thumbnailUrl ?? media.thumbnailStreamUrl,
    thumbnailUrl: version.thumbnailUrl ?? media.thumbnailUrl,
    // A title typed by the operator stays
    title: media.title === previous.title ? version.title : media.title,
    versions: switched,
  };
};
