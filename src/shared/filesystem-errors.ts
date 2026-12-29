export interface FilesystemErrorLike {
  code?: string;
  syscall?: string;
}

const TRANSIENT_NETWORK_ACCESS_ERROR_CODES = new Set([
  'EINVAL',
  'ENOENT',
  // A cloud-only placeholder (e.g. an iCloud Drive file not downloaded
  // locally) can block a read for minutes while it hydrates, then give up
  // with ETIMEDOUT (MMM-V2-3K8); a network share can do the same.
  'ETIMEDOUT',
  'UNKNOWN',
]);

const WATCH_FOLDER_STAT_ERROR_CODES = new Set(['EINVAL', 'UNKNOWN']);
// EISDIR/UNKNOWN here are cloud-sync-specific artifacts (a placeholder
// swapped for a directory mid-sync, a raw OS error a sync driver surfaced) -
// scoped to network/cloud paths only.
const NETWORK_WATCH_ERROR_CODES = new Set(['EISDIR', 'UNKNOWN']);

// Node's fallback for a raw OS error libuv can't translate is the literal
// string `util.getSystemErrorName()` returns, e.g. "Unknown system error
// -214545202" - not the generic 'UNKNOWN' code used for UV_UNKNOWN. Cloud
// sync/VFS drivers (Nextcloud, OneDrive, etc.) commonly surface these, so
// normalize them to 'UNKNOWN' for callers that already tolerate that code.
const UNKNOWN_SYSTEM_ERROR_CODE_PATTERN = /^Unknown system error -?\d+$/i;

// Windows 11's "Mobile devices" feature shows a paired phone's storage in
// File Explorer under %USERPROFILE%\CrossDevice\<phone name>\. Those files
// are placeholders fetched from the phone over the network when opened, so
// a phone that's asleep or out of reach fails reads with a raw UNKNOWN
// error, just like a cloud-sync placeholder (MMM-V2-3M1).
export const PHONE_STORAGE_PROVIDER = 'Windows Cross Device';

const CLOUD_STORAGE_PROVIDERS: [marker: string, provider: string][] = [
  ['/library/mobile documents/', 'iCloud'],
  ['/icloud drive/', 'iCloud'],
  ['/dropbox/', 'Dropbox'],
  ['/onedrive', 'OneDrive'],
  ['/google drive/', 'Google Drive'],
  ['/nextcloud', 'Nextcloud'],
  ['/crossdevice/', PHONE_STORAGE_PROVIDER],
];

// Google Drive for desktop's "Mirror files" mode (as opposed to the virtual
// drive-letter "Stream files" mode already covered by the non-C: drive
// heuristic below) creates a folder directly under the user's home
// directory named "<locale's 'My Drive'> (<account email>)", e.g. "Meu
// Drive (user@gmail.com)" in Portuguese. The localized folder name varies
// per language, but the " (<email>)" suffix Google always appends doesn't,
// so match on that structurally instead of enumerating every translation.
const GOOGLE_DRIVE_ACCOUNT_FOLDER_PATTERN =
  /\([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}\)(\/|$)/i;

// Errors thrown by fs functions Electron exposes straight through
// contextBridge (rather than through an ipcRenderer.invoke channel) lose
// non-standard properties like `code`/`syscall` by the time they reach the
// renderer - only `name`/`message`/`stack` survive the crossing. The code
// and syscall are still in the message text Node generated them from, e.g.
// "ENOENT: no such file or directory, rename 'a' -> 'b'". Codes that don't
// start with "E" must be matched too: libuv's UV_UNKNOWN ("UNKNOWN: unknown
// error, read") and Node's fallback for untranslatable OS errors ("Unknown
// system error -118: ...") are exactly what cloud-sync drivers surface, and
// missing them meant every cloud-path UNKNOWN crossing the bridge was
// reported as a hard error (MMM-V2-3AK/3K3/3K1).
const NODE_FS_ERROR_MESSAGE_PATTERN =
  /^(E[A-Z0-9_]+|UNKNOWN|Unknown system error -?\d+): .+?, (\w+)/;

const parseNodeFsErrorMessage = (message: unknown) => {
  if (typeof message !== 'string') return undefined;
  const match = NODE_FS_ERROR_MESSAGE_PATTERN.exec(message);
  return match ? { code: match[1], syscall: match[2] } : undefined;
};

export const getFilesystemErrorCode = (error: unknown) => {
  if (typeof error !== 'object' || error === null) return undefined;

  const code = (error as { code?: unknown }).code;
  const resolvedCode =
    typeof code === 'string'
      ? code
      : parseNodeFsErrorMessage((error as { message?: unknown }).message)?.code;

  if (!resolvedCode) return undefined;
  return UNKNOWN_SYSTEM_ERROR_CODE_PATTERN.test(resolvedCode)
    ? 'UNKNOWN'
    : resolvedCode;
};

