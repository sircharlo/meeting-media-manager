import type {
  DateInfo,
  DocumentItem,
  DownloadedFile,
  FileDownloader,
  FileItem,
  JwLangCode,
  JwLangSymbol,
  JwMepsLanguage,
  JwPlaylistItem,
  MediaItem,
  MediaItemsMediatorFile,
  MediaLink,
  MediaSectionIdentifier,
  MediaVersions,
  MeetingProgram,
  MultimediaExtractItem,
  MultimediaItem,
  PathProbe,
  PathProbeStage,
  PlaylistTagItem,
  Publication,
  PublicationFetcher,
  PublicationFiles,
  RemoteJwpubIndex,
  RemoteJwpubSource,
  SettingsValues,
  SongItem,
} from 'src/types';

import { queues } from 'boot/globals';
import { i18n } from 'boot/i18n';
import { DOWNLOAD_ROW_AUTO_COLLAPSE_MS } from 'src/constants/general';
import {
  FEB_2023,
  FOOTNOTE_TARGET_PARAGRAPH,
  LAST_SONG_ORDINAL,
  LONG_MEDIA_DURATION,
  MAX_SONGS,
} from 'src/constants/jw';
import { JPG_EXTENSIONS } from 'src/constants/media';
import mepslangs from 'src/constants/mepslangs';
import {
  isClearingCache,
  waitForCacheClear,
} from 'src/helpers/cache-clear-lock';
import {
  isCoWeek,
  isMwMeetingDay,
  isReplacedByMemorial,
  isWeMeetingDay,
  updateLookupPeriod,
} from 'src/helpers/date';
import { applyDayExtra, type DayForExtras } from 'src/helpers/day-extras';
import { errorCatcher } from 'src/helpers/error-catcher';
import { exportAllDays } from 'src/helpers/export-media';
import {
  getRendererPlatform,
  getSubtitlesUrl,
  getThumbnailUrl,
  registerMediaProviders,
} from 'src/helpers/fs';
import { getPreferredVariant } from 'src/helpers/language-variants';
import { findWatchedConversion } from 'src/helpers/media-conversion';
import { MEDIA_LIST_RESTORED_EVENT } from 'src/helpers/media-undo';
import {
  findVersionsOfPublication,
  fitsPublicationTimes,
} from 'src/helpers/media-versions';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { LAST_USED_FILENAME, updateLastUsedDate } from 'src/helpers/usage';
import {
  getDatedFolderDate,
  getDatedFolderName,
} from 'src/shared/dated-folders';
import {
  getCloudStorageProvider,
  getFilesystemErrorCode,
  isCloudStoragePath,
  isExpectedNetworkPathAccessError,
  isIncompleteZipError,
  isPhoneStoragePath,
  isPossiblyNetworkFolderPath,
} from 'src/shared/filesystem-errors';
import { NETWORK_ERROR_CODES } from 'src/shared/network-errors';
import { log, sanitizeFilename, uuid } from 'src/shared/vanilla';
import {
  clearFetchCache,
  fetchMediaItems,
  fetchPubMediaLinks,
  fetchRaw,
} from 'src/utils/api';
import { convertImageIfNeeded } from 'src/utils/converters';
import {
  dateFromString,
  datesAreSame,
  formatDate,
  getDateDiff,
  getSpecificWeekday,
  isInPast,
  subtractFromDate,
} from 'src/utils/date';
import {
  getPublicationDirectory,
  getTempPath,
  invalidateCustomCachePath,
  trimFilepathAsNeeded,
} from 'src/utils/fs';
import { sanitizeId } from 'src/utils/general';
import { findBestResolution, getPubId, isMediaLink } from 'src/utils/jw';
import { getBestImageUrl } from 'src/utils/jw-images';
import { getJwPlaylistItemTrim } from 'src/utils/jw-playlist';
import {
  getMetadataFromMediaPath,
  isAudio,
  isImage,
  isJwPlaylist,
  isJwpub,
  isLikelyFile,
  isSong,
  isVideo,
} from 'src/utils/media';
import { createQueue, createSharedLock } from 'src/utils/queue';
import {
  addFullFilePathToMultimediaItem,
  dedupeLinkedMultimedia,
  findDb,
  getBibleReadingOrdinal,
  getDocumentExtractItems,
  getDocumentMultimediaItems,
  getMediaVideoMarkers,
  getMepsLanguagesByMediaItem,
  getPublicationInfoFromDb,
  type MepsLanguageByMediaItem,
  readDocumentMultimediaItems,
  registerSqliteProviders,
  tableExists,
} from 'src/utils/sqlite';
import { timeToSeconds } from 'src/utils/time';
import { useCurrentStateStore } from 'stores/current-state';
import { isDemoModeActive } from 'stores/demo-mode';
import {
  replaceMissingMediaByPubMediaId,
  shouldUpdateList,
  useJwStore,
} from 'stores/jw';

import {
  createMeetingSections,
  findMediaSection,
  getExportedFilenamePlacement,
  getWatchedMediaSectionInfo,
} from './media-sections';
import {
  applyPendingMeetingFolderMoves,
  removeUnusedMovedMeetingFolders,
} from './meeting-folders';
import {
  EPUB_STYLES,
  getEpubPage,
  getProgramLanguages,
  parseArticleColor,
  parseMidweekParts,
} from './meeting-program';
import { repeatMediaInParts } from './part-repeats';

const {
  basename,
  changeExt,
  closeSqliteConnection,
  closeSqliteConnections,
  countFailedSqliteReads,
  dirname,
  downloadFile,
  executeQuery,
  extname,
  extractFromRemoteJwpub,
  extractNestedZipEntry,
  fileUrlToPath,
  fs,
  getZipEntries,
  inspectPath,
  isSqliteDbCorrupt,
  isUsablePath,
  join,
  pathToFileURL,
  readdir,
  setElectronUrlVariables,
  unzip,
} = globalThis.electronApi;
const { copy, ensureDir, pathExists, readFile, remove, rename, stat } = fs;

const backgroundMusicLibraryCache = new Map<string, Promise<SongItem[]>>();
const publicationMediaLinksCache = new Map<string, Promise<MediaLink[]>>();

const mediaItemIsDynamic = (item?: MediaItem): boolean => {
  if (!item) return false;
  if (item.source === 'dynamic') return true;
  return item.children?.some((child) => mediaItemIsDynamic(child)) ?? false;
};

export const ensureWatchedMeetingDayFolders = async () => {
  // Tracked outside the try block so the catch below can both report which
  // folder failed and check whether the failure is expected flakiness on a
  // network/cloud-sync drive (e.g. a virtual drive letter briefly
  // unmounted).
  let watchFolder: string | undefined;

  try {
    const currentStateStore = useCurrentStateStore();
    const { currentCongregation, currentSettings } = currentStateStore;
    watchFolder = currentSettings?.folderToWatch;
    if (
      !currentCongregation ||
      !currentSettings?.enableFolderWatcher ||
      !watchFolder
    ) {
      return;
    }

    // Guards against malformed values a native folder picker can hand back
    // in rare cases (e.g. a bare UNC-prefix stub like '\\?' when browsing
    // "Network" without fully selecting a share) rather than attempting
    // mkdir against a path that was never a real directory to begin with.
    if (!(await isUsablePath(watchFolder))) return;

    // First, so that a meeting whose date changed keeps its folder instead of
    // getting a new one.
    await applyPendingMeetingFolderMoves();

    const jwStore = useJwStore();
    const days = jwStore.lookupPeriod[currentCongregation] ?? [];
    const meetingDays = days.filter((day) => {
      if (!day.date || !currentStateStore.getMeetingType(day.date)) {
        return false;
      }

      return Object.values(day.mediaSections ?? {}).some((section) =>
        section.items?.some((item) => mediaItemIsDynamic(item)),
      );
    });
    if (!meetingDays.length) return;

    // A date that already has a folder keeps it, whatever comes after its
    // date: one made before the weekday was added, by M³ in another
    // language, or renamed by hand.
    const datesWithFolder = new Set(
      (await readdir(watchFolder))
        .filter((entry) => entry.isDirectory)
        .map((entry) => getDatedFolderDate(entry.name)),
    );
    const weekdays = i18n.global.t('days-long').split('_');
    const newFolderDates = new Set(
      meetingDays
        .map(({ date }) => formatDate(date, 'YYYY-MM-DD'))
        .filter((folderDate) => !datesWithFolder.has(folderDate)),
    );

    for (const folderDate of newFolderDates) {
      const folderName = getDatedFolderName(folderDate, weekdays);
      await ensureDir(join(watchFolder, folderName)); // NOSONAR: sequential - avoid flooding the network drive
    }
    await removeUnusedMovedMeetingFolders();
  } catch (error) {
    if (
      watchFolder &&
      isExpectedNetworkPathAccessError(
        error,
        watchFolder,
        getRendererPlatform(),
      )
    ) {
      return;
    }

    errorCatcher(error, {
      contexts: {
        fn: {
          name: 'ensureWatchedMeetingDayFolders',
          watchFolder,
        },
      },
    });
  }
};

const getBackgroundMusicLibraryCacheKey = (publication: PublicationFetcher) =>
  [
    publication.langwritten,
    publication.pub,
    publication.fileformat,
    publication.maxTrack,
    useCurrentStateStore().currentSettings?.maxRes,
  ].join(':');

const getBestPublicationMediaLinks = (
  mediaLinks: MediaLink[],
  publication: PublicationFetcher,
) => {
  const currentStateStore = useCurrentStateStore();
  const filteredMediaItemLinks: MediaLink[] = [];

  for (const mediaItemLink of mediaLinks) {
    const currentTrack = mediaItemLink.track;
    if (!filteredMediaItemLinks.some((m) => m.track === currentTrack)) {
      const bestItem = findBestResolution(
        mediaLinks.filter((m) => m.track === currentTrack),
        currentStateStore.currentSettings?.maxRes,
      );
      if (isMediaLink(bestItem)) filteredMediaItemLinks.push(bestItem);
    }
  }

  return filteredMediaItemLinks.filter((mediaLink) =>
    extname(mediaLink?.file?.url)?.includes(
      publication?.fileformat?.toLowerCase() ?? '',
    ),
  );
};

// Falls back to whatever this songbook's picker list last had cached
// (persisted in jw-store, survives restarts) when the live media-links
// fetch fails or comes back empty - without this, a cold start with no
// connection yields an empty song library even though the actual song
// files may already be sitting on disk from a previous session.
const getCachedPublicationMediaLinksFallback = (
  publication: PublicationFetcher,
): MediaLink[] => {
  if (!publication.langwritten) return [];
  const cachedList = useJwStore().jwSongs[publication.langwritten]?.list ?? [];
  return getBestPublicationMediaLinks(cachedList, publication);
};

const getPublicationMediaLinks = async (
  publication: PublicationFetcher,
): Promise<MediaLink[]> => {
  const cacheKey = getBackgroundMusicLibraryCacheKey(publication);

  if (!publicationMediaLinksCache.has(cacheKey)) {
    publicationMediaLinksCache.set(
      cacheKey,
      (async () => {
        const publicationInfo = await getPubMediaLinks(publication);
        if (!publication.fileformat || !publicationInfo?.files) {
          const fallback = getCachedPublicationMediaLinksFallback(publication);
          if (!fallback.length) publicationMediaLinksCache.delete(cacheKey);
          return fallback;
        }

        const mediaLinks = (
          publication.langwritten
            ? publicationInfo.files[publication.langwritten]?.[
                publication.fileformat
              ] || []
            : []
        )
          .filter((element) => isMediaLink(element))
          .filter(
            (mediaLink) =>
              !publication.maxTrack || mediaLink.track < publication.maxTrack,
          );

        const bestLinks = getBestPublicationMediaLinks(mediaLinks, publication);
        if (bestLinks.length) return bestLinks;

        publicationMediaLinksCache.delete(cacheKey);
        const fallback = getCachedPublicationMediaLinksFallback(publication);
        if (!fallback.length) publicationMediaLinksCache.delete(cacheKey);
        return fallback;
      })().catch((error: unknown) => {
        publicationMediaLinksCache.delete(cacheKey);
        throw error;
      }),
    );
  }

  return publicationMediaLinksCache.get(cacheKey) ?? [];
};

const getExpectedDownloadPath = (dir: string, url: string): string =>
  join(dir, sanitizeFilename(basename(url)));

/** The size the server gives for a file, or 0 when it doesn't say. */
const fetchFileSize = (url: string) =>
  fetchRaw(url, { method: 'HEAD' }, true)
    .then((response) => +(response?.headers?.get('content-length') ?? 0))
    .catch(() => 0);

/**
 * Whether a downloaded file is complete. The website's lists give its size,
 * but one with the wrong size made M³ download the file every time, and never
 * use it. When the sizes differ, the file's own server decides.
 */
const isCompleteFile = async (
  localSize: number,
  listedSize: number,
  url: string | undefined,
) => {
  if (localSize <= 0) return false;
  if (localSize === listedSize) return true;
  if (!url || localSize !== (await fetchFileSize(url))) return false;

  log(
    `⚠️ The website lists another size than the file has: ${listedSize} instead of ${localSize} bytes`,
    'mediaFetching',
    'warn',
    { url },
  );
  return true;
};

const getValidLocalSongPath = async (song: SongItem): Promise<string> => {
  try {
    if (!song.path || !(await pathExists(song.path))) return '';

    if (!song.filesize) return song.path;

    const statistics = await stat(song.path);
    if (await isCompleteFile(statistics.size, song.filesize, song.remoteUrl)) {
      return song.path;
    }

    log(
      `[${new Date().toISOString()}] Background music local file size mismatch`,
      'backgroundMusic',
      'debug',
      {
        expectedSize: song.filesize,
        localSize: statistics.size,
        path: song.path,
        title: song.title,
        track: song.track,
      },
    );
    return '';
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'getValidLocalSongPath', song } },
    });
    return '';
  }
};

// The folders that could be written to this session, so each file of a
// publication doesn't check its folder again. A folder that couldn't be
// isn't kept for long: it may be fine the next time (a full disk with space
// again, a drive that's back), and remembering it for the whole session made
// M³ refuse every download to it until it restarted (MMM-V2-3QB). It's kept
// for the downloads queued with it, though, so they don't each check it
// again (writing a file, or waiting for a network drive to answer).
const usableFolders = new Set<string>();
const unusableFolders = new Map<string, { at: number; probe: PathProbe }>();
const UNUSABLE_FOLDER_RECHECK_MS = 30_000;

const probeDownloadFolder = async (dir: string): Promise<PathProbe> => {
  if (usableFolders.has(dir)) return { usable: true };
  const unusable = unusableFolders.get(dir);
  if (unusable && Date.now() - unusable.at < UNUSABLE_FOLDER_RECHECK_MS) {
    return unusable.probe;
  }
  const probe = await inspectPath(dir);
  if (probe.usable) {
    usableFolders.add(dir);
    unusableFolders.delete(dir);
  } else {
    unusableFolders.set(dir, { at: Date.now(), probe });
  }
  return probe;
};

type InvalidJwpubRedownloadStatus = 'attempted' | 'failed' | 'recovered';

const VERSE_NUMBER_PATTERN = /\b\w+\s+(\d+:\d+|\d+)\b/g;

const trackInvalidJwpubRedownload = async (
  status: InvalidJwpubRedownloadStatus,
  data?: { path?: string; publication?: null | string },
) => {
  const { addBreadcrumb, setTag } = await import('@sentry/vue');
  setTag('invalid_jwpub_redownload_attempted', status);
  addBreadcrumb({
    category: 'downloads.jwpub',
    data: {
      path: data?.path,
      publication: data?.publication,
      status,
    },
    level: status === 'failed' ? 'error' : 'warning',
    message: 'invalid-jwpub-redownload-attempted',
  });
};

const getMemorialMediaCacheKey = (
  langwritten: JwLangCode,
  memorialDate?: null | string,
) => `${langwritten}:${memorialDate || 'none'}`; // NOSONAR: '' means not set

const memorialMediaCache = new Map<
  string,
  { bg: string; introVideos: MultimediaItem[] }
>();

const memorialMediaInFlight = new Map<
  string,
  Promise<undefined | { bg: string; introVideos: MultimediaItem[] }>
>();

const isMemorialMeetingDate = (
  meetingDate?: string,
  memorialDate?: null | string,
) => {
  if (!meetingDate || !memorialDate) return false;
  return datesAreSame(meetingDate, memorialDate);
};

export const getJwLangCode = (mepsId?: number): JwLangCode | null => {
  if (mepsId === undefined) return null;
  const jwStore = useJwStore();
  const match = jwStore.jwMepsLanguages.list.find(
    (l) => l.LanguageId === mepsId,
  );
  if (match) return match.Symbol;
  return mepslangs[mepsId] ?? null;
};

const getJwLangId = (symbol?: JwLangCode): number | undefined => {
  if (symbol === undefined) return undefined;
  const jwStore = useJwStore();
  const match = jwStore.jwMepsLanguages.list.find((l) => l.Symbol === symbol);
  if (match) return match.LanguageId;
  const entry = Object.entries(mepslangs).find(([, value]) => value === symbol);
  return entry ? Number.parseInt(entry[0], 10) : undefined;
};

const ongoingUnzips = new Map<string, Promise<string | undefined>>();
const ZIP_ENTRY_DIAGNOSTIC_LIMIT = 50;
const MAX_IDENTIFY_IN_MEMORY_CONTENTS_SIZE = 150_000_000; // 150 MB

const isCloudStorageReadError = (error: unknown) => {
  const errorCode = (error as { code?: string })?.code;
  if (errorCode && NETWORK_ERROR_CODES.has(errorCode)) return true;

  const message = error instanceof Error ? error.message : String(error);
  return /connection timed out|resource busy|temporarily unavailable/i.test(
    message,
  );
};

const PERMISSION_ERROR_CODES = new Set(['EACCES', 'EPERM']);

const isPermissionError = (error: unknown) => {
  const errorCode = (error as { code?: string })?.code;
  return !!errorCode && PERMISSION_ERROR_CODES.has(errorCode);
};

/**
 * Stops using the custom cache folder for the rest of the session when a
 * real read/write against it just failed with a permission error.
 */
const invalidateCacheOnPermissionError = (error: unknown) => {
  if (isPermissionError(error)) invalidateCustomCachePath(error);
};

interface DirectoryDiagnostic {
  entryCount?: number;
  errorCode?: string;
  sampleEntries?: string[];
}

interface PathDiagnostic {
  errorCode?: string;
  exists: boolean;
  size?: number;
}

interface ZipEntriesDiagnostic {
  contentsSize?: number;
  entryCount: number;
  sampleEntries: string[];
  totalUncompressedSize: number;
}

const getErrorCode = (error: unknown) => {
  if (typeof error !== 'object' || error === null || !('code' in error)) {
    return undefined;
  }

  const code = (error as { code?: unknown }).code;
  return typeof code === 'string' ? code : undefined;
};

const getPathDiagnostic = async (path: string): Promise<PathDiagnostic> => {
  try {
    const pathStats = await stat(path);
    return { exists: true, size: pathStats.size };
  } catch (error) {
    return { errorCode: getErrorCode(error), exists: false };
  }
};

const isJwpubFileUnavailableError = (error: unknown, jwpubPath: string) => {
  // Not getErrorCode: fs.copy (used to stage the file) is exposed straight
  // through Electron's contextBridge, which strips `code` from the error, so
  // it has to be parsed back out of the message (MMM-V2-3M1).
  const errorCode = getFilesystemErrorCode(error);
  if (errorCode === 'ENOENT') return true;
  if (isCloudStorageReadError(error)) return true;
  return (
    isPossiblyNetworkFolderPath(dirname(jwpubPath), getRendererPlatform()) &&
    ['EINVAL', 'UNKNOWN'].includes(errorCode ?? '')
  );
};

// Suggest the fix that matches where the file lives, instead of one
// catch-all hint covering every kind of storage at once.
const getJwpubUnavailableCaption = (jwpubPath: string) => {
  const t = i18n.global.t;

  if (isPhoneStoragePath(jwpubPath)) {
    return t('jwpub-file-unavailable-caption-phone');
  }

  const provider = getCloudStorageProvider(jwpubPath);
  if (provider) return t('jwpub-file-unavailable-caption-cloud', { provider });

  if (isPossiblyNetworkFolderPath(dirname(jwpubPath), getRendererPlatform())) {
    return t('jwpub-file-unavailable-caption-drive');
  }

  return t('jwpub-file-unavailable-caption-local');
};

const notifyJwpubUnavailable = (caption: string) => {
  createTemporaryNotification({
    caption,
    group: 'jwpubFileUnavailable',
    message: i18n.global.t('jwpub-file-unavailable-message'),
    timeout: 15_000,
    type: 'negative',
  });
};

const warnJwpubUnavailable = (jwpubPath: string, error: unknown) => {
  if (!isJwpubFileUnavailableError(error, jwpubPath)) return false;

  notifyJwpubUnavailable(getJwpubUnavailableCaption(jwpubPath));
  return true;
};

// Like isPermissionError, but also reads the code from the message, which is
// all that's left of it once fs.copy's error has crossed the contextBridge.
const isPermissionDeniedError = (error: unknown) =>
  PERMISSION_ERROR_CODES.has(getFilesystemErrorCode(error) ?? '');

const getErrorText = (error: unknown) =>
  error instanceof Error ? error.message : String(error);

const tryReadingJwpub = async (jwpubPath: string) => {
  try {
    await readFile(jwpubPath);
    return undefined;
  } catch (error) {
    return error;
  }
};

const warnJwpubNotPermitted = (jwpubPath: string, readError: unknown) => {
  log(
    `[stageUserJwpubForRead] Not allowed to read ${jwpubPath}`,
    'jwpub',
    'warn',
    readError,
  );
  notifyJwpubUnavailable(
    i18n.global.t('jwpub-file-unavailable-caption-permission'),
  );
};

// Kept at the start of the message, the code and syscall still group these
// reports with the copy failure they are (getNodeFsErrorFingerprint).
const describeRefusedCopy = (copyError: unknown, readError: unknown) =>
  new Error(
    readError === undefined
      ? `${getErrorText(copyError)} (reading the JWPUB itself worked)`
      : `${getErrorText(copyError)} (reading the JWPUB itself failed: ${getErrorText(readError)})`,
  );

export const stageUserJwpubForRead = async (jwpubPath: string) => {
  const tempDir = await getTempPath();
  const stagingDir = join(tempDir, `jwpub-import-${uuid()}`);
  const stagedPath = join(stagingDir, basename(jwpubPath));

  await ensureDir(stagingDir);
  try {
    await copy(jwpubPath, stagedPath);
  } catch (error) {
    if (warnJwpubUnavailable(jwpubPath, error)) return undefined;
    if (!isPermissionDeniedError(error)) throw error;

    // A refused copy ("EPERM: operation not permitted, copyfile") reads the
    // same whether Windows wouldn't let M³ read the file or wouldn't let it
    // write the copy into its temp folder (MMM-V2-3PF). Reading the file
    // itself tells which: if that's refused too, its folder or drive doesn't
    // let M³ in, and only the user can change that.
    const readError = await tryReadingJwpub(jwpubPath);
    if (readError !== undefined && isPermissionDeniedError(readError)) {
      warnJwpubNotPermitted(jwpubPath, readError);
      return undefined;
    }
    throw describeRefusedCopy(error, readError);
  }

  return stagedPath;
};

const summarizeZipEntries = (
  entries: Record<string, number>,
): ZipEntriesDiagnostic => {
  let totalUncompressedSize = 0;
  for (const size of Object.values(entries)) {
    totalUncompressedSize += size;
  }

  return {
    contentsSize: entries.contents,
    entryCount: Object.keys(entries).length,
    sampleEntries: Object.keys(entries).slice(0, ZIP_ENTRY_DIAGNOSTIC_LIMIT),
    totalUncompressedSize,
  };
};

const getDirectoryDiagnostic = async (
  directoryPath: string,
): Promise<DirectoryDiagnostic> => {
  try {
    const entries = await readdir(directoryPath);
    return {
      entryCount: entries.length,
      sampleEntries: entries.slice(0, ZIP_ENTRY_DIAGNOSTIC_LIMIT),
    };
  } catch (error) {
    return { errorCode: getErrorCode(error) };
  }
};

const collectContentsExtractionDiagnostics = async (
  contentsPath: string,
  jwpubPath: string,
  outputPath: string,
) => {
  const diagnostics: {
    contentsFile: PathDiagnostic;
    outputDirectory: DirectoryDiagnostic;
    parentJwpubEntries?: ZipEntriesDiagnostic;
    parentJwpubEntriesErrorCode?: string;
    parentJwpubFile: PathDiagnostic;
  } = {
    contentsFile: await getPathDiagnostic(contentsPath),
    outputDirectory: await getDirectoryDiagnostic(outputPath),
    parentJwpubFile: await getPathDiagnostic(jwpubPath),
  };

  try {
    diagnostics.parentJwpubEntries = summarizeZipEntries(
      await getZipEntries(jwpubPath),
    );
  } catch (error) {
    diagnostics.parentJwpubEntriesErrorCode = getErrorCode(error);
  }

  return diagnostics;
};

const reportContentsExtractionError = async (
  error: unknown,
  contentsPath: string,
  jwpubPath: string,
  outputPath: string,
  name: string,
) => {
  const diagnostics = await collectContentsExtractionDiagnostics(
    contentsPath,
    jwpubPath,
    outputPath,
  );

  log(
    `[jwpubExtractor] Unable to read extracted contents zip at ${contentsPath}.`,
    'mediaPlayback',
    'error',
    diagnostics,
  );

  errorCatcher(error, {
    contexts: {
      fn: {
        args: {
          contentsPath,
          jwpubPath,
          outputPath,
        },
        name,
      },
      jwpubContentsDiagnostics: diagnostics,
    },
  });
};

const getMediaFromJwPlaylist = async (
  jwPlaylistPath: string,
  selectedDateValue: Date,
  destPath: string,
) => {
  try {
    if (!jwPlaylistPath) return [];
    const outputPath = join(destPath, basename(jwPlaylistPath));
    await unzip(jwPlaylistPath, outputPath);
    const dbFile = await findDb(outputPath);
    if (!dbFile) return [];
    let playlistName = '';
    try {
      const playlistNameQuery = await executeQuery<PlaylistTagItem>(
        dbFile,
        'SELECT Name FROM Tag ORDER BY TagId ASC LIMIT 1;',
      );
      if (playlistNameQuery[0]) {
        playlistName = playlistNameQuery[0].Name + ' - ';
      }
    } catch (error) {
      errorCatcher(error, {
        contexts: {
          fn: {
            args: {
              destPath,
              jwPlaylistPath,
              selectedDateValue,
            },
            name: 'getMediaFromJwPlaylist playlistNameQuery',
          },
        },
      });
    }
    const playlistItems = await executeQuery<JwPlaylistItem>(
      dbFile,
      `SELECT
        pi.PlaylistItemId,
        pi.Label,
        pi.StartTrimOffsetTicks,
        pi.EndTrimOffsetTicks,
        pi.Accuracy,
        pi.EndAction,
        pi.ThumbnailFilePath,
        plm.BaseDurationTicks,
        pim.DurationTicks,
        im.OriginalFilename,
        im.FilePath AS IndependentMediaFilePath,
        im.MimeType,
        im.Hash,
        l.LocationId,
        l.BookNumber,
        l.ChapterNumber,
        l.DocumentId,
        l.Track,
        l.IssueTagNumber,
        l.KeySymbol,
        l.MepsLanguage,
        l.Type,
        l.Title
      FROM
        PlaylistItem pi
      LEFT JOIN
        PlaylistItemIndependentMediaMap pim ON pi.PlaylistItemId = pim.PlaylistItemId
      LEFT JOIN
        IndependentMedia im ON pim.IndependentMediaId = im.IndependentMediaId
      LEFT JOIN
        PlaylistItemLocationMap plm ON pi.PlaylistItemId = plm.PlaylistItemId
      LEFT JOIN
        Location l ON plm.LocationId = l.LocationId`,
    );
    const playlistMediaItems: MultimediaItem[] = await Promise.all(
      playlistItems.map(async (item, i) => {
        item.ThumbnailFilePath = item.ThumbnailFilePath
          ? join(outputPath, item.ThumbnailFilePath)
          : '';
        if (
          item.ThumbnailFilePath &&
          !JPG_EXTENSIONS.includes(
            extname(item.ThumbnailFilePath).toLowerCase().replace('.', ''),
          ) &&
          (await pathExists(item.ThumbnailFilePath))
        ) {
          try {
            await rename(
              item.ThumbnailFilePath,
              item.ThumbnailFilePath + '.jpg',
            );
            item.ThumbnailFilePath += '.jpg';
          } catch (error) {
            // Playlist items are processed concurrently and can share the
            // same thumbnail file. If another item already renamed it, the
            // target now exists — that's a benign race, not an error.
            // `rename` is exposed straight through Electron's contextBridge,
            // so the thrown error's `code` doesn't survive the crossing —
            // getFilesystemErrorCode falls back to parsing it back out of
            // the message text.
            if (
              getFilesystemErrorCode(error) === 'ENOENT' &&
              (await pathExists(item.ThumbnailFilePath + '.jpg'))
            ) {
              item.ThumbnailFilePath += '.jpg';
            } else {
              errorCatcher(error, {
                contexts: {
                  fn: {
                    args: {
                      item,
                      outputPath,
                    },
                    name: 'getMediaFromJwPlaylist rename thumbnail',
                  },
                },
              });
            }
          }
        }
        const { EndTime, StartTime } = getJwPlaylistItemTrim(item);

        const VerseNumbers = (
          await globalThis.electronApi.executeQuery<{
            Label: string;
          }>(
            dbFile,
            `SELECT
            Label
          FROM
            PlaylistItemMarker
          WHERE
            PlaylistItemId = ?`,
            [item.PlaylistItemId],
          )
        ).map((v) =>
          Number.parseInt(
            Array.from(
              v.Label.matchAll(VERSE_NUMBER_PATTERN),
              (m) => m[1],
            )[0] ?? '0',
          ),
        );

        const playlistItemName = `${i + 1} - ${item.Label}`;

        const returnItem: MultimediaItem = {
          BeginParagraphOrdinal: 0,
          BookNumber: item.BookNumber,
          Caption: '',
          CategoryType: 0,
          ChapterNumber: item.ChapterNumber,
          DocumentId: 0,
          EndTime: EndTime ?? undefined,
          FilePath: item.IndependentMediaFilePath
            ? join(outputPath, item.IndependentMediaFilePath)
            : '',
          IssueTagNumber: item.IssueTagNumber,
          KeySymbol: item.KeySymbol,
          Label: `${playlistName}${playlistItemName}`,
          MajorType: 0,
          MepsLanguageIndex: item.MepsLanguage,
          MimeType: item.MimeType,
          MultimediaId: 0,
          Repeat: item.EndAction === 3,
          StartTime: StartTime ?? undefined,
          TargetParagraphNumberLabel: 0,
          ThumbnailFilePath: item.ThumbnailFilePath || '',
          Track: item.Track,
          VerseNumbers,
        };
        return returnItem;
      }),
    );

    await processMissingMediaInfo({
      allMedia: playlistMediaItems,
      keepMediaLabels: true,
      meetingDate: formatDate(selectedDateValue, 'YYYYMMDD'),
    });
    const mappedPlaylistMediaItems = await dynamicMediaMapper(
      playlistMediaItems.filter((m) => m.KeySymbol !== 'nwt'),
      selectedDateValue,
      'playlist',
    );
    return mappedPlaylistMediaItems;
  } catch (error) {
    // A `.jwlplaylist` read from a live cloud-sync folder (Dropbox,
    // OneDrive) can race the sync client: the watcher fires while the file
    // is still being written, so yauzl sees a truncated zip (MMM-V2-3F9).
    // The next watcher tick re-reads the completed file, so this is
    // transient - not a corrupt playlist and not worth a Sentry report or an
    // error toast.
    if (isIncompleteZipError(error)) {
      log(
        `Playlist file still syncing, will retry on next watch tick: ${jwPlaylistPath}`,
        'watchedFolder',
        'warn',
        error,
      );
      return [];
    }
    errorCatcher(error, {
      contexts: {
        fn: {
          args: {
            destPath,
            jwPlaylistPath,
            selectedDateValue,
          },
          name: 'getMediaFromJwPlaylist',
        },
      },
    });

    const t = i18n.global.t;
    createTemporaryNotification({
      group: 'jwPlaylistWatchedImportFailed',
      message: t('jw-playlist-watched-import-failed', {
        fileName: basename(jwPlaylistPath),
      }),
      type: 'negative',
    });

    return [];
  }
};

