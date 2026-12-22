import type {
  ExtractNestedZipEntryOptions,
  FileDialogFilter,
  PathProbe,
  PathProbeStage,
  UnzipOptions,
  UnzipResult,
} from 'src/types';

import { watch as filesystemWatch, type FSWatcher } from 'chokidar';
import { app, dialog } from 'electron';
import { ensureDir, type Stats } from 'fs-extra';
import { createReadStream, createWriteStream, type Dirent } from 'node:fs';
import {
  chmod,
  copyFile,
  mkdir,
  open,
  readdir,
  readFile,
  rm,
  stat,
  writeFile,
} from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';
import { setTimeout as delay } from 'node:timers/promises';
import {
  addElectronBreadcrumb,
  captureElectronError,
  getSharedDataPath,
} from 'src-electron/main/utils';
import { sendToWindow } from 'src-electron/main/window/window-base';
import { mainWindowInfo } from 'src-electron/main/window/window-main';
import {
  IMG_EXTENSIONS,
  JWPUB_EXTENSIONS,
  PDF_EXTENSIONS,
} from 'src/constants/media';
import { getDatedFolderDate } from 'src/shared/dated-folders';
import {
  getCloudStorageProvider,
  getFilesystemErrorCode,
  isExpectedNetworkPathAccessError,
  isPossiblyNetworkFolderPath,
  shouldIgnoreWatchFolderError,
} from 'src/shared/filesystem-errors';
import { NETWORK_ERROR_CODES } from 'src/shared/network-errors';
import { log, uuid } from 'src/shared/vanilla';
import { basename, dirname, join, resolve, toUnix } from 'upath';
import {
  type Entry,
  fromBufferPromise,
  fromRandomAccessReaderPromise,
  openPromise,
  RandomAccessReader,
  type ZipFile,
} from 'yauzl';

const ongoingDecompressions = new Map<string, Promise<UnzipResult[]>>();

const MAX_FILES = 10_000;
const MAX_SIZE = 2_000_000_000; // 2 GB
// A single-pass DEFLATE stream can't exceed ~1032:1; legitimate archives
// (sparse databases, repetitive JSON/text) can still land in the low
// hundreds, so this stays close to the real ceiling to avoid false
// positives while still catching genuinely crafted zip bombs.
const THRESHOLD_RATIO = 1032;
// Below this size, even a maximal-ratio entry can't meaningfully contribute
// to resource exhaustion (already bounded separately by MAX_SIZE/MAX_FILES),
// so skip the ratio check to avoid flagging small, highly-compressible
// legitimate files.
const MIN_RATIO_CHECK_SIZE = 10_000_000; // 10 MB
const MAX_IN_MEMORY_ZIP_ENTRY_SIZE = 150_000_000; // 150 MB
const MAX_IN_MEMORY_ZIP_TOTAL_SIZE = 250_000_000; // 250 MB
const PATH_PROBE_SETTLE_DELAY_MS = 50;
const PATH_PROBE_RETRY_DELAY_MS = 50;
const PATH_PROBE_RETRY_COUNT = 4;
const ZIP_ENTRY_DIAGNOSTIC_LIMIT = 50;
const SHARED_PATH_BACKOFF_MS = 10 * 60 * 1000;
const SHARED_PATH_HEALTH_FILENAME = 'shared-path-health.json';
const PATH_PROBE_NETWORK_WARNING_THROTTLE_MS = 30_000;
const ZIP_OPEN_RETRY_COUNT = 3;
const ZIP_OPEN_RETRY_DELAY_MS = 1000;
const SECURITY_SCOPED_BOOKMARKS_FILENAME = 'security-scoped-bookmarks.json';
const SHARED_PATH_HEALTH_FOLDERS = [
  'Additional Media',
  'Fonts',
  'Publications',
];

// A just-downloaded file can be briefly locked by an antivirus/quarantine
// scan right after the download completes: opening it fails with EPERM for
// well under a second, then the same file reads fine (MMM-V2-3KB..3KF).
const ZIP_TRANSIENT_LOCK_ERROR_CODES = new Set(['EACCES', 'EBUSY', 'EPERM']);

const isRetryableZipError = (error: unknown, zipPath?: string) => {
  const errorCode = getErrorCode(error);
  if (errorCode && NETWORK_ERROR_CODES.has(errorCode)) return true;
  if (errorCode === 'ENOENT') return true;
  if (errorCode && ZIP_TRANSIENT_LOCK_ERROR_CODES.has(errorCode)) return true;

  const message = error instanceof Error ? error.message : String(error);
  if (isIncompleteZipReadError(message)) return true;

  if (
    /connection timed out|resource busy|temporarily unavailable/i.test(message)
  ) {
    return true;
  }

  // Cloud-sync drivers (OneDrive, etc.) and network shares commonly surface
  // opaque EINVAL/ENOENT/UNKNOWN errors while a file is still hydrating or
  // briefly locked by the sync agent - worth a retry there even though
  // those codes aren't retryable in general (e.g. a genuinely missing/
  // invalid file on local disk).
  return (
    !!zipPath &&
    isExpectedNetworkPathAccessError(error, dirname(zipPath), process.platform)
  );
};

const isIncompleteZipReadError = (message: string) =>
  /End of central directory record signature not found|not a zip file|file is truncated|unexpected EOF|file is corrupted/i.test(
    message,
  );

const isZipGuardError = (error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  return /^Reached max\. (compression ratio|entry size|number of files|size) \(failsafe\)$/.test(
    message,
  );
};

const capturedZipErrors = new WeakSet<object>();

const captureZipErrorOnce = (
  error: unknown,
  fn: { args?: Record<string, unknown>; name: string },
) => {
  if (isZipGuardError(error)) return;
  if (typeof error === 'object' && error !== null) {
    if (capturedZipErrors.has(error)) return;
    capturedZipErrors.add(error);
  }
  captureElectronError(error, {
    contexts: {
      fn,
    },
  });
};

const getZipRetryDelay = (attempt: number) => ZIP_OPEN_RETRY_DELAY_MS * attempt;

let defaultAppDataPath: null | string = null;
let sharedPathBackoffUntil: null | number = null;
let sharedPathBackoffLoaded = false;
let lastPathProbeNetworkWarningAt = 0;
const pathProbeNotificationPaths = new Set<string>();

export interface MacosFolderPermissionResult {
  errorCode?: string;
  path: string;
  selectedPath?: string;
  status: MacosFolderPermissionStatus;
}

type MacosFolderPermissionStatus =
  'cancelled' | 'failed' | 'granted' | 'not-needed';

type PathMode = 'shared' | 'user';
type PathProbeResult = 'backoff' | 'failed' | 'not-machine-wide' | 'passed';

interface UnzipContext {
  input: string;
  opts?: UnzipOptions;
  output: string;
}

interface ZipfileState {
  extractedFiles: UnzipResult[];
  fileCount: number;
  totalUncompressedSize: number;
}

interface ZipGuardState {
  fileCount: number;
  totalUncompressedSize: number;
}

let securityScopedBookmarksLoad: Promise<void> | undefined;
const securityScopedBookmarks = new Map<string, string>();
const securityScopedAccessStops = new Map<string, () => void>();

const stopSecurityScopedAccess = () => {
  for (const [path, stopAccessing] of securityScopedAccessStops) {
    try {
      stopAccessing();
    } catch (error) {
      captureElectronError(error, {
        contexts: {
          fn: {
            args: { path },
            name: 'stopSecurityScopedAccess',
          },
        },
      });
    }
  }

  securityScopedAccessStops.clear();
};

app.once('will-quit', stopSecurityScopedAccess);

/**
 * Removes every trailing `/` from a path (e.g. a directory zip entry's
 * `folder/`). A plain loop instead of `/\/+$/`, which backtracks
 * quadratically on a long run of slashes that isn't at the end.
 * @param value The path to trim
 * @returns The path without trailing slashes
 */
const stripTrailingSlashes = (value: string) => {
  let end = value.length;
  while (end > 0 && value[end - 1] === '/') end--;
  return value.slice(0, end);
};

/**
 * Resolves a zip entry's target path and guards against "Zip Slip": a
 * malicious entry name (e.g. containing `../` sequences) that would
 * otherwise resolve outside of `output` and let a crafted archive write
 * files anywhere on disk.
 * @param output The directory the zip is being extracted into
 * @param entryFileName The entry's file name, as read from the archive
 * @returns The safe, fully-joined path for the entry
 */
