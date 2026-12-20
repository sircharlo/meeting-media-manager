import type {
  Asset,
  DownloadedFile,
  FileDownloader,
  FileItem,
  JwMediaInfo,
  MediaVersions,
  MultimediaItem,
  PublicationFetcher,
  Release,
  SettingsValues,
} from 'src/types';

import { Buffer } from 'buffer'; // NOSONAR: this is not nodejs Buffer, it's the browser one
import { Platform } from 'quasar';
import { FULL_HD } from 'src/constants/media';
import { errorCatcher } from 'src/helpers/error-catcher';
import { noticeUnopenableMedia } from 'src/helpers/unopenable-media';
import {
  getFilesystemErrorCode,
  isUndescribedReadError,
} from 'src/shared/filesystem-errors';
import { log } from 'src/shared/vanilla';
import { fetchJson } from 'src/utils/api';
import { getCachedUserDataPath, getPublicationDirectory } from 'src/utils/fs';
import {
  isAudio,
  isImage,
  isUnopenableMediaError,
  isVideo,
  MediaElementTimeoutError,
  withMediaElementTimeout,
} from 'src/utils/media';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';

// Node's `process.platform` doesn't exist in the renderer - map Quasar's
// Electron-provided OS detection to the same values so renderer code can
// call the shared filesystem-error helpers in src/shared/filesystem-errors.
export const getRendererPlatform = (): NodeJS.Platform => {
  if (Platform.is.win) return 'win32';
  if (Platform.is.mac) return 'darwin';
  return 'linux';
};

let downloadFileIfNeededProvider:
  ((options: FileDownloader) => Promise<DownloadedFile>) | null = null;
let getJwMediaInfoProvider:
  ((publication: PublicationFetcher) => Promise<JwMediaInfo>) | null = null;

/**
 * Registers media providers to avoid circular dependencies.
 */
export const registerMediaProviders = (providers: {
  downloadFileIfNeeded: (options: FileDownloader) => Promise<DownloadedFile>;
  getJwMediaInfo: (publication: PublicationFetcher) => Promise<JwMediaInfo>;
}) => {
  downloadFileIfNeededProvider = providers.downloadFileIfNeeded;
  getJwMediaInfoProvider = providers.getJwMediaInfo;
};

const downloadFileIfNeeded = (options: FileDownloader) => {
  if (!downloadFileIfNeededProvider) {
    throw new Error('downloadFileIfNeededProvider not registered');
  }
  return downloadFileIfNeededProvider(options);
};

const getJwMediaInfo = (publication: PublicationFetcher) => {
  if (!getJwMediaInfoProvider) {
    throw new Error('getJwMediaInfoProvider not registered');
  }
  return getJwMediaInfoProvider(publication);
};

const {
  basename,
  changeExt,
  dirname,
  downloadFile,
  extname,
  fileUrlToPath,
  fs,
  getBundledFfmpegPath,
  join,
  parseMediaFile,
  pathToFileURL,
  readdir,
  resolve,
  setExecutable,
  unwatchFolders,
  unzip,
  watchFolder,
} = globalThis.electronApi;
const { pathExists, stat, writeFile } = fs;

const THUMBNAIL_WRITE_RETRY_COUNT = 3;
const THUMBNAIL_WRITE_RETRY_DELAY_MS = 250;
const THUMBNAIL_WRITE_RETRYABLE_CODES = new Set(['EBUSY', 'EPERM']);

const delay = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

/**
 * Writes a freshly-captured video-frame thumbnail next to its source video,
 * retrying a few times on EBUSY/EPERM. On Windows those codes commonly show
 * up as a transient lock on a file that just landed in the folder (AV
 * real-time scan, search indexer, ...) rather than a real permission
 * problem - a short retry gives that lock a chance to clear before we give
 * up and report it.
 */