const warnCloudJwpubUnavailable = (jwpubPath: string, error: unknown) => {
  if (!isCloudStoragePath(jwpubPath) || !isCloudStorageReadError(error)) return;

  const t = i18n.global.t;

  createTemporaryNotification({
    caption: t('cloud-file-unavailable-caption'),
    group: 'cloudJwpubUnavailable',
    message: t('cloud-file-unavailable-message'),
    timeout: 15_000,
    type: 'warning',
  });
};

const isInMemoryZipGuardError = (error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  return /Reached max\. (entry )?size \(failsafe\)/.test(message);
};

const extractIdentificationDb = async (
  jwpubPath: string,
  tempExplodePath: string,
  contentsSize: number,
) => {
  if (contentsSize <= MAX_IDENTIFY_IN_MEMORY_CONTENTS_SIZE) {
    try {
      const { path } = await extractNestedZipEntry(
        jwpubPath,
        'contents',
        tempExplodePath,
        { innerEntryNameSuffix: '.db' },
      );
      return path;
    } catch (error) {
      if (!isInMemoryZipGuardError(error)) throw error;
      log(
        `[identifyJwpub] In-memory contents read exceeded limits for ${jwpubPath}. Falling back to disk extraction.`,
        'mediaPlayback',
        'warn',
        error,
      );
    }
  }

  await ensureDir(tempExplodePath);
  await unzip(jwpubPath, tempExplodePath, { includes: ['contents'] });
  const contentsPath = join(tempExplodePath, 'contents');
  const contentsEntries = await getZipEntries(contentsPath);
  const dbName = Object.keys(contentsEntries).find((n) => n.endsWith('.db'));
  if (!dbName) return;

  await unzip(contentsPath, tempExplodePath, { includes: [dbName] });
  return join(tempExplodePath, dbName);
};

interface JwpubIdentifyFailure {
  error?: unknown;
  errorCode?: string;
  stage: JwpubIdentifyFailureStage;
  zipEntries?: ZipEntriesDiagnostic;
}

type JwpubIdentifyFailureStage =
  | 'contents-missing'
  | 'db-extract'
  | 'db-missing'
  | 'publication-info'
  | 'temp-unavailable'
  | 'unexpected'
  | 'zip-entries';

const getJwpubErrorCode = (error: unknown) =>
  getFilesystemErrorCode(error) ?? getErrorCode(error);

const getZipFailureReason = (error: unknown) => {
  const errorCode = getJwpubErrorCode(error);
  if (errorCode) return errorCode;
  const message = error === undefined ? '' : getErrorText(error);
  return /end of central directory|not a zip file|truncated/i.test(message)
    ? 'invalid-zip'
    : 'zip-error';
};

const JW_PUB_FAILURE_SUMMARIES: Record<JwpubIdentifyFailureStage, string> = {
  'contents-missing': 'the JWPUB archive has no contents entry',
  'db-extract': 'the publication contents could not be extracted',
  'db-missing': 'the JWPUB file has no publication database',
  'publication-info': 'the publication information could not be read',
  'temp-unavailable': 'the temporary folder is unavailable',
  unexpected: 'an unexpected error occurred',
  'zip-entries': 'the JWPUB archive could not be read',
};

const getJwpubFailureFingerprint = (failure: JwpubIdentifyFailure) => {
  const fingerprint = ['jwpub-identify-failed', failure.stage];
  if (failure.stage === 'zip-entries') {
    fingerprint.push(getZipFailureReason(failure.error));
  } else if (failure.stage === 'db-extract') {
    fingerprint.push(failure.errorCode ?? 'extract-error');
  }
  return fingerprint;
};

const getJwpubFailureCaptionKey = (stage: JwpubIdentifyFailureStage) => {
  if (stage === 'contents-missing')
    return 'jwpub-file-invalid-caption-contents';
  if (stage === 'db-missing') return 'jwpub-file-invalid-caption-database';
  if (stage === 'temp-unavailable') {
    return 'jwpub-file-invalid-caption-temporary';
  }
  return 'jwpub-file-invalid-caption';
};

/**
 * Reports a JWPUB file that couldn't be identified (MMM-V2-3QF): why and
 * where it failed, the file's details, and its archive listing when it could
 * be read. The user is also told, instead of the file being silently
 * skipped.
 */
const reportJwpubIdentifyFailure = async (
  stagedPath: string,
  sourcePath: string,
  failure: JwpubIdentifyFailure,
) => {
  const file = await getPathDiagnostic(stagedPath);
  const errorCode = failure.errorCode ?? getJwpubErrorCode(failure.error);
  const errorText =
    failure.error === undefined ? undefined : getErrorText(failure.error);
  errorCatcher(
    new Error(
      `Could not identify JWPUB file: ${JW_PUB_FAILURE_SUMMARIES[failure.stage]}`,
    ),
    {
      contexts: {
        fn: {
          args: {
            errorCode,
            errorText,
            file,
            filepath: sourcePath,
            stage: failure.stage,
            zipEntries: failure.zipEntries,
          },
          name: 'identifyJwpub',
        },
      },
      fingerprint: getJwpubFailureFingerprint(failure),
    },
  );
  createTemporaryNotification({
    caption: i18n.global.t(getJwpubFailureCaptionKey(failure.stage)),
    group: 'jwpubIdentifyFailed',
    message: i18n.global.t('jwpub-file-invalid-message'),
    timeout: 15_000,
    type: 'negative',
  });
};

interface JwpubIdentifySource {
  dbPath?: string;
  failure?: JwpubIdentifyFailure;
  zipEntries?: ZipEntriesDiagnostic;
}

/** Peek at a JWPUB and extract its publication database to the temp folder. */
const locateJwpubIdentificationDb = async (
  jwpubPath: string,
  tempExplodePath: string,
): Promise<JwpubIdentifySource> => {
  // 1. Peek at JWPUB to find 'contents'
  let jwpubEntries: Record<string, number>;
  try {
    jwpubEntries = await getZipEntries(jwpubPath);
  } catch (error) {
    log(
      `[identifyJwpub] Error reading JWPUB entries for ${jwpubPath}:`,
      'mediaPlayback',
      'error',
      error,
    );
    if (isPermissionError(error)) invalidateCustomCachePath(error);
    warnCloudJwpubUnavailable(jwpubPath, error);
    return {
      failure: {
        error,
        errorCode: getJwpubErrorCode(error),
        stage: 'zip-entries',
      },
    };
  }

  const zipEntries = summarizeZipEntries(jwpubEntries);
  const contentsSize = jwpubEntries['contents'];
  if (!contentsSize) {
    return {
      failure: { stage: 'contents-missing', zipEntries },
      zipEntries,
    };
  }

  // 2. For small publications, read 'contents' in memory and write only the inner .db file to temp.
  // Huge publications fall back to streamed disk extraction to avoid RAM spikes.
  try {
    const dbPath = await extractIdentificationDb(
      jwpubPath,
      tempExplodePath,
      contentsSize,
    );
    if (!dbPath) {
      return {
        failure: { stage: 'db-missing', zipEntries },
        zipEntries,
      };
    }
    return { dbPath, zipEntries };
  } catch (error) {
    if (isPermissionError(error)) invalidateCustomCachePath(error);
    return {
      failure: {
        error,
        errorCode: getJwpubErrorCode(error),
        stage: 'db-extract',
        zipEntries,
      },
      zipEntries,
    };
  }
};

/**
 * Efficiently identifies a JWPUB file by peeking into its metadata
 * without full extraction. `sourcePath` is the file the user picked, when
 * `jwpubPath` is M³'s staged copy of it, for the report.
 */
export async function identifyJwpub(jwpubPath: string, sourcePath = jwpubPath) {
  const tempDir = await getTempPath();
  if (!tempDir) {
    await reportJwpubIdentifyFailure(jwpubPath, sourcePath, {
      stage: 'temp-unavailable',
    });
    return;
  }

  const extractionId = uuid();
  const tempExplodePath = join(tempDir, `identify-${extractionId}`);
  // Hoisted so the finally block can release the throwaway identification db
  // even when extraction fails before reaching the query below.
  let dbPath: string | undefined;
  let zipEntries: undefined | ZipEntriesDiagnostic;

  try {
    const source = await locateJwpubIdentificationDb(
      jwpubPath,
      tempExplodePath,
    );
    dbPath = source.dbPath;
    zipEntries = source.zipEntries;
    if (source.failure) {
      await reportJwpubIdentifyFailure(jwpubPath, sourcePath, source.failure);
      return;
    }
    if (!dbPath) return;

    // 3. Get publication info
    return await getPublicationInfoFromDb(dbPath);
  } catch (error) {
    if (isPermissionError(error)) invalidateCustomCachePath(error);
    await reportJwpubIdentifyFailure(jwpubPath, sourcePath, {
      error,
      errorCode: getErrorCode(error),
      stage: 'unexpected',
      zipEntries,
    });
    return undefined;
  } finally {
    // Cleanup. Release the throwaway identification db's connection/cache
    // first so removing its temp dir doesn't fail with EBUSY on Windows and
    // the worker doesn't pin an open handle + cached result per call.
    if (dbPath) await closeSqliteConnection(dbPath).catch(() => undefined);
    await remove(tempExplodePath).catch(() => undefined);
  }
}

const unzipContentsFromJwpub = async (
  jwpubPath: string,
  outputPath: string,
) => {
  try {
    await unzip(jwpubPath, outputPath, {
      includes: ['contents'],
    });
  } catch (error) {
    warnCloudJwpubUnavailable(jwpubPath, error);
    invalidateCacheOnPermissionError(error);
    // If unzipping the JWPUB fails, it's likely corrupted.
    // Remove it to force a re-download on next attempt unless cloud storage may still
    // be hydrating the file, or the folder is just temporarily inaccessible.
    if (isCloudStorageReadError(error) || isPermissionError(error)) throw error;

    await remove(jwpubPath).catch((removeError) =>
      errorCatcher(removeError, {
        contexts: {
          fn: {
            args: {
              jwpubPath,
              outputPath,
            },
            name: 'jwpubExtractor remove corrupt jwpub',
          },
        },
      }),
    );
    throw error;
  }
};

const extractContentsFromJwpub = async (
  jwpubPath: string,
  outputPath: string,
) => {
  const contentsPath = join(outputPath, 'contents');
  let jwpubEntries: Record<string, number>;
  try {
    jwpubEntries = await getZipEntries(jwpubPath);
  } catch (error) {
    log(
      `[jwpubExtractor] Error reading JWPUB entries for ${jwpubPath}:`,
      'mediaPlayback',
      'error',
      error,
    );
    warnCloudJwpubUnavailable(jwpubPath, error);
    invalidateCacheOnPermissionError(error);
    // If we can't read the entries to even start extraction, the file might be locked, damaged, or still downloading from cloud storage.
    // Cloud-managed placeholders should not be deleted because the provider may hydrate them after this attempt,
    // and permission errors mean the folder is inaccessible right now, not that the file itself is corrupt.
    if (!isCloudStorageReadError(error) && !isPermissionError(error)) {
      await remove(jwpubPath).catch(() => undefined);
    }
    throw error;
  }
  const hasContentsEntry = Object.hasOwn(jwpubEntries, 'contents');
  const expectedContentsSize = jwpubEntries['contents'];

  if (!hasContentsEntry) {
    const error = new Error('JWPUB does not contain contents entry');
    await reportContentsExtractionError(
      error,
      contentsPath,
      jwpubPath,
      outputPath,
      'jwpubExtractor missing contents entry',
    );
    throw error;
  }

  // First, only extract 'contents' from the JWPUB zip if it doesn't exist or is the wrong size
  const contentsStats = await stat(contentsPath).catch(() => undefined);

  if (contentsStats?.size !== expectedContentsSize) {
    if (contentsStats) {
      log(
        `[jwpubExtractor] contents size mismatch: path ${contentsPath}, expected ${expectedContentsSize}, got ${contentsStats.size}. Re-extracting contents from ${jwpubPath}.`,
        'mediaPlayback',
        'warn',
      );
    }
    await unzipContentsFromJwpub(jwpubPath, outputPath);
  }
};

/**
 * The name and size of the first .db entry in a jwpub's contents (an empty
 * name and size 0 without one).
 */
const findDbEntry = (contentsEntries: Record<string, number>) => {
  for (const [name, size] of Object.entries(contentsEntries)) {
    if (name.endsWith('.db')) {
      return { expectedDbName: name, expectedDbSize: size };
    }
  }
  return { expectedDbName: '', expectedDbSize: 0 };
};

const MISSING_CONTENTS_ENTRIES_LOGGED = 5;

/**
 * Whether a 'contents' entry is missing from its extracted folder, or there
 * at another size. An entry in a subfolder only needs the subfolder.
 */
const isContentsEntryMissing = (
  name: string,
  size: number,
  folderItems: Map<string, FileItem>,
) => {
  const [topLevelName, ...nestedNames] = name.split('/');
  if (!topLevelName) return false;
  const item = folderItems.get(topLevelName);
  if (!item) return true;
  return !nestedNames.length && item.isFile && item.size !== size;
};

/**
 * Extracts the files of 'contents' that its folder lacks, once the .db
 * itself is fine. Only the .db's size used to decide whether to unzip, so a
 * folder that kept its .db but lost the rest never got its images back
 * (MMM-V2-3KY): on Windows, deleting a folder recursively removes every file
 * except one still held open, such as a .db being read. Only the missing
 * files are extracted, so a .db still open is never written over.
 */
const restoreMissingContentsEntries = async (
  contentsPath: string,
  outputPath: string,
  contentsEntries: Record<string, number>,
) => {
  const folderItems = new Map(
    (await readdir(outputPath, true)).map((item) => [item.name, item]),
  );
  const missing = Object.entries(contentsEntries)
    .filter(([name, size]) => isContentsEntryMissing(name, size, folderItems))
    .map(([name]) => name);
  if (!missing.length) return;

  const sample = missing.slice(0, MISSING_CONTENTS_ENTRIES_LOGGED).join(', ');
  const more = missing.length > MISSING_CONTENTS_ENTRIES_LOGGED ? ', ...' : '';
  log(
    `[jwpubExtractor] ${missing.length} of the ${Object.keys(contentsEntries).length} files in ${contentsPath} are missing or incomplete in ${outputPath} (${sample}${more}). Extracting them again.`,
    'mediaPlayback',
    'warn',
  );
  await unzip(contentsPath, outputPath, { includes: missing });
};

/**
 * Reads the entries of the extracted 'contents' zip. The size check in
 * extractContentsFromJwpub can't tell a damaged 'contents' file of the right
 * size apart from a good one (MMM-V2-3ND), so when the file isn't a readable
 * zip, it is removed and re-extracted once from the parent JWPUB before giving up.
 */
const readContentsEntries = async (
  contentsPath: string,
  jwpubPath: string,
  outputPath: string,
) => {
  try {
    return await getZipEntries(contentsPath);
  } catch (error) {
    // Cloud placeholders and permission errors mean the file is temporarily
    // inaccessible, not corrupt - don't delete or re-extract it.
    if (isCloudStorageReadError(error) || isPermissionError(error)) throw error;

    log(
      `[jwpubExtractor] Extracted contents at ${contentsPath} is not a readable zip. Re-extracting it from ${jwpubPath}.`,
      'mediaPlayback',
      'warn',
      error,
    );
    await remove(contentsPath);
    await unzipContentsFromJwpub(jwpubPath, outputPath);
    return await getZipEntries(contentsPath);
  }
};

const extractDbFromContents = async (outputPath: string, jwpubPath: string) => {
  // Then, extract 'contents' into the output directory if needed
  // We check if the database exists and has the correct size to determine if we need to unzip
  const contentsPath = join(outputPath, 'contents');
  const dbFile = await findDb(outputPath);
  let contentsEntries: Record<string, number>;

  try {
    contentsEntries = await readContentsEntries(
      contentsPath,
      jwpubPath,
      outputPath,
    );
  } catch (error) {
    await reportContentsExtractionError(
      error,
      contentsPath,
      jwpubPath,
      outputPath,
      'jwpubExtractor read contents entries',
    );
    throw error;
  }
  const { expectedDbName, expectedDbSize } = findDbEntry(contentsEntries);

  const dbStats = dbFile
    ? await stat(dbFile).catch(() => undefined)
    : undefined;
  if (dbStats?.size !== expectedDbSize) {
    if (dbStats) {
      log(
        `[jwpubExtractor] DB size mismatch: path ${dbFile}, expected ${expectedDbSize} (${expectedDbName}), got ${dbStats.size}. Re-extracting the contents from ${contentsPath}.`,
        'mediaPlayback',
        'warn',
      );
    }
    // Release any open read-only SQLite handle on the existing .db before
    // re-extracting over it (the old file is about to be replaced). Kept
    // outside the try below: a failure to close says nothing about the
    // extracted files, so it must never reach the delete-as-corrupt path
    // (MMM-V2-3K9). If a handle really is still open, the unzip itself fails
    // with a permission error, which that path already leaves alone.
    await closeSqliteConnections().catch((closeError) =>
      errorCatcher(closeError, {
        contexts: {
          fn: {
            args: { jwpubPath, outputPath },
            name: 'jwpubExtractor closeSqliteConnections',
          },
        },
      }),
    );
    try {
      await unzip(contentsPath, outputPath);
      const dbFileAfterUnzip = await findDb(outputPath);
      if (!dbFileAfterUnzip) throw new Error('DB still not found after unzip');
    } catch (error) {
      invalidateCacheOnPermissionError(error);
      // Cloud-managed placeholders and permission errors mean the files are
      // temporarily inaccessible, not that they're corrupt — don't delete them.
      if (isCloudStorageReadError(error) || isPermissionError(error))
        throw error;

      // If unzipping contents fails, it might be corrupted.
      // Remove it so it can be re-extracted next time.
      await remove(contentsPath).catch((removeError) =>
        errorCatcher(removeError, {
          contexts: {
            fn: {
              args: {
                jwpubPath,
                outputPath,
              },
              name: 'jwpubExtractor remove contents',
            },
          },
        }),
      );
      // Also remove the source JWPUB as it's the progenitor of the corrupt contents
      await remove(jwpubPath);
      throw error;
    }
    return;
  }

  await restoreMissingContentsEntries(
    contentsPath,
    outputPath,
    contentsEntries,
  );
};

const jwpubExtractor = async (jwpubPath: string, outputPath: string) => {
  try {
    await extractContentsFromJwpub(jwpubPath, outputPath);
    await extractDbFromContents(outputPath, jwpubPath);

    return outputPath;
  } catch (error) {
    // A permission error here means the coarse startup probe for the custom
    // cache folder passed, but a real read/write against it just failed.
    // Stop resolving publication directories to it for the rest of the
    // session instead of retrying the same broken folder on every publication.
    if (isPermissionError(error)) invalidateCustomCachePath(error);

    // If anything fails, clean up the output directory to avoid partial extractions
    try {
      // Release any open read-only SQLite handle on the partially-extracted
      // .db before removing it.
      await closeSqliteConnections();
      await remove(outputPath);
    } catch (removeError) {
      errorCatcher(removeError, {
        contexts: {
          fn: {
            args: {
              jwpubPath,
              outputPath,
            },
            name: 'jwpubExtractor cleanup output error',
          },
        },
      });
    }

    if (warnJwpubUnavailable(jwpubPath, error)) {
      log(
        `[jwpubExtractor] JWPUB unavailable while extracting ${jwpubPath}.`,
        'mediaPlayback',
        'warn',
        error,
      );
    } else {
      errorCatcher(error, {
        contexts: {
          fn: {
            args: {
              jwpubPath,
              outputPath,
            },
            name: 'jwpubExtractor',
          },
        },
      });
    }

    // We MUST throw the error so the caller knows extraction failed.
    throw error;
  }
};

export const unzipJwpub = async (
  jwpubPath: string,
  outputPath?: string,
  force = false,
) => {
  try {
    const currentState = useCurrentStateStore();
    if (!isJwpub(jwpubPath)) return jwpubPath;
    outputPath ||= join(await getTempPath(), basename(jwpubPath)); // NOSONAR: '' means not set

    const cacheKey = `${jwpubPath}->${outputPath}`;

    // If force, clear the output directory before filling it
    if (force) {
      // Release any open read-only SQLite handle on the old .db before
      // removing it, so the delete doesn't fail with EBUSY/EPERM on Windows.
      await closeSqliteConnections();
      try {
        await remove(outputPath);
      } catch (e) {
        errorCatcher(e, {
          contexts: {
            fn: {
              args: {
                jwpubPath,
                outputPath,
              },
              name: 'unzipJwpub remove',
            },
          },
        });
      }
    }

    let unzipPromise = ongoingUnzips.get(cacheKey);

    if (!unzipPromise || force) {
      unzipPromise = (async () => {
        if (!currentState.extractedFiles[outputPath] || force) {
          // jwpubExtractor now throws on failure
          currentState.extractedFiles[outputPath] = await jwpubExtractor(
            jwpubPath,
            outputPath,
          );
        }
        return currentState.extractedFiles[outputPath];
      })();
      ongoingUnzips.set(cacheKey, unzipPromise);
    }

    try {
      return await unzipPromise;
    } finally {
      ongoingUnzips.delete(cacheKey);
    }
  } catch (error) {
    if (!warnJwpubUnavailable(jwpubPath, error)) {
      errorCatcher(error, {
        contexts: {
          fn: {
            args: {
              jwpubPath,
              outputPath,
            },
            name: 'unzipJwpub',
          },
        },
      });
    }
    throw error;
  }
};

/**
 * Unpacks a JWPUB the user picked over the one already in `outputPath`, which
 * stays as it was if the new one can't be unpacked (MMM-V2-3QW).
 * @param stagedJwpubPath M³'s copy of the file, from stageUserJwpubForRead. Its
 * folder is removed afterwards.
 * @param outputPath The folder to replace.
 */
export const replaceUnzippedJwpub = async (
  stagedJwpubPath: string,
  outputPath: string,
) => {
  const stagingDir = dirname(stagedJwpubPath);
  const trialPath = join(stagingDir, 'trial');
  try {
    await unzipJwpub(stagedJwpubPath, trialPath);
    // Unpacked again rather than moved: Windows refuses to move a folder
    // while an antivirus is still reading one of its files.
    await remove(trialPath).catch(() => undefined);
    await unzipJwpub(stagedJwpubPath, outputPath, true);
  } finally {
    await remove(stagingDir).catch(() => undefined);
  }
};

/**
 * Takes the items of a file about to be replaced off the date's media list:
 * the one imported under its name, and any other that plays it (an item
 * converted to play on this computer keeps its original file's id).
 * @param path The file being replaced.
 * @param uniqueId The id of the item imported under its name.
 */
const removeItemsOfReplacedFile = (path: string, uniqueId: string) => {
  const currentStateStore = useCurrentStateStore();
  const { selectedDateObject } = currentStateStore;
  const fileUrl = pathToFileURL(path);
  const ids = new Set([uniqueId]);
  for (const section of selectedDateObject?.mediaSections ?? []) {
    for (const item of section.items ?? []) {
      if (item.fileUrl === fileUrl) ids.add(item.uniqueId);
    }
  }
  for (const id of ids) {
    useJwStore().removeFromAdditionMediaMap(
      id,
      currentStateStore.currentCongregation,
      selectedDateObject,
    );
  }
};

export const copyToDatedAdditionalMedia = async (
  filepathToCopy: string,
  section: MediaSectionIdentifier | undefined,
  addToAdditionMediaMap?: boolean,
) => {
  const currentStateStore = useCurrentStateStore();
  const datedAdditionalMediaDir =
    await currentStateStore.getDatedAdditionalMediaDirectory();

  await updateLastUsedDate(
    datedAdditionalMediaDir,
    currentStateStore.selectedDate,
  );

  // Tracked outside the try block so the catch below can check whether a
  // copy failure is expected flakiness on a cloud-synced source/destination
  // (same EINVAL/ENOENT/UNKNOWN-on-network-path pattern already tolerated
  // for jwpub reads - see isJwpubFileUnavailableError above).
  let datedAdditionalMediaPath: string | undefined;

  try {
    if (!filepathToCopy || !(await pathExists(filepathToCopy))) return '';
    datedAdditionalMediaPath = join(
      datedAdditionalMediaDir,
      basename(filepathToCopy),
    );
    datedAdditionalMediaPath = trimFilepathAsNeeded(datedAdditionalMediaPath);
    const uniqueId = sanitizeId(
      formatDate(currentStateStore.selectedDate, 'YYYYMMDD') +
        '-' +
        pathToFileURL(datedAdditionalMediaPath),
    );
    if (await pathExists(datedAdditionalMediaPath)) {
      if (filepathToCopy !== datedAdditionalMediaPath) {
        try {
          await remove(datedAdditionalMediaPath);
        } catch (e) {
          errorCatcher(e, {
            contexts: {
              fn: {
                datedAdditionalMediaPath,
                name: 'copyToDatedAdditionalMedia remove existing',
              },
            },
          });
        }
        removeItemsOfReplacedFile(datedAdditionalMediaPath, uniqueId);
      }
    }
    if (filepathToCopy !== datedAdditionalMediaPath) {
      await copy(filepathToCopy, datedAdditionalMediaPath);
    }
    if (addToAdditionMediaMap) {
      await addToAdditionMediaMapFromPath(
        datedAdditionalMediaPath,
        section,
        uniqueId,
      );
    }
    return datedAdditionalMediaPath;
  } catch (error) {
    const platform = getRendererPlatform();
    if (
      isExpectedNetworkPathAccessError(error, filepathToCopy, platform) ||
      (datedAdditionalMediaPath &&
        isExpectedNetworkPathAccessError(
          error,
          datedAdditionalMediaPath,
          platform,
        ))
    ) {
      return '';
    }
    errorCatcher(error, {
      contexts: {
        fn: {
          datedAdditionalMediaPath,
          filepathToCopy,
          name: 'copyToDatedAdditionalMedia',
        },
      },
    });
    return '';
  }
};

export const createMediaItemFromPath = async (
  additionalFilePath: string,
  uniqueId?: string,
  additionalInfo?: {
    duration?: number;
    filesize?: number;
    song?: string;
    thumbnailStreamUrl?: string;
    thumbnailUrl?: string;
    title?: string;
    url?: string;
    versions?: MediaVersions;
  },
  customDuration?: { max: number; min: number },
): Promise<MediaItem | undefined> => {
  try {
    if (!additionalFilePath) return undefined;
    const currentStateStore = useCurrentStateStore();
    const video = isVideo(additionalFilePath);
    const audio = isAudio(additionalFilePath);
    const metadata =
      video || audio
        ? await getMetadataFromMediaPath(additionalFilePath)
        : undefined;

    const duration = additionalInfo?.duration || metadata?.format.duration || 0; // NOSONAR: 0 falls back too
    const title =
      additionalInfo?.title || // NOSONAR: empty title uses the file name
      metadata?.common.title || // NOSONAR: empty title uses the file name
      basename(additionalFilePath).replace(extname(additionalFilePath), '');

    if (!uniqueId) {
      // Two clips trimmed from the same underlying file (e.g. different
      // verse ranges from the same Bible chapter video) would otherwise
      // collide on the same uniqueId and get silently dropped as a
      // duplicate by addUniqueByIdAt - so fold the trim range in, matching
      // the durationPart approach in mapDynamicMediaItem.
      const durationPart =
        customDuration?.min || customDuration?.max
          ? `${customDuration.min ?? ''}_${customDuration.max ?? ''}-`
          : '';
      uniqueId = sanitizeId(
        formatDate(currentStateStore.selectedDate, 'YYYYMMDD') +
          '-' +
          durationPart +
          pathToFileURL(additionalFilePath),
      );
    }

    return {
      customDuration:
        customDuration?.min === 0 && customDuration?.max === 0
          ? undefined
          : customDuration,
      duration,
      filesize: additionalInfo?.filesize,
      fileUrl: pathToFileURL(additionalFilePath),
      isAudio: audio,
      isImage: isImage(additionalFilePath),
      isVideo: video,
      sortOrderOriginal: -1,
      source: 'additional',
      streamUrl: additionalInfo?.url,
      tag: {
        type: additionalInfo?.song ? 'song' : undefined,
        value: additionalInfo?.song ?? undefined,
      },
      thumbnailStreamUrl: additionalInfo?.thumbnailStreamUrl,
      thumbnailUrl:
        additionalInfo?.thumbnailUrl ??
        (await getThumbnailUrl(additionalFilePath, true)),
      title,
      type: 'media',
      uniqueId,
      versions: additionalInfo?.versions,
    };
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          additionalFilePath,
          additionalInfo,
          name: 'createMediaItemFromPath',
          uniqueId,
        },
      },
    });
    return undefined;
  }
};