const resolveZipEntryPath = (output: string, entryFileName: string) => {
  const resolvedOutput = resolve(output);
  const fullPath = join(output, entryFileName);
  const resolvedFullPath = resolve(fullPath);

  if (
    resolvedFullPath !== resolvedOutput &&
    !resolvedFullPath.startsWith(`${resolvedOutput}/`)
  ) {
    throw new Error(`Unsafe zip entry path: ${entryFileName}`);
  }

  return stripTrailingSlashes(fullPath);
};

/**
 * A zip entry, or a stand-in for one built from a plain file on disk (see
 * collectDirectoryZipEntries). Real yauzl Entry objects satisfy this too, so
 * the same guard/handling code works for both sources.
 */
interface ZipLikeEntry {
  compressedSize?: number;
  fileName: string;
  uncompressedSize: number;
}

const getZipEntryGuardError = (
  entry: ZipLikeEntry,
  state: ZipGuardState,
  limits: {
    maxEntrySize?: number;
    maxFiles?: number;
    maxTotalSize?: number;
  } = {},
) => {
  const maxFiles = limits.maxFiles ?? MAX_FILES;
  const maxTotalSize = limits.maxTotalSize ?? MAX_SIZE;

  state.fileCount++;
  if (state.fileCount > maxFiles) {
    return new Error('Reached max. number of files (failsafe)');
  }

  if (
    limits.maxEntrySize !== undefined &&
    entry.uncompressedSize > limits.maxEntrySize
  ) {
    return new Error('Reached max. entry size (failsafe)');
  }

  state.totalUncompressedSize += entry.uncompressedSize;
  if (state.totalUncompressedSize > maxTotalSize) {
    return new Error('Reached max. size (failsafe)');
  }

  if (
    entry.compressedSize !== undefined &&
    entry.compressedSize > 0 &&
    entry.uncompressedSize >= MIN_RATIO_CHECK_SIZE
  ) {
    const compressionRatio = entry.uncompressedSize / entry.compressedSize;
    if (compressionRatio > THRESHOLD_RATIO) {
      return new Error('Reached max. compression ratio (failsafe)');
    }
  }

  return undefined;
};

/**
 * Walks a directory and reports each file/subdirectory as if it were a zip
 * entry (POSIX-style relative paths, directories suffixed with `/`). Used to
 * transparently support JWPUB/zip files that were already extracted into a
 * folder before being handed to us (e.g. a JWPUB that macOS auto-expanded
 * and the user then re-zipped as a folder rather than a file).
 */
const collectDirectoryZipEntries = async (
  dirPath: string,
): Promise<ZipLikeEntry[]> => {
  const entries: ZipLikeEntry[] = [];

  const walk = async (currentPath: string, prefix: string): Promise<void> => {
    const dirents = await readdir(currentPath, { withFileTypes: true });
    for (const dirent of dirents) {
      const entryName = prefix ? `${prefix}/${dirent.name}` : dirent.name;
      const fullPath = join(currentPath, dirent.name);
      if (dirent.isDirectory()) {
        entries.push({ fileName: `${entryName}/`, uncompressedSize: 0 });
        await walk(fullPath, entryName); // NOSONAR: sequential - ordered recursive directory walk
      } else if (dirent.isFile()) {
        const fileStats = await stat(fullPath); // NOSONAR: sequential - ordered recursive directory walk
        entries.push({
          fileName: entryName,
          uncompressedSize: fileStats.size,
        });
      }
    }
  };

  await walk(dirPath, '');
  return entries;
};

const getSharedPathHealthFile = () =>
  join(app.getPath('userData'), SHARED_PATH_HEALTH_FILENAME);

const setPathTelemetry = async (
  pathMode: PathMode,
  pathProbeResult: PathProbeResult,
) => {
  const { setTag } = await import('@sentry/electron/main');
  setTag('path_mode', pathMode);
  setTag('path_probe_result', pathProbeResult);
  addElectronBreadcrumb({
    category: 'filesystem',
    data: { pathMode, pathProbeResult },
    level: 'info',
    message: '[getAppDataPath] storage selection',
  });
};

const loadSharedPathBackoff = async () => {
  if (sharedPathBackoffLoaded) return;
  sharedPathBackoffLoaded = true;
  try {
    const healthPath = getSharedPathHealthFile();
    const content = await readFile(healthPath, 'utf8')
      .then((raw) => JSON.parse(raw) as { unhealthyUntil?: number })
      .catch(() => null);
    sharedPathBackoffUntil = content?.unhealthyUntil ?? null;
  } catch {
    sharedPathBackoffUntil = null;
  }
};

const persistSharedPathBackoff = async (unhealthyUntil: null | number) => {
  sharedPathBackoffUntil = unhealthyUntil;
  try {
    const healthPath = getSharedPathHealthFile();
    if (!unhealthyUntil) {
      await rm(healthPath, { force: true });
      return;
    }
    await writeFile(
      healthPath,
      JSON.stringify({ unhealthyUntil }, null, 2),
      'utf8',
    );
  } catch (error) {
    captureElectronError(error, {
      contexts: {
        fn: {
          name: 'persistSharedPathBackoff',
          unhealthyUntil,
        },
      },
    });
  }
};

const isSharedPathBackoffActive = async () => {
  await loadSharedPathBackoff();
  return !!sharedPathBackoffUntil && Date.now() < sharedPathBackoffUntil;
};

const markSharedPathUnhealthy = async () => {
  await persistSharedPathBackoff(Date.now() + SHARED_PATH_BACKOFF_MS);
};

const getSecurityScopedBookmarksFile = () =>
  join(app.getPath('userData'), SECURITY_SCOPED_BOOKMARKS_FILENAME);

const normalizeBookmarkPath = (filePath: string) => toUnix(resolve(filePath));

const isSameOrChildPath = (parentPath: string, childPath: string) =>
  childPath === parentPath || childPath.startsWith(`${parentPath}/`);

const readSecurityScopedBookmarks = async () => {
  try {
    const raw = await readFile(getSecurityScopedBookmarksFile(), 'utf8');
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return;

    for (const [path, bookmark] of Object.entries(parsed)) {
      if (typeof bookmark === 'string') {
        securityScopedBookmarks.set(normalizeBookmarkPath(path), bookmark);
      }
    }
  } catch {
    securityScopedBookmarks.clear();
  }
};

// Every caller awaits the same in-flight read, so none of them sees (or
// persists) the map before the stored bookmarks are in it.
const loadSecurityScopedBookmarks = () => {
  securityScopedBookmarksLoad ??= readSecurityScopedBookmarks();
  return securityScopedBookmarksLoad;
};

const persistSecurityScopedBookmarks = async () => {
  try {
    await writeFile(
      getSecurityScopedBookmarksFile(),
      JSON.stringify(Object.fromEntries(securityScopedBookmarks), null, 2),
      'utf8',
    );
  } catch (error) {
    captureElectronError(error, {
      contexts: {
        fn: {
          name: 'persistSecurityScopedBookmarks',
        },
      },
    });
  }
};

const storeSecurityScopedBookmarks = async (
  filePaths: string[],
  bookmarks?: string[],
) => {
  if (process.platform !== 'darwin' || !bookmarks?.length) return;

  await loadSecurityScopedBookmarks();

  filePaths.forEach((filePath, index) => {
    const bookmark = bookmarks[index];
    if (!bookmark) return;
    securityScopedBookmarks.set(normalizeBookmarkPath(filePath), bookmark);
  });

  await persistSecurityScopedBookmarks();
};

const getNearestSecurityScopedBookmark = async (filePath: string) => {
  await loadSecurityScopedBookmarks();

  const normalizedPath = normalizeBookmarkPath(filePath);
  let nearest: null | { bookmark: string; path: string } = null;

  for (const [bookmarkPath, bookmark] of securityScopedBookmarks) {
    if (!isSameOrChildPath(bookmarkPath, normalizedPath)) continue;
    if (nearest && bookmarkPath.length <= nearest.path.length) continue;
    nearest = { bookmark, path: bookmarkPath };
  }

  return nearest;
};

export const startSecurityScopedAccess = async (filePath: string) => {
  if (process.platform !== 'darwin') return false;

  const nearest = await getNearestSecurityScopedBookmark(filePath);
  if (!nearest) return false;
  if (securityScopedAccessStops.has(nearest.path)) return true;

  try {
    securityScopedAccessStops.set(
      nearest.path,
      app.startAccessingSecurityScopedResource(nearest.bookmark) as () => void,
    );
    addElectronBreadcrumb({
      category: 'filesystem',
      data: { path: filePath, scopedPath: nearest.path },
      message: 'Started security scoped folder access',
    });
    return true;
  } catch (error) {
    captureElectronError(error, {
      contexts: {
        fn: {
          args: { filePath, scopedPath: nearest.path },
          name: 'startSecurityScopedAccess',
        },
      },
    });
    return false;
  }
};