const writeThumbnailFile = async (thumbnailPath: string, imageData: Buffer) => {
  let lastError: unknown;

  for (let attempt = 0; attempt <= THUMBNAIL_WRITE_RETRY_COUNT; attempt++) {
    try {
      await writeFile(thumbnailPath, imageData); // NOSONAR: sequential - retry loop
      return;
    } catch (error) {
      lastError = error;
      const code = getFilesystemErrorCode(error);
      if (
        attempt === THUMBNAIL_WRITE_RETRY_COUNT ||
        !THUMBNAIL_WRITE_RETRYABLE_CODES.has(code ?? '')
      ) {
        throw error;
      }
      await delay(THUMBNAIL_WRITE_RETRY_DELAY_MS * (attempt + 1)); // NOSONAR: sequential - retry loop
    }
  }

  throw lastError;
};

const withCacheBust = (url: string, forceRefresh?: boolean) => {
  if (!url || !forceRefresh) return url;
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}timestamp=${Date.now()}`;
};

const getThumbnailFromMetadata = async (
  mediaPath: string,
  // The video-thumbnail path calls this as a first attempt and falls back
  // to grabbing a frame from the <video> element, so a failure here isn't
  // yet a real problem worth reporting - only report when this is the only
  // attempt being made (e.g. for audio files, which have no such fallback).
  report = true,
) => {
  try {
    mediaPath = fileUrlToPath(mediaPath);
    if (!mediaPath || !(await pathExists(mediaPath))) return '';
    const metadata = await parseMediaFile(mediaPath);
    const thumbnailData = metadata?.common?.picture?.[0]?.data || null;
    const thumbnailFormat = metadata?.common?.picture?.[0]?.format ?? null;
    if (thumbnailData?.length && thumbnailFormat) {
      try {
        const parentDir = dirname(mediaPath);

        const currentState = useCurrentStateStore();
        const watcherEnabled =
          currentState.currentSettings?.enableFolderWatcher ?? false;
        const watchDir = currentState.currentSettings?.folderToWatch
          ? resolve(currentState.currentSettings?.folderToWatch)
          : null;
        if (!watcherEnabled || !watchDir || !parentDir.startsWith(watchDir)) {
          const thumbnailPath = join(
            dirname(mediaPath),
            `${basename(mediaPath, extname(mediaPath))}.${thumbnailFormat.split('/')[1]}`,
          );
          await writeFile(thumbnailPath, thumbnailData);
          return pathToFileURL(thumbnailPath);
        }
      } catch (error) {
        errorCatcher(error);
      }
      return URL.createObjectURL(
        new Blob([new Uint8Array(thumbnailData)], {
          type: thumbnailFormat,
        }),
      );
    } else {
      return '';
    }
  } catch (error) {
    if (report && !mediaPath?.toLowerCase().endsWith('.mov')) {
      errorCatcher(error, {
        contexts: { fn: { mediaPath, name: 'getThumbnailFromMetadata' } },
      });
    }
    return '';
  }
};

const waitOnce = (emitter: HTMLVideoElement, event: string): Promise<void> => {
  return new Promise((resolve) => {
    emitter.addEventListener(event, () => resolve(), {
      once: true,
      passive: true,
    });
  });
};

// Loads the video and seeks to the frame used as its thumbnail.
const seekToThumbnailFrame = async (
  videoRef: HTMLVideoElement,
  errorPromise: Promise<never>,
) => {
  await Promise.race([waitOnce(videoRef, 'loadeddata'), errorPromise]);
  videoRef.currentTime = 5; // Seek to 5 seconds to get the thumbnail
  await Promise.race([waitOnce(videoRef, 'seeked'), errorPromise]);
};

const captureVideoFrame = (
  videoRef: HTMLVideoElement,
): { blobUrl: string; imageData: Buffer } => {
  const canvas = document.createElement('canvas');
  canvas.width = FULL_HD.width;
  canvas.height = FULL_HD.height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    throw new Error('Failed to get canvas context');
  }

  ctx.drawImage(videoRef, 0, 0, canvas.width, canvas.height);
  const imageUrl = canvas.toDataURL('image/jpeg');
  const imageData = Buffer.from(imageUrl.split(',')[1] ?? '', 'base64');
  const blobUrl = URL.createObjectURL(
    new Blob([imageData], { type: 'image/jpeg' }),
  );

  canvas.remove();
  return { blobUrl, imageData };
};

const getThumbnailFromVideoPath = async (
  videoPath: string,
  thumbnailPath: string,
): Promise<string> => {
  if (!videoPath) {
    throw new Error('Invalid video path');
  }

  const currentState = useCurrentStateStore();
  const watcherEnabled =
    currentState.currentSettings?.enableFolderWatcher ?? false;
  const watchDir = currentState.currentSettings?.folderToWatch
    ? resolve(currentState.currentSettings?.folderToWatch)
    : null;

  const videoFileUrl = videoPath;
  videoPath = fileUrlToPath(videoPath);
  thumbnailPath = fileUrlToPath(thumbnailPath);

  if (!(await pathExists(videoPath))) {
    throw new Error(`Video file does not exist: ${videoPath}`);
  }

  const url = await getThumbnailFromMetadata(videoFileUrl, false);
  if (url) {
    return url;
  }

  const videoRef = document.createElement('video');
  videoRef.src = pathToFileURL(videoPath);
  videoRef.load();

  try {
    const errorPromise = new Promise<never>((_, reject) => {
      videoRef.addEventListener(
        'error',
        (e) => {
          reject(
            new Error(
              // A media element's 'error' event is a bare Event: Chromium's
              // reason is on the element's own MediaError.
              videoRef.error?.message ||
                e.message ||
                e.error?.message ||
                'Unknown VideoRef Error',
              // Only attach a cause when it's an actual MediaError; the raw
              // DOM event itself carries no useful message or stack trace.
              e.error ? { cause: e.error } : undefined,
            ),
          );
        },
        { once: true, passive: true },
      );
    });

    await withMediaElementTimeout(
      seekToThumbnailFrame(videoRef, errorPromise),
      videoRef,
      videoPath,
    );

    const { blobUrl, imageData } = captureVideoFrame(videoRef);

    if (
      !watcherEnabled ||
      !watchDir ||
      !dirname(thumbnailPath).startsWith(watchDir)
    ) {
      await writeThumbnailFile(thumbnailPath, imageData);
      return thumbnailPath;
    } else {
      return blobUrl;
    }
  } finally {
    videoRef.remove();
  }
};

/**
 * Says why a file's thumbnail couldn't be made, to whoever can do something
 * about it: Sentry for M³'s own failures, the user for a file that can't be
 * opened, nobody for one that never loads.
 */
const reportThumbnailFailure = (
  error: unknown,
  filepath: string | undefined,
  forceRefresh: boolean | undefined,
) => {
  if (error instanceof Event) return;
  // Environmental (a video that never loads), not a bug: no report.
  if (error instanceof MediaElementTimeoutError) {
    log(error.message, 'mediaProcessing', 'warn');
    return;
  }
  // The file's problem, not M³'s: the user is told instead (MMM-V2-3CF).
  if (filepath && error instanceof Error && isUnopenableMediaError(error)) {
    noticeUnopenableMedia(filepath, error.message);
    return;
  }
  // A thumbnail's own read can fail the same way a duration's does
  // (MMM-V2-3PP): the OS gave no reason (a cloud placeholder that won't come
  // down, a file something on the computer refuses), so the file is named
  // as one that can't be opened rather than reported as a bug in M³.
  if (filepath && isUndescribedReadError(error)) {
    noticeUnopenableMedia(
      filepath,
      error instanceof Error ? error.message : undefined,
    );
    return;
  }
  errorCatcher(error, {
    contexts: {
      fn: {
        filepath,
        forceRefresh,
        name: 'getThumbnailUrl',
        type: typeof error,
      },
    },
  });
};

export const getThumbnailUrl = async (
  filepath?: string,
  forceRefresh?: boolean,
) => {
  try {
    if (!filepath) return '';
    filepath = fileUrlToPath(filepath);
    if (!filepath || !(await pathExists(filepath))) return '';
    let thumbnailUrl = '';
    if (isImage(filepath)) {
      thumbnailUrl = pathToFileURL(filepath);
    } else if (isAudio(filepath)) {
      thumbnailUrl = await getThumbnailFromMetadata(filepath);
    } else if (isVideo(filepath)) {
      // changeExt only touches the extension; splitting on the first '.'
      // anywhere in the path turned C:/Users/first.last/... into
      // C:/Users/first.jpg (MMM-V2-3G1).
      const thumbnailPath = changeExt(filepath, '.jpg');
      if (await pathExists(thumbnailPath)) {
        thumbnailUrl = pathToFileURL(thumbnailPath);
      } else {
        thumbnailUrl = await getThumbnailFromVideoPath(filepath, thumbnailPath);
      }
    }
    return withCacheBust(thumbnailUrl, forceRefresh);
  } catch (error) {
    reportThumbnailFailure(error, filepath, forceRefresh);
    return '';
  }
};

// The subtitles of a local version are its own ones, unless other subtitles
// were chosen. Without any, those of the same film in the media language do.
const getSubtitleLanguages = (
  { lang, langSubtitles }: Pick<SettingsValues, 'lang' | 'langSubtitles'>,
  versions: MediaVersions | undefined,
) => {
  const language = langSubtitles ?? lang;
  return versions?.using === 'local' && language === versions.standard.lang
    ? [versions.local.lang, language]
    : [language];
};

const getSubtitlesUrlInLanguage = async (
  publication: PublicationFetcher,
  comparisonDuration: number,
  versions: MediaVersions | undefined,
) => {
  const { duration, subtitles } = await getJwMediaInfo(publication);
  if (!subtitles) return '';
  if (duration && Math.abs(duration - comparisonDuration) > 10) {
    // Subtitles of another film than the local version
    if (versions?.using === 'local') return '';
    errorCatcher(new Error('Duration mismatch'), {
      contexts: {
        fn: { comparisonDuration, duration, publication, subtitles },
      },
    });
  }

  const subtitlesFilename = basename(subtitles);
  const subDirectory = await getPublicationDirectory(publication);
  await downloadFileIfNeeded({
    dir: subDirectory,
    filename: subtitlesFilename,
    // Subtitles should not be a high priority download due to their small size
    lowPriority: true,
    url: subtitles,
  });
  const subtitlesPath = join(subDirectory, subtitlesFilename);
  return (await pathExists(subtitlesPath)) ? pathToFileURL(subtitlesPath) : '';
};

/**
 * Downloads the subtitles of a publication's video, if they're turned on.
 * @param publication What the video is fetched as
 * @param comparisonDuration How long the video runs, in seconds
 * @param versions The video's versions, if it has two
 * @returns The URL of the subtitles file, or '' without subtitles
 */
export const getSubtitlesUrlOfPublication = async (
  publication: Omit<PublicationFetcher, 'langwritten'>,
  comparisonDuration: number,
  versions?: MediaVersions,
) => {
  try {
    const { currentSettings } = useCurrentStateStore();
    if (!currentSettings?.enableSubtitles) return '';
    if (!publication.pub || !publication.track) return '';
    for (const langwritten of getSubtitleLanguages(currentSettings, versions)) {
      const subtitlesUrl = await getSubtitlesUrlInLanguage(
        // NOSONAR: sequential - stops at the first subtitles
        {
          fileformat: 'MP4',
          issue: publication.issue,
          langwritten,
          pub: publication.pub,
          track: publication.track,
        },
        comparisonDuration,
        versions,
      );
      if (subtitlesUrl) return subtitlesUrl;
    }
    return '';
  } catch (error) {
    errorCatcher(error);
    return '';
  }
};

export const getSubtitlesUrl = async (
  multimediaItem: MultimediaItem,
  comparisonDuration: number,
) =>
  isVideo(multimediaItem.FilePath)
    ? getSubtitlesUrlOfPublication(
        {
          issue: multimediaItem.IssueTagNumber,
          pub: multimediaItem.KeySymbol,
          track: multimediaItem.Track ?? undefined,
        },
        comparisonDuration,
        multimediaItem.Versions,
      )
    : '';

export const watchExternalFolder = async (folder?: string) => {
  try {
    const jwStore = useJwStore();
    const currentState = useCurrentStateStore();
    if (!currentState.currentCongregation) return;
    jwStore.lookupPeriod[currentState.currentCongregation]?.forEach((day) => {
      if (day.mediaSections) {
        day.mediaSections.forEach((section) => {
          if (!section.items) return;
          for (let i = section.items.length - 1; i >= 0; i--) {
            if (section.items[i]?.source === 'watched') {
              section.items.splice(i, 1);
            }
          }
        });
      }
    });
    await unwatchFolders();
    if (folder) await watchFolder(folder);
  } catch (error) {
    errorCatcher(error);
  }
};

/**
 * Sets up FFmpeg.
 *
 * Uses the FFmpeg that ships with M³, or else (in development, or a build
 * made without it) downloads and extracts the latest version if needed, and
 * stores the path to the executable in the current state store.
 *
 * @returns The path to the FFmpeg executable, or an empty string if the setup failed.
 */
// Thrown by fetchLatestRelease once the failure has already been reported
// (or deliberately not reported), so setupFFmpeg doesn't report it again.
class FfmpegReleaseUnavailableError extends Error {
  constructor() {
    super('Could not determine FFmpeg version.');
    this.name = 'FfmpegReleaseUnavailableError';
  }
}

// Concurrent exports each call setupFFmpeg; share one in-flight setup so a
// single failure isn't fetched (and reported) once per caller.
let ffmpegSetupInFlight: null | Promise<string> = null;

export const setupFFmpeg = async (): Promise<string> => {
  const currentState = useCurrentStateStore();
  if (currentState.ffmpegPath) return currentState.ffmpegPath;

  ffmpegSetupInFlight ??= runFFmpegSetup().finally(() => {
    ffmpegSetupInFlight = null;
  });
  return ffmpegSetupInFlight;
};

const runFFmpegSetup = async (): Promise<string> => {
  const currentState = useCurrentStateStore();
  try {
    if (currentState.ffmpegPath) return currentState.ffmpegPath;

    const bundledPath = await getBundledFfmpegPath();
    if (bundledPath) {
      currentState.ffmpegPath = bundledPath;
      void removeDownloadedFFmpeg();
      return bundledPath;
    }

    const ffmpegReleases = await fetchLatestRelease();
    const target =
      Platform.is.platform === 'mac' ? 'macos' : Platform.is.platform;
    const version = getValidVersion(ffmpegReleases, target);

    const ffmpegDir = await getFFmpegDirectory();
    const ffmpegZipPath = join(ffmpegDir, version.name);

    let ffmpegPath: string;
    if (await validateExistingFile(ffmpegZipPath, version.size, ffmpegDir)) {
      ffmpegPath = currentState.ffmpegPath;
    } else {
      const resolvedFfmpegDir = await downloadFfmpeg(
        version.browser_download_url,
        ffmpegDir,
      );
      ffmpegPath = await unzipAndFindFFmpeg(
        join(resolvedFfmpegDir, version.name),
        resolvedFfmpegDir,
      );
    }

    // Unzipping does not carry permissions across, so the binary arrives without
    // its executable bit and cannot be spawned on macOS or Linux. Both branches
    // above funnel through here, including the one that reuses an
    // already-downloaded copy, so an install left broken by an earlier version
    // repairs itself on the next run rather than needing a fresh download.
    if (!(await setExecutable(ffmpegPath))) {
      // Leaving the path in the store would have the early return above hand out
      // an unusable binary for the rest of the session.
      currentState.ffmpegPath = '';
      return '';
    }

    currentState.ffmpegPath = ffmpegPath;
    return ffmpegPath;
  } catch (e: unknown) {
    // Being offline is already known and already the reason the FFmpeg
    // fetch below failed - reporting it here too would just be a second
    // (or third, once convertIfNeeded's own catch is counted) Sentry entry
    // for the same non-actionable condition.
    if (e instanceof FfmpegReleaseUnavailableError) {
      log('FFmpeg release info unavailable', 'mediaProcessing', 'warn', e);
    } else if (currentState.online) {
      errorCatcher(e, { contexts: { fn: { name: 'setupFFmpeg' } } });
    }
    return '';
  }
};

/**
 * Deletes the FFmpeg that an earlier version downloaded (its zip is kept
 * too: about 180 MB on Windows), once the one that ships with M³ is used
 * instead.
 */
const removeDownloadedFFmpeg = async () => {
  try {
    const ffmpegDir = await getFFmpegDirectory();
    if (await pathExists(ffmpegDir)) await fs.remove(ffmpegDir);
  } catch (error) {
    log('Downloaded FFmpeg not removed', 'mediaProcessing', 'warn', error);
  }
};

// Download FFmpeg. Returns the directory it was actually saved to, which may
// be a temp fallback if `dir` turned out to be unusable.
async function downloadFfmpeg(url: string, dir: string): Promise<string> {
  // FFmpeg is a large file, so we don't want to download it as a high priority
  const downloadResult = await downloadFile(url, dir, undefined, true);

  await new Promise<void>((resolve, reject) => {
    const interval = setInterval(() => {
      if (downloadResult) {
        const progress =
          useCurrentStateStore().downloadProgress[downloadResult.key];
        if (progress?.complete) {
          clearInterval(interval);
          resolve();
        }
      } else {
        clearInterval(interval);
        reject(new Error('Download failed'));
      }
    }, 500);
  });

  return downloadResult?.saveDir ?? dir;
}

// Fetch the latest FFmpeg release
async function fetchLatestRelease(): Promise<Release> {
  const currentState = useCurrentStateStore();
  const ffmpegReleases = await fetchJson<Release>(
    'https://api.github.com/repos/ffbinaries/ffbinaries-prebuilt/releases/latest',
    undefined,
    currentState.online,
  );
  // null means the request itself failed: fetchJson already reports real
  // HTTP errors, and a network-level failure (offline, GitHub unreachable
  // from the user's network - MMM-V2-3GS/3JC) isn't a bug.
  if (!ffmpegReleases) throw new FfmpegReleaseUnavailableError();
  if (!ffmpegReleases.assets?.length) {
    // A response with no assets is unexpected - report that one, once.
    errorCatcher('No FFmpeg releases found', {
      contexts: { fn: { ffmpegReleases, name: 'fetchLatestRelease' } },
    });
    throw new FfmpegReleaseUnavailableError();
  }
  return ffmpegReleases;
}

// Get the FFmpeg directory path
async function getFFmpegDirectory(): Promise<string> {
  const dataPath = await getCachedUserDataPath();
  const ffmpegDir = join(dataPath, 'ffmpeg');
  return ffmpegDir;
}

// Get a valid FFmpeg version for the target platform
function getValidVersion(releases: Release, target: string): Asset {
  const versions = releases.assets.filter(
    (a) => a.name.includes(`${target}-64`) && a.name.includes('ffmpeg'),
  );
  if (!versions.length || !versions[0]) {
    throw new Error(`Could not find valid FFmpeg versions for ${target}`);
  }
  return versions[0];
}

// Unzip FFmpeg and find executable
async function unzipAndFindFFmpeg(
  zipPath: string,
  dir: string,
): Promise<string> {
  const ffmpegPaths = await unzip(zipPath, dir);
  if (!ffmpegPaths?.length) {
    throw new Error('Could not unzip FFmpeg.');
  }
  const ffmpegFile = ffmpegPaths.find((f) => f.path.includes('ffmpeg'));
  if (!ffmpegFile) {
    throw new Error('Could not find FFmpeg.');
  }
  return join(dir, ffmpegFile.path);
}

// Validate if an existing file is usable
async function validateExistingFile(
  zipPath: string,
  size: number,
  dir: string,
): Promise<boolean> {
  if (await pathExists(zipPath)) {
    const zipStat = await stat(zipPath);
    if (zipStat.size === size) {
      const dirListing = await readdir(dir);
      const exeFile: FileItem = dirListing.find(
        (f) => f.name !== basename(zipPath),
      );
      if (exeFile) {
        const exePath = join(dir, exeFile.name);
        useCurrentStateStore().ffmpegPath = exePath;
        return true;
      }
    }
  }
  return false;
}