export const addToAdditionMediaMapFromPath = async (
  additionalFilePath: string,
  section: MediaSectionIdentifier = 'imported-media',
  uniqueId?: string,
  additionalInfo?: {
    duration?: number;
    filesize?: number;
    song?: string;
    thumbnailStreamUrl?: string;
    thumbnailUrl?: string;
    title?: string;
    url?: string;
    versions?: MediaVersions;
  },
  customDuration?: { max: number; min: number },
  appendToEnd = false,
) => {
  try {
    const item = await createMediaItemFromPath(
      additionalFilePath,
      uniqueId,
      additionalInfo,
      customDuration,
    );
    if (!item) return undefined;

    const currentStateStore = useCurrentStateStore();
    const jwStore = useJwStore();
    log(
      `🔄 [addToAdditionMediaMapFromPath] Adding media to section: ${section}`,
      'mediaProcessing',
      'info',
    );
    jwStore.addToAdditionMediaMap(
      [item],
      section,
      currentStateStore.currentCongregation,
      currentStateStore.selectedDateObject,
      isCoWeek(currentStateStore.selectedDateObject?.date),
      appendToEnd,
    );
    return item.uniqueId;
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          additionalFilePath,
          additionalInfo,
          name: 'addToAdditionMediaMapFromPath',
          uniqueId,
        },
      },
    });
    return undefined;
  }
};

export const addJwpubDocumentMediaToFiles = async (
  dbPath: string,
  document: DocumentItem,
  section: MediaSectionIdentifier | undefined,
  pubFolder?: PublicationFetcher,
  meetingDate?: string,
  selectedMultimediaIds?: number[],
) => {
  const jwStore = useJwStore();
  const { addToAdditionMediaMap } = jwStore;
  const currentStateStore = useCurrentStateStore();
  try {
    if (!dbPath) return;
    const publication = await getPublicationInfoFromDb(dbPath);
    const multimediaItems = await getDocumentMultimediaItems(
      {
        db: dbPath,
        docId: document.DocumentId,
      },
      currentStateStore.currentSettings?.includePrinted,
    );
    const filteredMultimediaItems = selectedMultimediaIds
      ? multimediaItems.filter((item) =>
          selectedMultimediaIds.includes(item.MultimediaId),
        )
      : multimediaItems;
    await addFullPathsToMultimediaItems(
      filteredMultimediaItems,
      pubFolder ?? publication,
    );
    await processMissingMediaInfo({
      allMedia: filteredMultimediaItems,
      meetingDate: meetingDate || currentStateStore.selectedDate, // NOSONAR: '' means not set
    });
    const mediaItems = currentStateStore.selectedDateObject
      ? await dynamicMediaMapper(
          filteredMultimediaItems,
          currentStateStore.selectedDateObject?.date,
          'additional',
        )
      : [];
    addToAdditionMediaMap(
      mediaItems,
      section,
      currentStateStore.currentCongregation,
      currentStateStore.selectedDateObject,
      isCoWeek(currentStateStore.selectedDateObject?.date),
    );
  } catch (e) {
    errorCatcher(e);
  }
};

interface DownloadProgress {
  filename?: string;
  meetingDate?: string;
  progressCategory: FileDownloader['progressCategory'];
  total?: number;
}

// No new bytes for this long is treated as a stalled transfer rather than
// a merely slow one - large media files legitimately take a long time on
// slow-but-working connections (this app explicitly serves congregations
// with poor connectivity), so this only fires on genuinely zero forward
// progress, never on a connection that's just slow.
const DOWNLOAD_STALL_TIMEOUT_MS = 45_000;

const pollUntilDownloaded = (
  downloadId: string,
  destinationPath: string,
  remoteSize: number,
  url: string,
  currentStateStore: ReturnType<typeof useCurrentStateStore>,
): Promise<DownloadedFile> =>
  new Promise<DownloadedFile>((resolve) => {
    let lastLoaded =
      currentStateStore.downloadProgress[downloadId]?.loaded ?? 0;
    let lastProgressAt = Date.now();
    const interval = setInterval(() => {
      if (currentStateStore.downloadProgress[downloadId]?.error) {
        clearInterval(interval);
        resolve({ error: true, path: destinationPath });
        return;
      }
      if (currentStateStore.downloadProgress[downloadId]?.complete) {
        clearInterval(interval);
        void resolveDownloadedFile(destinationPath, remoteSize, url, resolve);
        return;
      }
      const loaded =
        currentStateStore.downloadProgress[downloadId]?.loaded ?? 0;
      if (loaded > lastLoaded) {
        lastLoaded = loaded;
        lastProgressAt = Date.now();
        return;
      }
      if (Date.now() - lastProgressAt > DOWNLOAD_STALL_TIMEOUT_MS) {
        clearInterval(interval);
        resolve({ error: true, path: destinationPath });
      }
    }, 500);
  });

const waitBeforeNextDownloadedFileCheck = () =>
  new Promise<void>((settle) => {
    setTimeout(settle, 200);
  });

const resolveDownloadedFile = async (
  destinationPath: string,
  remoteSize: number,
  url: string,
  resolve: (value: DownloadedFile) => void,
) => {
  const maxAttempts = 10;
  let localSize = 0;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const fileExists = await pathExists(destinationPath); // NOSONAR: sequential - polls until ready
      if (fileExists) {
        const statistics = await stat(destinationPath); // NOSONAR: sequential - polls until ready
        localSize = statistics.size;
        const hasExpectedSize = remoteSize <= 0 || localSize === remoteSize;
        if (localSize > 0 && hasExpectedSize) {
          resolve({ new: true, path: destinationPath });
          return;
        }
      }
    } catch {
      // The file can vanish between the pathExists() check and stat() if a
      // concurrent cache-clear pass removes it (MMM-V2-3GB/3GA were
      // unhandled rejections from this race). Treat it as not-ready-yet
      // and let the retry loop below re-check.
    }
    await waitBeforeNextDownloadedFileCheck(); // NOSONAR: sequential - polls until ready
  }
  if (await isCompleteFile(localSize, remoteSize, url)) {
    resolve({ new: true, path: destinationPath });
    return;
  }
  resolve({ error: true, path: destinationPath });
};

export const downloadFileIfNeeded = async ({
  dir,
  filename,
  lowPriority,
  meetingDate,
  progressCategory,
  size,
  url,
}: FileDownloader): Promise<DownloadedFile> => {
  if (!url) {
    return {
      new: false,
      path: '',
    };
  }

  let destinationPath = '';
  // What M³ couldn't do in the folder, when it can't be used.
  let failedProbeStage: PathProbeStage | undefined;

  try {
    const currentStateStore = useCurrentStateStore();
    const probe = await probeDownloadFolder(dir);
    if (!probe.usable) {
      failedProbeStage = probe.stage;
      // The folder's own error, so that the report says why, and a full disk
      // is told to the user like any other.
      throw Object.assign(new Error(probe.message), { code: probe.code });
    }
    if (!filename) filename = basename(url); // NOSONAR: '' means not set
    filename = sanitizeFilename(filename);
    destinationPath = join(dir, filename);
    const remoteSize: number = size || (await fetchFileSize(url)); // NOSONAR: 0 falls back too
    if (await pathExists(destinationPath)) {
      const statistics = await stat(destinationPath);
      if (await isCompleteFile(statistics.size, remoteSize, url)) {
        return {
          new: false,
          path: destinationPath,
        };
      }
    }
    const downloadResult = await downloadFile(url, dir, filename, lowPriority);

    if (!downloadResult) {
      return { error: true, path: destinationPath };
    }

    const { key: downloadId, saveDir: resolvedDir } = downloadResult;
    // downloadFile can fall back to a temp directory if `dir` turned out to
    // be unusable (e.g. a permission error); recompute the destination so we
    // poll/report the path the file will actually land at.
    if (resolvedDir !== dir) {
      destinationPath = join(resolvedDir, filename);
    }

    // Seed meeting date on progress right away so UI can group even before onDownloadStarted
    const seed = (currentStateStore.downloadProgress[downloadId] ??
      {}) as DownloadProgress;

    currentStateStore.downloadProgress[downloadId] = {
      ...seed,
      filename,
      meetingDate: seed.meetingDate ?? meetingDate,
      progressCategory: seed.progressCategory ?? progressCategory,
      total: seed.total ?? (remoteSize > 0 ? remoteSize : undefined),
    } as never;

    const result = await pollUntilDownloaded(
      downloadId,
      destinationPath,
      remoteSize,
      url,
      currentStateStore,
    );
    return result;
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          dir,
          failedProbeStage,
          filename,
          lowPriority,
          meetingDate,
          name: 'downloadFileIfNeeded',
          size,
          url,
        },
      },
    });
    return {
      error: true,
      path: destinationPath,
    };
  }
};

const checkMissingDynamicMediaFile = async (
  media: MediaItem,
  mediaIndex: number,
) => {
  const shouldCheckFile =
    !media?.children?.length && media?.source === 'dynamic' && media?.fileUrl;
  const fileExists =
    shouldCheckFile && (await pathExists(fileUrlToPath(media.fileUrl)));
  const isMissing = shouldCheckFile && !fileExists;

  if (isMissing) {
    log(
      `    ❌ Missing media file at media[${mediaIndex}]: ${media.fileUrl}`,
      'mediaFetching',
      'error',
    );
  }

  return isMissing;
};

// The failed reads are counted for the whole app (see countFailedSqliteReads),
// and meetings are fetched two at a time: another meeting's failed reads can
// fall into this one's count. So a meeting is fetched again alone, once the
// others being fetched are done, and only that fetch can say it failed.
const meetingReads = createSharedLock();

/**
 * Fetches a meeting's media again if a database couldn't be read meanwhile: a
 * failed query looks like one without results, so the meeting would come back
 * with media missing, or none at all. Opening a damaged database again is also
 * what gets it replaced. If it still can't be read, the result says so.
 */
const fetchUntilRead = async (
  getMedia: () => Promise<MeetingMediaFetchResult>,
  attemptsLeft = 1,
): Promise<MeetingMediaFetchResult> => {
  const fetchCounted = async () => {
    const failedBefore = await countFailedSqliteReads();
    const result = await getMedia();
    const failedReads = (await countFailedSqliteReads()) - failedBefore;
    return { failedReads, result };
  };
  const { failedReads, result } = attemptsLeft
    ? await meetingReads.shared(fetchCounted)
    : await meetingReads.exclusive(fetchCounted);
  if (!failedReads) return result;

  log(
    `⚠️ ${failedReads} database reads failed while fetching the meeting's media`,
    'mediaFetching',
    'warn',
    { attemptsLeft },
  );
  if (attemptsLeft) return fetchUntilRead(getMedia, attemptsLeft - 1);
  return { ...result, error: true, incomplete: true };
};

const fetchMeetingMediaForDay = async (
  dayDate: Date,
  meetingType: null | string,
) => {
  if (meetingType === 'we') {
    log('🌅 Fetching weekend meeting media', 'mediaFetching', 'info');
    return await fetchUntilRead(() => getWeMedia(dayDate));
  }

  if (meetingType === 'mw') {
    log('🌆 Fetching midweek meeting media', 'mediaFetching', 'info');
    return await fetchUntilRead(() => getMwMedia(dayDate));
  }

  return null;
};

const getMeetingDayRefreshCandidate = async (
  day: DateInfo,
  index: number,
  meteredConnection: boolean,
) => {
  const currentStateStore = useCurrentStateStore();
  const meetingType = currentStateStore.getMeetingType(day.date);
  if (!meetingType) return null;

  if (markPastErroredMeetingComplete(day)) return null;
  if (shouldSkipMeteredMeeting(day, index, meteredConnection)) return null;

  const hasIncompleteOrErrorMeeting = day.status !== 'complete';
  if (hasIncompleteOrErrorMeeting) {
    logIncompleteMeeting(day, index, meetingType);
  }

  // dynamicMediaMapper groups media sharing an extractCaption (e.g. every
  // reference-publication citation) under a synthetic parent wrapper, with
  // the actual playable items nested in that parent's `children` - a flat
  // section.items pass alone never reaches them, so a missing file inside a
  // group (checkMissingDynamicMediaFile itself already skips the wrapper via
  // its own children-length guard) would never get detected, leaving the day
  // marked complete indefinitely even though the UI still shows it missing.
  const flattenMediaItems = (items: MediaItem[]): MediaItem[] =>
    items.flatMap((item) => [
      item,
      ...(item.children?.length ? flattenMediaItems(item.children) : []),
    ]);

  const allMedia = flattenMediaItems(
    Object.values(day.mediaSections ?? {}).flatMap(
      (section) => section.items || [],
    ),
  );
  const missingMediaCheckResults = await Promise.all(
    allMedia.map((media, mediaIndex) =>
      checkMissingDynamicMediaFile(media, mediaIndex),
    ),
  );
  const hasMissingMediaFile = missingMediaCheckResults.includes(true);
  if (hasMissingMediaFile) {
    day.status = null;
  }

  const hasDuplicates = hasDuplicateMediaUniqueIds(allMedia);
  const shouldRefresh =
    hasIncompleteOrErrorMeeting || hasMissingMediaFile || hasDuplicates;
  if (shouldRefresh) {
    log(
      `✅ Day ${index + 1} - ${day.date.toISOString().split('T')[0]} to be refreshed`,
      'mediaFetching',
      'info',
    );
  }

  return shouldRefresh ? day : null;
};

const getMeetingTypeDescription = (meetingType: null | string) => {
  switch (meetingType) {
    case 'mw':
      return 'Midweek';
    case 'we':
      return 'Weekend';
    default:
      return 'Unknown';
  }
};

const hasDuplicateMediaUniqueIds = (allMedia: MediaItem[]) => {
  const uniqueIds = allMedia.map((m) => m.uniqueId);
  const hasDuplicates = uniqueIds.length > new Set(uniqueIds).size;

  if (hasDuplicates) {
    log(
      `⚠️ Duplicate uniqueIds found: ${uniqueIds.length} total, ${new Set(uniqueIds).size} unique`,
      'mediaFetching',
      'error',
    );
  }

  return hasDuplicates;
};

const logIncompleteMeeting = (
  day: DateInfo,
  index: number,
  meetingType: string,
) => {
  log(
    `📅 Day ${index + 1} - ${day.date.toISOString().split('T')[0]}`,
    'mediaFetching',
    'info',
  );
  log(
    `🔍 Incomplete or error meeting detected: ${meetingType} - ${day.status}`,
    'mediaFetching',
    'info',
  );
};

const markPastErroredMeetingComplete = (day: DateInfo) => {
  if (!isInPast(day.date) || !day.status || day.status === 'complete') {
    return false;
  }

  log(
    `⏭️ Skipping refresh for past meeting with ${day.status} status: ${day.date.toISOString().split('T')[0]}`,
    'mediaFetching',
    'info',
  );
  day.status = 'complete';
  return true;
};

const processQueuedMeetingDay = async (day: DateInfo) => {
  const currentStateStore = useCurrentStateStore();
  const meetingType = currentStateStore.getMeetingType(day.date);
  log(
    `📅 Processing ${getMeetingTypeDescription(meetingType)} Meeting - ${day.date.toISOString().split('T')[0]}`,
    'mediaFetching',
    'info',
  );

  const fetchResult = await fetchMeetingMediaForDay(day.date, meetingType);
  if (!fetchResult) {
    log('❌ Failed to fetch media', 'mediaFetching', 'error');
    updateFetchedMeetingDayStatus(day, true);
    return;
  }

  log('✅ Media fetched successfully', 'mediaFetching', 'info');
  day.mediaSections ??= [];
  createMeetingSections(day);
  replaceMissingMediaByPubMediaId(day, fetchResult.media, {
    incomplete: fetchResult.incomplete,
  });
  updateFetchedMeetingDayStatus(day, fetchResult.error);

  // The meeting's media is listed, and its status is known. Only extras from
  // here, each through applyDayExtra: none of them can fail the day.
  repeatDayMediaInParts(day);
  // All of it is back in its place: what comes later has its own.
  if (!fetchResult.error && !fetchResult.incomplete) delete day.keptMediaOrder;
  applyDayExtra(day, 'applyFetchedSectionTitles', (dayForExtras) =>
    applyFetchedSectionTitles(dayForExtras, fetchResult.sectionTitles),
  );
};

const repeatDayMediaInParts = (day: DateInfo) => {
  applyDayExtra(day, 'repeatMediaInParts', repeatMediaInParts);
  // The lists on screen keep their own copies: they take the day's again.
  globalThis.dispatchEvent(new CustomEvent(MEDIA_LIST_RESTORED_EVENT));
};

// The document title (e.g. the specific Watchtower study article) isn't
// known until the media fetch resolves, so it's applied as a subtitle onto
// the already-created section config rather than being part of the
// standard section setup in createMeetingSections().
const applyFetchedSectionTitles = (
  day: DayForExtras,
  sectionTitles?: Partial<Record<MediaSectionIdentifier, string>>,
) => {
  if (!sectionTitles) return;
  for (const [sectionId, title] of Object.entries(sectionTitles)) {
    const section = findMediaSection(
      day.mediaSections ?? [],
      sectionId as MediaSectionIdentifier,
    );
    if (section) section.config.documentTitle = title;
  }
};

const shouldSkipMeteredMeeting = (
  day: DateInfo,
  index: number,
  meteredConnection: boolean,
) => {
  if (!meteredConnection || getDateDiff(day.date, new Date(), 'days') <= 1) {
    return false;
  }

  log(
    `Skipping day ${index + 1} - ${day.date.toISOString().split('T')[0]} because metered connection is enabled and target date is after tomorrow`,
    'mediaFetching',
    'info',
  );
  return true;
};

/**
 * Tells whether a day's media could be fetched. The only place that says a day
 * failed (ESLint checks it): only a problem with the media itself may.
 */
const updateFetchedMeetingDayStatus = (day: DateInfo, error: boolean) => {
  if (error && isInPast(day.date)) {
    log(
      `⚠️ Silencing meeting media fetch error for past date ${formatDate(day.date, 'YYYY/MM/DD')}`,
      'mediaFetching',
      'warn',
    );
    day.status = 'complete';
    return;
  }

  // eslint-disable-next-line no-restricted-syntax -- the place that does
  day.status = error ? 'error' : 'complete';
};

// Tracked so a date re-checked before its previous prune fires doesn't leave
// two redundant timers running, and so a congregation switch can cancel all
// of them via clearMeetingCheckStatusPruneTimers() instead of leaking timers
// that would otherwise mutate the next congregation's state after the fact.
const meetingCheckPruneTimers = new Map<
  string,
  ReturnType<typeof setTimeout>
>();

// Removes a resolved-with-nothing-to-download date from meetingCheckStatus
// once its popup row would have finished collapsing, so it doesn't linger
// forever. Errors are left in place - they persist like downloadProgress
// errors do, until overwritten or the congregation changes.
const scheduleMeetingCheckStatusPrune = (dateKey: string) => {
  const existingTimer = meetingCheckPruneTimers.get(dateKey);
  if (existingTimer) clearTimeout(existingTimer);

  const timer = setTimeout(() => {
    meetingCheckPruneTimers.delete(dateKey);
    const currentStateStore = useCurrentStateStore();
    if (currentStateStore.meetingCheckStatus[dateKey] !== 'complete') return;
    const hasDownloadItems = Object.values(
      currentStateStore.downloadProgress,
    ).some((item) => item.meetingDate === dateKey);
    if (hasDownloadItems) return;
    // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
    delete currentStateStore.meetingCheckStatus[dateKey];
  }, DOWNLOAD_ROW_AUTO_COLLAPSE_MS + 250);

  meetingCheckPruneTimers.set(dateKey, timer);
};

// Called when the congregation changes so a still-pending prune from the
// previous congregation can't later delete/misjudge the new one's state.
export const clearMeetingCheckStatusPruneTimers = () => {
  for (const timer of meetingCheckPruneTimers.values()) clearTimeout(timer);
  meetingCheckPruneTimers.clear();
};

/**
 * Reads files of a publication's EPUB as text, without downloading the rest of
 * it: pictures are nearly all of its size.
 * @returns The files' text, in the order asked, or null if the language has
 * no EPUB of it or it couldn't be read now.
 */
const readEpubFiles = async (
  publication: PublicationFetcher,
  names: string[],
): Promise<null | string[]> => {
  const { langwritten } = publication;
  if (!langwritten) return null;
  const outputDir = join(await getTempPath(), `epub-${uuid()}`);
  try {
    const info = await getPubMediaLinks(
      { ...publication, fileformat: 'EPUB' },
      undefined,
      true,
    );
    const link = info?.files?.[langwritten]?.EPUB?.find((file) =>
      isMediaLink(file),
    );
    if (!link?.file.url || !link.filesize) return null;

    const result = await extractFromRemoteJwpub(
      {
        checksum: link.file.checksum,
        size: link.filesize,
        url: link.file.url,
      },
      outputDir,
      { epub: true, names },
    );
    if (!result.ok) {
      log(
        `[readEpubFiles] Could not read ${names.join(', ')} of ${link.file.url}: ${result.reason}`,
        'mediaFetching',
        'warn',
      );
      return null;
    }
    return await Promise.all(
      result.files.map((file) => readFile(file, 'utf8')),
    );
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { langwritten, name: 'readEpubFiles', names } },
    });
    return null;
  } finally {
    await remove(outputDir).catch(() => undefined);
  }
};

/**
 * Finds the workbook week or the study article of a meeting.
 * @returns The publication it's in and its MepsDocumentId, the same in every
 * language, or null if there's none.
 */
const getMeetingDocument = async (date: Date, meeting: 'mw' | 'we') => {
  const { db, docId, publication } =
    meeting === 'mw'
      ? await getMidweekDocument(date)
      : await getWeekendIssueWithFallback(getSpecificWeekday(date, 0), date);
  if (!db || docId < 0) return null;
  const [document] = await executeQuery<{ MepsDocumentId: number }>(
    db,
    'SELECT MepsDocumentId FROM Document WHERE DocumentId = ?',
    [docId],
  );
  if (!document?.MepsDocumentId) return null;
  return { mepsDocumentId: document.MepsDocumentId, publication };
};

const parseMeetingProgram = (
  meeting: 'mw' | 'we',
  [page = '', styles = '']: string[],
  useTitles: boolean,
): Pick<MeetingProgram, 'parts' | 'wtColor'> | { found: string } => {
  if (meeting === 'we') {
    const result = parseArticleColor(page, styles);
    return 'color' in result ? { wtColor: result.color } : result;
  }
  const result = parseMidweekParts(page);
  if ('found' in result || useTitles) return result;
  return { parts: result.parts.map((part) => ({ ...part, title: '' })) };
};

/**
 * Reads the program of a meeting from its publication's EPUB: the workbook's
 * parts, or the study article's color. What can't be read or isn't as expected
 * in a language is looked for in the next one.
 * @returns The program, or null if it can't be read for now.
 */
const readMeetingProgram = async (
  date: Date,
  meeting: 'mw' | 'we',
  lang: JwLangCode,
  langFallback?: JwLangCode | null,
): Promise<MeetingProgram | null> => {
  const document = await getMeetingDocument(date, meeting);
  if (!document) return null;
  const { mepsDocumentId, publication } = document;
  const { issue, pub }: PublicationFetcher = publication;
  const names = [getEpubPage(mepsDocumentId)];
  if (meeting === 'we') names.push(EPUB_STYLES);

  let program: MeetingProgram | null = null;
  const unexpected: Record<string, string> = {};
  for (const { lang: langwritten, useTitles } of getProgramLanguages([
    publication.langwritten,
    lang,
    langFallback,
  ])) {
    const files = await readEpubFiles({ issue, langwritten, pub }, names); // NOSONAR: sequential - stops at first match
    if (!files) continue;
    const result = parseMeetingProgram(meeting, files, useTitles);
    if (!('found' in result)) {
      program = { lang, meeting, ...result };
      break;
    }
    unexpected[langwritten] = result.found;
    // Kept without parts or a color, so it isn't read and reported again
    // each time: the meeting's usual ones are used.
    program = { lang, meeting };
  }
  if (Object.keys(unexpected).length) {
    errorCatcher(new Error('Unexpected meeting program in the EPUB'), {
      contexts: {
        fn: {
          found: unexpected,
          issue,
          mepsDocumentId,
          name: 'readMeetingProgram',
          pub,
        },
      },
    });
  }
  return program;
};

/** Without media from its publication, a day's publication isn't there yet. */
const hasFetchedMedia = (day: DateInfo) =>
  !!day.mediaSections?.some((section) =>
    section.items?.some((item) => item.source === 'dynamic'),
  );

// The days whose program is being read, by profile and date.
const programReads = new Set<string>();

/**
 * Keeps the program of a day's meeting on the day, for the timer, the media
 * list and the Watchtower Study's color. They do without it until it's read,
 * and so does the day's status: a program that can't be read is only missing.
 */
const updateMeetingProgram = async (day: DateInfo) => {
  const { currentCongregation, currentSettings, getMeetingType, online } =
    useCurrentStateStore();
  // Looking for it offline would only show a failed download.
  if (!online) return;
  const key = `${currentCongregation}-${formatDate(day.date, 'YYYYMMDD')}`;
  if (programReads.has(key)) return;
  programReads.add(key);
  try {
    const lang = currentSettings?.lang;
    const meeting = getMeetingType(day.date);
    if (!lang || !meeting) return;
    if (day.program?.lang === lang && day.program.meeting === meeting) return;
    if (isInPast(day.date) || isReplacedByMemorial(day.date)) return;

    const program = await readMeetingProgram(
      dateFromString(day.date),
      meeting,
      lang,
      currentSettings.langFallback,
    );
    // Another profile was opened meanwhile: this may be its program.
    if (useCurrentStateStore().currentCongregation !== currentCongregation) {
      return;
    }
    if (program) day.program = program;
    // Another meeting's or language's: worse than none.
    else delete day.program;
    repeatDayMediaInParts(day);
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { date: key, name: 'updateMeetingProgram' } },
    });
  } finally {
    programReads.delete(key);
  }
};

/**
 * Fetches the media of a day again, once, to know which parts share some: an
 * earlier version of M³ didn't keep it. Its files are already there.
 */
const updateSharedMedia = async (day: DateInfo) => {
  if (!day.program?.parts?.some(({ title }) => title)) return;
  const { getMeetingType } = useCurrentStateStore();
  const result = await fetchMeetingMediaForDay(
    day.date,
    getMeetingType(day.date),
  );
  // The day is complete without it: a failure changes neither its media nor
  // its status.
  if (!result || result.error || result.incomplete) return;
  replaceMissingMediaByPubMediaId(day, result.media);
  repeatDayMediaInParts(day);
};

/** Reads the programs of days whose media was already there, one by one. */
const updateMeetingPrograms = async (days: DateInfo[]) => {
  const { currentCongregation } = useCurrentStateStore();
  const queue = queues.meetings[currentCongregation];
  for (const day of days) {
    const isNew = !day.program;
    await updateMeetingProgram(day); // NOSONAR: sequential - in the background, a few requests per day
    if (useCurrentStateStore().currentCongregation !== currentCongregation) {
      return;
    }
    if (!isNew || !day.program) continue;
    try {
      await queue?.add(() => updateSharedMedia(day)); // NOSONAR: sequential - same
    } catch (error) {
      errorCatcher(error, {
        contexts: {
          fn: {
            date: formatDate(day.date, 'YYYYMMDD'),
            name: 'updateMeetingPrograms',
          },
        },
      });
    }
  }
};