const probeSharedSubfolder = async (sharedPath: string, folder: string) => {
  const dirPath = join(sharedPath, folder);
  const testDir = join(dirPath, `.health-check-${uuid()}`);
  const testFile = join(testDir, 'test.txt');
  await mkdir(testDir, { recursive: true });
  await writeFile(testFile, 'ok', 'utf8');
  await rm(testDir, { force: true, recursive: true });
};

// One subfolder at a time, stopping at the first that fails: the caller
// then reports that folder (always the first failing one in this order) and
// falls back to userData, and no other probe is left running against a
// shared folder that has just proved unusable - only to leave its own
// .health-check-* folder behind when it fails too.
const probeSharedSubfolders = async (sharedPath: string) => {
  for (const folder of SHARED_PATH_HEALTH_FOLDERS) {
    await probeSharedSubfolder(sharedPath, folder); // NOSONAR: sequential - stops at the first unusable subfolder
  }
};

/**
 * Gets the app data path (shared or user data)
 * @returns The app data path
 */
export async function getAppDataPath(): Promise<string> {
  if (defaultAppDataPath) {
    if (await isUsablePath(defaultAppDataPath)) {
      await setPathTelemetry(
        defaultAppDataPath === app.getPath('userData') ? 'user' : 'shared',
        'passed',
      );
      return defaultAppDataPath;
    }
    log(
      'Cached app data path became unusable. Falling back.',
      'electronFilesystem',
      'warn',
      defaultAppDataPath,
    );
    defaultAppDataPath = null;
  }

  const userDataPath = app.getPath('userData');
  const userDataUsable = await isUsablePath(userDataPath);
  if (userDataUsable) {
    if (await isSharedPathBackoffActive()) {
      defaultAppDataPath = userDataPath;
      await setPathTelemetry('user', 'backoff');
      return defaultAppDataPath;
    }

    const usableSharedPath = await getSharedDataPath();

    if (usableSharedPath) {
      try {
        await probeSharedSubfolders(usableSharedPath);
        await persistSharedPathBackoff(null);
        log(
          'Using shared data path:',
          'electronFilesystem',
          'log',
          usableSharedPath,
        );
        defaultAppDataPath = usableSharedPath;
        await setPathTelemetry('shared', 'passed');
        return defaultAppDataPath;
      } catch (error) {
        captureElectronError(error, {
          contexts: {
            fn: {
              name: 'getAppDataPath.probeSharedSubfolders',
              sharedPath: usableSharedPath,
            },
          },
          tags: {
            path_mode: 'shared',
            path_probe_result: 'failed',
          },
        });
        await markSharedPathUnhealthy();
        await setPathTelemetry('user', 'failed');
      }
    } else {
      await setPathTelemetry('user', 'not-machine-wide');
    }

    defaultAppDataPath = userDataPath;
    log(
      'Shared data path not available, fallback to user data path:',
      'electronFilesystem',
      'log',
      defaultAppDataPath,
    );
    return defaultAppDataPath;
  }

  log(
    'User data path is not usable. Returning user data path as last resort:',
    'electronFilesystem',
    'warn',
    userDataPath,
  );
  await setPathTelemetry('user', 'failed');
  defaultAppDataPath = userDataPath;
  return defaultAppDataPath;
}

const pathProbes = new Map<string, Promise<PathProbe>>();

// The folder checks that failed and were reported this session: a folder
// that keeps failing the same way (a drive that's gone, a read-only disk) is
// checked again on each try, but reported once (the breadcrumbs still show
// each failure).
const reportedProbeFailures = new Set<string>();

const isFirstProbeFailure = (
  basePath: string,
  code: string | undefined,
  stage: PathProbeStage,
) => {
  const key = [basePath, code ?? '', stage].join('\n');
  if (reportedProbeFailures.has(key)) return false;
  reportedProbeFailures.add(key);
  return true;
};

const getProbePathContext = (basePath: string) => {
  const resolvedBase = resolve(basePath);
  const testDir = join(resolvedBase, '.cache-test-' + uuid());
  const testFile = join(testDir, 'test.txt');
  return { resolvedBase, testDir, testFile };
};

const PROBE_EXISTING_FILE_MAX_DEPTH = 4;
const PROBE_EXISTING_FILE_SCAN_LIMIT = 200;
const PROBE_EXISTING_FILE_IGNORED_SUFFIXES = ['.tmp'];

/**
 * Whether a directory entry can be used as the pre-existing file to read.
 * Hidden and *.tmp files are skipped: atomic writers create those and
 * rename them away moments later, so opening one can fail with ENOENT
 * through no fault of the folder's permissions (MMM-V2-3N4, where the
 * probe picked a transient config temp file).
 */
const isProbeExistingFileCandidate = (dirent: Dirent) =>
  dirent.isFile() &&
  !dirent.name.startsWith('.') &&
  !PROBE_EXISTING_FILE_IGNORED_SUFFIXES.some((suffix) =>
    dirent.name.endsWith(suffix),
  );

/**
 * Finds a pre-existing regular file under basePath (bounded depth/breadth,
 * so this stays cheap even for a large cache folder). Returns undefined if
 * the folder is empty/unreadable - there's nothing pre-existing to probe
 * yet, which is expected on first-ever setup.
 */
const findExistingProbeFile = async (
  basePath: string,
  depth = 0,
): Promise<string | undefined> => {
  if (depth > PROBE_EXISTING_FILE_MAX_DEPTH) return undefined;

  const dirents = await readdir(basePath, { withFileTypes: true }).catch(
    () => [],
  );

  const subdirs: string[] = [];
  for (const dirent of dirents.slice(0, PROBE_EXISTING_FILE_SCAN_LIMIT)) {
    const fullPath = join(basePath, dirent.name);
    if (isProbeExistingFileCandidate(dirent)) return fullPath;
    if (dirent.isDirectory()) subdirs.push(fullPath);
  }

  for (const subdir of subdirs) {
    const found = await findExistingProbeFile(subdir, depth + 1); // NOSONAR: sequential - stops at first match
    if (found) return found;
  }

  return undefined;
};

/**
 * Opens and reads a byte of an existing file to confirm it's actually
 * readable. macOS's per-app Documents/Desktop/Downloads protection (TCC)
 * only gates reading files the app didn't just create itself - a brand-new
 * probe file (create, write, delete) is always readable regardless of
 * whether the user has actually granted folder access, so it can't detect a
 * missing/stale grant. Probing a file that already existed before this
 * process touched the folder exercises the real read path instead.
 */
const verifyExistingFileReadable = async (filePath: string) => {
  const handle = await open(filePath, 'r');
  try {
    await handle.read(Buffer.alloc(1), 0, 1, 0);
  } finally {
    await handle.close();
  }
};

/**
 * Reads a file that was already in the folder (see
 * verifyExistingFileReadable), when there is one.
 */
const verifySomeExistingFileReadable = async (basePath: string) => {
  const existingFile = await findExistingProbeFile(basePath);
  if (!existingFile) return;
  try {
    await verifyExistingFileReadable(existingFile);
  } catch (error) {
    // The file vanished between the scan and the open (a file another
    // component was renaming, say) - that says nothing about the folder's
    // permissions, so don't fail the probe.
    if (getFilesystemErrorCode(error) !== 'ENOENT') throw error;
  }
};

const isInvalidWindowsResolvedPath = (resolvedBase: string) => {
  if (process.platform !== 'win32') return false;

  // A resolved path whose final segment is a bare '?' is never a real
  // folder. Originally this only checked for '/?' and '//?' exactly, but
  // the same malformed-resolution shape has shown up with a drive letter
  // or UNC prefix still attached (e.g. a virtual/mapped drive resolving
  // oddly) and slipped past that exact match - check the general shape
  // instead of two hardcoded strings.
  const unixResolvedBase = toUnix(resolvedBase);
  return basename(unixResolvedBase) === '?';
};

const WINDOWS_RETRYABLE_PROBE_CODES = new Set(['EBUSY', 'EPERM']);

const getErrorCode = getFilesystemErrorCode;

const isRetryableProbeCleanupError = (error: unknown) =>
  process.platform === 'win32' &&
  WINDOWS_RETRYABLE_PROBE_CODES.has(getErrorCode(error) ?? '');

const logProbeCleanupWarning = (
  error: unknown,
  basePath: string,
  targetPath: string,
  stage: 'directory' | 'file',
) => {
  addElectronBreadcrumb({
    category: 'filesystem',
    data: {
      basePath,
      code: getErrorCode(error),
      stage,
      targetPath,
    },
    level: 'warning',
    message: `[isUsablePath] Probe cleanup skipped after transient lock`,
  });
};