/**
 * Whether an error is a *read* the OS couldn't describe: libuv's UV_UNKNOWN,
 * which cloud-sync and phone-storage drivers surface when a placeholder won't
 * come down, or when something on the computer refuses the file (MMM-V2-3PP).
 * The file can't be read here, but nothing in M³ is broken, so it's answered
 * as an unopenable media file rather than reported.
 *
 * The syscall is checked too: the same code from a write is a fault in M³
 * that must still be reported, not hidden behind a message about the file.
 * @param error The error to check
 * @returns Whether a read failed with no reason given
 */
export const isUndescribedReadError = (error: unknown) =>
  getFilesystemErrorCode(error) === 'UNKNOWN' &&
  getFilesystemErrorSyscall(error) === 'read';

export const getFilesystemErrorSyscall = (error: unknown) => {
  if (typeof error !== 'object' || error === null) return undefined;

  const syscall = (error as { syscall?: unknown }).syscall;
  if (typeof syscall === 'string') return syscall;
  return parseNodeFsErrorMessage((error as { message?: unknown }).message)
    ?.syscall;
};

// The path can't be looked at: no permission (a folder M³ isn't allowed into,
// such as a macOS privacy-protected one it wasn't granted, or a Windows
// folder whose permissions deny it), or it can't lead to a file (a file
// where a folder should be, a path too long, a symlink loop).
const INACCESSIBLE_PATH_ERROR_CODES = new Set([
  'EACCES',
  'ELOOP',
  'ENAMETOOLONG',
  'ENOTDIR',
  'EPERM',
]);

/**
 * Whether an error means the path can't be reached on this computer, which
 * is about the user's files and permissions, not a bug: a check whether a
 * file is there treats it as missing, as an existence check does.
 * @param error The error to check
 * @returns Whether the path is out of reach
 */
export const isInaccessiblePathError = (error: unknown) =>
  INACCESSIBLE_PATH_ERROR_CODES.has(getFilesystemErrorCode(error) ?? '');

/**
 * Whether an error means a zip isn't whole, or isn't a zip at all: damaged,
 * or still being written or synced. A damaged one can still list its files:
 * only opening the one in the damaged part fails, on its header's signature
 * (MMM-V2-3QW). Read from the message, the only part that crosses from the
 * main process.
 */
export const isIncompleteZipError = (error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  return /end of central directory|truncated|not a zip file|invalid (?:central directory|local) file header signature/i.test(
    message,
  );
};

// A full disk, or a used-up disk quota.
const DISK_FULL_ERROR_CODES = new Set(['EDQUOT', 'ENOSPC']);

// Also finds the code in an error an IPC invoke wrapped on its way to the
// renderer, e.g. "Error invoking remote method 'unzip': Error: ENOSPC: no
// space left on device, write" (MMM-V2-3M9), which no longer starts with it.
// And the system's own wording, from a tool that has no error code to give:
// macOS's updater unpacking an update said "ditto: <path>: No space left on
// device" (MMM-V2-3P8). macOS says "Disc quota exceeded", Linux "Disk".
const DISK_FULL_MESSAGE_PATTERN =
  /\b(?:EDQUOT|ENOSPC):|No space left on device|Dis[ck] quota exceeded/i;

/**
 * Whether an error means there was no disk space left to write to.
 * @param error The error to check
 * @returns Whether the disk (or the user's disk quota) is full
 */
export const isDiskFullError = (error: unknown) => {
  if (DISK_FULL_ERROR_CODES.has(getFilesystemErrorCode(error) ?? '')) {
    return true;
  }
  const message =
    typeof error === 'object' && error !== null
      ? (error as { message?: unknown }).message
      : undefined;
  return typeof message === 'string' && DISK_FULL_MESSAGE_PATTERN.test(message);
};

/**
 * Node fs errors (ENOENT, EPERM, EBUSY, ...) embed the full dynamic file
 * path in their message. Sentry's default grouping picks that up, so what's
 * really one recurring failure fragments into a separate issue per unique
 * path. Group by the stable parts instead — error code, syscall, and the
 * originating function (from the `contexts.fn.name` callers already pass).
 * Shared by the renderer's errorCatcher and the main process's
 * captureElectronError.
 * @param error The error being reported
 * @param context The Sentry capture context passed alongside it
 * @returns A Sentry fingerprint, or undefined for non-fs errors
 */
export const getNodeFsErrorFingerprint = (
  error: unknown,
  context?: unknown,
): string[] | undefined => {
  const code = getFilesystemErrorCode(error);
  const syscall = getFilesystemErrorSyscall(error);
  if (!code || !syscall) return undefined;

  const fnName =
    context && typeof context === 'object' && 'contexts' in context
      ? (context.contexts as undefined | { fn?: { name?: unknown } })?.fn?.name
      : undefined;

  return [
    'node-fs-error',
    code,
    syscall,
    typeof fnName === 'string' ? fnName : 'unknown',
  ];
};