export const fetchMedia = async () => {
  // Set synchronously (before the first await) so anything reacting to it -
  // e.g. MediaCalendarPage's error/missing-media notifications and the
  // per-day skeleton - sees "a refresh just started" immediately, rather
  // than for however long it takes this function to actually reach the
  // point of updating each day's real status. Without this, switching
  // congregations (or any other fetchMedia() trigger) has a window where
  // stale leftover status from before the refresh is still all that's
  // available, and gets shown as if it were current.
  const currentStateStore = useCurrentStateStore();
  currentStateStore.mediaRefreshPending = true;
  // Swept in the finally below: if anything throws after a day is flagged
  // 'checking' but before its own per-day .finally() gets a chance to
  // settle it (e.g. formatDate throwing on a malformed date mid-batch),
  // that day would otherwise sit under a skeleton until the next refresh
  // cycle instead of resolving to a real status right away.
  const checkingDateKeys = new Set<string>();
  try {
    await waitForCacheClear();

    // Live demo-mode gate: also returns early while a dev has demo mode
    // enabled at runtime, so a refresh can't overwrite the seeded demo media.
    if (isDemoModeActive()) return;

    if (
      !currentStateStore.currentCongregation ||
      !!currentStateStore.currentSettings?.disableMediaFetching
    ) {
      log(
        '⏭️ Media fetching disabled or no congregation',
        'mediaFetching',
        'info',
      );
      return;
    }

    const jwStore = useJwStore();

    if (!jwStore.urlVariables.base || !jwStore.urlVariables.mediator) {
      log(
        '⚠️ Missing URL variables for media fetching',
        'mediaFetching',
        'warn',
      );
      return;
    }

    updateLookupPeriod();

    const dedupeDays = (days: DateInfo[]) => {
      try {
        const dayMap = new Map<string, DateInfo>();

        for (const day of days) {
          const dateKey = new Date(day.date).toISOString().split('T')[0]; // Use yyyy-mm-dd format as key
          if (!dateKey) continue;

          if (dayMap.has(dateKey)) {
            const existing = dayMap.get(dateKey);
            if (!existing) continue;

            const preferCurrent =
              day.status === 'complete' ||
              (existing.status === 'error' && day.status === 'error');

            if (preferCurrent) {
              dayMap.set(dateKey, day);
            }
          } else {
            dayMap.set(dateKey, day);
          }
        }

        return Array.from(dayMap.values());
      } catch (error) {
        errorCatcher(error);
        return days;
      }
    };

    const rawDays =
      jwStore.lookupPeriod[currentStateStore.currentCongregation] || [];
    const uniqueDays = dedupeDays(rawDays);

    if (uniqueDays.length !== rawDays.length) {
      log(
        `📊 Reduced days from ${rawDays.length} to ${uniqueDays.length}`,
        'mediaFetching',
        'info',
      );
      jwStore.lookupPeriod[currentStateStore.currentCongregation] = uniqueDays;
    }

    log(`🔍 Day Analysis`, 'mediaFetching', 'info');
    const pickMeetingsToFetch = async () =>
      (
        await Promise.all(
          jwStore.lookupPeriod[currentStateStore.currentCongregation]?.map(
            (day, index) =>
              getMeetingDayRefreshCandidate(
                day,
                index,
                !!currentStateStore.currentSettings?.meteredConnection,
              ),
          ) || [],
        )
      ).filter((day) => !!day);

    let meetingsToFetch = await pickMeetingsToFetch();
    // The cache started being cleared meanwhile: pick again from what's left
    // in it. Nothing is awaited between this check and the 'checking' status
    // below, which the next clear waits for (see deleteCacheFiles).
    while (isClearingCache()) {
      await waitForCacheClear();
      meetingsToFetch = await pickMeetingsToFetch();
    }

    meetingsToFetch.forEach((day) => {
      day.status = null;
      const dateKey = formatDate(day.date, 'YYYYMMDD');
      currentStateStore.meetingCheckStatus[dateKey] = 'checking';
      checkingDateKeys.add(dateKey);
    });
    // Every day's fate is now determined: candidates are flagged 'checking'
    // above, everything else was left exactly as it was. From here on,
    // per-day meetingCheckStatus is the authoritative signal - this global
    // flag only needed to cover the gap before that determination existed.
    // Clearing it now (rather than waiting for the whole queue below,
    // including downloads, to finish) matters because a day not part of
    // meetingsToFetch (e.g. one that already has valid media) would
    // otherwise sit under a skeleton for however long the OTHER days in this
    // batch take to download, despite its own status already being settled.
    currentStateStore.mediaRefreshPending = false;
    if (queues.meetings[currentStateStore.currentCongregation]) {
      queues.meetings[currentStateStore.currentCongregation]?.start();
    } else {
      queues.meetings[currentStateStore.currentCongregation] =
        await createQueue(2);
    }
    const queue = queues.meetings[currentStateStore.currentCongregation];
    if (meetingsToFetch.length) {
      log(
        `📋 Meetings to process: ${meetingsToFetch.length}`,
        'mediaFetching',
        'info',
      );
    }
    for (const day of meetingsToFetch) {
      const dateKey = formatDate(day.date, 'YYYYMMDD');
      try {
        queue
          ?.add(async () => processQueuedMeetingDay(day))
          .catch((error) => {
            log('❌ Error during media processing:', 'mediaFetching', 'error');
            // Once its media is listed, what fails after it doesn't matter.
            if (day.status !== 'complete') {
              updateFetchedMeetingDayStatus(day, true);
            }
            errorCatcher(error, {
              contexts: { fn: { dateKey, name: 'fetchMedia' } },
            });
          })
          .finally(() => {
            currentStateStore.meetingCheckStatus[dateKey] =
              day.status === 'error' ? 'error' : 'complete';
            scheduleMeetingCheckStatusPrune(dateKey);
            if (hasFetchedMedia(day)) void updateMeetingProgram(day);
          });
      } catch (error) {
        errorCatcher(error);
        updateFetchedMeetingDayStatus(day, true);
        currentStateStore.meetingCheckStatus[dateKey] = 'error';
      }
    }
    const metered = !!currentStateStore.currentSettings?.meteredConnection;
    void updateMeetingPrograms(
      (
        jwStore.lookupPeriod[currentStateStore.currentCongregation] ?? []
      ).filter(
        (day, index) =>
          hasFetchedMedia(day) &&
          !meetingsToFetch.includes(day) &&
          !shouldSkipMeteredMeeting(day, index, metered),
      ),
    );
    // No queue.clear() afterwards: this run's days are all done once the
    // queue is idle, so anything queued since belongs to an overlapping
    // fetchMedia() run sharing this congregation's queue. p-queue 10's
    // clear() rejects those tasks with an AbortError, which their .catch()
    // above would report and turn into an error status for their days.
    await queue?.onIdle();
    await ensureWatchedMeetingDayFolders();
    downloadBackgroundMusic();
    log('✅ All media processing completed', 'mediaFetching', 'info');
    void exportAllDays();
  } catch (error) {
    log('❌ Error in fetchMedia:', 'mediaFetching', 'error');
    errorCatcher(error);
  } finally {
    currentStateStore.mediaRefreshPending = false;
    checkingDateKeys.forEach((dateKey) => {
      if (currentStateStore.meetingCheckStatus[dateKey] === 'checking') {
        currentStateStore.meetingCheckStatus[dateKey] = 'error';
      }
    });
  }
};

// Database checks in flight, keyed by publication directory, so concurrent
// lookups of one publication share a single probe - and, if the file turns
// out to be damaged, a single re-extraction instead of deleting each other's
// freshly extracted copy.
const ongoingDbChecks = new Map<string, Promise<string | undefined>>();

/**
 * Re-extracts a publication's damaged .db from its JWPUB. If even the fresh
 * copy is unreadable, the JWPUB itself is suspect, so everything extracted
 * from it is removed and the next lookup downloads and extracts it anew.
 * @param dbFile The damaged database file
 * @param jwpubPath The JWPUB it was extracted from
 * @param publicationDirectory The directory both live in
 * @returns The path of the readable, re-extracted database
 */
const reextractCorruptDb = async (
  dbFile: string,
  jwpubPath: string,
  publicationDirectory: string,
) => {
  const currentState = useCurrentStateStore();
  log(
    `[getDbFromJWPUB] ${dbFile} is corrupt, re-extracting it from ${jwpubPath}`,
    'mediaFetching',
    'warn',
  );

  // Releases the worker's handle on the file (and its corrupt mark) first,
  // so the delete doesn't fail with EBUSY/EPERM on Windows.
  await closeSqliteConnection(dbFile);
  await remove(dbFile);
  // unzipJwpub skips a directory it already extracted this session.
  currentState.extractedFiles[publicationDirectory] = undefined;
  await unzipJwpub(jwpubPath, publicationDirectory);

  const reextractedDb = await findDb(publicationDirectory);
  if (reextractedDb && !(await isSqliteDbCorrupt(reextractedDb))) {
    return reextractedDb;
  }

  if (reextractedDb) await closeSqliteConnection(reextractedDb);
  await Promise.all(
    [reextractedDb, join(publicationDirectory, 'contents'), jwpubPath]
      .filter((path): path is string => !!path)
      .map((path) => remove(path).catch(() => undefined)),
  );
  currentState.extractedFiles[publicationDirectory] = undefined;
  throw new Error('Publication database still corrupt after re-extraction');
};

/**
 * Returns the publication's extracted .db once it is readable, re-extracting
 * it if the existing copy is damaged. A crash or power loss mid-extraction
 * can leave a .db SQLite can't read ("file is not a database", "database
 * disk image is malformed"), and since extraction only runs when the .db is
 * missing or the JWPUB is new, that copy used to be reused on every launch,
 * silently emptying every query against it (MMM-V2-3JJ).
 * @param jwpubPath The JWPUB the database is extracted from
 * @param publicationDirectory The directory it is extracted to
 * @returns The readable database's path, or `undefined` if there is none
 */
export const getReadableDb = (
  jwpubPath: string,
  publicationDirectory: string,
) => {
  let check = ongoingDbChecks.get(publicationDirectory);
  if (!check) {
    check = (async () => {
      const dbFile = await findDb(publicationDirectory);
      if (!dbFile || !(await isSqliteDbCorrupt(dbFile))) return dbFile;
      return reextractCorruptDb(dbFile, jwpubPath, publicationDirectory);
    })().finally(() => ongoingDbChecks.delete(publicationDirectory));
    ongoingDbChecks.set(publicationDirectory, check);
  }
  return check;
};

/**
 * Like {@link getDbFromJWPUB}, but also says why no db was returned:
 * 'download' (the jwpub download failed - already surfaced as a download
 * error), 'error' (extraction failed - already reported here), or
 * 'missing' (extracted fine, but no .db inside).
 */
const loadDbFromJWPUB = async (
  publication: PublicationFetcher,
  meetingDate?: string,
  progressCategory?: FileDownloader['progressCategory'],
): Promise<{
  db: null | string;
  failure?: 'download' | 'error' | 'missing';
}> => {
  let jwpubPath: string | undefined;
  let publicationDirectory: string | undefined;
  try {
    const jwpub = await downloadJwpub(
      publication,
      meetingDate,
      progressCategory,
    );
    if (jwpub.error) return { db: null, failure: 'download' };
    jwpubPath = jwpub.path;
    publicationDirectory = await getPublicationDirectory(publication);
    if (jwpub.new || !(await findDb(publicationDirectory))) {
      await unzipJwpub(jwpub.path, publicationDirectory);
    }
    const dbFile = await getReadableDb(jwpub.path, publicationDirectory);
    return dbFile ? { db: dbFile } : { db: null, failure: 'missing' };
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          args: { jwpubPath, meetingDate, publication, publicationDirectory },
          name: 'getDbFromJWPUB',
        },
      },
    });
    return { db: null, failure: 'error' };
  }
};

export const getDbFromJWPUB = async (
  publication: PublicationFetcher,
  meetingDate?: string,
  progressCategory?: FileDownloader['progressCategory'],
) => (await loadDbFromJWPUB(publication, meetingDate, progressCategory)).db;

/**
 * Marks a publication folder holding only the database and some pictures of
 * a JWPUB, read from the server without downloading the JWPUB (see
 * getCitedPublicationDb): which version of the JWPUB they came from, and
 * where its other files are, to fetch them the same way when needed.
 */
const PARTIAL_JWPUB_MARKER = '.partial-jwpub.json';

interface PartialJwpubMarker {
  index: RemoteJwpubIndex;
  source: RemoteJwpubSource;
}

const readPartialJwpubMarker = async (
  publicationDirectory: string,
): Promise<PartialJwpubMarker | undefined> => {
  try {
    const marker = (await fs.readJSON(
      join(publicationDirectory, PARTIAL_JWPUB_MARKER),
    )) as Partial<PartialJwpubMarker>;
    return marker?.source?.url && Array.isArray(marker.index?.entries)
      ? (marker as PartialJwpubMarker)
      : undefined;
  } catch {
    return undefined;
  }
};

const readPublicationFolder = async (publicationDirectory: string) => {
  try {
    return await readdir(publicationDirectory, true);
  } catch {
    return [];
  }
};

const hasJwpubFile = (folderItems: FileItem[]) =>
  folderItems.some(
    (item) => item.isFile && item.name.toLowerCase().endsWith('.jwpub'),
  );

/**
 * Removes the marker and the files read from an earlier version of a
 * partial JWPUB, so nothing of that version stays next to a newer one.
 */
const removePartialJwpubFiles = async (
  publicationDirectory: string,
  marker: PartialJwpubMarker,
) => {
  const listed = new Set(marker.index.entries.map((entry) => entry.name));
  const present = (await readPublicationFolder(publicationDirectory)).filter(
    (item) => item.isFile && listed.has(item.name),
  );
  for (const item of present) {
    const path = join(publicationDirectory, item.name);
    if (item.name.endsWith('.db')) {
      await closeSqliteConnection(path).catch(() => undefined); // NOSONAR: sequential - few files, before removing them
    }
    await remove(path).catch(() => undefined); // NOSONAR: sequential - few files
  }
  await remove(join(publicationDirectory, PARTIAL_JWPUB_MARKER)).catch(
    () => undefined,
  );
};

/**
 * Reads only the database of a publication's JWPUB from the server, or
 * reuses the one read earlier if the JWPUB hasn't changed since. Falls back
 * to downloading the JWPUB on anything unexpected.
 */
const loadCitedPublicationDb = async (
  publication: PublicationFetcher,
  meetingDate?: string,
): Promise<null | string> => {
  const publicationDirectory = await getPublicationDirectory(publication);
  const folderItems = await readPublicationFolder(publicationDirectory);
  const marker = await readPartialJwpubMarker(publicationDirectory);
  if (hasJwpubFile(folderItems)) {
    if (marker) {
      await remove(join(publicationDirectory, PARTIAL_JWPUB_MARKER)).catch(
        () => undefined,
      );
    }
    return getDbFromJWPUB(publication, meetingDate);
  }

  const existingDb = await findDb(publicationDirectory);
  const mediaLink = await getJwpubMediaLink(
    { ...publication },
    meetingDate,
    true,
  );
  if (!mediaLink?.file.url || !mediaLink.filesize) {
    // Offline, or the publication media API didn't answer: the database read
    // earlier still serves, and without one the full download reports why.
    if (marker && existingDb) return existingDb;
    return getDbFromJWPUB(publication, meetingDate);
  }

  await updateLastUsedDate(publicationDirectory, meetingDate || new Date()); // NOSONAR: '' means not set
  const source: RemoteJwpubSource = {
    checksum: mediaLink.file.checksum,
    size: mediaLink.filesize,
    url: mediaLink.file.url,
  };
  if (
    marker &&
    existingDb &&
    marker.source.checksum === source.checksum &&
    marker.source.size === source.size
  ) {
    return existingDb;
  }

  if (marker) await removePartialJwpubFiles(publicationDirectory, marker);
  else if (existingDb) await closeSqliteConnection(existingDb);

  const result = await extractFromRemoteJwpub(source, publicationDirectory, {
    db: true,
  });
  const db = result.ok ? result.files[0] : undefined;
  if (result.ok && db) {
    await fs.writeFile(
      join(publicationDirectory, PARTIAL_JWPUB_MARKER),
      JSON.stringify({ index: result.index, source }),
    );
    log(
      `[getCitedPublicationDb] Read ${db} from ${source.url}: ${result.bytes} bytes instead of the ${source.size}-byte JWPUB`,
      'mediaFetching',
      'info',
    );
    return db;
  }

  log(
    `[getCitedPublicationDb] Could not read the database of ${source.url} on its own (${result.ok ? 'no file extracted' : result.reason}), after ${result.bytes} bytes. Downloading the JWPUB instead.`,
    'mediaFetching',
    'warn',
  );
  return getDbFromJWPUB(publication, meetingDate);
};

const ongoingCitedPublicationDbs = new Map<string, Promise<null | string>>();

/**
 * The database of a publication a meeting part cites. Unless its JWPUB is
 * already downloaded, only the database is read from the server, with HTTP
 * range requests, and later only the pictures of the paragraphs cited
 * (ensureCitedPublicationFiles): a cited publication is mostly needed for a
 * few pictures, and its JWPUB holds them all. Anything unexpected falls back
 * to downloading the JWPUB, as for any other publication.
 * @param publication The publication cited
 * @param meetingDate The meeting it is cited in
 * @returns The database's path, or null without one
 */
export const getCitedPublicationDb = async (
  publication: PublicationFetcher,
  meetingDate?: string,
): Promise<null | string> => {
  const key = getPubId(publication, true);
  let pending = ongoingCitedPublicationDbs.get(key);
  if (!pending) {
    pending = loadCitedPublicationDb(publication, meetingDate)
      .catch((error: unknown) => {
        errorCatcher(error, {
          contexts: {
            fn: {
              args: { meetingDate, publication },
              name: 'getCitedPublicationDb',
            },
          },
        });
        return getDbFromJWPUB(publication, meetingDate);
      })
      .finally(() => ongoingCitedPublicationDbs.delete(key));
    ongoingCitedPublicationDbs.set(key, pending);
  }
  return pending;
};

const MEDIA_ITEM_FILE_KEYS = [
  'FilePath',
  'LinkedPreviewFilePath',
  'CoverPictureFilePath',
] as const;

/**
 * Fetches the files a cited publication's media items need that its folder
 * lacks, when only its database was read from the server
 * (getCitedPublicationDb). Anything unexpected falls back to downloading the
 * JWPUB, which brings every file.
 * @param publication The publication cited
 * @param items Its media items, with full file paths
 * @param meetingDate The meeting it is cited in
 */
export const ensureCitedPublicationFiles = async (
  publication: PublicationFetcher,
  items: MultimediaItem[],
  meetingDate?: string,
) => {
  try {
    const publicationDirectory = await getPublicationDirectory(publication);
    const marker = await readPartialJwpubMarker(publicationDirectory);
    if (!marker) return;
    const folderItems = await readPublicationFolder(publicationDirectory);
    if (hasJwpubFile(folderItems)) return;

    const listed = new Map(
      marker.index.entries.map((entry) => [entry.name, entry]),
    );
    const present = new Map(folderItems.map((item) => [item.name, item]));
    const names = new Set<string>();
    for (const item of items) {
      for (const key of MEDIA_ITEM_FILE_KEYS) {
        const name = item[key] ? basename(item[key]) : '';
        const entry = listed.get(name);
        if (entry && present.get(name)?.size !== entry.size) names.add(name);
      }
    }
    if (!names.size) return;

    const result = await extractFromRemoteJwpub(
      marker.source,
      publicationDirectory,
      { index: marker.index, names: [...names] },
    );
    if (result.ok) {
      log(
        `[ensureCitedPublicationFiles] Read ${[...names].join(', ')} from ${marker.source.url}: ${result.bytes} bytes`,
        'mediaFetching',
        'info',
      );
      return;
    }

    log(
      `[ensureCitedPublicationFiles] Could not read ${[...names].join(', ')} from ${marker.source.url} (${result.reason}), after ${result.bytes} bytes. Downloading the JWPUB instead.`,
      'mediaFetching',
      'warn',
    );
    // The files read so far stay: offline, the download fails too, and they
    // still serve every item they did, the missing files being read the next
    // time. Once the JWPUB is there, its extraction keeps those of the right
    // size, adds the others, and the marker goes (getCitedPublicationDb).
    await getDbFromJWPUB(publication, meetingDate);
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          args: { meetingDate, publication },
          name: 'ensureCitedPublicationFiles',
        },
      },
    });
  }
};

export const resolveFilePath = async (
  targetPath: string,
): Promise<string | undefined> => {
  try {
    if (!targetPath) return undefined;

    // Check if the file exists
    if (await pathExists(targetPath)) return targetPath;

    // If it doesn't exist, try to find it (handling missing extension)
    const dir = dirname(targetPath);
    const name = basename(targetPath, extname(targetPath));

    if (await pathExists(dir)) {
      const files = await readdir(dir);
      const match = files.find((file) => {
        const fileNameWithoutExt = basename(file.name, extname(file.name));
        return fileNameWithoutExt === name;
      });

      if (match) {
        return join(dir, match.name);
      }
    }

    return undefined;
  } catch (error) {
    errorCatcher(error);
    return undefined;
  }
};

export const resolveMultimediaPreviewPath = async (
  item: MultimediaItem,
): Promise<string | undefined> => {
  try {
    // Determine the preferred path
    const targetPath = isImage(item.FilePath)
      ? item.FilePath
      : item.LinkedPreviewFilePath;

    if (!targetPath) return undefined;

    return resolveFilePath(targetPath);
  } catch (error) {
    errorCatcher(error);
    return undefined;
  }
};

interface StudyBibleMediaResult {
  bibleBookDocumentsEndAtId: null | number;
  bibleBookDocumentsStartAtId: null | number;
  mediaItems: MultimediaItem[];
}

interface StudyBibleResult {
  nwtDb: null | string;
  nwtStyDb: null | string;
  nwtStyDb_E: null | string;
  nwtStyPublication: null | PublicationFetcher;
  nwtStyPublication_E: PublicationFetcher;
}

const studyBibleNwtStyPublication_E: PublicationFetcher = {
  fileformat: 'JWPUB',
  langwritten: 'E',
  pub: 'nwtsty',
};

const studyBibleCache = new Map<string, Promise<StudyBibleResult>>();
const studyBibleBooksCache = new Map<
  string,
  Promise<Record<number, MultimediaItem>>
>();
const studyBibleCategoriesCache = new Map<
  string,
  Promise<{ Title: string }[]>
>();
const studyBibleMediaCache = new Map<string, Promise<StudyBibleMediaResult>>();

const getEmptyStudyBibleResult = (): StudyBibleResult => ({
  nwtDb: null,
  nwtStyDb: null,
  nwtStyDb_E: null,
  nwtStyPublication: null,
  nwtStyPublication_E: studyBibleNwtStyPublication_E,
});

const getStudyBibleCacheKey = (
  cacheFolder: null | string | undefined,
  languages: JwLangCode[],
) => [cacheFolder || 'default', languages.join(':') || 'none'].join(':'); // NOSONAR: '' means not set

const getStudyBibleLanguages = () => {
  const currentStateStore = useCurrentStateStore();
  return [
    ...new Set([
      currentStateStore.currentSettings?.lang,
      currentStateStore.currentSettings?.langFallback,
    ]),
  ].filter((l): l is JwLangCode => !!l);
};

const getCurrentStudyBibleCacheKey = () => {
  const currentStateStore = useCurrentStateStore();
  return getStudyBibleCacheKey(
    currentStateStore.currentSettings?.cacheFolder,
    getStudyBibleLanguages(),
  );
};

const getStudyBibleMediaCacheKey = (
  bookNumber?: number,
  chapterNumber?: number,
) =>
  [
    getCurrentStudyBibleCacheKey(),
    bookNumber ?? 'all-books',
    chapterNumber ?? 'all-chapters',
  ].join(':');

const getStudyBibleDb = (publication: PublicationFetcher) =>
  getDbFromJWPUB(publication, undefined, 'study-bible');

const getStudyBible = async () => {
  const languages = getStudyBibleLanguages();
  const cacheKey = getStudyBibleCacheKey(
    useCurrentStateStore().currentSettings?.cacheFolder,
    languages,
  );

  if (!studyBibleCache.has(cacheKey)) {
    studyBibleCache.set(
      cacheKey,
      (async (): Promise<StudyBibleResult> => {
        const nwtStyDb_E_Promise = getStudyBibleDb(
          studyBibleNwtStyPublication_E,
        );

        const nwtStyPromise = (async () => {
          let nwtStyDb: null | string = null;
          let nwtStyPublication: null | PublicationFetcher = null;

          for (const langwritten of languages) {
            if (langwritten === 'E') {
              nwtStyDb = await nwtStyDb_E_Promise; // NOSONAR: sequential - stops at first match
              nwtStyPublication = studyBibleNwtStyPublication_E;
              break;
            }

            nwtStyPublication = {
              fileformat: 'JWPUB',
              langwritten,
              pub: 'nwtsty',
            };
            nwtStyDb = await getStudyBibleDb(nwtStyPublication); // NOSONAR: sequential - stops at first match
            if (nwtStyDb) break;
          }

          const nwtStyDb_E = await nwtStyDb_E_Promise;

          if (!nwtStyDb) {
            nwtStyPublication = studyBibleNwtStyPublication_E;
            nwtStyDb = nwtStyDb_E;
          }

          return {
            nwtStyDb,
            nwtStyDb_E,
            nwtStyPublication,
            nwtStyPublication_E: studyBibleNwtStyPublication_E,
          };
        })();

        // Fallback to NWT if NWTSTY is missing (for book names)
        const nwtPromise = (async () => {
          for (const langwritten of languages) {
            const nwtPublication: PublicationFetcher = {
              fileformat: 'JWPUB',
              langwritten,
              pub: 'nwt',
            };
            const nwtDb = await getStudyBibleDb(nwtPublication); // NOSONAR: sequential - stops at first match
            if (nwtDb) return nwtDb;
          }

          return null;
        })();

        const [nwtStyResult, nwtDb] = await Promise.all([
          nwtStyPromise,
          nwtPromise,
        ]);

        const result = {
          nwtDb,
          ...nwtStyResult,
        };

        if (!result.nwtDb && !result.nwtStyDb && !result.nwtStyDb_E) {
          studyBibleCache.delete(cacheKey);
        }

        return result;
      })().catch((error: unknown) => {
        studyBibleCache.delete(cacheKey);
        errorCatcher(error);
        return getEmptyStudyBibleResult();
      }),
    );
  }

  return studyBibleCache.get(cacheKey) ?? getEmptyStudyBibleResult();
};

export const getStudyBibleBooks: () => Promise<
  Record<number, MultimediaItem>
> = async () => {
  const cacheKey = getCurrentStudyBibleCacheKey();
  if (!studyBibleBooksCache.has(cacheKey)) {
    studyBibleBooksCache.set(
      cacheKey,
      getStudyBibleBooksUncached().then((result) => {
        if (!Object.keys(result).length) {
          studyBibleBooksCache.delete(cacheKey);
        }

        return result;
      }),
    );
  }

  return studyBibleBooksCache.get(cacheKey) ?? {};
};

const getStudyBibleBooksUncached: () => Promise<
  Record<number, MultimediaItem>
> = async () => {
  try {
    const {
      nwtDb,
      nwtStyDb,
      nwtStyDb_E,
      nwtStyPublication,
      nwtStyPublication_E,
    } = await getStudyBible();
    if (!nwtStyDb || !nwtStyPublication) return {};

    const bibleBooksQuery = `
      SELECT DISTINCT
          Document.*, 
          BibleBook.*, 
          SummaryDocument.DocumentId AS SummaryDocumentId,
          CoverMultimedia.FilePath AS CoverPictureFilePath
      FROM 
          Document
      INNER JOIN 
          BibleBook ON BibleBook.BookDocumentId = Document.DocumentId
      LEFT JOIN 
          Document AS SummaryDocument ON SummaryDocument.DocumentId = BibleBook.IntroDocumentId
      LEFT JOIN 
          DocumentMultimedia ON 
              DocumentMultimedia.DocumentId IN (Document.DocumentId, SummaryDocument.DocumentId)
      LEFT JOIN 
          Multimedia AS CoverMultimedia ON 
              CoverMultimedia.CategoryType = 9 AND CoverMultimedia.MultimediaId = DocumentMultimedia.MultimediaId
      WHERE 
          Document.Type = 2;
    `;

    const bibleBookItems = await executeQuery<MultimediaItem>(
      nwtStyDb,
      bibleBooksQuery,
    );

    if (nwtStyDb_E && nwtStyDb_E !== nwtStyDb) {
      const englishBookItems = await executeQuery<MultimediaItem>(
        nwtStyDb_E,
        bibleBooksQuery,
      );

      englishBookItems.forEach((englishItem) => {
        const styItem = bibleBookItems.find(
          (item) => englishItem.BibleBookId === item.BibleBookId,
        );
        if (styItem && !styItem.CoverPictureFilePath) {
          styItem.MepsLanguageIndex = englishItem.MepsLanguageIndex;
          styItem.CoverPictureFilePath = englishItem.CoverPictureFilePath;
        }
      });
    }

    if (nwtDb) {
      const bibleBooksSimpleQuery = `
      SELECT ChapterNumber, Title
      FROM 
          Document
      WHERE
          Class = 1
    `;

      const bibleBookLocalNames = await executeQuery<{
        ChapterNumber: number;
        Title: string;
      }>(nwtDb, bibleBooksSimpleQuery);

      bibleBookLocalNames.forEach((localItem) => {
        const styItem = bibleBookItems.find(
          (item) =>
            Number(item.BibleBookId) === Number(localItem.ChapterNumber),
        );
        if (styItem) {
          styItem.Title = localItem.Title;
        } else {
          // Add missing book from NWT
          bibleBookItems.push({
            BibleBookId: localItem.ChapterNumber,
            CoverPictureFilePath: '',
            FilePath: '',
            // Add other necessary default properties
            MepsLanguageIndex: 0, // Default to English
            Title: localItem.Title,
          } as MultimediaItem);
        }
      });
    }

    const chapterCountsQuery = `
      SELECT BookNumber, COUNT(*) as ChapterCount 
      FROM BibleChapter 
      GROUP BY BookNumber
    `;
    const chapterCounts = await executeQuery<{
      BookNumber: number;
      ChapterCount: number;
    }>(nwtStyDb, chapterCountsQuery);

    if (nwtDb) {
      const chapterCountsNwt = await executeQuery<{
        BookNumber: number;
        ChapterCount: number;
      }>(nwtDb, chapterCountsQuery);

      chapterCountsNwt.forEach((nwtCount) => {
        if (!chapterCounts.some((c) => c.BookNumber === nwtCount.BookNumber)) {
          chapterCounts.push(nwtCount);
        }
      });
    }

    chapterCounts.forEach((countItem) => {
      const styItem = bibleBookItems.find(
        (item) => countItem.BookNumber === item.BibleBookId,
      );
      if (styItem) {
        styItem.ChapterCount = countItem.ChapterCount;
      }
    });

    const bibleBooksObject = Object.fromEntries(
      await Promise.all(
        bibleBookItems
          .filter((item) => !!item.BibleBookId && !!item.ChapterCount)
          .map(async (item) => [
            item.BibleBookId,
            await addFullFilePathToMultimediaItem(
              item,
              item.MepsLanguageIndex === 0
                ? nwtStyPublication_E
                : nwtStyPublication,
            ),
          ]),
      ),
    );
    return bibleBooksObject;
  } catch (error) {
    errorCatcher(error);
    return {};
  }
};

export const getStudyBibleCategories = async () => {
  const cacheKey = getCurrentStudyBibleCacheKey();
  if (!studyBibleCategoriesCache.has(cacheKey)) {
    studyBibleCategoriesCache.set(
      cacheKey,
      getStudyBibleCategoriesUncached().then((result) => {
        if (!result.length) {
          studyBibleCategoriesCache.delete(cacheKey);
        }

        return result;
      }),
    );
  }

  return studyBibleCategoriesCache.get(cacheKey) ?? [];
};

const getStudyBibleCategoriesUncached = async () => {
  try {
    const { nwtStyDb, nwtStyPublication } = await getStudyBible();
    if (!nwtStyDb || !nwtStyPublication) return [];

    const bibleMediaCategoriesQuery = `
      select Title
      from PublicationViewItem
      where PublicationViewId = 2
        and DefaultDocumentId < 0
        and ParentPublicationViewItemId < 0
    `;

    const bibleMediaCategories = await executeQuery<{ Title: string }>(
      nwtStyDb,
      bibleMediaCategoriesQuery,
    );

    return bibleMediaCategories;
  } catch (error) {
    errorCatcher(error);
    return [];
  }
};

export const getStudyBibleMedia = async (
  bookNumber?: number,
  chapterNumber?: number,
) => {
  const cacheKey = getStudyBibleMediaCacheKey(bookNumber, chapterNumber);
  if (!studyBibleMediaCache.has(cacheKey)) {
    studyBibleMediaCache.set(
      cacheKey,
      getStudyBibleMediaUncached(bookNumber, chapterNumber).then((result) => {
        if (
          result.bibleBookDocumentsEndAtId === null &&
          result.bibleBookDocumentsStartAtId === null
        ) {
          studyBibleMediaCache.delete(cacheKey);
        }

        return result;
      }),
    );
  }

  return (
    studyBibleMediaCache.get(cacheKey) ??
    Promise.resolve({
      bibleBookDocumentsEndAtId: null,
      bibleBookDocumentsStartAtId: null,
      mediaItems: [],
    })
  );
};