const cleanupProbePath = async (
  targetPath: string,
  options: { force: boolean; recursive?: boolean },
  basePath: string,
  stage: 'directory' | 'file',
) => {
  let lastError: unknown;

  for (let attempt = 0; attempt <= PATH_PROBE_RETRY_COUNT; attempt += 1) {
    try {
      await rm(targetPath, options); // NOSONAR: sequential - retry loop
      return;
    } catch (error) {
      lastError = error;
      if (
        !isRetryableProbeCleanupError(error) ||
        attempt === PATH_PROBE_RETRY_COUNT
      ) {
        break;
      }
      await delay(PATH_PROBE_RETRY_DELAY_MS); // NOSONAR: sequential - retry loop
    }
  }

  if (isRetryableProbeCleanupError(lastError)) {
    logProbeCleanupWarning(lastError, basePath, targetPath, stage);
    return;
  }

  captureElectronError(lastError, {
    contexts: {
      fn: {
        args: { basePath, stage, targetPath },
        name: 'isUsablePath.cleanupProbePath',
      },
    },
  });
};

const cleanupProbe = async (
  basePath: string,
  testDir: string,
  testFile: string,
) => {
  await cleanupProbePath(testFile, { force: true }, basePath, 'file');
  await cleanupProbePath(
    testDir,
    { force: true, recursive: true },
    basePath,
    'directory',
  );
};

export const setPathProbeNotificationPaths = (paths: string[] = []) => {
  pathProbeNotificationPaths.clear();
  for (const path of paths) {
    if (path) pathProbeNotificationPaths.add(path);
  }
};

const hasPossibleNetworkPathInNotificationSettings = () => {
  return [...pathProbeNotificationPaths].some((path) =>
    isPossiblyNetworkFolderPath(path, process.platform),
  );
};

const notifyPathProbeNetworkWarning = () => {
  const now = Date.now();
  if (
    now - lastPathProbeNetworkWarningAt <
    PATH_PROBE_NETWORK_WARNING_THROTTLE_MS
  ) {
    return;
  }
  lastPathProbeNetworkWarningAt = now;
  sendToWindow(mainWindowInfo.mainWindow, 'pathProbeNetworkWarning');
};

export async function ensureMacosFolderPermission(
  folderPath: string,
  prompt = true,
): Promise<MacosFolderPermissionResult> {
  if (process.platform !== 'darwin') {
    return { path: folderPath, status: 'not-needed' };
  }

  await startSecurityScopedAccess(folderPath);

  if (await isUsablePath(folderPath)) {
    return { path: folderPath, status: 'granted' };
  }

  addElectronBreadcrumb({
    category: 'filesystem',
    data: { folderPath },
    level: 'warning',
    message: 'Folder permission probe failed before reauthorization',
  });

  if (!prompt) {
    return { path: folderPath, status: 'failed' };
  }

  if (!mainWindowInfo.mainWindow) {
    return { path: folderPath, status: 'failed' };
  }

  const result = await dialog.showOpenDialog(mainWindowInfo.mainWindow, {
    defaultPath: folderPath,
    properties: ['openDirectory'],
    securityScopedBookmarks: true,
  });

  if (result.canceled || !result.filePaths[0]) {
    return { path: folderPath, status: 'cancelled' };
  }

  const selectedPath = result.filePaths[0];
  await storeSecurityScopedBookmarks(result.filePaths, result.bookmarks);
  await startSecurityScopedAccess(selectedPath);

  if (await isUsablePath(selectedPath)) {
    return { path: folderPath, selectedPath, status: 'granted' };
  }

  return { path: folderPath, selectedPath, status: 'failed' };
}

/**
 * Checks whether M³ can use a folder, by writing to it (and on macOS, also
 * reading a file that's already there).
 * @param basePath The folder to check
 * @returns Whether it can be used, and if not, what went wrong
 */
export function inspectPath(basePath?: string): Promise<PathProbe> {
  if (!basePath) {
    return Promise.resolve({ message: 'No folder given', usable: false });
  }

  let probe = pathProbes.get(basePath);
  if (!probe) {
    probe = (async (): Promise<PathProbe> => {
      const { resolvedBase, testDir, testFile } = getProbePathContext(basePath);
      const likelyNetworkPath = isPossiblyNetworkFolderPath(
        basePath,
        process.platform,
      );

      let probeStage: PathProbeStage = 'write';

      try {
        if (isInvalidWindowsResolvedPath(resolvedBase)) {
          throw new Error('Invalid Windows path resolved for filesystem probe');
        }

        await mkdir(testDir, { recursive: true });

        await writeFile(testFile, 'ok');
        await delay(PATH_PROBE_SETTLE_DELAY_MS);

        probeStage = 'cleanup';
        await cleanupProbe(basePath, testDir, testFile);

        if (process.platform === 'darwin') {
          probeStage = 'read-existing';
          await verifySomeExistingFileReadable(resolvedBase);
        }

        return { usable: true };
      } catch (e) {
        const PERMISSION_ERRORS = new Set(['EACCES', 'EPERM']);
        const code = getErrorCode(e);
        const transientNetworkError = isExpectedNetworkPathAccessError(
          e,
          basePath,
          process.platform,
        );
        if (hasPossibleNetworkPathInNotificationSettings()) {
          notifyPathProbeNetworkWarning();
        }
        addElectronBreadcrumb({
          category: 'filesystem',
          data: {
            basePath,
            code,
            configuredPathCount: pathProbeNotificationPaths.size,
            hasConfiguredNetworkPath:
              hasPossibleNetworkPathInNotificationSettings(),
            likelyNetworkPath,
            probeStage,
            resolvedBase,
            testDir,
          },
          level: transientNetworkError ? 'warning' : 'error',
          message: '[isUsablePath] Probe failed',
        });
        if (
          !PERMISSION_ERRORS.has(code ?? '') &&
          !transientNetworkError &&
          isFirstProbeFailure(basePath, code, probeStage)
        ) {
          captureElectronError(e, {
            contexts: {
              fn: {
                args: {
                  basePath,
                  likelyNetworkPath,
                  probeStage,
                  resolvedBase,
                  testDir,
                },
                name: 'isUsablePath',
              },
            },
          });
        }
        return {
          code,
          message: e instanceof Error ? e.message : String(e),
          stage: probeStage,
          usable: false,
        };
      }
    })().finally(() => {
      // Remove from cache after it resolves
      // so failures OR success can be retried later
      pathProbes.delete(basePath);
    });

    pathProbes.set(basePath, probe);
  }

  return probe;
}

export async function isUsablePath(basePath?: string): Promise<boolean> {
  return (await inspectPath(basePath)).usable;
}

export async function openFileDialog(
  single: boolean,
  filter: FileDialogFilter,
  defaultPath?: string,
) {
  if (!mainWindowInfo.mainWindow) return;

  const filters: Electron.FileFilter[] = [];

  if (!filter) {
    filters.push({ extensions: ['*'], name: 'All files' });
  }

  if (filter?.includes('jwpub+image+pdf')) {
    filters.push({
      extensions:
        JWPUB_EXTENSIONS.concat(IMG_EXTENSIONS).concat(PDF_EXTENSIONS),
      name: 'JWPUB + Images + PDF',
    });
  }

  if (filter?.includes('jwpub+image')) {
    filters.push({
      extensions: JWPUB_EXTENSIONS.concat(IMG_EXTENSIONS),
      name: 'JWPUB + Images',
    });
  }

  if (filter?.includes('jwpub')) {
    filters.push({ extensions: JWPUB_EXTENSIONS, name: 'JWPUB' });
  }
  if (filter?.includes('image')) {
    filters.push({ extensions: IMG_EXTENSIONS, name: 'Images' });
  }

  if (filter?.includes('json')) {
    filters.push({ extensions: ['json'], name: 'JSON' });
  }

  const result = await dialog.showOpenDialog(mainWindowInfo.mainWindow, {
    ...(defaultPath ? { defaultPath } : {}),
    filters,
    properties: single ? ['openFile'] : ['openFile', 'multiSelections'],
    securityScopedBookmarks: process.platform === 'darwin',
  });

  if (!result.canceled) {
    await storeSecurityScopedBookmarks(result.filePaths, result.bookmarks);
  }

  return result;
}

export async function openFolderDialog() {
  if (!mainWindowInfo.mainWindow) return;
  const result = await dialog.showOpenDialog(mainWindowInfo.mainWindow, {
    properties: ['openDirectory'],
    securityScopedBookmarks: process.platform === 'darwin',
  });

  if (!result.canceled) {
    await storeSecurityScopedBookmarks(result.filePaths, result.bookmarks);
  }

  return result;
}