export const normalizeFilesystemPath = (path: string) =>
  (path || '').replaceAll('\\', '/');

export const getCloudStorageProvider = (filePath: string) => {
  const normalizedPath = normalizeFilesystemPath(filePath).toLowerCase();
  const knownProvider = CLOUD_STORAGE_PROVIDERS.find(([marker]) =>
    normalizedPath.includes(marker),
  )?.[1];
  if (knownProvider) return knownProvider;

  return GOOGLE_DRIVE_ACCOUNT_FOLDER_PATTERN.test(normalizedPath)
    ? 'Google Drive'
    : undefined;
};

export const isCloudStoragePath = (filePath: string) =>
  !!getCloudStorageProvider(filePath);

export const isPhoneStoragePath = (filePath: string) =>
  getCloudStorageProvider(filePath) === PHONE_STORAGE_PROVIDER;

// `platform` has no default here on purpose: `process.platform` doesn't
// exist in the renderer (no Node globals across Electron's contextBridge),
// so a default that silently falls back to it would throw ReferenceError
// for any renderer caller that forgets to pass it explicitly. Requiring the
// argument turns that into a compile-time error instead.
export const isPossiblyNetworkFolderPath = (
  folderPath: string,
  platform: NodeJS.Platform,
) => {
  const unixPath = normalizeFilesystemPath(folderPath);
  if (unixPath.startsWith('//')) return true;
  if (/@SSL@\d+/i.test(unixPath)) return true;
  if (isCloudStoragePath(unixPath)) return true;

  // On Windows, a non-C: drive letter may indicate a mapped network drive.
  if (platform === 'win32' && /^[a-bd-zA-BD-Z]:/.test(unixPath)) return true;

  // On macOS, anything under /Volumes is an external/removable/network-
  // mounted volume (USB drive, network share, mounted disk image, ...) -
  // the same "can legitimately disappear" territory as a non-C: drive
  // letter on Windows.
  if (platform === 'darwin' && /^\/volumes\//i.test(unixPath)) return true;

  return false;
};

export const isExpectedNetworkPathAccessError = (
  error: unknown,
  path: string,
  platform: NodeJS.Platform,
) => {
  if (!isPossiblyNetworkFolderPath(path, platform)) return false;

  const code = getFilesystemErrorCode(error);
  return TRANSIENT_NETWORK_ACCESS_ERROR_CODES.has(code ?? '');
};

export const shouldIgnoreWatchFolderError = (
  folderPath: string,
  error: FilesystemErrorLike,
  platform: NodeJS.Platform,
) => {
  // chokidar's internal path checks use both fs.stat() and fs.lstat(); a
  // cloud-sync/web drive (e.g. Google Drive "My Drive") can transiently fail
  // either with EINVAL/UNKNOWN while it swaps placeholders mid-sync.
  const isStatCheck = error.syscall === 'stat' || error.syscall === 'lstat';
  if (isStatCheck && WATCH_FOLDER_STAT_ERROR_CODES.has(error.code ?? '')) {
    return true;
  }
  // A cloud-sync drive can also cancel a placeholder stat outright
  // (ECANCELED, Google Drive's "My Drive" in MMM-V2-3QD). Only on a
  // cloud-sync/network path: a plain local disk doesn't cancel stats.
  if (
    isStatCheck &&
    error.code === 'ECANCELED' &&
    isPossiblyNetworkFolderPath(folderPath, platform)
  ) {
    return true;
  }

  // EBUSY on a watch syscall is chokidar's fs.watch() call hitting a file
  // another process (AV real-time scan, search indexer, a cloud client)
  // holds a transient lock on, e.g. a file that just landed in the folder.
  // Not specific to network/cloud-sync paths - the same race happens on a
  // plain local drive - so this one is checked before the network gate
  // below, unlike EISDIR/UNKNOWN which are cloud-sync-specific artifacts.
  if (error.syscall === 'watch' && error.code === 'EBUSY') return true;

  if (!isPossiblyNetworkFolderPath(folderPath, platform)) return false;

  if (error.syscall === 'watch') {
    return NETWORK_WATCH_ERROR_CODES.has(error.code ?? '');
  }

  // Node labels readdir failures with syscall 'scandir'. Cloud-sync drives
  // (Google Drive, OneDrive, etc.) can transiently fail to enumerate a
  // folder mid-sync, especially newly-created date folders.
  return (
    error.syscall === 'scandir' &&
    TRANSIENT_NETWORK_ACCESS_ERROR_CODES.has(error.code ?? '')
  );
};