const getStudyBibleMediaUncached = async (
  bookNumber?: number,
  chapterNumber?: number,
): Promise<StudyBibleMediaResult> => {
  try {
    const { nwtStyDb, nwtStyDb_E, nwtStyPublication, nwtStyPublication_E } =
      await getStudyBible();
    if (!nwtStyDb || !nwtStyPublication) throw new Error('No study bible');

    const bibleBookMediaItemsQuery = `
        SELECT 
          vmm.MultimediaId,
          bc.BookNumber,
          bc.ChapterNumber,
          bv.Label AS VerseLabel,
          m.*,
          CASE 
              WHEN m.CategoryType = -1 THEN CoverMultimedia.FilePath
              ELSE ''
          END AS CoverPictureFilePath
        FROM 
            VerseMultimediaMap vmm
        INNER JOIN 
            BibleChapter bc ON vmm.BibleVerseId BETWEEN bc.FirstVerseId AND bc.LastVerseId
        INNER JOIN 
            BibleVerse bv ON vmm.BibleVerseId = bv.BibleVerseId
        INNER JOIN 
            Multimedia m ON vmm.MultimediaId = m.MultimediaId
        LEFT JOIN 
            Multimedia AS CoverMultimedia ON CoverMultimedia.MultimediaId = m.LinkMultimediaId
        WHERE 
            m.CategoryType NOT IN (9, 10, 17)
      ${bookNumber === undefined ? '' : `AND bc.BookNumber = ?`}
      ${chapterNumber === undefined ? '' : `AND bc.ChapterNumber = ?`}
      ORDER BY bc.ChapterNumber, bv.BibleVerseId
    `;

    const bibleBookMediaItemsParams = [bookNumber, chapterNumber].filter(
      (v) => v !== undefined,
    );
    const bibleBookMediaItems = await executeQuery<MultimediaItem>(
      nwtStyDb,
      bibleBookMediaItemsQuery,
      bibleBookMediaItemsParams,
    );

    // Fetch "Related" items (Introduction, etc.)
    const bibleBookRelatedMediaItemsQuery = `
      SELECT 
          m.MultimediaId,
          d.ChapterNumber AS BookNumber,
          0 AS ChapterNumber,
          NULL AS VerseLabel,
          m.*,
          CASE 
              WHEN m.CategoryType = -1 THEN CoverMultimedia.FilePath
              ELSE ''
          END AS CoverPictureFilePath
      FROM 
          Document d
      JOIN 
          DocumentMultimedia dm ON d.DocumentId = dm.DocumentId
      JOIN 
          Multimedia m ON dm.MultimediaId = m.MultimediaId
      LEFT JOIN 
          Multimedia AS CoverMultimedia ON CoverMultimedia.MultimediaId = m.LinkMultimediaId
      WHERE 
          m.CategoryType NOT IN (9, 10, 17)
    ${bookNumber === undefined ? '' : `AND d.ChapterNumber = ?`}
    ORDER BY m.MultimediaId
    `;

    const bibleBookRelatedMediaItemsParams =
      bookNumber === undefined ? [] : [bookNumber];
    const bibleBookRelatedMediaItems = await executeQuery<MultimediaItem>(
      nwtStyDb,
      bibleBookRelatedMediaItemsQuery,
      bibleBookRelatedMediaItemsParams,
    );

    const filteredMediaItems = getStudyBibleMediaItemsForChapter(
      bibleBookMediaItems,
      bibleBookRelatedMediaItems,
      chapterNumber,
    );

    // Fallback to English
    if (nwtStyDb_E && nwtStyDb_E !== nwtStyDb) {
      const englishBibleBookMediaItems = await executeQuery<MultimediaItem>(
        nwtStyDb_E,
        bibleBookMediaItemsQuery,
        bibleBookMediaItemsParams,
      );

      const englishBibleBookRelatedMediaItems =
        await executeQuery<MultimediaItem>(
          nwtStyDb_E,
          bibleBookRelatedMediaItemsQuery,
          bibleBookRelatedMediaItemsParams,
        );

      mergeEnglishStudyBibleItems(
        filteredMediaItems,
        getStudyBibleMediaItemsForChapter(
          englishBibleBookMediaItems,
          englishBibleBookRelatedMediaItems,
          chapterNumber,
        ),
        nwtStyPublication.langwritten,
      );
    }

    return {
      bibleBookDocumentsEndAtId: 0, // Not really needed anymore with new logic
      bibleBookDocumentsStartAtId: 0,
      mediaItems: await Promise.all(
        filteredMediaItems.map((item) =>
          prepareStudyBibleMediaItem(item, {
            english: nwtStyPublication_E,
            localized: nwtStyPublication,
          }),
        ),
      ),
    };
  } catch (error) {
    errorCatcher(error);
    return {
      bibleBookDocumentsEndAtId: null,
      bibleBookDocumentsStartAtId: null,
      mediaItems: [],
    };
  }
};

const getStudyBibleMediaItemsForChapter = (
  bibleBookMediaItems: MultimediaItem[],
  bibleBookRelatedMediaItems: MultimediaItem[],
  chapterNumber?: number,
) => {
  if (chapterNumber === 0) return [...bibleBookRelatedMediaItems];
  if (chapterNumber && chapterNumber > 0) return [...bibleBookMediaItems];

  return [...bibleBookMediaItems, ...bibleBookRelatedMediaItems];
};

const mergeEnglishStudyBibleItems = (
  filteredMediaItems: MultimediaItem[],
  englishItems: MultimediaItem[],
  localizedLang: string,
) => {
  for (const englishItem of englishItems) {
    const localizedPath = englishItem.FilePath.replace(
      '_E_',
      `_${localizedLang}_`,
    );
    const hasLocalizedItem = filteredMediaItems.some(
      (item) => localizedPath === item.FilePath,
    );
    if (!hasLocalizedItem) {
      filteredMediaItems.push({
        ...englishItem,
        MepsLanguageIndex: 0,
      });
    }
  }
};

const prepareStudyBibleMediaItem = async (
  item: MultimediaItem,
  publications: {
    english?: PublicationFetcher;
    localized: PublicationFetcher;
  },
) => {
  const publication =
    item.MepsLanguageIndex === 0
      ? (publications.english ?? publications.localized)
      : publications.localized;

  if (!item.KeySymbol && publication?.pub) {
    item.KeySymbol = publication.pub;
  }

  const isVideo = item.CategoryType === -1 || item.MimeType?.includes('video');
  const itemWithPath = await addFullFilePathToMultimediaItem(item, publication);
  const updatedItem = isVideo
    ? { ...itemWithPath, FilePath: '' }
    : itemWithPath;
  updatedItem.VerseNumber = item.VerseLabel
    ? Number.parseInt(
        new RegExp(/>(\d+)</).exec(item.VerseLabel)?.[1] ?? '',
        10,
      )
    : null;
  return updatedItem;
};

export const getBibleMedia = async (
  force = false,
  langwritten?: JwLangCode,
) => {
  try {
    const currentStateStore = useCurrentStateStore();
    const jwStore = useJwStore();

    const lang = langwritten ?? currentStateStore.currentSettings?.lang;
    if (!lang) return;

    const languages = getBibleMediaLanguages(langwritten);
    // Each book comes from the first of these languages that has it, so the
    // list is cached per language combination: a main-language-only list
    // (meeting media) must never be served where one that falls back to the
    // secondary language (Bible dialog) is expected, and vice versa.
    const cacheKey = languages.join('+');

    if (!force) {
      const bibleFilesList = jwStore.jwBibleFiles?.[cacheKey];
      if (bibleFilesList && !shouldUpdateList(bibleFilesList, 3)) {
        return bibleFilesList.list;
      }
    }

    const publication: PublicationFetcher = {
      booknum: 0,
      fileformat: currentStateStore.currentLangObject?.isSignLanguage
        ? 'MP4'
        : 'MP3',
      issue: '',
      langwritten: '',
      pub: 'nwt',
    };
    const { backupNameNeeded, returnedItems } = await fetchBibleBookMedia(
      publication,
      languages,
    );
    await applyBibleBookBackupNames(returnedItems, backupNameNeeded);

    jwStore.jwBibleFiles[cacheKey] = {
      list: returnedItems,
      updated: new Date(),
    };
    return returnedItems;
  } catch (error) {
    errorCatcher(error);
    return [];
  }
};

const applyBibleBookBackupNames = async (
  returnedItems: Partial<Publication>[],
  backupNameNeeded: number[],
) => {
  if (!backupNameNeeded.length) return;

  const { nwtDb, nwtStyDb } = await getStudyBible();
  if (!(nwtStyDb || nwtDb)) return;

  const bibleBookLocalNames = await getLocalBibleBookNames(
    nwtStyDb ?? nwtDb ?? '',
  );
  for (const booknum of backupNameNeeded) {
    const placeholder = returnedItems.find((item) => item.booknum === booknum);
    if (!placeholder) continue;
    placeholder.pubName = bibleBookLocalNames.find(
      (item) => item.ChapterNumber === booknum,
    )?.Title;
  }
};

const fetchBibleBookMedia = async (
  publication: PublicationFetcher,
  languages: JwLangCode[],
) => {
  const returnedItems: Partial<Publication>[] = [];
  const backupNameNeeded: number[] = [];
  const fetchBook = (booknum: number) =>
    fetchBibleBookMediaForLanguages(publication, booknum, languages);

  for (const booknum of Array.from({ length: 66 }, (_, i) => i + 1)) {
    const bookMedia = await fetchBook(booknum); // NOSONAR: sequential - one JW.org lookup at a time
    if (bookMedia) {
      returnedItems.push(bookMedia);
      continue;
    }

    backupNameNeeded.push(booknum);
    returnedItems.push({ booknum });
  }

  return { backupNameNeeded, returnedItems };
};

// The book's media in the first of the languages that has it, or null when
// none of them does.
const fetchBibleBookMediaForLanguages = async (
  publication: PublicationFetcher,
  booknum: number,
  languages: JwLangCode[],
) => {
  for (const lang of languages) {
    publication.booknum = booknum;
    publication.langwritten = lang;
    const bibleMediaItems = await getPubMediaLinks(publication); // NOSONAR: sequential - stops at first match
    if (bibleMediaItems) return bibleMediaItems;
  }

  return null;
};

const getBibleMediaLanguages = (langwritten?: JwLangCode) => {
  const currentStateStore = useCurrentStateStore();
  return [
    ...new Set(
      langwritten
        ? [langwritten]
        : [
            currentStateStore.currentSettings?.lang,
            currentStateStore.currentSettings?.langFallback,
          ],
    ),
  ].filter((l): l is JwLangCode => !!l);
};

const getLocalBibleBookNames = async (db: string) =>
  executeQuery<{
    ChapterNumber: number;
    Title: string;
  }>(
    db,
    `
      SELECT ChapterNumber, Title
      FROM 
          Document
      WHERE
          Class = 1
    `,
  );

export const getMemorialMedia = async (
  forceRefetch = false,
): Promise<undefined | { bg: string; introVideos: MultimediaItem[] }> => {
  try {
    const currentStateStore = useCurrentStateStore();
    const memorialDate = currentStateStore.currentSettings?.memorialDate;
    const year = new Date().getFullYear().toString().substring(2);
    const languages = [
      ...new Set([
        currentStateStore.currentSettings?.lang,
        currentStateStore.currentSettings?.langFallback,
      ]),
    ].filter((l): l is JwLangCode => !!l);

    for (const langwritten of languages) {
      const cacheKey = getMemorialMediaCacheKey(langwritten, memorialDate);

      if (forceRefetch) {
        memorialMediaCache.delete(cacheKey);
        memorialMediaInFlight.delete(cacheKey);
      }

      if (memorialMediaCache.has(cacheKey)) {
        return memorialMediaCache.get(cacheKey);
      }

      if (memorialMediaInFlight.has(cacheKey)) {
        return memorialMediaInFlight.get(cacheKey);
      }

      const fetchPromise = (async () => {
        try {
          const pub: PublicationFetcher = {
            fileformat: 'JWPUB',
            langwritten,
            pub: `mi${year}`,
          };
          const db = await getDbFromJWPUB(pub);

          if (!db) return undefined;

          const hasDocMM = await tableExists(db, 'DocumentMultimedia');
          const joinDocMM = hasDocMM
            ? 'INNER JOIN DocumentMultimedia ON Multimedia.MultimediaId = DocumentMultimedia.MultimediaId '
            : '';

          const bgItems = await executeQuery<MultimediaItem>(
            db,
            `SELECT * FROM Multimedia ${joinDocMM} WHERE Multimedia.CategoryType = 26`,
          );

          const videoItems = await executeQuery<MultimediaItem>(
            db,
            `SELECT * FROM Multimedia ${joinDocMM} WHERE Multimedia.CategoryType = -1` +
              (hasDocMM
                ? ' AND DocumentMultimedia.BeginParagraphOrdinal IS NULL'
                : ''),
          );

          if (!bgItems[0] && !videoItems.length) return undefined;

          const results: {
            bg: string;
            introVideos: MultimediaItem[];
          } = {
            bg: '',
            introVideos: [],
          };

          if (bgItems[0]) {
            const item = await addFullFilePathToMultimediaItem(bgItems[0], pub);
            results.bg = item.FilePath;
          }

          if (videoItems.length) {
            const parsedItems = await Promise.all(
              videoItems.map((item) =>
                addFullFilePathToMultimediaItem(item, pub),
              ),
            );
            results.introVideos.push(...parsedItems);

            await processMissingMediaInfo({
              allMedia: results.introVideos,
              isDynamicMedia: true,
              meetingDate: memorialDate,
            });
          }

          if (results.bg || results.introVideos.length) {
            memorialMediaCache.set(cacheKey, results);
          }
          return results;
        } finally {
          memorialMediaInFlight.delete(cacheKey);
        }
      })();

      memorialMediaInFlight.set(cacheKey, fetchPromise);
      const result = await fetchPromise; // NOSONAR: sequential - stops at first match
      if (result) return result;
    }
  } catch (e) {
    errorCatcher(e);
  }
};

export const getMemorialBackground = async () => {
  const result = await getMemorialMedia();
  return result?.bg;
};

const getWtIssue = async (
  monday: Date,
  weeksInPast: number,
  langwritten?: JwLangCode,
  lookupDate?: Date,
  lastChance = false,
): Promise<{
  db: string;
  docId: number;
  issueString: string;
  publication: PublicationFetcher;
  title: string;
  weekNr: number;
}> => {
  const defaultResult: {
    db: string;
    docId: number;
    issueString: string;
    publication: PublicationFetcher;
    title: string;
    weekNr: number;
  } = {
    db: '',
    docId: -1,
    issueString: '',
    publication: {
      langwritten: '',
      pub: '',
    },
    title: '',
    weekNr: -1,
  };
  try {
    const issue = subtractFromDate(monday, {
      days: weeksInPast * 7,
    });
    const issueString = formatDate(issue, 'YYYYMM') + '00';
    if (!langwritten) throw new Error('No language selected');
    const publication = {
      issue: issueString,
      langwritten,
      pub: 'w',
    };
    const { db, failure } = await loadDbFromJWPUB(
      publication,
      formatDate(lookupDate ?? monday, 'YYYYMMDD'),
    );
    if (!db) {
      // A failed download is already shown as a download error, and a
      // failed extraction was already reported by loadDbFromJWPUB - a
      // second "No db file found" report for the same failure adds nothing
      // (MMM-V2-3J4: the jwpub download had never even started).
      if (failure !== 'missing') {
        log(
          `[getWtIssue] No Watchtower db for ${issueString} (${failure})`,
          'mediaFetching',
          'warn',
        );
        return defaultResult;
      }
      throw new Error('No db file found: ' + issueString);
    }
    const datedTexts = await executeQuery<{ FirstDateOffset: number }>(
      db,
      'SELECT FirstDateOffset FROM DatedText',
    );
    const weekNr = datedTexts
      ? datedTexts.findIndex((weekItem) => {
          const mondayAsNumber = Number.parseInt(
            formatDate(monday, 'YYYYMMDD'),
          );
          return weekItem.FirstDateOffset === mondayAsNumber;
        })
      : -1;
    if (weekNr === -1) {
      return defaultResult;
    }
    const wtDocument = (
      await executeQuery<{ DocumentId: number; Title: string }>(
        db,
        `SELECT Document.DocumentId, Document.Title FROM Document WHERE Document.Class=40 LIMIT 1 OFFSET ${weekNr}`,
      )
    )[0];
    const docId = wtDocument?.DocumentId ?? -1;
    const title = wtDocument?.Title ?? '';
    return { db, docId, issueString, publication, title, weekNr };
  } catch (e) {
    if (lastChance) errorCatcher(e);
    return defaultResult;
  }
};

const CAPTION_NUMBER_PATTERN = /\d+/gu;
// What can join another number onto a caption number to make one range or list
// ("11-12", "4 y 5", "6, 9-10, 13-14"): a separator, or a short word between
// spaces. Anchored: it's matched against the text right after each number.
const CAPTION_NUMBER_CONTINUATION_PATTERN =
  /^(?:\s*[-–—,;]\s*|\s+\p{L}{1,20}\s+)\d+/u;
const REFERENCE_SYMBOL_PATTERN = /(?:[^\p{L}\p{N}\s]|\p{L}\.)\s*$/u;
// With the mark of a footnote: "(See paragraphs 5, 8, 12)*".
const TRAILING_PUNCTUATION_PATTERN = /^[\s.!?,;:，。！？；：)\]}»”'’…*]*$/u;

interface CaptionNumberCandidate {
  end: number;
  start: number;
  text: string;
}

/** Where the range or list that a number starts ends. */
const getCaptionNumbersEnd = (caption: string, numberEnd: number) => {
  let end = numberEnd;
  let length: number;
  do {
    length =
      CAPTION_NUMBER_CONTINUATION_PATTERN.exec(caption.slice(end))?.[0]
        .length ?? 0;
    end += length;
  } while (length > 0);
  return end;
};

const getCaptionNumberCandidates = (caption: string) => {
  const candidates: CaptionNumberCandidate[] = [];
  let consumedUntil = 0;
  for (const match of caption.matchAll(CAPTION_NUMBER_PATTERN)) {
    const start = match.index ?? 0;
    // Already part of the previous candidate's range or list.
    if (start < consumedUntil) continue;
    const end = getCaptionNumbersEnd(caption, start + match[0].length);
    candidates.push({ end, start, text: caption.slice(start, end).trim() });
    consumedUntil = end;
  }
  return candidates;
};

const getCandidateNumbers = (candidate: CaptionNumberCandidate) =>
  Array.from(candidate.text.matchAll(/\d+/g), (match) =>
    Number.parseInt(match[0], 10),
  );

const getParagraphLabelNumbers = (paragraphLabel: number | string) =>
  String(paragraphLabel)
    .match(/\d+/g)
    ?.map((value) => Number.parseInt(value, 10)) ?? [];

const isCandidateCompatibleWithParagraphLabel = (
  paragraphLabel: number | string,
  candidate: CaptionNumberCandidate,
) => {
  const labelNumbers = getParagraphLabelNumbers(paragraphLabel).filter(
    (number) => number > 0,
  );
  if (labelNumbers.length === 0) return false;

  // Media can be attached to the paragraph immediately before a referenced
  // paragraph, so accept the adjacent label as well as an exact match.
  return getCandidateNumbers(candidate).some((candidateNumber) =>
    labelNumbers.some(
      (labelNumber) => Math.abs(candidateNumber - labelNumber) <= 1,
    ),
  );
};

const getTrailingParenthetical = (caption: string) => {
  const match = /\([^()]*\)\s*[.!?,;:，。！？；：*]*$/u.exec(caption);
  if (match?.index === undefined) return undefined;

  return {
    content: match[0].slice(1, match[0].lastIndexOf(')')),
    end: match.index + match[0].lastIndexOf(')'),
    start: match.index,
  };
};

const isParagraphReference = (
  paragraphLabel: number | string,
  caption: string,
  candidate: CaptionNumberCandidate,
) => {
  const candidateNumbers = getCandidateNumbers(candidate);
  const numberBeforeCandidate = caption[candidate.start - 1] ?? '';
  const numberAfterCandidate = caption[candidate.end] ?? '';
  if (
    candidateNumbers.some((number) => number < 1 || number >= 100) ||
    /[:：]/u.test(numberBeforeCandidate) ||
    /[:：]/u.test(numberAfterCandidate)
  ) {
    return false;
  }

  const hasReferenceSymbol = REFERENCE_SYMBOL_PATTERN.test(
    caption.slice(0, candidate.start).trimEnd(),
  );
  const isCompatibleWithLabel = isCandidateCompatibleWithParagraphLabel(
    paragraphLabel,
    candidate,
  );
  const parenthetical = getTrailingParenthetical(caption);
  if (parenthetical) {
    const hasReferenceText = /\p{L}/u.test(parenthetical.content);
    return (
      candidate.start > parenthetical.start &&
      candidate.end <= parenthetical.end &&
      hasReferenceText &&
      (hasReferenceSymbol || isCompatibleWithLabel)
    );
  }

  return (
    TRAILING_PUNCTUATION_PATTERN.test(caption.slice(candidate.end)) &&
    (hasReferenceSymbol || isCompatibleWithLabel)
  );
};

export const getParagraphNumbers = (
  paragraphLabel: number | string,
  caption: string,
) => {
  try {
    if (!caption) return paragraphLabel || '';

    const candidate = getCaptionNumberCandidates(caption)
      .reverse()
      .find((item) => isParagraphReference(paragraphLabel, caption, item));
    if (!candidate) return '';
    return /^\d+$/u.test(candidate.text)
      ? Number.parseInt(candidate.text, 10)
      : candidate.text;
  } catch (error) {
    errorCatcher(error);
    return paragraphLabel || '';
  }
};

const getTagType = (
  isSongItem: boolean | string,
  paragraphNumbers: number | string | undefined,
) => {
  if (isSongItem) return 'song';
  if (paragraphNumbers) return 'paragraph';
  return undefined;
};

const getTagValue = (
  isSongItem: boolean | string,
  paragraphNumbers: number | string | undefined,
) => {
  if (isSongItem) return isSongItem;
  if (paragraphNumbers) return paragraphNumbers;
  return undefined;
};

// A media item is considered part of the Congregation Bible Study when it
// falls in the last ~2 paragraphs of a non-additional midweek meeting.
const isCbsParagraph = (
  media: Pick<MultimediaItem, 'BeginParagraphOrdinal'>,
  context: {
    isAdditional: boolean;
    isMeetingMw: boolean;
    lastParagraph: number;
  },
) =>
  !context.isAdditional &&
  context.isMeetingMw &&
  media.BeginParagraphOrdinal >= context.lastParagraph - 2 &&
  media.BeginParagraphOrdinal < context.lastParagraph;

// Where the Bible reading usually is in a workbook week, for one that doesn't
// tell (see getBibleReadingOrdinal).
const USUAL_BIBLE_READING_PARAGRAPH = 17;

type MediaItemSource = 'additional' | 'dynamic' | 'playlist' | 'watched';

/** The media items of these, without the ones that couldn't be mapped. */
export const dynamicMediaMapper = async (
  allMedia: MultimediaItem[],
  lookupDate: Date,
  source: MediaItemSource,
  bibleReadingParagraph?: null | number,
): Promise<MediaItem[]> =>
  (await mapDynamicMedia(allMedia, lookupDate, source, bibleReadingParagraph))
    .items;

const mapDynamicMedia = async (
  allMedia: MultimediaItem[],
  lookupDate: Date,
  source: MediaItemSource,
  bibleReadingParagraph?: null | number,
): Promise<{
  /** Whether some media couldn't be mapped, and isn't in `items`. */
  incomplete: boolean;
  items: MediaItem[];
}> => {
  const currentStateStore = useCurrentStateStore();
  const { currentSettings } = currentStateStore;

  try {
    const calculatedSource = source === 'playlist' ? 'additional' : source;
    const isMeetingMw = isMwMeetingDay(lookupDate);
    const isMeetingWe = isWeMeetingDay(lookupDate);
    const isAdditional = calculatedSource === 'additional';

    const lastParagraph = allMedia.at(-1)?.BeginParagraphOrdinal ?? 0;

    // --- Determine middle song paragraph ----------------------------------
    const songs = allMedia.filter((element) => isSong(element));
    const middleSongParagraph =
      !isAdditional && isMeetingMw && songs.length >= 2
        ? (songs[1]?.BeginParagraphOrdinal ?? 0)
        : 0;

    // --- Helper: resolve duration -----------------------------------------
    const resolveDuration = async (
      m: MultimediaItem,
      isVideo: boolean,
      isAudio: boolean,
    ) => {
      if (!isVideo && !isAudio) return 0;

      if (m.Duration) return m.Duration;

      if (await pathExists(m.FilePath)) {
        const meta = await getMetadataFromMediaPath(m.FilePath);
        if (meta?.format.duration) return meta.format.duration;
      }

      if (!m.KeySymbol) return 0;

      const lang = currentSettings?.lang || currentSettings?.langFallback; // NOSONAR: '' means not set
      if (!lang) return 0;

      const mediaInfo = await getJwMediaInfo({
        langwritten: lang,
        pub: m.KeySymbol,
        ...(m.Track && { track: m.Track }),
        ...(m.IssueTagNumber && { issue: m.IssueTagNumber }),
        fileformat: isVideo ? 'MP4' : 'MP3',
      });

      return mediaInfo?.duration || 0;
    };

    // --- Helper: generate pubMediaId --------------------------------------
    const createPubMediaId = (m: MultimediaItem) => {
      // Fall back to MultimediaId (unique per picture within the document)
      // when there's no KeySymbol/IssueTagNumber/MepsDocumentId to key off of.
      // Without this, plain in-document illustrations that share the same
      // MepsLanguageIndex (e.g. a set of embedded-language picture variants
      // like "_F_cnt_4/5/6") would all resolve to the same id, causing
      // replaceMissingMediaByPubMediaId to treat them as duplicates of one
      // another and silently drop all but the first.
      const base =
        m.KeySymbol || m.IssueTagNumber
          ? [m.KeySymbol, m.IssueTagNumber]
          : [m.MepsDocumentId || m.MultimediaId]; // NOSONAR: 0 falls back too

      const extra = [
        m.MepsLanguageIndex === undefined
          ? ''
          : getJwLangCode(m.MepsLanguageIndex),
        m.Track,
      ];

      return [...base, ...extra].filter(Boolean).join('_');
    };

    const mapperContext = {
      bibleReadingParagraph:
        bibleReadingParagraph ?? USUAL_BIBLE_READING_PARAGRAPH,
      calculatedSource,
      currentSettings,
      isAdditional,
      isMeetingMw,
      isMeetingWe,
      lastParagraph,
      lookupDate,
      middleSongParagraph,
      pinyinActive: currentStateStore.pinyinActive,
      resolveDuration,
    };

    // --- Exclude CBS videos from configured publications --------------------
    // Filtered out before mapping/downloading so excluded videos are never
    // fetched in the first place. ExtractSymbol (the publication being
    // read/discussed) is preferred over KeySymbol, since an embedded video
    // often has a different publication symbol than the one being read.
    const excludeCbsPubs = (currentSettings?.excludeCbsPubs || []).map((s) =>
      s.toLowerCase(),
    );
    const filteredMedia = excludeCbsPubs.length
      ? allMedia.filter((m) => {
          const symbol = m.ExtractSymbol || m.KeySymbol; // NOSONAR: '' means not set
          if (!symbol) return true;
          if (!isCbsParagraph(m, { isAdditional, isMeetingMw, lastParagraph }))
            return true;
          if (!excludeCbsPubs.includes(symbol.toLowerCase())) return true;
          return !(m.MimeType?.includes('video') || isVideo(m.FilePath));
        })
      : allMedia;

    // --- Map media ---------------------------------------------------------
    // One that can't be mapped is left out: it doesn't cost the meeting the
    // others.
    const mappedItems = await Promise.all(
      filteredMedia.map(async (m, index) => {
        try {
          return await mapDynamicMediaItem(
            m,
            index,
            mapperContext,
            createPubMediaId,
          );
        } catch (e) {
          errorCatcher(e, {
            contexts: {
              fn: {
                issue: m.IssueTagNumber,
                keySymbol: m.KeySymbol,
                labelType: typeof m.Label,
                mimeType: m.MimeType,
                multimediaId: m.MultimediaId,
                name: 'mapDynamicMedia',
                source,
                track: m.Track,
              },
            },
          });
          return null;
        }
      }),
    );
    const mediaItems = mappedItems.filter((item) => item !== null);

    // --- Group by extractCaption ------------------------------------------
    // Each media file is listed once per day, where it first comes: the same
    // reference cited by two parts (e.g. a whole appendix of a lesson
    // brochure, cited by two field ministry parts) used to list all its
    // pictures twice in its group, and those repeated ids
    // (hasDuplicateMediaUniqueIds) had the day fetched again on every refresh.
    // The other places are kept with it, for the parts to each list what they
    // cite once their names are known (see repeatMediaInParts).
    const listedItems = new Map<string, MediaItem>();
    const grouped = Object.values(
      mediaItems.reduce<Record<string, MediaItem>>((acc, item) => {
        const listed = listedItems.get(item.uniqueId);
        if (listed) {
          if (typeof item.sortOrderOriginal === 'number') {
            listed.citedAt ??= [];
            listed.citedAt.push({
              caption: item.extractCaption,
              paragraph: item.sortOrderOriginal,
            });
          }
          return acc;
        }
        listedItems.set(item.uniqueId, item);
        if (!item.extractCaption) {
          acc[item.uniqueId] = item;
          return acc;
        }

        acc[item.extractCaption] ??= {
          cbs: item.cbs,
          children: [],
          extractCaption: item.extractCaption,
          // Captured from this first child before it's overwritten below -
          // this is the group's own paragraph-ordinal position among its
          // siblings/other top-level items, used by the .sort() right after
          // this reduce() and unrelated to the overwrite that follows.
          sortOrderOriginal: item.sortOrderOriginal,
          source: item.source,
          title: item.extractCaption,
          type: 'media',
          uniqueId: `group-${item.extractCaption}`,
        };

        // Every child sharing this extractCaption typically also shares the
        // same BeginParagraphOrdinal (that's the granularity of the API
        // field - it identifies a paragraph, not a specific piece of media
        // within it), which is exactly why they got grouped together here
        // in the first place. Left as-is, every child in a group would
        // carry an identical (or otherwise non-distinguishing)
        // sortOrderOriginal, making it useless for detecting/restoring this
        // group's own child order (see HeaderCalendar's mediaSortCanBeReset/
        // resetSort). Overwriting it with the child's position within this
        // group is safe: once an item has an extractCaption it only ever
        // exists as a child from here on, so nothing downstream expects its
        // original paragraph-ordinal value.
        const group = acc[item.extractCaption];
        item.sortOrderOriginal = group?.children?.length ?? 0;
        group?.children?.push(item);
        return acc;
      }, {}),
    ).sort((a, b) => {
      const aOrder =
        typeof a.sortOrderOriginal === 'number' ? a.sortOrderOriginal : 0;
      const bOrder =
        typeof b.sortOrderOriginal === 'number' ? b.sortOrderOriginal : 0;
      return aOrder - bOrder;
    });

    // --- CO Week modifications --------------------------------------------
    if (isCoWeek(lookupDate)) {
      // Hide the last song for both MW and WE meetings during the CO visit
      const nonAdditional = grouped.filter((m) => m.source !== 'additional');

      const lastSong = nonAdditional.at(-1);
      if (lastSong) lastSong.hidden = true;

      // Hide CBS media
      const cbsMedia = nonAdditional.filter((m) => m.cbs);
      cbsMedia.forEach((m) => {
        m.hidden = true;
        m.children?.forEach((c) => {
          c.hidden = true;
        });
      });
    }

    return {
      incomplete: mediaItems.length < mappedItems.length,
      items: grouped,
    };
  } catch (e) {
    errorCatcher(e);
    return { incomplete: true, items: [] };
  }
};