export async function saveFileDialog(
  defaultPath: string,
  filter?: FileDialogFilter,
) {
  if (!mainWindowInfo.mainWindow) return;

  const filters: Electron.FileFilter[] = [];

  if (filter?.includes('json')) {
    filters.push({ extensions: ['json'], name: 'JSON' });
  }

  if (!filters.length) {
    filters.push({ extensions: ['*'], name: 'All files' });
  }

  return dialog.showSaveDialog(mainWindowInfo.mainWindow, {
    defaultPath,
    filters,
  });
}

/**
 * Gives a file the executable bit, on the platforms that have one.
 *
 * Unzipping does not carry permissions across — yauzl reports an entry's mode
 * but nothing here applies it, so every extracted file lands as 0644. That is
 * harmless for publication content, but the FFmpeg binary the app downloads for
 * itself is extracted the same way and then cannot be spawned at all.
 *
 * Windows decides executability by extension and has no bit to set, so there is
 * nothing to do there.
 *
 * @param path The file to make executable
 * @returns Whether the file can be executed afterwards
 */
export async function setExecutable(path: string): Promise<boolean> {
  if (process.platform === 'win32') return true;
  try {
    await chmod(path, 0o755);
    return true;
  } catch (error) {
    captureElectronError(error, {
      contexts: { fn: { name: 'setExecutable', path } },
    });
    return false;
  }
}

/**
 * Creates a directory, tolerating the spurious EEXIST that Windows can throw
 * from a recursive mkdir when another operation concurrently creates the
 * same directory (a known race in Node's recursive mkdir on Windows, most
 * visible under heavy concurrent disk I/O). Only swallows the error if the
 * path genuinely is a directory; anything else (e.g. a file at that path)
 * still throws.
 */
const ensureDirTolerant = async (dirPath: string): Promise<void> => {
  try {
    await ensureDir(dirPath);
  } catch (e) {
    if (getErrorCode(e) !== 'EEXIST') throw e;

    const existingStat = await stat(dirPath).catch(() => undefined);
    if (!existingStat?.isDirectory()) throw e;
  }
};

/**
 * Creates a directory with retry logic
 */
const createDirectory = async (
  fullPath: string,
  context: UnzipContext,
): Promise<void> => {
  const attemptCreateDir = async (attempt = 1): Promise<void> => {
    try {
      await ensureDirTolerant(fullPath);
    } catch (e) {
      if (attempt < 3) {
        log(
          `[unzipFile] Failed to create directory, retrying (${attempt}/3): ${fullPath}`,
          'electronFilesystem',
          'warn',
        );
        await new Promise((r) => {
          setTimeout(r, 100 * attempt);
        });
        return attemptCreateDir(attempt + 1);
      }
      captureElectronError(e, {
        contexts: {
          fn: {
            args: {
              attempt,
              fullPath,
              input: context.input,
              output: context.output,
            },
            name: 'unzipFile ensureDir (dir entry)',
          },
        },
      });
      throw e;
    }
  };

  await attemptCreateDir();
};

/**
 * Processes a file entry with retry logic
 */
const processFileEntry = async (
  entry: ZipLikeEntry,
  readStream: NodeJS.ReadableStream,
  fullPath: string,
  context: UnzipContext,
  state: ZipfileState,
): Promise<void> => {
  const attemptProcessFile = async (attempt = 1): Promise<void> => {
    try {
      await ensureDirTolerant(dirname(fullPath));
      const writeStream = createWriteStream(fullPath);

      // pipeline() below already surfaces this same error via its rejected
      // promise, handled in the catch block with the real retry-then-report
      // logic - this listener only exists so an unhandled 'error' event on
      // the stream can't crash the process ahead of that.
      writeStream.on('error', () => undefined);

      await pipeline(readStream, writeStream);
      state.extractedFiles.push({ path: entry.fileName });
    } catch (e) {
      const code = getErrorCode(e);
      // ENOENT during pipeline is a directory-not-ready race. EBUSY/EPERM
      // on Windows are the same transient file-lock class already retried
      // elsewhere in this file (WINDOWS_RETRYABLE_PROBE_CODES) - e.g. AV
      // real-time scanning briefly holding the just-created file open.
      const isRetryable =
        code === 'ENOENT' ||
        (process.platform === 'win32' &&
          WINDOWS_RETRYABLE_PROBE_CODES.has(code ?? ''));

      if (attempt < 3 && isRetryable) {
        log(
          `[unzipFile] ${code} during pipeline, retrying (${attempt}/3): ${fullPath}`,
          'electronFilesystem',
          'warn',
        );
        await new Promise((r) => {
          setTimeout(r, 100 * attempt);
        });
        return attemptProcessFile(attempt + 1);
      }

      captureElectronError(e, {
        contexts: {
          fn: {
            args: {
              attempt,
              fullPath,
              input: context.input,
              output: context.output,
            },
            name: 'unzipFile pipeline',
          },
        },
      });
      throw e;
    }
  };

  await attemptProcessFile();
};

/**
 * Handles a zip entry
 */
const handleZipEntry = async (
  entry: Entry,
  context: UnzipContext,
  state: ZipfileState,
  zipfile: ZipFile,
): Promise<void> => {
  // Apply filter if provided
  if (
    context.opts?.includes?.length &&
    !context.opts.includes.includes(entry.fileName)
  ) {
    return;
  }

  const fullPath = resolveZipEntryPath(context.output, entry.fileName);

  const guardError = getZipEntryGuardError(entry, state);
  if (guardError) {
    throw guardError;
  }

  if (entry.fileName.endsWith('/')) {
    // Directory
    await createDirectory(fullPath, context);
  } else {
    // File
    let readStream: NodeJS.ReadableStream;
    try {
      readStream = await zipfile.openReadStreamPromise(entry);
    } catch (error) {
      captureElectronError(error, {
        contexts: {
          fn: {
            args: {
              entry: entry.fileName,
              input: context.input,
              output: context.output,
            },
            name: 'unzipFile openReadStream',
          },
        },
      });
      throw error;
    }

    await processFileEntry(entry, readStream, fullPath, context, state);
  }
};

/**
 * Handles a directory-sourced "zip" entry (see collectDirectoryZipEntries).
 * Mirrors handleZipEntry, but reads the entry straight off disk instead of
 * decompressing it from a zip file.
 */
const handleDirectoryZipEntry = async (
  entry: ZipLikeEntry,
  sourceDir: string,
  context: UnzipContext,
  state: ZipfileState,
): Promise<void> => {
  if (
    context.opts?.includes?.length &&
    !context.opts.includes.includes(entry.fileName)
  ) {
    return;
  }

  const fullPath = resolveZipEntryPath(context.output, entry.fileName);

  const guardError = getZipEntryGuardError(entry, state);
  if (guardError) {
    throw guardError;
  }

  if (entry.fileName.endsWith('/')) {
    // Directory
    await createDirectory(fullPath, context);
    return;
  }

  const sourcePath = resolveZipEntryPath(sourceDir, entry.fileName);
  const readStream = createReadStream(sourcePath);
  await processFileEntry(entry, readStream, fullPath, context, state);
};

/**
 * Decompresses a zip file
 */
const decompress = async (
  input: string,
  output: string,
  opts?: UnzipOptions,
): Promise<UnzipResult[]> => {
  await startSecurityScopedAccess(input);

  const stats = await stat(input).catch(() => undefined);
  const fileSize = stats?.size ?? 0;
  const isDirectorySource = !!stats?.isDirectory?.();

  addElectronBreadcrumb({
    category: 'unzip',
    data: {
      fileSize,
      includes: opts?.includes,
      input,
      isDirectorySource,
      output,
    },
    message: 'Starting unzip',
  });

  const context: UnzipContext = { input, opts, output };
  const extractedFiles: UnzipResult[] = [];
  const state: ZipfileState = {
    extractedFiles,
    fileCount: 0,
    totalUncompressedSize: 0,
  };

  if (isDirectorySource) {
    try {
      const dirEntries = await collectDirectoryZipEntries(input);
      for (const entry of dirEntries) {
        await handleDirectoryZipEntry(entry, input, context, state); // NOSONAR: sequential - ordered extraction with shared size guards
      }
    } catch (error) {
      captureElectronError(error, {
        contexts: {
          fn: { args: { input, output }, name: 'unzipFile directory error' },
        },
      });
      throw error;
    }
  } else {
    const zipfile = await openZipFileForUnzip(input, output, fileSize, opts);

    try {
      for await (const entry of zipfile.eachEntry()) {
        await handleZipEntry(entry, context, state, zipfile);
      }
    } catch (error) {
      zipfile.close();
      captureElectronError(error, {
        contexts: {
          fn: { args: { input, output }, name: 'unzipFile zipfile error' },
        },
      });
      throw error;
    }
  }

  addElectronBreadcrumb({
    category: 'unzip',
    data: {
      extractedFilesCount: extractedFiles.length,
      extractedFilesSample: extractedFiles
        .map((file) => file.path)
        .slice(0, ZIP_ENTRY_DIAGNOSTIC_LIMIT),
      includes: opts?.includes,
    },
    message: 'Unzip complete',
  });

  return extractedFiles;
};