const getDynamicMediaFileUrl = async (
  media: MultimediaItem,
  pubMediaId: string,
  context: {
    currentSettings: ReturnType<typeof useCurrentStateStore>['currentSettings'];
    pinyinActive: boolean;
  },
) => {
  const fileUrl = isLikelyFile(media.FilePath)
    ? pathToFileURL(media.FilePath)
    : pubMediaId;

  const pinyinPath = getPinyinSongPath(media, context);
  if (pinyinPath && (await pathExists(pinyinPath))) {
    return pathToFileURL(pinyinPath);
  }

  return fileUrl;
};

const getDynamicMediaSection = (
  media: MultimediaItem,
  context: {
    bibleReadingParagraph: number;
    isAdditional: boolean;
    isMeetingMw: boolean;
    isMeetingWe: boolean;
    middleSongParagraph: number;
  },
): MediaSectionIdentifier => {
  if (context.isMeetingMw && context.middleSongParagraph > 0) {
    return getMidweekDynamicMediaSection(media, context);
  }

  if (!context.isAdditional) return 'wt';
  return context.isMeetingWe ? 'pt' : 'imported-media';
};

const getMidweekDynamicMediaSection = (
  media: MultimediaItem,
  context: { bibleReadingParagraph: number; middleSongParagraph: number },
): MediaSectionIdentifier => {
  if (media.BeginParagraphOrdinal >= context.middleSongParagraph) return 'lac';
  if (media.BeginParagraphOrdinal > context.bibleReadingParagraph) {
    return 'ayfm';
  }
  return 'tgw';
};

const getPinyinSongPath = (
  media: MultimediaItem,
  context: {
    currentSettings: ReturnType<typeof useCurrentStateStore>['currentSettings'];
    pinyinActive: boolean;
  },
) => {
  const { currentSettings } = context;
  if (
    !media.KeySymbol?.includes('sjj') ||
    !media.Track ||
    currentSettings?.lang !== 'CHS' ||
    !currentSettings?.enablePinyinSongs ||
    !context.pinyinActive ||
    !currentSettings?.pinyinSongFolder
  ) {
    return '';
  }

  const trackNum = String(media.Track).padStart(3, '0');
  return join(
    currentSettings.pinyinSongFolder,
    `sjjm_s-Pi_CHS_${trackNum}_r720P.mp4`,
  );
};

const mapDynamicMediaItem = async (
  media: MultimediaItem,
  index: number,
  context: {
    bibleReadingParagraph: number;
    calculatedSource: 'additional' | 'dynamic' | 'watched';
    currentSettings: ReturnType<typeof useCurrentStateStore>['currentSettings'];
    isAdditional: boolean;
    isMeetingMw: boolean;
    isMeetingWe: boolean;
    lastParagraph: number;
    lookupDate: Date;
    middleSongParagraph: number;
    pinyinActive: boolean;
    resolveDuration: (
      media: MultimediaItem,
      isVideo: boolean,
      isAudio: boolean,
    ) => Promise<number>;
  },
  createPubMediaId: (media: MultimediaItem) => string,
) => {
  media.FilePath = await convertImageIfNeeded(media.FilePath);

  const pubMediaId = createPubMediaId(media);
  const isSongItem = isSong(media);
  const fileUrl = await getDynamicMediaFileUrl(media, pubMediaId, context);
  const isVideoFile =
    media.MimeType?.includes('video') || isVideo(media.FilePath);
  const isAudioFile =
    media.MimeType?.includes('audio') || isAudio(media.FilePath);
  const duration = await context.resolveDuration(
    media,
    isVideoFile,
    isAudioFile,
  );
  const customDuration =
    media.StartTime || media.EndTime
      ? {
          max: media.EndTime ?? media.Versions?.standard.duration ?? duration,
          min: media.StartTime ?? 0,
        }
      : undefined;
  const times = { customDuration, markers: media.VideoMarkers };
  const timesFit = fitsPublicationTimes(media.Versions);
  const paragraphNumbers = getParagraphNumbers(
    media.TargetParagraphNumberLabel,
    media.Caption,
  );
  const tagType = getTagType(isSongItem, paragraphNumbers);
  const tagValue = getTagValue(isSongItem, paragraphNumbers);
  const tag = tagType ? { type: tagType, value: tagValue } : undefined;
  const datePart = formatDate(context.lookupDate, 'YYYYMMDD');
  const durationPart =
    context.isAdditional && (customDuration?.min || customDuration?.max)
      ? `${customDuration.min ?? ''}_${customDuration.max ?? ''}-`
      : '';
  const uniqueId = sanitizeId(`${datePart}-${durationPart}${fileUrl}`);
  const thumbnailUrl =
    media.ThumbnailUrl || // NOSONAR: '' means not set
    pathToFileURL(media.LinkedPreviewFilePath ?? '') ||
    (await getThumbnailUrl(media.ThumbnailFilePath || media.FilePath)); // NOSONAR: '' means not set

  return {
    cbs: isCbsParagraph(media, context),
    customDuration: timesFit ? customDuration : undefined,
    duration,
    extractCaption: media.ExtractCaption,
    fileUrl,
    isAudio: isAudioFile,
    isImage: isImage(media.FilePath),
    isVideo: isVideoFile,
    markers: timesFit ? media.VideoMarkers : undefined,
    originalSection: getDynamicMediaSection(media, context),
    pubMediaId,
    repeat: !!media.Repeat,
    sortOrderOriginal: media.BeginParagraphOrdinal || index,
    source: context.calculatedSource,
    streamUrl: media.StreamUrl,
    subtitlesUrl: isVideoFile ? await getSubtitlesUrl(media, duration) : '',
    tag,
    thumbnailUrl,
    title: isSongItem
      ? media.Label.replace(/^\d+\.\s*/, '')
      : media.Label || media.Caption,
    type: 'media',
    uniqueId,
    versions:
      media.Versions && !timesFit
        ? { ...media.Versions, setAside: times }
        : media.Versions,
  } as MediaItem;
};

/**
 * The id of a watched-folder file's item: from the file, so it stays the same
 * when the item plays the file's converted copy instead.
 * @param parentDate The date of the file's folder.
 * @param watchedItemPath The file, as the folder watcher reports it.
 */
export const getWatchedItemId = (parentDate: string, watchedItemPath: string) =>
  sanitizeId(
    formatDate(parentDate, 'YYYYMMDD') + '-' + pathToFileURL(watchedItemPath),
  );

/**
 * Whether an item is a watched-folder file's: the one playing it, or the one
 * playing its converted copy (it keeps the file's id).
 * @param parentDate The date of the file's folder.
 * @param watchedItemPath The file, as the folder watcher reports it.
 */
export const isWatchedItemOfFile = (
  item: MediaItem,
  parentDate: string,
  watchedItemPath: string,
) =>
  item.source === 'watched' &&
  (item.fileUrl === pathToFileURL(watchedItemPath) ||
    item.uniqueId === getWatchedItemId(parentDate, watchedItemPath));

/**
 * Whether an item is one of a watched dated folder's files', since a date can
 * have more than one folder (`2026-12-27` and `2026-12-27 Sunday`). An item
 * whose id doesn't hold its file's path (a playlist's) counts as being in
 * every folder of its date.
 * @param parentDate The folder's date.
 * @param folderPath The folder, as the folder watcher reports it.
 */
export const isWatchedItemInFolder = (
  item: MediaItem,
  parentDate: string,
  folderPath: string,
) => {
  if (item.source !== 'watched') return false;
  const fileIdStart = sanitizeId(`${formatDate(parentDate, 'YYYYMMDD')}-file:`);
  if (!item.uniqueId.startsWith(fileIdStart)) return true;
  return item.uniqueId.startsWith(
    getWatchedItemId(parentDate, `${folderPath}/`),
  );
};

export const watchedItemMapper: (
  parentDate: string,
  watchedItemPath: string,
) => Promise<MediaItem[] | undefined> = async (parentDate, watchedItemPath) => {
  try {
    if (!parentDate || !watchedItemPath) return undefined;

    const dateString = parentDate.replaceAll('-', '');

    const video = isVideo(watchedItemPath);
    const audio = isAudio(watchedItemPath);
    const image = isImage(watchedItemPath);

    // A file this computer can't play plays its converted copy, if it was
    // converted here; the item stays the watched file's (its id, title and
    // place in the list).
    const playablePath =
      ((video || audio) && (await findWatchedConversion(watchedItemPath))) ||
      watchedItemPath;
    const fileUrl = pathToFileURL(playablePath);

    if (!(video || audio || image)) {
      if (isJwPlaylist(watchedItemPath)) {
        return await getWatchedPlaylistItems(
          watchedItemPath,
          parentDate,
          dateString,
        );
      }
      return undefined;
    }

    const metadata =
      video || audio
        ? await getMetadataFromMediaPath(watchedItemPath)
        : undefined;

    const duration = metadata?.format.duration || 0; // NOSONAR: NaN falls back too
    const title = metadata?.common.title || basename(watchedItemPath); // NOSONAR: empty title uses the file name

    const uniqueId = getWatchedItemId(parentDate, watchedItemPath);
    const thumbnailUrl = await getThumbnailUrl(playablePath);

    // Parse section information and order from filename or section order file
    const filename = basename(watchedItemPath);
    const { order, section } = await getWatchedMediaPlacement({
      filename,
      parentDate,
      watchedItemPath,
    });

    return [
      {
        duration,
        fileUrl,
        isAudio: audio,
        isImage: image,
        isVideo: video,
        originalSection: section,
        sortOrderOriginal: order ?? Number.MAX_SAFE_INTEGER,
        source: 'watched',
        thumbnailUrl,
        title,
        type: 'media',
        uniqueId,
      },
    ];
  } catch (e) {
    errorCatcher(e);
    return undefined;
  }
};

const getDefaultWatchedSection = (
  parentDate: string,
): MediaSectionIdentifier | undefined => {
  const meetingDate = dateFromString(parentDate);
  const isCo = isCoWeek(meetingDate);

  if (isWeMeetingDay(meetingDate) && !isCo) return 'pt';
  if (isMwMeetingDay(meetingDate)) return isCo ? 'circuit-overseer' : 'lac';
  return undefined;
};

const getLegacyWatchedSection = (
  filename: string,
): MediaSectionIdentifier | undefined => {
  const sectionMatch = new RegExp(/^Section-([^-]+) - /).exec(filename);
  return sectionMatch?.[1];
};

const getWatchedMediaPlacement = async ({
  filename,
  parentDate,
  watchedItemPath,
}: {
  filename: string;
  parentDate: string;
  watchedItemPath: string;
}) => {
  const sectionInfo = await getWatchedMediaSectionInfoSafe({
    filename,
    parentDate,
    watchedItemPath,
  });

  if (sectionInfo) {
    return { order: sectionInfo.order, section: sectionInfo.section };
  }

  // No explicit override on record: fall back to the order/section encoded
  // in the filename by the media auto-export feature (or reproduced manually).
  const filenamePlacement = getExportedFilenamePlacement(filename);

  return {
    order: filenamePlacement?.order,
    section:
      filenamePlacement?.section ??
      getLegacyWatchedSection(filename) ??
      getDefaultWatchedSection(parentDate),
  };
};

const getWatchedMediaSectionInfoSafe = async ({
  filename,
  parentDate,
  watchedItemPath,
}: {
  filename: string;
  parentDate: string;
  watchedItemPath: string;
}) => {
  try {
    const watchedDayFolder = dirname(watchedItemPath);
    log(`watchedDayFolder: ${watchedDayFolder}`, 'watchedFolder', 'info');
    if (!watchedDayFolder) return null;

    const sectionInfo = await getWatchedMediaSectionInfo(
      watchedDayFolder,
      filename,
    );
    log(`sectionInfo: ${JSON.stringify(sectionInfo)}`, 'watchedFolder', 'info');
    return sectionInfo;
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          filename,
          name: 'watchedItemMapper',
          parentDate,
          watchedItemPath,
        },
      },
    });
    return null;
  }
};

const getWatchedPlaylistItems = async (
  watchedItemPath: string,
  parentDate: string,
  dateString: string,
) => {
  const currentStateStore = useCurrentStateStore();
  const additionalMedia: MediaItem[] = (
    await getMediaFromJwPlaylist(
      watchedItemPath,
      dateFromString(parentDate),
      await currentStateStore.getDatedAdditionalMediaDirectory(dateString),
    )
  ).map((m: MediaItem) => ({ ...m, source: 'watched' }));
  return additionalMedia;
};

const addFullPathsToMultimediaItems = async (
  items: MultimediaItem[],
  publication: PublicationFetcher,
) => {
  const itemsWithPaths = await Promise.all(
    items.map((item) => addFullFilePathToMultimediaItem(item, publication)),
  );
  itemsWithPaths.forEach((item, i) => {
    items[i] = item;
  });
};

const applyMepsLanguageOverrides = async (
  allMedia: MultimediaItem[],
  options: {
    db: string;
    docId: number;
    includeVideoMarkers?: boolean;
  },
  // Language data sourced from databases other than `options.db` — e.g. the
  // per-item databases opened while resolving nested extract media (see
  // getDocumentExtractItems) — so media embedded inside a referenced
  // publication can still be verified against the database it actually
  // came from, not just the outer meeting document's own database.
  extraMepsLanguagesByMediaItem: MepsLanguageByMediaItem[] = [],
) => {
  const currentStateStore = useCurrentStateStore();
  const mepsLanguagesByMediaItem = [
    ...(await getMepsLanguagesByMediaItem(options)),
    ...extraMepsLanguagesByMediaItem,
  ];

  for (const media of allMedia) {
    applyMepsLanguageOverride(media, mepsLanguagesByMediaItem);
  }

  if (options.includeVideoMarkers) {
    await Promise.all(
      allMedia.map(async (media) => {
        const videoMarkers = await getMediaVideoMarkers(
          options,
          media.MultimediaId,
        );
        if (videoMarkers) media.VideoMarkers = videoMarkers;
      }),
    );
  }

  return mepsLanguagesByMediaItem;

  function applyMepsLanguageOverride(
    media: MultimediaItem,
    mepsLanguages: MepsLanguageByMediaItem[],
  ) {
    const mediaKeySymbol =
      media.KeySymbol === 'sjjm'
        ? currentStateStore.currentSongbook?.pub
        : media.KeySymbol;
    const mepsLanguage = mepsLanguages.find(
      (item) =>
        item.KeySymbol === mediaKeySymbol &&
        item.Track === media.Track &&
        item.IssueTagNumber === media.IssueTagNumber,
    );
    if (
      mepsLanguage?.MepsLanguageIndex !== undefined &&
      mepsLanguage?.MepsLanguageIndex !== media.MepsLanguageIndex
    ) {
      media.MepsLanguageAlternativeIndex = mepsLanguage.MepsLanguageIndex;
    }
  }
};

const groupMediaByOriginalSection = (mediaForDay: MediaItem[]) => {
  const groupedMedia: Record<string, MediaItem[]> = {};
  mediaForDay.forEach((mediaItem) => {
    const section = mediaItem.originalSection || 'tgw'; // NOSONAR: '' means not set
    groupedMedia[section] ??= [];
    groupedMedia[section].push(mediaItem);
  });
  return groupedMedia;
};

const getWeekendIssueWithFallback = async (monday: Date, lookupDate: Date) => {
  const currentStateStore = useCurrentStateStore();
  const weeksToTry = [6, 8, 10, 12];
  const primaryLang = currentStateStore.currentSettings?.lang;
  const fallbackLang = currentStateStore.currentSettings?.langFallback;

  const primaryResult = await getWeekendIssueForLanguage(
    monday,
    lookupDate,
    weeksToTry,
    primaryLang,
  );
  if (primaryResult.db) return primaryResult;

  const fallbackResult = await getWeekendIssueForLanguage(
    monday,
    lookupDate,
    weeksToTry,
    fallbackLang,
    true,
  );
  if (fallbackResult.db) return fallbackResult;

  return getEmptyWeekendIssue();
};

const getWeekendIssueForLanguage = async (
  monday: Date,
  lookupDate: Date,
  weeksToTry: number[],
  langwritten?: JwLangCode | null,
  lastChance = false,
) => {
  if (!langwritten) return getEmptyWeekendIssue();

  const getIssueWeeksBack = (weeks: number) =>
    getWtIssue(monday, weeks, langwritten, lookupDate, lastChance);

  for (const weeks of weeksToTry) {
    const result = await getIssueWeeksBack(weeks); // NOSONAR: sequential - stops at first match
    if (result.db?.length > 0) {
      return result;
    }
  }

  return getEmptyWeekendIssue();
};

const getEmptyWeekendIssue = () => ({
  db: '',
  docId: -1,
  issueString: '',
  publication: {
    langwritten: '' as const,
    pub: '',
  },
  title: '',
  weekNr: -1,
});

const getWeekendSongs = async (
  options: {
    db: string;
    docId: number;
    issueString: string;
  },
  videosNotInParagraphs: MultimediaItem[],
) => {
  if (+options.issueString < FEB_2023) {
    return executeQuery<MultimediaItem>(
      options.db,
      `SELECT *
        FROM Multimedia
        INNER JOIN DocumentMultimedia
          ON Multimedia.MultimediaId = DocumentMultimedia.MultimediaId
        WHERE DataType = 2
        AND DocumentId = ?
        ORDER BY BeginParagraphOrdinal
        LIMIT 2`,
      [options.docId],
    );
  }

  if (!videosNotInParagraphs?.length) return [];

  const sortedVideos = videosNotInParagraphs.toSorted(
    (a, b) => (a.MultimediaId || 0) - (b.MultimediaId || 0),
  );
  if (sortedVideos.length <= 2) return sortedVideos;

  const songs = sortedVideos.filter(
    (v) => !!v.Track && v.Track > 0 && v.KeySymbol?.includes('sjj'),
  );
  return songs.length > 2 ? sortedVideos.slice(0, 2).filter(Boolean) : songs;
};

const getMidweekDocumentId = async (db: string, monday: Date) =>
  (
    await executeQuery<{ DocumentId: number }>(
      db,
      `SELECT DocumentId FROM DatedText WHERE FirstDateOffset = ${formatDate(
        monday,
        'YYYYMMDD',
      )}`,
    )
  )[0]?.DocumentId ?? -1;

const getMidweekIssueDb = async (
  publication: PublicationFetcher,
  issueString: string,
  lookupDate: Date,
) => {
  const currentStateStore = useCurrentStateStore();
  const fetchIssueDb = async (langwritten?: JwLangCode | null) => {
    if (!langwritten) return '';
    publication.issue = issueString;
    publication.langwritten = langwritten;
    publication.pub = 'mwb';
    return await getDbFromJWPUB(
      publication,
      formatDate(lookupDate, 'YYYYMMDD'),
    );
  };

  const primaryDb = await fetchIssueDb(currentStateStore.currentSettings?.lang);
  if (primaryDb) return primaryDb;

  return await fetchIssueDb(currentStateStore.currentSettings?.langFallback);
};

/** The workbook week of a date, in the profile's media language if it has it. */
const getMidweekDocument = async (lookupDate: Date) => {
  // if not monday, get the previous monday
  const monday = getSpecificWeekday(lookupDate, 0);
  const issue = subtractFromDate(monday, {
    months: (monday.getMonth() + 1) % 2 === 0 ? 1 : 0,
  });
  const issueString = formatDate(issue, 'YYYYMM') + '00';
  const publication: PublicationFetcher = {
    issue: issueString,
    langwritten: '',
    pub: '',
  };
  const db = await getMidweekIssueDb(publication, issueString, lookupDate);
  const docId = db ? await getMidweekDocumentId(db, monday) : -1;
  return { db, docId, issueString, monday, publication };
};

const checkMediaFileExistence = async (media: MultimediaItem) => {
  if (!media.KeySymbol && !media.MepsDocumentId) return null;

  // A FilePath means a local copy was expected: verify it's actually still
  // on disk rather than trusting a StreamUrl set alongside it (StreamUrl is
  // also set after a successful download, not only for stream-only media).
  const exists = media.FilePath
    ? await pathExists(media.FilePath)
    : !!media.StreamUrl;
  return { exists, media };
};

const processWeekendMedia = (
  mediaWithoutVideos: MultimediaItem[],
  videosInParagraphs: MultimediaItem[],
  videosNotInParagraphs: MultimediaItem[],
  currentStateStore: ReturnType<typeof useCurrentStateStore>,
): MultimediaItem[] => {
  const combined = [
    ...mediaWithoutVideos,
    ...videosInParagraphs,
    ...videosNotInParagraphs,
  ];

  // Separate items with and without BeginPosition
  const withBegin = combined.filter(
    (item) => item.BeginPosition !== undefined && item.BeginPosition !== null,
  );
  const withoutBegin = combined.filter(
    (item) => item.BeginPosition === undefined || item.BeginPosition === null,
  );

  // Sort those with BeginPosition
  withBegin.sort((a, b) => (a.BeginPosition ?? 0) - (b.BeginPosition ?? 0));

  // Final result: Insert all withoutBegin *before* the last item with BeginPosition
  let final: MultimediaItem[] = [];
  if (withBegin.length === 0) {
    final.push(...withoutBegin);
  } else {
    const lastIndex = withBegin.length - 1;
    const lastItem = withBegin[lastIndex];
    if (!lastItem) return [];
    final.push(...withBegin.slice(0, lastIndex), ...withoutBegin, lastItem);
  }

  final = final
    .map((mediaObj) => {
      // Mark media as being in a footnote if it's outside numbered paragraphs
      // IsInNumberedParagraphs will be 0 for footnotes, 1 for regular content
      if (
        mediaObj &&
        'IsInNumberedParagraphs' in mediaObj &&
        mediaObj.IsInNumberedParagraphs === 0 &&
        !mediaObj.TargetParagraphNumberLabel
      ) {
        return {
          ...mediaObj,
          TargetParagraphNumberLabel: FOOTNOTE_TARGET_PARAGRAPH,
        };
      }
      return mediaObj;
    })
    .filter((item) => !!item)
    .filter((v) => {
      try {
        // Exclude videos from paragraphs in the WT study if setting is enabled
        if (
          currentStateStore.currentSettings?.excludeWtParagraphVideos &&
          v.IsInNumberedParagraphs === 1 &&
          v.MimeType.includes('video')
        ) {
          return false;
        }

        // Exclude items from footnotes in the WT study if setting is enabled
        if (
          currentStateStore.currentSettings?.excludeFootnotes &&
          v.TargetParagraphNumberLabel === FOOTNOTE_TARGET_PARAGRAPH
        ) {
          return false;
        }

        // Include all other items
        return true;
      } catch (e) {
        // In case of error, include the item to be safe
        errorCatcher(e);
        return true;
      }
    });

  return dedupeLinkedMultimedia(final);
};

const mergeWeekendSongs = (
  allMedia: MultimediaItem[],
  songs: MultimediaItem[],
  songMultimediaExtractItems: MultimediaExtractItem[],
  currentStateStore: ReturnType<typeof useCurrentStateStore>,
): MultimediaItem[] => {
  let songMepsLanguageCodes: ('' | JwLangCode)[] = [];
  try {
    songMepsLanguageCodes = songMultimediaExtractItems.map((item) => {
      const match = new RegExp(/\/(.*)\//).exec(item.Link);
      const langOverride = match ? (match[1]?.split(':')[0] as JwLangCode) : '';
      return langOverride === currentStateStore.currentSettings?.lang
        ? ''
        : langOverride;
    });
  } catch (e: unknown) {
    errorCatcher(e);
    songMepsLanguageCodes = songs.map(
      () => currentStateStore.currentSettings?.lang || 'E', // NOSONAR: '' means not set
    );
  }

  const mergedSongs: MultimediaItem[] = songs
    .map((song, index) => {
      if (!songMepsLanguageCodes[index]) return song;
      const langId = getJwLangId(songMepsLanguageCodes[index]);
      return {
        ...song,
        ...(langId === undefined
          ? {}
          : { MepsLanguageAlternativeIndex: langId }),
      };
    })
    .sort((a, b) => (a.MultimediaId || 0) - (b.MultimediaId || 0));

  if (mergedSongs[0]) {
    mergedSongs[0].BeginParagraphOrdinal = 0;
    const index0 = allMedia.findIndex(
      (item) =>
        item.Track === mergedSongs[0]?.Track &&
        item.KeySymbol === mergedSongs[0]?.KeySymbol,
    );

    if (index0 === -1) {
      allMedia.unshift(mergedSongs[0]);
    } else {
      allMedia[index0] = mergedSongs[0];
    }

    if (mergedSongs[1]) {
      mergedSongs[1].BeginParagraphOrdinal = LAST_SONG_ORDINAL;
      const index1 = allMedia.findIndex(
        (item) =>
          item.Track === mergedSongs[1]?.Track &&
          item.KeySymbol === mergedSongs[1]?.KeySymbol,
      );

      if (index1 === -1) {
        allMedia.push(mergedSongs[1]);
      } else {
        allMedia[index1] = mergedSongs[1];
      }
    }
  }

  return allMedia;
};

// Shared by getWeMedia/getMwMedia so fetchMeetingMediaForDay's inferred
// return type carries `sectionTitles` as optional on both branches, instead
// of TS rejecting the property access on whichever branch omits it.
interface MeetingMediaFetchResult {
  error: boolean;
  /** Whether some of the meeting's media may be missing from `media`. */
  incomplete?: boolean;
  media: Record<string, MediaItem[]>;
  sectionTitles?: Partial<Record<MediaSectionIdentifier, string>>;
}

export const getWeMedia = async (
  lookupDate: Date,
): Promise<MeetingMediaFetchResult> => {
  log(
    `Getting weekend meeting media for date: ${formatDate(lookupDate, 'YYYYMMDD')}`,
    'weMedia',
    'info',
  );
  try {
    const currentStateStore = useCurrentStateStore();
    lookupDate = dateFromString(lookupDate);

    // The weekend meeting is replaced by the Memorial when the Memorial falls
    // on a weekend day in the same week as this lookup date.
    if (isReplacedByMemorial(lookupDate)) {
      return {
        error: false,
        media: {} as Record<string, MediaItem[]>,
      };
    }

    const monday = getSpecificWeekday(lookupDate, 0);
    const { db, docId, issueString, publication, title } =
      await getWeekendIssueWithFallback(monday, lookupDate);

    if (!db || docId < 0) {
      return {
        error: true,
        media: {} as Record<string, MediaItem[]>,
      };
    }
    const videos = await executeQuery<MultimediaItem>(
      db,
      `SELECT m.*, dm.*, dp.*, q.*,
         CASE
           WHEN dp.BeginPosition IS NULL THEN 0
           WHEN dp.BeginPosition < (
             SELECT MIN(BeginPosition)
             FROM DocumentParagraph
             WHERE DocumentId = ?
               AND ParagraphNumberLabel IS NOT NULL
               AND ParagraphNumberLabel != ''
           ) THEN 0
           WHEN dp.BeginPosition > (
             SELECT MAX(EndPosition)
             FROM DocumentParagraph
             WHERE DocumentId = ?
               AND ParagraphNumberLabel IS NOT NULL
               AND ParagraphNumberLabel != ''
           ) THEN 0
           ELSE 1
         END AS IsInNumberedParagraphs
         FROM Multimedia m
         INNER JOIN DocumentMultimedia dm
           ON dm.MultimediaId = m.MultimediaId
         INNER JOIN DocumentParagraph dp
           ON dm.BeginParagraphOrdinal = dp.ParagraphIndex
           AND dm.DocumentId = dp.DocumentId
     		 LEFT JOIN Question q
           ON q.DocumentId = dm.DocumentId
           AND q.TargetParagraphOrdinal = dm.BeginParagraphOrdinal
         WHERE dm.DocumentId = ?
           AND m.CategoryType = -1
         ORDER BY dp.BeginPosition;`,
      [docId, docId, docId],
    );
    const videosInParagraphs = videos.filter(
      (video) => !!video.TargetParagraphNumberLabel,
    );
    const videosNotInParagraphs = videos.filter(
      (video) => !video.TargetParagraphNumberLabel,
    );

    // The same MultimediaId can appear in multiple DocumentMultimedia rows
    // (e.g. one picture referenced at several points in a document), and the
    // query below GROUP BYs on MultimediaId, arbitrarily collapsing those rows
    // into one. Aggregate the paragraph range across *all* of a picture's
    // placements so the label reflects every paragraph it's associated with,
    // not just whichever placement SQLite happened to keep.
    const aggregatedBegin = `(SELECT MIN(dmAgg.BeginParagraphOrdinal) FROM DocumentMultimedia dmAgg WHERE dmAgg.DocumentId = DocumentMultimedia.DocumentId AND dmAgg.MultimediaId = DocumentMultimedia.MultimediaId)`;
    const aggregatedEnd = `(SELECT MAX(dmAgg.EndParagraphOrdinal) FROM DocumentMultimedia dmAgg WHERE dmAgg.DocumentId = DocumentMultimedia.DocumentId AND dmAgg.MultimediaId = DocumentMultimedia.MultimediaId)`;

    // A picture can span a range of paragraphs (BeginParagraphOrdinal to
    // EndParagraphOrdinal), and not every paragraph in that range has a label
    // (e.g. headings). Find the label of the first and last *labeled*
    // paragraph in the range so multi-paragraph pictures can be shown as
    // "first-last" instead of just the (possibly unlabeled) first paragraph.
    const labeledParagraphInRange = (order: 'ASC' | 'DESC') =>
      `(SELECT dpr.ParagraphNumberLabel FROM DocumentParagraph dpr
          WHERE dpr.DocumentId = DocumentMultimedia.DocumentId
            AND dpr.ParagraphIndex >= ${aggregatedBegin}
            AND dpr.ParagraphIndex <= ${aggregatedEnd}
            AND dpr.ParagraphNumberLabel IS NOT NULL
            AND dpr.ParagraphNumberLabel <> ''
          ORDER BY dpr.ParagraphIndex ${order} LIMIT 1)`;
    const firstLabel = labeledParagraphInRange('ASC');
    const lastLabel = labeledParagraphInRange('DESC');
    const rangeLabel = `CASE
        WHEN ${firstLabel} IS NULL THEN NULL
        WHEN ${firstLabel} = ${lastLabel} THEN ${firstLabel}
        ELSE ${firstLabel} || '-' || ${lastLabel}
      END`;

    const mediaWithoutVideos = await executeQuery<MultimediaItem>(
      db,
      `SELECT *,
         COALESCE(Question.TargetParagraphNumberLabel, ${rangeLabel}) AS TargetParagraphNumberLabel
       FROM DocumentMultimedia
         INNER JOIN Multimedia
           ON DocumentMultimedia.MultimediaId = Multimedia.MultimediaId
         INNER JOIN DocumentParagraph
           ON DocumentMultimedia.DocumentId = DocumentParagraph.DocumentId
     		  AND DocumentMultimedia.BeginParagraphOrdinal = DocumentParagraph.ParagraphIndex
         LEFT JOIN Question
           ON Question.DocumentId = DocumentMultimedia.DocumentId
           AND Question.TargetParagraphOrdinal = DocumentMultimedia.BeginParagraphOrdinal
         WHERE DocumentMultimedia.DocumentId = ?
           AND CategoryType <> 9
           AND CategoryType <> -1
           AND (KeySymbol != ? OR KeySymbol IS NULL)
         GROUP BY DocumentMultimedia.MultimediaId
         ORDER BY DocumentParagraph.BeginPosition`, // pictures
      [docId, currentStateStore.currentSongbook?.pub ?? null],
    );
    await addFullPathsToMultimediaItems(mediaWithoutVideos, publication);

    const finalMedia = processWeekendMedia(
      mediaWithoutVideos,
      videosInParagraphs,
      videosNotInParagraphs,
      currentStateStore,
    );

    const songs = await getWeekendSongs(
      {
        db,
        docId,
        issueString,
      },
      videosNotInParagraphs,
    );

    const songMultimediaExtractItems: MultimediaExtractItem[] = (
      await globalThis.electronApi.executeQuery<MultimediaExtractItem>(
        db,
        `SELECT Extract.ExtractId, Extract.Link, DocumentExtract.BeginParagraphOrdinal
         FROM Extract
         INNER JOIN DocumentExtract ON Extract.ExtractId = DocumentExtract.ExtractId
         WHERE Extract.RefMepsDocumentClass = 31
           AND DocumentExtract.DocumentId = ${docId}
         ORDER BY Extract.ExtractId
         LIMIT 2`,
      )
    ).sort((a, b) => a.BeginParagraphOrdinal - b.BeginParagraphOrdinal);

    const allMedia = mergeWeekendSongs(
      finalMedia,
      songs,
      songMultimediaExtractItems,
      currentStateStore,
    );

    const mepsLanguagesByMediaItem = await applyMepsLanguageOverrides(
      allMedia,
      {
        db,
        docId,
        includeVideoMarkers: true,
      },
    );
    await processMissingMediaInfo({
      allMedia,
      isDynamicMedia: true,
      meetingDate: formatDate(lookupDate, 'YYYYMMDD'),
      mepsLanguagesByMediaItem,
    });
    const { incomplete, items: mediaForDay } = await mapDynamicMedia(
      allMedia,
      lookupDate,
      'dynamic',
    );

    return {
      error: incomplete,
      incomplete,
      media: { wt: mediaForDay },
      sectionTitles: title ? { wt: title } : undefined,
    };
  } catch (e) {
    errorCatcher(e, {
      contexts: { fn: { name: 'getWeMedia' } },
    });
    return {
      error: true,
      media: {} as Record<string, MediaItem[]>,
    };
  }
};

export const getMwMedia = async (
  lookupDate: Date,
): Promise<MeetingMediaFetchResult> => {
  log(
    `Getting midweek meeting media for date: ${formatDate(lookupDate, 'YYYYMMDD')}`,
    'mwMedia',
    'info',
  );
  try {
    const currentStateStore = useCurrentStateStore();
    lookupDate = dateFromString(lookupDate);

    // The midweek meeting is replaced by the Memorial when the Memorial falls
    // on a weekday in the same week as this lookup date.
    if (isReplacedByMemorial(lookupDate)) {
      return {
        error: false,
        media: {} as Record<string, MediaItem[]>,
      };
    }

    const { db, docId, issueString, monday, publication } =
      await getMidweekDocument(lookupDate);

    if (!db) return { error: true, media: {} as Record<string, MediaItem[]> };

    if (docId < 0)
      throw new Error(
        'No document id found for ' +
          formatDate(monday, 'YYYYMMDD') +
          ' ' +
          issueString +
          ' ' +
          db.split('/').pop(),
      );

    const mms = await readDocumentMultimediaItems(
      { db, docId },
      currentStateStore.currentSettings?.includePrinted,
    );
    await addFullPathsToMultimediaItems(mms, publication);

    // To think about: Enabling InternalLink lookups: is this needed?
    // const internalLinkMedia = getInternalLinkItems({ db, docId }).map(
    //   (multimediaItem) => {
    //     return addFullFilePathToMultimediaItem(multimediaItem, publication);
    //   },
    // );

    const {
      incomplete: extractsIncomplete,
      items: extracts,
      mepsLanguagesByMediaItem: extractMepsLanguagesByMediaItem,
    } = await getDocumentExtractItems(
      db,
      docId,
      formatDate(lookupDate, 'YYYYMMDD'),
    );

    const allMedia: MultimediaItem[] = mms
      .concat(extracts)
      .sort((a, b) => a.BeginParagraphOrdinal - b.BeginParagraphOrdinal);

    const mepsLanguagesByMediaItem = await applyMepsLanguageOverrides(
      allMedia,
      { db, docId },
      extractMepsLanguagesByMediaItem,
    );
    const errors =
      (await processMissingMediaInfo({
        allMedia,
        isDynamicMedia: true,
        meetingDate: formatDate(lookupDate, 'YYYYMMDD'),
        mepsLanguagesByMediaItem,
      })) || [];
    const { incomplete: mappingIncomplete, items: mediaForDay } =
      await mapDynamicMedia(
        allMedia,
        lookupDate,
        'dynamic',
        await getBibleReadingOrdinal(db, docId),
      );
    const incomplete = extractsIncomplete || mappingIncomplete;

    return {
      error: incomplete || errors.length > 0,
      incomplete,
      media: groupMediaByOriginalSection(mediaForDay),
    };
  } catch (e) {
    errorCatcher(e);
    return { error: true, media: {} as Record<string, MediaItem[]> };
  }
};

const normalizeWatchtowerMagazineSymbol = (media: MultimediaItem) => {
  if (
    media.KeySymbol === 'w' &&
    media.IssueTagNumber &&
    Number.parseInt(media.IssueTagNumber.toString()) >= 20_080_101 &&
    media.IssueTagNumber.toString().endsWith('01')
  ) {
    media.KeySymbol = 'wp';
    log(
      `Updated magazine symbol to wp: ${media.KeySymbol}`,
      'mediaProcessing',
      'info',
    );
  }
};

const getEffectiveMediaKeySymbol = (
  media: MultimediaItem,
  isSignLanguage: boolean,
) => {
  const currentStateStore = useCurrentStateStore();
  if (media.KeySymbol === 'sjjm' && isSignLanguage) {
    return currentStateStore.currentSongbook?.pub || media.KeySymbol;
  }

  return media.KeySymbol;
};

const mediaHasMepsLanguage = (
  effectiveMediaKeySymbol: null | string | undefined,
  mepsLanguageIndex: number | undefined,
  isSignLanguage: boolean,
  mepsLanguagesByMediaItem: MepsLanguageByMediaItem[] | undefined,
) => {
  if (mepsLanguageIndex === undefined) return false;
  if (!isSignLanguage) return true;

  return !!mepsLanguagesByMediaItem?.some(
    (item) =>
      item.KeySymbol === effectiveMediaKeySymbol &&
      item.MepsLanguageIndex === mepsLanguageIndex,
  );
};

const getMediaLanguageCandidates = (
  media: MultimediaItem,
  effectiveMediaKeySymbol: null | string | undefined,
  isSignLanguage: boolean,
  mepsLanguagesByMediaItem: MepsLanguageByMediaItem[] | undefined,
) => {
  const currentStateStore = useCurrentStateStore();
  const mediaMepsLanguage =
    mediaHasMepsLanguage(
      effectiveMediaKeySymbol,
      media.MepsLanguageIndex,
      isSignLanguage,
      mepsLanguagesByMediaItem,
    ) && getJwLangCode(media.MepsLanguageIndex);
  const mediaAltMepsLanguage =
    media.MepsLanguageAlternativeIndex !== media.MepsLanguageIndex &&
    mediaHasMepsLanguage(
      effectiveMediaKeySymbol,
      media.MepsLanguageAlternativeIndex,
      isSignLanguage,
      mepsLanguagesByMediaItem,
    ) &&
    getJwLangCode(media.MepsLanguageAlternativeIndex);

  return [
    currentStateStore.currentSettings?.lang,
    mediaMepsLanguage,
    mediaAltMepsLanguage,
    currentStateStore.currentSettings?.langFallback,
  ];
};

const isJwLangCandidate = (lang: unknown): lang is JwLangCode => {
  return typeof lang === 'string' && !!lang;
};

const createMissingMediaPublicationFetcher = (
  media: MultimediaItem,
  langwritten: JwLangCode,
): PublicationFetcher => ({
  docid: media.MepsDocumentId,
  fileformat: media.MimeType?.includes('audio') ? 'MP3' : 'MP4',
  issue: media.IssueTagNumber,
  langwritten,
  pub: media.KeySymbol,
  ...(typeof media.Track === 'number' &&
    media.Track > 0 && { track: media.Track }),
});

const getBibleVerseDuration = (
  media: MultimediaItem,
  chapterMedia: MediaLink[],
) => {
  let min = 0;
  let max = 0;
  const verses = media.VerseNumbers?.toSorted((a, b) => a - b);
  if (!verses) return { max, min };

  min = timeToSeconds(
    chapterMedia.map((item) =>
      item.markers.markers.find((marker) => marker.verseNumber === verses[0]),
    )?.[0]?.startTime ?? '0',
  );

  const endVerse = chapterMedia.map((item) =>
    item.markers.markers.find((marker) => marker.verseNumber === verses.at(-1)),
  )?.[0];

  max = endVerse
    ? timeToSeconds(endVerse.startTime) + timeToSeconds(endVerse.duration)
    : 0;

  return { max, min };
};

const downloadBibleMissingMedia = async (
  media: MultimediaItem,
  langwritten: JwLangCode,
  meetingDate: null | string | undefined,
) => {
  const pubs = await getBibleMedia(false, langwritten);
  const bookMedia: MediaLink[] =
    Object.values(
      pubs?.find((p) => p.booknum === media.BookNumber)?.files?.[langwritten] ??
        {},
    )[0] ?? [];
  const chapterMedia = bookMedia.filter(
    (item) => item.track === media.ChapterNumber && !!item.markers,
  );

  return downloadAdditionalRemoteVideo({
    customDuration: getBibleVerseDuration(media, chapterMedia),
    mediaItemLinks: chapterMedia,
    meetingDate: meetingDate || undefined, // NOSONAR: '' means not set
    section: undefined,
    song: false,
    thumbnailUrl: media.ThumbnailFilePath,
    title: media.Label,
  });
};

const downloadStandardMissingMedia = async ({
  isDynamicMedia,
  keepMediaLabels,
  media,
  meetingDate,
  publicationFetcher,
}: {
  isDynamicMedia: boolean;
  keepMediaLabels: boolean;
  media: MultimediaItem;
  meetingDate?: null | string;
  publicationFetcher: PublicationFetcher;
}) => {
  const currentStateStore = useCurrentStateStore();

  if (!media.FilePath || !(await pathExists(media.FilePath))) {
    const { FilePath, Label, StreamDuration, StreamThumbnailUrl, StreamUrl } =
      await downloadMissingMedia(
        publicationFetcher,
        meetingDate || currentStateStore.selectedDate, // NOSONAR: '' means not set
        isDynamicMedia,
        true,
      );
    media.FilePath = FilePath ?? media.FilePath;
    media.Label = keepMediaLabels
      ? media.Label || Label || '' // NOSONAR: '' means not set
      : Label || media.Label; // NOSONAR: '' means not set
    media.StreamUrl = StreamUrl ?? media.StreamUrl;
    media.Duration = StreamDuration ?? media.Duration;
    media.ThumbnailUrl = StreamThumbnailUrl ?? media.ThumbnailUrl;
  }

  if (!media.FilePath && !media.StreamUrl) return false;

  if (!media.Label) {
    media.Label =
      media.Label ||
      media.Caption ||
      (await getJwMediaInfo(publicationFetcher)).title ||
      '';
  }

  return true;
};

const markMissingMediaDownloadErrors = (
  publicationFetchers: PublicationFetcher[],
  meetingDate: null | string | undefined,
) => {
  const currentStateStore = useCurrentStateStore();

  for (const publicationFetcher of publicationFetchers) {
    const downloadId = getPubId(publicationFetcher, true);
    currentStateStore.downloadProgress[downloadId] = {
      error: true,
      filename: downloadId,
      meetingDate,
    };
  }
};

interface MissingMediaLanguages {
  /** The languages to try, until one has the media. */
  langsWritten: JwLangCode[];
  /** The profile's local variant, if it could have the media. */
  localLang?: JwLangCode;
  versions?: MediaVersions;
}

const isWebsiteVideo = (media: MultimediaItem) =>
  !!media.MimeType?.includes('video') && media.KeySymbol !== 'nwt';

/**
 * The languages to look for a missing media file in. A video's local version
 * comes first when it's the one to use (see findVersionsOfVideo), and right
 * after the media language otherwise.
 * @param media The missing media
 * @param languages The media language, then the others to try
 * @returns The languages to try, with the video's versions if it has two
 */
const getMissingMediaLanguages = async (
  media: MultimediaItem,
  languages: JwLangCode[],
): Promise<MissingMediaLanguages> => {
  const [lang, ...otherLangs] = languages;
  if (!lang || !isWebsiteVideo(media)) return { langsWritten: languages };

  const versions = await findVersionsOfPublication(
    createMissingMediaPublicationFetcher(media, lang),
  );
  const localLang = getPreferredVariant()?.langcode;
  if (!localLang) return { langsWritten: languages };

  const langsWritten =
    versions?.using === 'local'
      ? [localLang, ...languages]
      : [lang, localLang, ...otherLangs];
  return { langsWritten, localLang, versions };
};

/**
 * Attaches known versions to an existing website video after a refresh, and
 * switches to the local version's cached file (or reports that it needs
 * downloading) when the local version is the one to use.
 * @returns Whether the media still needs to be downloaded in the version in use
 */
const reconcileExistingMediaVersions = async (
  media: MultimediaItem,
  lang: JwLangCode | undefined,
  keepMediaLabels: boolean,
): Promise<boolean> => {
  if (!lang || !isWebsiteVideo(media)) return false;

  const versions = await findVersionsOfPublication(
    createMissingMediaPublicationFetcher(media, lang),
  );
  if (!versions) return false;

  const target = versions[versions.using];
  const alreadyMatches =
    !media.FilePath || basename(media.FilePath) === basename(target.url);
  if (alreadyMatches) {
    setMediaVersions(media, versions, target.lang, keepMediaLabels);
    return false;
  }

  if (versions.using === 'local' && versions.publication) {
    const localDir = await getPublicationDirectory({
      ...versions.publication,
      langwritten: target.lang,
    });
    const localPath = join(localDir, basename(target.url));
    if (await pathExists(localPath)) {
      media.FilePath = localPath;
      media.StreamUrl = target.url;
      media.ThumbnailUrl = target.thumbnailUrl ?? media.ThumbnailUrl;
      setMediaVersions(media, versions, target.lang, keepMediaLabels);
      return false;
    }
    return true;
  }

  setMediaVersions(media, versions, versions.standard.lang, keepMediaLabels);
  return false;
};

/**
 * Keeps a downloaded video's versions with it. The title and runtime are
 * those the versions have, so that they're the same after a switch.
 */
const setMediaVersions = (
  media: MultimediaItem,
  versions: MediaVersions | undefined,
  downloadedLang: JwLangCode,
  keepMediaLabels: boolean,
) => {
  if (!versions) return;
  const using = downloadedLang === versions.local.lang ? 'local' : 'standard';
  const version = versions[using];
  // Only in another language after all, such as the secondary one
  if (version.lang !== downloadedLang) return;
  media.Versions = { ...versions, using };
  media.Duration = version.duration;
  if (!keepMediaLabels) media.Label = version.title;
};

/**
 * Downloads a media item in the first of its languages that has it, and only
 * in that one.
 * @returns The language it was downloaded in, and what was tried in vain
 */
const downloadInFirstLanguage = async ({
  isDynamicMedia,
  keepMediaLabels,
  langsWritten,
  localLang,
  media,
  meetingDate,
}: {
  isDynamicMedia: boolean;
  keepMediaLabels: boolean;
  langsWritten: JwLangCode[];
  /** The local variant: most videos aren't in it, which is no error. */
  localLang?: JwLangCode;
  media: MultimediaItem;
  meetingDate?: null | string;
}) => {
  const triedPublicationFetchers: PublicationFetcher[] = [];
  if (!(media.KeySymbol || media.MepsDocumentId)) {
    return { downloadedLang: undefined, triedPublicationFetchers };
  }

  for (const langwritten of langsWritten) {
    const publicationFetcher = createMissingMediaPublicationFetcher(
      media,
      langwritten,
    );
    if (langwritten !== localLang) {
      triedPublicationFetchers.push(publicationFetcher);
    }

    log(
      '[processMissingMediaInfo] Trying media download',
      'mediaProcessing',
      'info',
      { publicationFetcher },
    );

    try {
      const download =
        media.KeySymbol === 'nwt'
          ? downloadBibleMissingMedia(media, langwritten, meetingDate)
          : downloadStandardMissingMedia({
              isDynamicMedia,
              keepMediaLabels,
              media,
              meetingDate,
              publicationFetcher,
            });
      // NOSONAR: sequential - stops at the first language that has it
      if (await download) {
        return { downloadedLang: langwritten, triedPublicationFetchers };
      }
    } catch (e) {
      errorCatcher(e);
    }
  }
  return { downloadedLang: undefined, triedPublicationFetchers };
};

const prepareMediaForProcessing = async (
  allMedia: MultimediaItem[],
  keepMediaLabels: boolean,
) => {
  allMedia.forEach((media) => normalizeWatchtowerMagazineSymbol(media));

  const mediaChecksResults = await Promise.all(
    allMedia.map((media) => checkMediaFileExistence(media)),
  );

  const currentLang = useCurrentStateStore().currentSettings?.lang;
  const mediaToProcess: MultimediaItem[] = [];
  const mediaToDownloadFallback = new WeakMap<MultimediaItem, string>();
  for (const result of mediaChecksResults) {
    if (!result) continue;
    if (!result.exists) {
      mediaToProcess.push(result.media);
      continue;
    }
    // NOSONAR: sequential - keeps lookup order deterministic
    const needsLocalDownload = await reconcileExistingMediaVersions(
      result.media,
      currentLang,
      keepMediaLabels,
    );
    if (needsLocalDownload) {
      mediaToDownloadFallback.set(result.media, result.media.FilePath);
      result.media.FilePath = '';
      mediaToProcess.push(result.media);
    }
  }

  return { mediaToDownloadFallback, mediaToProcess };
};

const processMissingMediaItem = async ({
  isDynamicMedia,
  keepMediaLabels,
  media,
  mediaToDownloadFallback,
  meetingDate,
  mepsLanguagesByMediaItem,
}: {
  isDynamicMedia: boolean;
  keepMediaLabels: boolean;
  media: MultimediaItem;
  mediaToDownloadFallback: WeakMap<MultimediaItem, string>;
  meetingDate?: null | string;
  mepsLanguagesByMediaItem?: MepsLanguageByMediaItem[];
}): Promise<PublicationFetcher[]> => {
  const currentStateStore = useCurrentStateStore();
  const isSignLanguage = !!currentStateStore.currentLangObject?.isSignLanguage;
  const effectiveMediaKeySymbol = getEffectiveMediaKeySymbol(
    media,
    isSignLanguage,
  );
  const languageCandidates = getMediaLanguageCandidates(
    media,
    effectiveMediaKeySymbol,
    isSignLanguage,
    mepsLanguagesByMediaItem,
  );
  const { langsWritten, localLang, versions } = await getMissingMediaLanguages(
    media,
    [...new Set(languageCandidates)].filter(isJwLangCandidate),
  );

  log(
    '[processMissingMediaInfo] Language resolution',
    'mediaProcessing',
    'debug',
    {
      effectiveMediaKeySymbol,
      fallbackLang: currentStateStore.currentSettings?.langFallback,
      isSignLanguage,
      keySymbol: media.KeySymbol,
      langsWritten,
      mepsLanguageAlternativeIndex: media.MepsLanguageAlternativeIndex,
      mepsLanguageIndex: media.MepsLanguageIndex,
      track: media.Track,
    },
  );

  const { downloadedLang, triedPublicationFetchers } =
    await downloadInFirstLanguage({
      isDynamicMedia,
      keepMediaLabels,
      langsWritten,
      localLang,
      media,
      meetingDate,
    });

  if (downloadedLang) {
    setMediaVersions(media, versions, downloadedLang, keepMediaLabels);
    return [];
  }

  const previousFilePath = mediaToDownloadFallback.get(media);
  if (previousFilePath) {
    media.FilePath = previousFilePath;
    if (versions) {
      setMediaVersions(
        media,
        versions,
        versions.standard.lang,
        keepMediaLabels,
      );
    }
    return [];
  }

  markMissingMediaDownloadErrors(triedPublicationFetchers, meetingDate);
  return triedPublicationFetchers;
};

export async function processMissingMediaInfo({
  allMedia,
  isDynamicMedia = false,
  keepMediaLabels = false,
  meetingDate,
  mepsLanguagesByMediaItem,
}: {
  allMedia: MultimediaItem[];
  isDynamicMedia?: boolean;
  keepMediaLabels?: boolean;
  meetingDate?: null | string;
  mepsLanguagesByMediaItem?: MepsLanguageByMediaItem[];
}) {
  try {
    const errors: PublicationFetcher[] = [];
    const { mediaToDownloadFallback, mediaToProcess } =
      await prepareMediaForProcessing(allMedia, keepMediaLabels);

    for (const media of mediaToProcess) {
      errors.push(
        ...(await processMissingMediaItem({
          isDynamicMedia,
          keepMediaLabels,
          media,
          mediaToDownloadFallback,
          meetingDate,
          mepsLanguagesByMediaItem,
        })),
      );
    }
    return errors;
  } catch (e) {
    errorCatcher(e);
  }
}

export const getPubMediaLinks = async (
  publication: PublicationFetcher,
  meetingDate?: string,
  suppressDownloadError = false,
) => {
  const jwStore = useJwStore();
  const { urlVariables } = jwStore;
  try {
    const currentStateStore = useCurrentStateStore();

    const isSignLanguage =
      jwStore.jwLanguages.list.find(
        (l) => l.langcode === publication.langwritten,
      )?.isSignLanguage ?? currentStateStore.currentSongbook.signLanguage;

    const response = await fetchPubMediaLinks(
      {
        ...publication,
        pub:
          publication.pub === 'sjjm' && isSignLanguage
            ? currentStateStore.currentSongbook.pub
            : publication.pub,
      },
      urlVariables.pubMedia,
      currentStateStore.online,
    );

    if (!response && !suppressDownloadError) {
      const downloadId = getPubId(publication, true);
      currentStateStore.downloadProgress[downloadId] = {
        error: true,
        filename: downloadId,
        meetingDate,
      };
    }
    return response;
  } catch (e) {
    errorCatcher(e);
    return null;
  }
};

// The error a failed unzip or getZipEntries brings back from the main process
// doesn't say which file it was reading, and the JW Library refresh opens three
// nested archives. This names the one that failed, with its size on disk taken
// right away, before the leftover cleanup deletes the inner ones (MMM-V2-3F9).
class ArchiveReadError extends Error {
  constructor(
    readonly archivePath: string,
    readonly archiveOnDisk: PathDiagnostic,
    cause: unknown,
  ) {
    super(`Could not read ${archivePath}`, { cause });
    this.name = 'ArchiveReadError';
  }
}

const extractMatchingZipEntry = async (
  zipPath: string,
  outputDir: string,
  matches: (entryName: string) => boolean,
) => {
  try {
    const entryName = Object.keys(await getZipEntries(zipPath)).find((name) =>
      matches(name),
    );
    if (!entryName) return undefined;
    const [extracted] = await unzip(zipPath, outputDir, {
      includes: [entryName],
    });
    return extracted ? join(outputDir, extracted.path) : undefined;
  } catch (error) {
    throw new ArchiveReadError(
      zipPath,
      await getPathDiagnostic(zipPath),
      error,
    );
  }
};

/**
 * Extracts the database from the x64 msix in JW Library's msixbundle without
 * extracting the msix itself: the bundle stores it uncompressed, so it's read
 * in place (see extractNestedZipEntry). A freshly written 128 MB msix was
 * removed, most likely by antivirus software, before it could be read
 * (MMM-V2-3MN).
 */
const extractMsixDatabase = async (msixbundle: string, outputDir: string) => {
  try {
    const msix = Object.keys(await getZipEntries(msixbundle)).find((name) =>
      name.endsWith('_x64.msix'),
    );
    if (!msix) return undefined;
    const { path } = await extractNestedZipEntry(msixbundle, msix, outputDir, {
      innerEntryNamePrefix: 'Data/',
      innerEntryNameSuffix: '.db',
    });
    return path;
  } catch (error) {
    throw new ArchiveReadError(
      msixbundle,
      await getPathDiagnostic(msixbundle),
      error,
    );
  }
};

/**
 * Extracts JW Library's language database from its downloaded zip.
 *
 * The zip holds an msixbundle, which holds one msix per CPU architecture, and
 * the database is the one file needed from the x64 msix. Each of those archives
 * holds far more than that (installer scripts, every architecture's build, the
 * app's executables and its 120 MB+ dll), so each level is listed first and
 * only what's needed from it is read. Extracting everything wrote about 1 GB
 * per run, and antivirus software locking the freshly written executables made
 * it fail (MMM-V2-3KZ). Listing the archive just extracted, rather than
 * searching the folder, also keeps an msixbundle left over from an older JW
 * Library version from being picked instead of the current one.
 *
 * @param jwlbZipPath The downloaded JW Library zip.
 * @returns The extracted database, if every level had the expected entry.
 */
export const extractMepsUnitDb = async (jwlbZipPath: string) => {
  const dir = dirname(jwlbZipPath);
  const msixbundle = await extractMatchingZipEntry(jwlbZipPath, dir, (name) =>
    name.endsWith('.msixbundle'),
  );
  if (!msixbundle) return undefined;
  return extractMsixDatabase(msixbundle, dir);
};

/**
 * Deletes everything in the JW Library folder except the downloaded zip (kept
 * so the next refresh can skip downloading an unchanged JW Library), the
 * extracted database and the last-used marker. The rest is this run's
 * intermediate archives plus whatever older JW Library versions and the full
 * extractions of earlier releases left behind - about 1 GB on some installs.
 *
 * @param jwlbZipPath The downloaded JW Library zip.
 */
const removeMepsUnitLeftovers = async (jwlbZipPath: string) => {
  const dir = dirname(jwlbZipPath);
  // The download always lands in JW Library's own folder (Publications/jwlb_E,
  // or the download fallback folder of the same name); never empty any other.
  if (!basename(dir).startsWith('jwlb')) return;
  const keep = new Set([basename(jwlbZipPath), 'Data', LAST_USED_FILENAME]);

  try {
    const leftovers = (await readdir(dir)).filter(
      (item) => !keep.has(item.name),
    );
    await Promise.all(
      leftovers.map(async (item) => {
        try {
          await remove(join(dir, item.name));
        } catch (error) {
          // Most likely antivirus software still scanning a file this run
          // just wrote; the next refresh tries again.
          log(
            'Could not remove a JW Library leftover',
            'jw',
            'warn',
            item.name,
            error,
          );
        }
      }),
    );
  } catch (error) {
    log('Could not list the JW Library folder', 'jw', 'warn', dir, error);
  }
};

// Guards against overlapping runs: the download + 3-level unzip below takes long
// enough that the urlVariables watcher in MainLayout.vue can re-trigger a second
// call before the first finishes, racing two extractions into the same directory.
let jwMepsInfoPromise: null | Promise<void> = null;

export const getJwMepsInfo = (): Promise<void> => {
  if (jwMepsInfoPromise) return jwMepsInfoPromise;
  if (isDemoModeActive()) return Promise.resolve();

  jwMepsInfoPromise = (async () => {
    let jwlbZipPath: string | undefined;
    try {
      const jwStore = useJwStore();

      if (!shouldUpdateList(jwStore.jwMepsLanguages, 3)) {
        return;
      }

      const file = await downloadMissingMedia({
        fileformat: 'ZIP',
        langwritten: 'E',
        pub: 'jwlb',
      });
      if (!file.FilePath) return;
      jwlbZipPath = file.FilePath;
      try {
        const mepsunit = await extractMepsUnitDb(file.FilePath);
        if (!mepsunit) return;
        const dynamicMepsLangs = (
          await globalThis.electronApi.executeQuery<JwMepsLanguage>(
            mepsunit,
            'SELECT LanguageId, PrimaryIetfCode, Symbol FROM Language',
          )
        ).map((l) => ({
          ...l,
          PrimaryIetfCode: l.PrimaryIetfCode.toLowerCase() as JwLangSymbol,
        }));
        // A shorter list than the stored one is more likely a partial read
        // than languages being dropped, so the stored list is kept - but the
        // check is still recorded, since the list is persisted and an old
        // date would rerun all of this on every launch.
        const list =
          dynamicMepsLangs.length < jwStore.jwMepsLanguages.list.length
            ? jwStore.jwMepsLanguages.list
            : dynamicMepsLangs;
        jwStore.jwMepsLanguages = { list, updated: new Date() };
      } finally {
        await removeMepsUnitLeftovers(file.FilePath);
      }
    } catch (e) {
      const archiveError = e instanceof ArchiveReadError ? e : undefined;
      errorCatcher(e, {
        contexts: {
          fn: {
            archiveOnDisk: archiveError?.archiveOnDisk,
            archivePath: archiveError?.archivePath,
            jwlbZipPath,
            name: 'getJwMepsInfo',
          },
        },
      });
    } finally {
      jwMepsInfoPromise = null;
    }
  })();

  return jwMepsInfoPromise;
};

const findExistingPublicationFile = async (
  publication: PublicationFetcher,
  pubDir: string,
) => {
  if (!(await pathExists(pubDir))) return { FilePath: '' };

  const dirItems = await readdir(pubDir);

  // JW media filenames drop the trailing "00" day placeholder some issue
  // tags carry (e.g. issue 20241000 downloads as "..._202410_...", never
  // "..._20241000_..."), so match on that truncated form instead of the
  // raw value.
  const issueStr = publication.issue?.toString();
  const issueParam =
    issueStr?.endsWith('00') && issueStr.length > 2
      ? issueStr.slice(0, -2)
      : issueStr;

  // Mirrors fetchPubMediaLinks' own docid-vs-pub priority (see api.ts): a
  // real download only ever encodes ONE of the two in its filename - docid
  // alone, or pub+issue+track, never both. createMissingMediaPublicationFetcher
  // sets both on the same object regardless of which one the download
  // actually ends up using, so requiring every one of them to match (as
  // this used to) could never find a file that was actually fetched via
  // the pub+issue+track fallback (e.g. sign-language media, see the docid
  // priority fix in fetchPubMediaLinks).
  const params = [
    issueParam,
    publication.track,
    publication.pub,
    publication.pub ? undefined : publication.docid,
  ]
    .filter((item) => item !== undefined && item !== null)
    .map((item) => item.toString());

  const matchingFile = dirItems.find((item) => {
    if (!item.isFile || !item.name) return false;

    const filePath = join(pubDir, item.name);
    const fileExtension = extname(filePath).toLowerCase();
    const nameMatches = params.every((param) =>
      basename(item.name).includes(param),
    );
    const formatMatches =
      !publication.fileformat ||
      fileExtension.includes(publication.fileformat.toLowerCase());

    return nameMatches && formatMatches;
  });

  return matchingFile
    ? { FilePath: join(pubDir, matchingFile.name) }
    : { FilePath: '' };
};

const getPublicationMediaItems = (
  publication: PublicationFetcher,
  responseObject: Publication,
) => {
  if (!publication.fileformat && publication.langwritten) {
    publication.fileformat = Object.keys(
      responseObject.files[publication.langwritten] || {},
    )[0] as keyof PublicationFiles;
  }

  if (!publication.langwritten || !publication.fileformat) return [];

  return (
    responseObject.files[publication.langwritten]?.[publication.fileformat] ||
    []
  );
};

/**
 * Whether the links hold files from more than one track. Picking the best
 * resolution across several tracks would guess which media item is meant.
 */
const hasMultipleTracks = (
  mediaLinks: MediaItemsMediatorFile[] | MediaLink[] | undefined,
) => {
  if (!mediaLinks?.length) return false;
  const tracks = new Set(mediaLinks.map((mediaLink) => mediaLink.track));
  return tracks.size > 1;
};

const shouldDownloadLowPriority = (
  isMemorialMeeting: boolean,
  meetingDate: string | undefined,
) => {
  if (isMemorialMeeting || !meetingDate) return false;
  return getDateDiff(meetingDate, new Date(), 'days') > 1;
};

const downloadRelatedMediaAssets = async ({
  bestItem,
  downloadedFile,
  isMemorialMeeting,
  jwMediaInfo,
  meetingDate,
  pubDir,
}: {
  bestItem: MediaLink;
  downloadedFile: DownloadedFile;
  isMemorialMeeting: boolean;
  jwMediaInfo: {
    duration: number;
    subtitles: string;
    thumbnail: string;
    title: string;
  };
  meetingDate?: string;
  pubDir: string;
}) => {
  const currentStateStore = useCurrentStateStore();
  const relatedUrls = [
    currentStateStore.currentSettings?.enableSubtitles
      ? jwMediaInfo.subtitles
      : undefined,
    jwMediaInfo.thumbnail,
  ].filter((url): url is string => !!url);

  await Promise.all(
    relatedUrls.map(async (itemUrl) => {
      const itemFilename = changeExt(
        basename(bestItem.file.url),
        extname(itemUrl),
      );

      if (
        bestItem.file?.url &&
        (downloadedFile?.new || !(await pathExists(join(pubDir, itemFilename))))
      ) {
        await downloadFileIfNeeded({
          dir: pubDir,
          filename: itemFilename,
          lowPriority: shouldDownloadLowPriority(
            isMemorialMeeting,
            meetingDate,
          ),
          meetingDate,
          url: itemUrl,
        });
      }
    }),
  );
};

interface MissingMediaDownloadResult {
  FilePath: string;
  Label?: string;
  StreamDuration?: number;
  StreamThumbnailUrl?: string;
  StreamUrl?: string;
}

const downloadMissingMedia = async (
  publication: PublicationFetcher,
  meetingDate?: string,
  isDynamicMedia = false,
  suppressDownloadError = false,
): Promise<MissingMediaDownloadResult> => {
  try {
    const currentStateStore = useCurrentStateStore();
    const isMemorialMeeting =
      !!meetingDate &&
      isMemorialMeetingDate(
        meetingDate,
        currentStateStore.currentSettings?.memorialDate,
      );
    const pubDir = await getPublicationDirectory(publication);
    await updateLastUsedDate(
      pubDir,
      meetingDate || currentStateStore.selectedDate, // NOSONAR: '' means not set
    );
    const responseObject = await getPubMediaLinks(
      publication,
      meetingDate,
      suppressDownloadError,
    );
    if (!responseObject?.files) {
      return findExistingPublicationFile(publication, pubDir);
    }

    const mediaItemLinks = getPublicationMediaItems(
      publication,
      responseObject,
    );
    const requestedTrack = publication.track;
    const trackWasRequested =
      typeof requestedTrack === 'number' && requestedTrack > 0;
    if (!trackWasRequested && hasMultipleTracks(mediaItemLinks)) {
      log(
        'Publication has more than one track and no track was requested; not guessing a media file',
        'mediaFetching',
        'warn',
        {
          publication,
          tracks: [...new Set(mediaItemLinks.map((link) => link.track))],
        },
      );
      return { FilePath: '' };
    }
    const bestItem = findBestResolution(
      mediaItemLinks,
      useCurrentStateStore().currentSettings?.maxRes,
    );
    if (!isMediaLink(bestItem) || !bestItem?.file?.url) {
      return { FilePath: '' };
    }
    const jwMediaInfo = await getJwMediaInfo(publication);

    if (isDynamicMedia && (bestItem.duration || 0) > LONG_MEDIA_DURATION) {
      return {
        FilePath: '',
        Label: bestItem.title,
        StreamDuration: bestItem.duration,
        StreamThumbnailUrl: jwMediaInfo.thumbnail,
        StreamUrl: bestItem.file.url,
      };
    }

    const downloadedFile = await downloadFileIfNeeded({
      dir: pubDir,
      lowPriority: !isMemorialMeeting,
      meetingDate,
      size: bestItem.filesize,
      url: bestItem.file.url,
    });
    if (downloadedFile.error) {
      return { FilePath: '' };
    }
    await downloadRelatedMediaAssets({
      bestItem,
      downloadedFile,
      isMemorialMeeting,
      jwMediaInfo,
      meetingDate,
      pubDir,
    });
    return {
      FilePath: downloadedFile.path,
      Label: bestItem.title,
      StreamDuration: bestItem.duration,
      StreamThumbnailUrl: jwMediaInfo.thumbnail,
      StreamUrl: bestItem.file.url,
    };
  } catch (e) {
    errorCatcher(e, {
      contexts: {
        fn: {
          isDynamicMedia,
          meetingDate,
          name: 'downloadMissingMedia',
          publication,
        },
      },
    });
    return { FilePath: '' };
  }
};

const getMediaLinkUrl = (item: MediaItemsMediatorFile | MediaLink) => {
  if ('progressiveDownloadURL' in item) return item.progressiveDownloadURL;
  return item.file.url;
};

const createPinyinAdditionalMedia = async ({
  bestItemUrl,
  currentSettings,
  onlyCreateItem,
  section,
  song,
  title,
}: {
  bestItemUrl: string | undefined;
  currentSettings: ReturnType<typeof useCurrentStateStore>['currentSettings'];
  onlyCreateItem: boolean;
  section?: MediaSectionIdentifier;
  song: false | number | string;
  title?: string;
}) => {
  if (
    !song ||
    currentSettings?.lang !== 'CHS' ||
    !currentSettings?.enablePinyinSongs ||
    !useCurrentStateStore().pinyinActive ||
    !currentSettings?.pinyinSongFolder
  ) {
    return undefined;
  }

  const trackNum = String(song).padStart(3, '0');
  const pinyinPath = join(
    currentSettings.pinyinSongFolder,
    `sjjm_s-Pi_CHS_${trackNum}_r720P.mp4`,
  );
  if (!(await pathExists(pinyinPath))) return undefined;

  const mediaOptions = {
    song: song.toString(),
    title,
    url: bestItemUrl,
  };

  if (onlyCreateItem) {
    return createMediaItemFromPath(pinyinPath, undefined, mediaOptions);
  }

  return addToAdditionMediaMapFromPath(
    pinyinPath,
    section,
    undefined,
    mediaOptions,
  );
};

const queueAdditionalMediaDownload = ({
  datedAdditionalMediaDir,
  file,
  meetingDate,
  progressCategory,
}: {
  datedAdditionalMediaDir: string;
  file: { filesize?: number; url: string };
  meetingDate?: string;
  progressCategory: FileDownloader['progressCategory'];
}) => {
  void downloadFileIfNeeded({
    dir: datedAdditionalMediaDir,
    lowPriority: false,
    meetingDate,
    progressCategory,
    size: file.filesize,
    url: file.url,
  });
};

const isRemoteUrl = (value: string) => /^https?:\/\//i.test(value);

/**
 * Resolves the thumbnail to use for a remote video, in priority order:
 * an explicitly provided thumbnail (e.g. one embedded in a jwpub/playlist
 * package), then a website thumbnail looked up from `thumbnailLookup`.
 * Any remote (http/https) thumbnail is downloaded and cached alongside the
 * video so it survives offline use; local file:// thumbnails pass through
 * untouched. If neither source yields anything, both fields are undefined
 * and the caller falls back to the video-embedded/frame-grab thumbnail once
 * the video file itself is available (see getThumbnailUrl in helpers/fs.ts).
 * `remoteUrl` (the original http(s) source, when there was one) is returned
 * alongside `localUrl` so it can be persisted on the media item and reused
 * to redownload the thumbnail later if the local copy goes missing.
 */
const resolveRemoteThumbnailUrl = async (
  thumbnailUrl: string | undefined,
  thumbnailLookup: PublicationFetcher | undefined,
  dir: string,
): Promise<{ localUrl: string | undefined; remoteUrl: string | undefined }> => {
  try {
    const resolvedUrl =
      thumbnailUrl || // NOSONAR: '' means not set
      (thumbnailLookup
        ? (await getJwMediaInfo(thumbnailLookup)).thumbnail || undefined
        : undefined);
    if (!resolvedUrl || !isRemoteUrl(resolvedUrl)) {
      return { localUrl: resolvedUrl, remoteUrl: undefined };
    }

    const { path } = await downloadFileIfNeeded({
      dir,
      lowPriority: true,
      url: resolvedUrl,
    });
    return {
      localUrl: path ? pathToFileURL(path) : resolvedUrl,
      remoteUrl: resolvedUrl,
    };
  } catch (e) {
    errorCatcher(e);
    return { localUrl: thumbnailUrl, remoteUrl: undefined };
  }
};

export interface DownloadAdditionalRemoteVideoOptions {
  appendToEnd?: boolean;
  customDuration?: { max: number; min: number };
  mediaItemLinks: MediaItemsMediatorFile[] | MediaLink[];
  meetingDate?: string;
  onlyCreateItem?: boolean;
  progressCategory?: NonNullable<FileDownloader['progressCategory']>;
  section?: MediaSectionIdentifier;
  song?: false | number | string;
  thumbnailLookup?: PublicationFetcher;
  thumbnailUrl?: string;
  title?: string;
  /** The video's versions, if it has two: the one in use is downloaded. */
  versions?: MediaVersions;
}

/** The file to download for a video added by hand, with its details. */
const getRemoteVideoFile = (
  { mediaItemLinks, title, versions }: DownloadAdditionalRemoteVideoOptions,
  maxRes: SettingsValues['maxRes'] | undefined,
) => {
  if (versions) return versions[versions.using];
  const bestItem = findBestResolution(mediaItemLinks, maxRes);
  const url = bestItem ? getMediaLinkUrl(bestItem) : undefined;
  return bestItem && url
    ? {
        duration: bestItem.duration,
        filesize: bestItem.filesize,
        title,
        url,
      }
    : undefined;
};

export const downloadAdditionalRemoteVideo = async (
  options: DownloadAdditionalRemoteVideoOptions,
): Promise<MediaItem | string | undefined> => {
  const {
    appendToEnd = false,
    customDuration,
    meetingDate,
    onlyCreateItem = false,
    progressCategory,
    section,
    song = false,
    thumbnailLookup,
    thumbnailUrl: thumbnailUrlOption,
    versions,
  } = options;
  try {
    const currentStateStore = useCurrentStateStore();
    const currentSettings = currentStateStore.currentSettings;

    if (!versions && hasMultipleTracks(options.mediaItemLinks)) {
      log(
        'More than one track was given for one media item; not guessing a media file',
        'mediaFetching',
        'warn',
        {
          title: options.title,
          tracks: [
            ...new Set(options.mediaItemLinks.map((link) => link.track)),
          ],
        },
      );
      return undefined;
    }

    const file = getRemoteVideoFile(options, currentSettings?.maxRes);
    const title = file?.title ?? options.title;

    // Pinyin song substitution: use local pinyin file instead of downloading
    const pinyinMedia = await createPinyinAdditionalMedia({
      bestItemUrl: file?.url,
      currentSettings,
      onlyCreateItem,
      section,
      song,
      title,
    });
    if (pinyinMedia) return pinyinMedia;

    if (!file) return undefined;

    const datedAdditionalMediaDir =
      await currentStateStore.getDatedAdditionalMediaDirectory();

    await updateLastUsedDate(
      datedAdditionalMediaDir,
      meetingDate || currentStateStore.selectedDate, // NOSONAR: '' means not set
    );

    const { localUrl: thumbnailUrl, remoteUrl: thumbnailStreamUrl } =
      await resolveRemoteThumbnailUrl(
        thumbnailUrlOption,
        thumbnailLookup,
        datedAdditionalMediaDir,
      );

    const mediaFilePath = join(datedAdditionalMediaDir, basename(file.url));

    if (onlyCreateItem) {
      const mediaItem = await createMediaItemFromPath(
        mediaFilePath,
        undefined,
        {
          duration: file.duration,
          filesize: file.filesize,
          song: song ? song.toString() : undefined,
          thumbnailStreamUrl,
          thumbnailUrl,
          title,
          url: file.url,
          versions,
        },
        customDuration,
      );

      queueAdditionalMediaDownload({
        datedAdditionalMediaDir,
        file,
        meetingDate,
        progressCategory,
      });

      return mediaItem;
    }

    await addToAdditionMediaMapFromPath(
      mediaFilePath,
      section,
      undefined,
      {
        duration: file.duration,
        filesize: file.filesize,
        song: song ? song.toString() : undefined,
        thumbnailStreamUrl,
        thumbnailUrl,
        title,
        url: file.url,
        versions,
      },
      customDuration,
      appendToEnd,
    );

    queueAdditionalMediaDownload({
      datedAdditionalMediaDir,
      file,
      meetingDate,
      progressCategory,
    });

    const key = file.url + datedAdditionalMediaDir;
    return key;
  } catch (e) {
    errorCatcher(e);
    return undefined;
  }
};

export const getJwMediaInfo = async (publication: PublicationFetcher) => {
  const jwStore = useJwStore();
  const { urlVariables } = jwStore;
  const emptyResponse = {
    duration: 0,
    subtitles: '',
    thumbnail: '',
    title: '',
  };
  try {
    const responseObject = await fetchMediaItems(
      publication,
      urlVariables.mediator,
      useCurrentStateStore().online,
    );

    const jwMediaInfo = responseObject?.media?.[0];
    if (!jwMediaInfo) return emptyResponse;

    const best = findBestResolution(
      jwMediaInfo.files,
      useCurrentStateStore().currentSettings?.maxRes,
    );

    return {
      duration: jwMediaInfo.duration,
      subtitles:
        !isMediaLink(best) && best?.subtitles ? best.subtitles.url : '',
      thumbnail: getBestImageUrl(jwMediaInfo.images) ?? '',
      title: typeof jwMediaInfo.title === 'string' ? jwMediaInfo.title : '',
    };
  } catch (error) {
    errorCatcher(error);
    return emptyResponse;
  }
};

const downloadPubMediaFiles = async (publication: PublicationFetcher) => {
  try {
    const currentStateStore = useCurrentStateStore();
    if (!publication.fileformat) return;
    const filteredMediaItemLinks = await getPublicationMediaLinks(publication);
    if (!filteredMediaItemLinks.length) {
      const downloadId = getPubId(publication, true);
      currentStateStore.downloadProgress[downloadId] = {
        error: true,
        filename: downloadId,
      };
      return;
    }

    const dir = await getPublicationDirectory(publication);
    await updateLastUsedDate(dir, new Date());
    for (const mediaLink of filteredMediaItemLinks) {
      void downloadFileIfNeeded({
        dir,
        // Background music should not be a high priority download
        lowPriority: true,
        size: mediaLink.filesize,
        url: mediaLink.file.url,
      });
    }
  } catch (e) {
    errorCatcher(e);
  }
};

/** The songbook background music plays from, in `lang`. */
const getSongbookPublication = (lang: JwLangCode): PublicationFetcher => {
  const { currentSongbook } = useCurrentStateStore();
  return {
    fileformat: currentSongbook?.fileformat,
    langwritten: lang || 'E',
    maxTrack: MAX_SONGS,
    pub: currentSongbook?.pub || 'sjjm',
  };
};

/**
 * Whether the songbook's song list couldn't be downloaded: getPubMediaLinks
 * flags it in the download status, which the user sees. With no list saved
 * from an earlier time either, background music then has nothing to play
 * for want of a connection.
 */
export const isSongbookDownloadFailed = (lang: JwLangCode) =>
  !!useCurrentStateStore().downloadProgress[
    getPubId(getSongbookPublication(lang), true)
  ]?.error;

export const fetchBackgroundMusicSongLibrary = async (
  lang: JwLangCode,
): Promise<SongItem[]> => {
  const publication = getSongbookPublication(lang);
  const cacheKey = getBackgroundMusicLibraryCacheKey(publication);

  if (!backgroundMusicLibraryCache.has(cacheKey)) {
    backgroundMusicLibraryCache.set(
      cacheKey,
      (async () => {
        const startedAt = performance.now();
        const mediaLinks = await getPublicationMediaLinks(publication);
        const dir = await getPublicationDirectory(publication);
        await updateLastUsedDate(dir, new Date());

        const songs = mediaLinks.map((mediaLink) => ({
          duration: mediaLink.duration,
          filesize: mediaLink.filesize,
          path: getExpectedDownloadPath(dir, mediaLink.file.url),
          remoteUrl: mediaLink.file.url,
          title: mediaLink.title,
          track: mediaLink.track,
        }));

        log(
          `[${new Date().toISOString()}] +${Math.round(
            performance.now() - startedAt,
          )}ms Background music API song library fetched`,
          'backgroundMusic',
          'debug',
          {
            cacheKey,
            songs: songs.length,
          },
        );

        if (!songs.length) {
          backgroundMusicLibraryCache.delete(cacheKey);
        }

        return songs;
      })().catch((error: unknown) => {
        backgroundMusicLibraryCache.delete(cacheKey);
        throw error;
      }),
    );
  }

  return backgroundMusicLibraryCache.get(cacheKey) ?? [];
};

export const resolveBackgroundMusicPlaybackUrl = async (
  song: SongItem,
): Promise<string> => {
  // The demo's song is part of M³: there's no file to download.
  if (isDemoModeActive() && song.remoteUrl) return song.remoteUrl;

  const localPath = await getValidLocalSongPath(song);
  if (localPath) {
    log(
      `[${new Date().toISOString()}] Background music using local file`,
      'backgroundMusic',
      'debug',
      {
        path: localPath,
        title: song.title,
        track: song.track,
      },
    );
    return pathToFileURL(localPath);
  }

  if (song.remoteUrl) {
    const dir = dirname(song.path);
    void downloadFileIfNeeded({
      dir,
      lowPriority: true,
      size: song.filesize,
      url: song.remoteUrl,
    });
    log(
      `[${new Date().toISOString()}] Background music streaming remote file while caching`,
      'backgroundMusic',
      'debug',
      {
        path: song.path,
        remoteUrl: song.remoteUrl,
        title: song.title,
        track: song.track,
      },
    );
    return song.remoteUrl;
  }

  return song.path ? pathToFileURL(song.path) : '';
};

export const downloadBackgroundMusic = () => {
  if (isDemoModeActive()) return;

  try {
    const currentStateStore = useCurrentStateStore();
    if (
      !currentStateStore.currentSongbook ||
      !currentStateStore.currentSettings?.lang ||
      !currentStateStore.currentSettings?.enableMusicButton
    ) {
      log(
        `[${new Date().toISOString()}] Background music download skipped`,
        'backgroundMusic',
        'debug',
        {
          enableMusicButton:
            currentStateStore.currentSettings?.enableMusicButton,
          hasCurrentSongbook: !!currentStateStore.currentSongbook,
          lang: currentStateStore.currentSettings?.lang,
        },
      );
      return;
    }
    log(
      `[${new Date().toISOString()}] Background music download requested`,
      'backgroundMusic',
      'debug',
      {
        fileformat: currentStateStore.currentSongbook?.fileformat,
        lang: currentStateStore.currentSettings?.lang,
        pub: currentStateStore.currentSongbook?.pub,
      },
    );
    void downloadPubMediaFiles({
      fileformat: currentStateStore.currentSongbook?.fileformat,
      langwritten: currentStateStore.currentSettings?.lang,
      maxTrack: MAX_SONGS,
      pub: currentStateStore.currentSongbook?.pub,
    });
  } catch (e) {
    errorCatcher(e);
  }
};

export const downloadSongbookVideos = () => {
  try {
    const currentStateStore = useCurrentStateStore();
    if (
      !currentStateStore.currentSongbook ||
      !currentStateStore.currentSettings?.lang ||
      !currentStateStore.currentSettings?.enableExtraCache
    )
      return;
    void downloadPubMediaFiles({
      fileformat: 'MP4',
      issue: 0,
      langwritten: currentStateStore.currentSettings?.lang,
      maxTrack: MAX_SONGS,
      pub: currentStateStore.currentSongbook?.pub,
    });
  } catch (e) {
    errorCatcher(e);
  }
};

/**
 * The JWPUB the publication media API lists for a publication, or
 * undefined when it lists none or doesn't answer.
 * @param publication The publication; its fileformat is set to JWPUB
 * @param meetingDate The meeting it is for
 * @param suppressDownloadError Don't show an unanswered request as a download error
 */
const getJwpubMediaLink = async (
  publication: PublicationFetcher,
  meetingDate?: string,
  suppressDownloadError = false,
): Promise<MediaLink | undefined> => {
  publication.fileformat = 'JWPUB';
  const publicationInfo = await getPubMediaLinks(
    publication,
    meetingDate,
    suppressDownloadError,
  );
  if (!publicationInfo?.files || !publication.langwritten) return undefined;
  return (
    publicationInfo.files[publication.langwritten]?.[publication.fileformat] ||
    []
  )
    .filter((element) => isMediaLink(element))
    .find(
      (mediaLink) =>
        !publication.maxTrack || mediaLink.track < publication.maxTrack,
    );
};

const downloadJwpub = async (
  publication: PublicationFetcher,
  meetingDate?: string,
  progressCategory?: FileDownloader['progressCategory'],
): Promise<DownloadedFile> => {
  try {
    const currentStateStore = useCurrentStateStore();
    const isMemorialMeeting =
      !!meetingDate &&
      isMemorialMeetingDate(
        meetingDate,
        currentStateStore.currentSettings?.memorialDate,
      );
    publication.fileformat = 'JWPUB';
    const isValidJwpubArchive = async (jwpubPath?: string) => {
      if (!jwpubPath) return false;
      try {
        const entries = await getZipEntries(jwpubPath);
        return !!entries['contents'];
      } catch (error) {
        log(
          `[downloadJwpub] Corrupt JWPUB detected at ${jwpubPath}.`,
          'mediaFetching',
          'warn',
          error,
        );
        return false;
      }
    };

    const getExistingJwpub = async (dir: string): Promise<DownloadedFile> => {
      try {
        if (!(await pathExists(dir))) {
          return { new: false, path: '' };
        }

        const files = await readdir(dir);
        for (const file of files) {
          const filename = file?.name || '';
          if (!filename.toLowerCase().endsWith('.jwpub')) continue;

          const jwpubPath = join(dir, filename);
          const isValidJwpub = await isValidJwpubArchive(jwpubPath); // NOSONAR: sequential - stops at first match
          if (isValidJwpub) {
            return {
              new: false,
              path: jwpubPath,
            };
          }
        }
      } catch (error) {
        errorCatcher(error);
      }
      return { new: false, path: '' };
    };

    const publicationDir = await getPublicationDirectory(publication);

    const handleDownloadError = async () => {
      const downloadId = getPubId(publication, true);
      currentStateStore.downloadProgress[downloadId] = {
        error: true,
        filename: downloadId,
        progressCategory,
      };
      const cachedJwpub = await getExistingJwpub(publicationDir);
      if (cachedJwpub.path) return cachedJwpub;
      return { error: true, new: false, path: '' };
    };
    const mediaLink = await getJwpubMediaLink(publication, meetingDate);
    if (!mediaLink) {
      return handleDownloadError();
    }

    await updateLastUsedDate(publicationDir, meetingDate || new Date()); // NOSONAR: '' means not set
    let lowPriority = false;

    if (!isMemorialMeeting && meetingDate) {
      lowPriority = getDateDiff(meetingDate, new Date(), 'days') > 1;
    }

    const downloadOptions = {
      dir: publicationDir,
      lowPriority,
      meetingDate,
      progressCategory,
      size: mediaLink.filesize,
      url: mediaLink.file.url ?? '',
    };

    const firstAttempt = await downloadFileIfNeeded(downloadOptions);
    if (firstAttempt.error || !firstAttempt.path) return firstAttempt;
    if (await isValidJwpubArchive(firstAttempt.path)) return firstAttempt;

    // Self-heal once by deleting and re-downloading when the archive is invalid.
    await trackInvalidJwpubRedownload('attempted', {
      path: firstAttempt.path,
      publication: publication.pub,
    }).catch(() => undefined);
    await remove(firstAttempt.path).catch(() => undefined);
    const secondAttempt = await downloadFileIfNeeded(downloadOptions);
    if (secondAttempt.error || !secondAttempt.path) return secondAttempt;
    if (await isValidJwpubArchive(secondAttempt.path)) {
      await trackInvalidJwpubRedownload('recovered', {
        path: secondAttempt.path,
        publication: publication.pub,
      }).catch(() => undefined);
      return secondAttempt;
    }

    await trackInvalidJwpubRedownload('failed', {
      path: secondAttempt.path,
      publication: publication.pub,
    }).catch(() => undefined);
    await remove(secondAttempt.path).catch(() => undefined);
    return handleDownloadError();
  } catch (e) {
    errorCatcher(e);
    return {
      new: false,
      path: '',
    };
  }
};

const requestControllers: AbortController[] = [];

const isHttpsUrl = (value?: string) => {
  if (!value) return false;
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
};

const isValidUrlBasePart = (basePart?: string) => {
  if (!basePart) return false;
  const basePartWithoutPath = basePart.split('/')[0];
  if (!basePartWithoutPath) return false;
  const domainSegments = basePartWithoutPath.split('.');
  const eachSegmentIsAtLeastTwoChars = domainSegments.every(
    (segment) => segment.length >= 2,
  );
  return eachSegmentIsAtLeastTwoChars;
};

export const setUrlVariables = async (baseUrl: string | undefined) => {
  const jwStore = useJwStore();

  const resetUrlVariables = (base = false) => {
    if (base) jwStore.urlVariables.base = '';
    jwStore.urlVariables.mediator = '';
    jwStore.urlVariables.pubMedia = '';
  };

  if (!baseUrl || !isValidUrlBasePart(baseUrl)) {
    resetUrlVariables(true);
    return;
  }

  if (
    baseUrl === jwStore.urlVariables.base &&
    jwStore.urlVariables.mediator &&
    jwStore.urlVariables.pubMedia
  )
    return;

  try {
    resetUrlVariables();
    jwStore.urlVariables.base = baseUrl;
    clearFetchCache();
    const homePageUrl = 'https://www.' + baseUrl + '/en';

    requestControllers
      .filter((c) => !c.signal.aborted)
      .forEach((c) => c.abort());
    const controller = new AbortController();
    // delete all items in the array
    requestControllers.splice(0);
    requestControllers.push(controller);
    const homePage = await fetchRaw(
      homePageUrl,
      {
        signal: controller.signal,
      },
      false,
    )
      .then((response) => {
        if (!response.ok) return null;
        return response.text();
      })
      .catch(() => null);
    if (!homePage) {
      resetUrlVariables();
      return;
    }

    const { load } = await import('cheerio');
    const $ = load(homePage);
    const div = $('div#pageConfig');
    if (!div?.[0]?.attribs) {
      resetUrlVariables();
      return;
    }

    const attributes = { ...div?.[0]?.attribs };
    const mediatorUrl = attributes['data-mediator_url'];
    const pubMediaUrl = attributes['data-pubmedia_url'];

    if (mediatorUrl && isHttpsUrl(mediatorUrl)) {
      jwStore.urlVariables.mediator = mediatorUrl;
    }
    if (pubMediaUrl && isHttpsUrl(pubMediaUrl)) {
      jwStore.urlVariables.pubMedia = pubMediaUrl;
    }

    if (!jwStore.urlVariables.mediator || !jwStore.urlVariables.pubMedia) {
      resetUrlVariables();
    }
  } catch (e) {
    if (jwStore.urlVariables.base) {
      requestControllers
        .filter((c) => !c.signal.aborted)
        .forEach((c) => c.abort());
    }
    errorCatcher(e);
    resetUrlVariables();
  } finally {
    setElectronUrlVariables(JSON.stringify(jwStore.urlVariables));
  }
};

// Breaking circular dependencies by registering providers
registerMediaProviders({
  downloadFileIfNeeded,
  getJwMediaInfo,
});

registerSqliteProviders({
  ensureCitedPublicationFiles,
  getCitedPublicationDb,
  getJwLangCode,
});