const openZipFileForUnzip = async (
  input: string,
  output: string,
  fileSize: number,
  opts?: UnzipOptions,
): Promise<ZipFile> => {
  let lastError: unknown;

  for (let attempt = 0; attempt <= ZIP_OPEN_RETRY_COUNT; attempt++) {
    try {
      return await openPromise(input); // NOSONAR: sequential - retry loop
    } catch (error) {
      lastError = error;
      const errorCode = getErrorCode(error);
      const shouldRetry = shouldRetryZipRead(error, attempt, input);

      addElectronBreadcrumb({
        category: 'unzip',
        data: {
          attempt: attempt + 1,
          errorCode,
          fileSize,
          includes: opts?.includes,
          input,
          maxAttempts: ZIP_OPEN_RETRY_COUNT + 1,
          output,
          retrying: shouldRetry,
        },
        level: errorCode === 'ENOENT' ? 'info' : 'error',
        message: 'Error opening zipfile',
      });

      if (!shouldRetry) throw error;

      await delay(getZipRetryDelay(attempt + 1)); // NOSONAR: sequential - retry loop
    }
  }

  throw lastError;
};

const getZipDiagnostics = (zipPath: string, fileSize: number) => {
  const cloudProvider = getCloudStorageProvider(zipPath);

  return {
    cloudProvider,
    fileSize,
    isCloudStoragePath: !!cloudProvider,
    isPossiblyNetworkPath: isPossiblyNetworkFolderPath(
      dirname(zipPath),
      process.platform,
    ),
    zipPath,
  };
};

const shouldRetryZipRead = (
  error: unknown,
  attempt: number,
  zipPath?: string,
) => attempt < ZIP_OPEN_RETRY_COUNT && isRetryableZipError(error, zipPath);

const LOCAL_FALLBACK_SUBFOLDER = 'local-fallback-copy';

/**
 * Last-resort fallback for a zip read that keeps failing on a cloud-synced
 * custom cache folder, a mapped network drive, or a UNC share: copies the
 * source file onto the always-local userData path and lets the caller retry
 * there once. In-place retries can't help when a cloud-sync agent has the
 * file mid-hydration or transiently locked - a plain local copy sidesteps
 * that class of failure entirely, at the cost of a one-off local disk copy.
 * Returns the local copy's path, or undefined if this fallback isn't
 * applicable (local source) or the copy itself failed.
 */
const attemptZipLocalFallbackCopy = async (
  zipPath: string,
  error: unknown,
): Promise<string | undefined> => {
  if (!isPossiblyNetworkFolderPath(dirname(zipPath), process.platform)) {
    return undefined;
  }

  const userDataPath = app.getPath('userData');
  if (isPossiblyNetworkFolderPath(userDataPath, process.platform)) {
    return undefined;
  }

  const localDir = join(userDataPath, 'Temp', LOCAL_FALLBACK_SUBFOLDER, uuid());
  const localPath = join(localDir, basename(zipPath));

  try {
    await mkdir(localDir, { recursive: true });
    await copyFile(zipPath, localPath);
  } catch (copyError) {
    addElectronBreadcrumb({
      category: 'zip',
      data: {
        ...getZipDiagnostics(zipPath, 0),
        copyErrorCode: getErrorCode(copyError),
        originalErrorCode: getErrorCode(error),
      },
      level: 'warning',
      message: 'Local fallback copy failed',
    });
    await rm(localDir, { force: true, recursive: true }).catch(() => undefined);
    return undefined;
  }

  addElectronBreadcrumb({
    category: 'zip',
    data: {
      ...getZipDiagnostics(zipPath, 0),
      localPath,
      originalErrorCode: getErrorCode(error),
    },
    message: 'Retrying zip read against local userData fallback copy',
  });

  return localPath;
};

const cleanupZipLocalFallbackCopy = async (localPath: string) => {
  await rm(dirname(localPath), { force: true, recursive: true }).catch(
    () => undefined,
  );
};

const getZipFileStats = async (zipPath: string) => {
  await startSecurityScopedAccess(zipPath);

  let lastError: unknown;

  for (let attempt = 0; attempt <= ZIP_OPEN_RETRY_COUNT; attempt++) {
    try {
      return await stat(zipPath); // NOSONAR: sequential - retry loop
    } catch (error) {
      lastError = error;
      const errorCode = getErrorCode(error);
      const shouldRetry = shouldRetryZipRead(error, attempt, zipPath);

      addElectronBreadcrumb({
        category: 'zip',
        data: {
          ...getZipDiagnostics(zipPath, 0),
          attempt: attempt + 1,
          errorCode,
          maxAttempts: ZIP_OPEN_RETRY_COUNT + 1,
          retrying: shouldRetry,
        },
        level: errorCode === 'ENOENT' ? 'info' : 'error',
        message: 'Zip file unavailable before listing entries',
      });

      if (!shouldRetry) {
        if (errorCode !== 'ENOENT') {
          captureElectronError(error, {
            contexts: {
              cloud_resource: {
                ...getZipDiagnostics(zipPath, 0),
                retryAttempts: attempt,
              },
              fn: {
                args: { zipPath },
                name: 'getZipEntries stat',
              },
            },
          });
        }

        throw error;
      }

      await delay(getZipRetryDelay(attempt + 1)); // NOSONAR: sequential - retry loop
    }
  }

  throw lastError;
};

const openZipFileForEntries = async (
  zipPath: string,
  fileSize: number,
): Promise<ZipFile> => {
  let lastError: unknown;

  for (let attempt = 0; attempt <= ZIP_OPEN_RETRY_COUNT; attempt++) {
    try {
      return await openPromise(zipPath); // NOSONAR: sequential - retry loop
    } catch (error) {
      lastError = error;
      const errorCode = getErrorCode(error);
      const shouldRetry = shouldRetryZipRead(error, attempt, zipPath);

      addZipEntryOpenBreadcrumb(zipPath, fileSize, {
        attempt,
        errorCode,
        shouldRetry,
      });

      if (!shouldRetry) {
        captureZipEntryOpenError(error, zipPath, fileSize, attempt);
        throw error;
      }

      await delay(getZipRetryDelay(attempt + 1)); // NOSONAR: sequential - retry loop
    }
  }

  throw lastError;
};

const addZipEntryOpenBreadcrumb = (
  zipPath: string,
  fileSize: number,
  options: {
    attempt: number;
    errorCode?: string;
    shouldRetry: boolean;
  },
) => {
  addElectronBreadcrumb({
    category: 'zip',
    data: {
      ...getZipDiagnostics(zipPath, fileSize),
      attempt: options.attempt + 1,
      errorCode: options.errorCode,
      maxAttempts: ZIP_OPEN_RETRY_COUNT + 1,
      retrying: options.shouldRetry,
    },
    level: options.errorCode === 'ENOENT' ? 'info' : 'error',
    message: 'Error opening zip entries',
  });
};

const captureZipEntryOpenError = (
  error: unknown,
  zipPath: string,
  fileSize: number,
  attempt: number,
) => {
  const errorCode = getErrorCode(error);
  const message = error instanceof Error ? error.message : String(error);
  if (errorCode === 'ENOENT' || isIncompleteZipReadError(message)) return;

  captureElectronError(error, {
    contexts: {
      cloud_resource: {
        ...getZipDiagnostics(zipPath, fileSize),
        retryAttempts: attempt,
      },
      fn: {
        args: { fileSize, zipPath },
        name: 'getZipEntries openPromise',
      },
    },
  });
};

const openZipBuffer = async (buffer: Buffer): Promise<ZipFile> =>
  await fromBufferPromise(buffer);

const readStreamIntoBuffer = async (
  readStream: NodeJS.ReadableStream,
  maxEntrySize: number,
) =>
  await new Promise<Buffer>((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalSize = 0;

    readStream.on('data', (chunk: Buffer | string) => {
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalSize += buffer.length;
      if (totalSize > maxEntrySize) {
        (
          readStream as NodeJS.ReadableStream & {
            destroy: (error: Error) => void;
          }
        ).destroy(new Error('Reached max. entry size (failsafe)'));
        return;
      }
      chunks.push(buffer);
    });
    readStream.on('end', () => {
      resolve(Buffer.concat(chunks, totalSize));
    });
    readStream.on('error', reject);
  });

const readZipEntriesIntoMemory = async (
  zipPath: string,
  includes: string[],
  options: Pick<ExtractNestedZipEntryOptions, 'maxTotalSize'> &
    Required<Pick<ExtractNestedZipEntryOptions, 'maxEntrySize'>>,
) => {
  const { size: fileSize } = await stat(zipPath);
  const zipfile = await openZipFileForEntries(zipPath, fileSize);
  const entries: { data: Buffer; path: string }[] = [];
  const guardState: ZipGuardState = {
    fileCount: 0,
    totalUncompressedSize: 0,
  };

  try {
    for await (const entry of zipfile.eachEntry()) {
      try {
        const guardError = getZipEntryGuardError(entry, guardState, {
          maxEntrySize: options.maxEntrySize,
          maxTotalSize: options.maxTotalSize ?? MAX_IN_MEMORY_ZIP_TOTAL_SIZE,
        });
        if (guardError) throw guardError;

        if (
          entry.fileName.endsWith('/') ||
          !includes.includes(entry.fileName)
        ) {
          continue;
        }

        const readStream = await zipfile.openReadStreamPromise(entry);
        entries.push({
          data: await readStreamIntoBuffer(readStream, options.maxEntrySize),
          path: entry.fileName,
        });
        if (entries.length === includes.length) break;
      } catch (error) {
        captureZipErrorOnce(error, {
          args: { entry: entry.fileName, includes, zipPath },
          name: 'readZipEntriesIntoMemory entry',
        });
        throw error;
      }
    }
  } catch (error) {
    captureZipErrorOnce(error, {
      args: { includes, zipPath },
      name: 'readZipEntriesIntoMemory',
    });
    throw error;
  } finally {
    zipfile.close();
  }

  return entries;
};

const readDirectoryEntriesIntoMemory = async (
  dirPath: string,
  includes: string[],
  options: Pick<ExtractNestedZipEntryOptions, 'maxTotalSize'> &
    Required<Pick<ExtractNestedZipEntryOptions, 'maxEntrySize'>>,
) => {
  const entries: { data: Buffer; path: string }[] = [];
  const guardState: ZipGuardState = {
    fileCount: 0,
    totalUncompressedSize: 0,
  };

  try {
    const dirEntries = await collectDirectoryZipEntries(dirPath);

    for (const entry of dirEntries) {
      try {
        const guardError = getZipEntryGuardError(entry, guardState, {
          maxEntrySize: options.maxEntrySize,
          maxTotalSize: options.maxTotalSize ?? MAX_IN_MEMORY_ZIP_TOTAL_SIZE,
        });
        if (guardError) throw guardError;

        if (
          entry.fileName.endsWith('/') ||
          !includes.includes(entry.fileName)
        ) {
          continue;
        }

        const sourcePath = resolveZipEntryPath(dirPath, entry.fileName);
        entries.push({
          data: await readFile(sourcePath), // NOSONAR: sequential - shared size guards, stops after the last requested entry
          path: entry.fileName,
        });
        if (entries.length === includes.length) break;
      } catch (error) {
        captureZipErrorOnce(error, {
          args: { dirPath, entry: entry.fileName, includes },
          name: 'readDirectoryEntriesIntoMemory entry',
        });
        throw error;
      }
    }
  } catch (error) {
    captureZipErrorOnce(error, {
      args: { dirPath, includes },
      name: 'readDirectoryEntriesIntoMemory',
    });
    throw error;
  }

  return entries;
};

/**
 * Opens a zip that sits uncompressed inside another file, in place: yauzl
 * reads only the byte range it needs (the central directory, then the
 * entries extracted), so the inner zip is neither written out nor loaded
 * into memory.
 */
const openZipInFileRange = (path: string, start: number, size: number) => {
  const reader = new (class extends RandomAccessReader {
    override _readStreamForRange(from: number, to: number) {
      // createReadStream's end is inclusive; yauzl's is not.
      return createReadStream(path, {
        end: start + to - 1,
        start: start + from,
      });
    }
  })();
  return fromRandomAccessReaderPromise(reader, size);
};

/**
 * Opens a zip entry that is itself a zip in place, when it's stored
 * uncompressed (as an msixbundle stores its msix packages). Undefined when
 * the entry is compressed, or not there.
 */
const openStoredZipEntryInPlace = async (
  input: string,
  outerEntryName: string,
) => {
  const { size } = await stat(input);
  const zipfile = await openZipFileForEntries(input, size);
  try {
    for await (const entry of zipfile.eachEntry()) {
      if (entry.fileName !== outerEntryName) continue;
      if (entry.compressionMethod !== 0 || entry.isEncrypted()) return;
      const { fileDataStart } = await zipfile.readLocalFileHeaderPromise(
        entry,
        { minimal: true },
      );
      return await openZipInFileRange(
        input,
        fileDataStart,
        entry.compressedSize,
      );
    }
    return undefined;
  } catch (error) {
    captureZipErrorOnce(error, {
      args: { input, outerEntryName },
      name: 'extractNestedZipEntry in place',
    });
    throw error;
  } finally {
    zipfile.close();
  }
};

const readOuterZipEntry = async (
  input: string,
  outerEntryName: string,
  isDirectory: boolean,
  limits: { maxEntrySize: number; maxTotalSize: number },
) => {
  const [outerEntry] = isDirectory
    ? await readDirectoryEntriesIntoMemory(input, [outerEntryName], limits)
    : await readZipEntriesIntoMemory(input, [outerEntryName], limits);
  if (!outerEntry) {
    throw new Error(`Zip entry not found: ${outerEntryName}`);
  }
  return openZipBuffer(outerEntry.data);
};

const matchesNestedEntry = (
  entry: Entry,
  opts: ExtractNestedZipEntryOptions,
) => {
  if (opts.innerEntryName) return entry.fileName === opts.innerEntryName;
  if (!opts.innerEntryNamePrefix && !opts.innerEntryNameSuffix) return false;
  return (
    entry.fileName.startsWith(opts.innerEntryNamePrefix ?? '') &&
    entry.fileName.endsWith(opts.innerEntryNameSuffix ?? '')
  );
};

/**
 * Extracts one entry of a zip held in an entry of another zip, without
 * extracting the inner zip itself. Stored uncompressed, the inner zip is
 * read in place (see openStoredZipEntryInPlace), under the usual unzip
 * limits; otherwise it's read into memory first, under the in-memory ones.
 */
export async function extractNestedZipEntry(
  input: string,
  outerEntryName: string,
  output: string,
  opts: ExtractNestedZipEntryOptions,
): Promise<UnzipResult> {
  const maxEntrySize = opts.maxEntrySize ?? MAX_IN_MEMORY_ZIP_ENTRY_SIZE;
  const maxTotalSize = opts.maxTotalSize ?? MAX_IN_MEMORY_ZIP_TOTAL_SIZE;
  const inputStats = await stat(input).catch(() => undefined);
  const isDirectory = !!inputStats?.isDirectory?.();

  const inPlaceZipfile = isDirectory
    ? undefined
    : await openStoredZipEntryInPlace(input, outerEntryName);
  const innerZipfile =
    inPlaceZipfile ??
    (await readOuterZipEntry(input, outerEntryName, isDirectory, {
      maxEntrySize,
      maxTotalSize,
    }));
  const limits = inPlaceZipfile ? {} : { maxEntrySize, maxTotalSize };
  const guardState: ZipGuardState = {
    fileCount: 0,
    totalUncompressedSize: 0,
  };

  try {
    for await (const entry of innerZipfile.eachEntry()) {
      try {
        const guardError = getZipEntryGuardError(entry, guardState, limits);
        if (guardError) throw guardError;

        if (entry.fileName.endsWith('/') || !matchesNestedEntry(entry, opts)) {
          continue;
        }

        const readStream = await innerZipfile.openReadStreamPromise(entry);
        const fullPath = resolveZipEntryPath(output, entry.fileName);
        await ensureDirTolerant(dirname(fullPath));
        await pipeline(readStream, createWriteStream(fullPath));
        return { path: fullPath };
      } catch (error) {
        captureZipErrorOnce(error, {
          args: {
            entry: entry.fileName,
            innerEntryName: opts.innerEntryName,
            innerEntryNameSuffix: opts.innerEntryNameSuffix,
            input,
            outerEntryName,
            output,
          },
          name: 'extractNestedZipEntry entry',
        });
        throw error;
      }
    }

    throw new Error('Nested zip entry not found');
  } catch (error) {
    captureZipErrorOnce(error, {
      args: {
        innerEntryName: opts.innerEntryName,
        innerEntryNameSuffix: opts.innerEntryNameSuffix,
        input,
        outerEntryName,
        output,
      },
      name: 'extractNestedZipEntry',
    });
    throw error;
  } finally {
    innerZipfile.close();
  }
}

/**
 * Lists entries in a zip file with their uncompressed sizes
 */
export async function getZipEntries(
  zipPath: string,
): Promise<Record<string, number>> {
  try {
    return await getZipEntriesInternal(zipPath);
  } catch (error) {
    const localFallbackPath = await attemptZipLocalFallbackCopy(zipPath, error);
    if (!localFallbackPath) throw error;

    try {
      return await getZipEntriesInternal(localFallbackPath);
    } finally {
      await cleanupZipLocalFallbackCopy(localFallbackPath);
    }
  }
}

/**
 * Decompresses a file using yauzl for memory efficiency
 * Properly waits for all write streams to finish and flush to disk
 * before resolving the promise.
 */
export async function unzipFile(
  input: string,
  output: string,
  opts?: UnzipOptions,
): Promise<UnzipResult[]> {
  const cacheKey = `${input}->${output}`;
  const existing = ongoingDecompressions.get(cacheKey);
  if (existing) return existing;

  const decompressionPromise = decompressWithLocalFallback(
    input,
    output,
    opts,
  ).finally(() => {
    ongoingDecompressions.delete(cacheKey);
  });

  ongoingDecompressions.set(cacheKey, decompressionPromise);
  return decompressionPromise;
}

async function getZipEntriesInternal(
  zipPath: string,
): Promise<Record<string, number>> {
  const stats = await getZipFileStats(zipPath);
  const fileSize = stats.size;
  const isDirectorySource = !!stats.isDirectory?.();

  addElectronBreadcrumb({
    category: 'zip',
    data: { ...getZipDiagnostics(zipPath, fileSize), isDirectorySource },
    message: 'Reading zip entries',
  });

  const entries: Record<string, number> = {};
  const entryNamesSample: string[] = [];
  const guardState: ZipGuardState = {
    fileCount: 0,
    totalUncompressedSize: 0,
  };
  const zipfile = isDirectorySource
    ? undefined
    : await openZipFileForEntries(zipPath, fileSize);

  try {
    const zipEntries = zipfile
      ? zipfile.eachEntry()
      : await collectDirectoryZipEntries(zipPath);
    for await (const entry of zipEntries) {
      const guardError = getZipEntryGuardError(entry, guardState);
      if (guardError) throw guardError;

      entries[entry.fileName] = entry.uncompressedSize;
      if (entryNamesSample.length < ZIP_ENTRY_DIAGNOSTIC_LIMIT) {
        entryNamesSample.push(entry.fileName);
      }
    }
  } catch (error) {
    addElectronBreadcrumb({
      category: 'zip',
      data: { ...getZipDiagnostics(zipPath, fileSize), isDirectorySource },
      level: 'error',
      message: 'Zip entry stream error',
    });
    captureElectronError(error, {
      contexts: {
        cloud_resource: getZipDiagnostics(zipPath, fileSize),
        fn: {
          args: { fileSize, zipPath },
          name: 'getZipEntries zipfile error',
        },
      },
    });
    throw error;
  } finally {
    zipfile?.close();
  }

  addElectronBreadcrumb({
    category: 'zip',
    data: {
      ...getZipDiagnostics(zipPath, fileSize),
      contentsSize: entries.contents,
      entryCount: guardState.fileCount,
      entryNamesSample,
      isDirectorySource,
      totalUncompressedSize: guardState.totalUncompressedSize,
    },
    message: 'Finished reading zip entries',
  });

  return entries;
}

/**
 * Wraps {@link decompress} with the same local-copy fallback as
 * {@link getZipEntries}: only the source `input` is copied, so extraction
 * still writes to the caller's original `output` location unchanged.
 */
const decompressWithLocalFallback = async (
  input: string,
  output: string,
  opts?: UnzipOptions,
): Promise<UnzipResult[]> => {
  try {
    return await decompress(input, output, opts);
  } catch (error) {
    const localFallbackPath = await attemptZipLocalFallbackCopy(input, error);
    if (!localFallbackPath) throw error;

    try {
      return await decompress(localFallbackPath, output, opts);
    } finally {
      await cleanupZipLocalFallbackCopy(localFallbackPath);
    }
  }
};

const watchers = new Set<FSWatcher>();
const WATCH_POLL_INTERVAL_MS = 1000;
// The media calendar starts on the current week's first day, at most 6 days
// ago, so a dated folder older than this can never match a day it shows.
const PAST_DAY_FOLDER_MAX_AGE_DAYS = 7;

/**
 * Whether a meeting's folder (`2026-12-27` or `2026-12-27 Sunday`) is too old
 * to show up in the media calendar. Users can keep past dated folders in the
 * watched folder (by turning off their automatic deletion), and watching all
 * of them would only slow the watcher down, especially when it polls a
 * network folder.
 */
export const isLongPastDayFolder = (folderName: string, now = new Date()) => {
  const date = getDatedFolderDate(folderName);
  if (!date) return false;
  const [year, month, day] = date.split('-').map(Number);
  if (!year || !month || !day) return false;
  const cutoff = new Date(now);
  cutoff.setHours(0, 0, 0, 0);
  cutoff.setDate(cutoff.getDate() - PAST_DAY_FOLDER_MAX_AGE_DAYS);
  return new Date(year, month - 1, day) < cutoff;
};

const closeWatcher = async (watcher: FSWatcher) => {
  try {
    if (!watcher?.closed) await watcher?.close();
    watchers.delete(watcher);
  } catch (error) {
    captureElectronError(error, {
      contexts: { fn: { name: 'unwatchFolders' } },
    });
  }
};

export async function unwatchFolders() {
  await Promise.all([...watchers].map((watcher) => closeWatcher(watcher)));
}

export function watchFolder(folderPath: string) {
  const pathIsPossiblyNetwork = isPossiblyNetworkFolderPath(
    folderPath,
    process.platform,
  );

  watchers.add(
    filesystemWatch(folderPath, {
      atomic: false,
      awaitWriteFinish: true,
      backend: pathIsPossiblyNetwork ? 'polling' : 'auto',
      ignored: (fp: string, stats?: Stats) => {
        try {
          if (toUnix(folderPath) === fp) return false; // Don't ignore the root folder itself
          if (!stats) return false; // Don't ignore anything if no stats are available
          const dirPath = toUnix(stats.isDirectory() ? fp : dirname(fp)); // If this isn't a directory, get the parent directory
          const dirOfNote = basename(dirPath); // Get the name of the directory
          // Ignore files in a directory whose name doesn't start with
          // YYYY-MM-DD, or whose date is long past
          return (
            !getDatedFolderDate(dirOfNote) || isLongPastDayFolder(dirOfNote)
          );
        } catch (error) {
          captureElectronError(error, {
            contexts: {
              fn: { folderPath, fp, name: 'watchFolder.ignored', stats },
            },
          });
          return true;
        }
      },
      ignorePermissionErrors: true,
      pollingInterval: WATCH_POLL_INTERVAL_MS, // Only used by the polling backend
    })
      .on('error', (error: unknown) => {
        const context = {
          contexts: { fn: { folderPath, name: 'watchFolder.error' } },
        };

        try {
          const e = error as Error & { code?: string; syscall?: string };

          sendToWindow(mainWindowInfo.mainWindow, 'watchFolderError', {
            folderPath,
            isPossiblyNetwork: pathIsPossiblyNetwork,
          });

          if (shouldIgnoreWatchFolderError(folderPath, e, process.platform)) {
            return;
          }
          captureElectronError(error, context);
        } catch (err) {
          // Log the failure of the original try
          captureElectronError(err, {
            contexts: { fn: { folderPath, name: 'watchFolder.error catch' } },
          });
          // Still log the original error as well
          captureElectronError(error, context);
        }
      })
      .on('all', (event, changedPath, stats) => {
        try {
          if (!changedPath || (!stats && !event.includes('unlink'))) return; // Don't do anything if no stats are available or if no path is available
          const dirPath = toUnix(
            stats?.isDirectory() || event === 'unlinkDir'
              ? changedPath
              : dirname(changedPath),
          ); // If this isn't a directory, get the parent directory
          const dirOfNote = basename(dirPath); // Get the name of the directory
          sendToWindow(mainWindowInfo.mainWindow, 'watchFolderUpdate', {
            changedPath,
            // The meeting's date, without the weekday or anything else after it
            day: getDatedFolderDate(dirOfNote) ?? dirOfNote,
            event,
          });
        } catch (error) {
          captureElectronError(error, {
            contexts: {
              fn: { changedPath, event, name: 'watchFolder.all', stats },
            },
          });
          return true;
        }
      }),
  );
}
