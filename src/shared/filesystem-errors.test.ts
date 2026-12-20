import { describe, expect, it } from 'vitest';

import {
  getCloudStorageProvider,
  getFilesystemErrorCode,
  isCloudStoragePath,
  isDiskFullError,
  isExpectedNetworkPathAccessError,
  isInaccessiblePathError,
  isPhoneStoragePath,
  isPossiblyNetworkFolderPath,
  PHONE_STORAGE_PROVIDER,
  shouldIgnoreWatchFolderError,
} from './filesystem-errors';

describe('filesystem error helpers', () => {
  it('detects UNC, WebDAV, mapped Windows, and cloud-sync network-like paths', () => {
    expect(
      isPossiblyNetworkFolderPath(String.raw`\\server\share`, 'win32'),
    ).toBe(true);
    expect(
      isPossiblyNetworkFolderPath(
        String.raw`\\server@SSL@2078\DavWWWRoot`,
        'win32',
      ),
    ).toBe(true);
    expect(isPossiblyNetworkFolderPath('G:/Meeting Media', 'win32')).toBe(true);
    expect(isPossiblyNetworkFolderPath('C:/Users/test/cache', 'win32')).toBe(
      false,
    );
    expect(
      isPossiblyNetworkFolderPath(
        String.raw`C:\Users\PC\Nextcloud\Media`,
        'win32',
      ),
    ).toBe(true);
  });

  it('treats anything under /Volumes as removable/network on macOS only', () => {
    expect(
      isPossiblyNetworkFolderPath(
        '/Volumes/Meeting Media Manager 26.7.5-universal',
        'darwin',
      ),
    ).toBe(true);
    expect(
      isPossiblyNetworkFolderPath('/Volumes/External Drive/Media', 'darwin'),
    ).toBe(true);
    expect(
      isPossiblyNetworkFolderPath('/Users/test/Library/Caches', 'darwin'),
    ).toBe(false);
    // /Volumes is only meaningful as a macOS mount point - don't treat a
    // same-named folder as network-like on other platforms.
    expect(isPossiblyNetworkFolderPath('/Volumes/Media', 'linux')).toBe(false);
  });

  it('recognizes known cloud-sync providers from a path, including Nextcloud', () => {
    expect(
      getCloudStorageProvider(String.raw`C:\Users\PC\Nextcloud\Media`),
    ).toBe('Nextcloud');
    expect(isCloudStoragePath('C:/Users/test/OneDrive/Media')).toBe(true);
    expect(isCloudStoragePath('C:/Users/test/cache')).toBe(false);
  });

  it('recognizes a phone shown in File Explorer by Windows Cross Device as network-like storage', () => {
    const phoneFolder = String.raw`C:\Users\PC\CrossDevice\Phone\storage\Download`;
    expect(getCloudStorageProvider(phoneFolder)).toBe(PHONE_STORAGE_PROVIDER);
    expect(isPhoneStoragePath(phoneFolder)).toBe(true);
    expect(isPossiblyNetworkFolderPath(phoneFolder, 'win32')).toBe(true);
    expect(isPhoneStoragePath('C:/Users/test/OneDrive/Media')).toBe(false);
  });

  it('recognizes a Google Drive desktop "Mirror files" account folder by its "(email)" suffix, regardless of locale', () => {
    expect(
      getCloudStorageProvider(
        String.raw`C:\Users\PC\Meu Drive (name@example.com)\Media`,
      ),
    ).toBe('Google Drive');
    expect(
      isPossiblyNetworkFolderPath(
        String.raw`C:\Users\PC\Meu Drive (name@example.com)\Media`,
        'win32',
      ),
    ).toBe(true);
    // A parenthesized suffix that isn't email-shaped shouldn't match.
    expect(isCloudStoragePath(String.raw`C:\Users\PC\Documents (backup)`)).toBe(
      false,
    );
  });

  it('normalizes unmapped raw OS error codes to UNKNOWN', () => {
    // Node falls back to `Unknown system error <errno>` (via
    // util.getSystemErrorName) as both `code` and `message` when libuv can't
    // translate a raw OS error - this isn't the generic 'UNKNOWN' code.
    expect(
      getFilesystemErrorCode({ code: 'Unknown system error -214545202' }),
    ).toBe('UNKNOWN');
    expect(getFilesystemErrorCode({ code: 'EACCES' })).toBe('EACCES');
  });

  // Errors from fs functions exposed straight through contextBridge reach
  // the renderer with only name/message/stack - no `code`.
  it('parses the code from a bridged error message, including non-E codes', () => {
    expect(
      getFilesystemErrorCode(new Error('UNKNOWN: unknown error, read')),
    ).toBe('UNKNOWN');
    expect(
      getFilesystemErrorCode(
        new Error(
          "Unknown system error -118: Unknown system error -118, open 'C:/x'",
        ),
      ),
    ).toBe('UNKNOWN');
    expect(
      getFilesystemErrorCode(
        new Error("ENOENT: no such file or directory, open 'C:/x'"),
      ),
    ).toBe('ENOENT');
    expect(getFilesystemErrorCode(new Error('Something else'))).toBeUndefined();
    expect(
      isExpectedNetworkPathAccessError(
        new Error("UNKNOWN: unknown error, copyfile 'a' -> 'b'"),
        'C:/Users/test/OneDrive/Documents/photo.jpg',
        'win32',
      ),
    ).toBe(true);
  });

  it('treats a timed-out read of a cloud-only placeholder as expected', () => {
    const iCloudPath =
      '/Users/test/Library/Mobile Documents/com~apple~CloudDocs/MMM/video.mp4';
    const timeout = new Error(
      `ETIMEDOUT: connection timed out, copyfile '${iCloudPath}' -> '/tmp/x'`,
    );

    expect(
      isExpectedNetworkPathAccessError(timeout, iCloudPath, 'darwin'),
    ).toBe(true);
    expect(
      isExpectedNetworkPathAccessError(
        timeout,
        '/Users/test/local.mp4',
        'darwin',
      ),
    ).toBe(false);
  });

  it('classifies transient access errors only for likely network paths', () => {
    expect(
      isExpectedNetworkPathAccessError(
        { code: 'UNKNOWN' },
        String.raw`\\server@SSL@2078\DavWWWRoot`,
        'win32',
      ),
    ).toBe(true);
    expect(
      isExpectedNetworkPathAccessError(
        { code: 'UNKNOWN' },
        'C:/Users/test/cache',
        'win32',
      ),
    ).toBe(false);
    expect(
      isExpectedNetworkPathAccessError(
        { code: 'EACCES' },
        String.raw`\\server@SSL@2078\DavWWWRoot`,
        'win32',
      ),
    ).toBe(false);
    // Real-world Nextcloud VFS probe failure: raw untranslated OS error on a
    // local, cloud-synced folder should be treated as transient, not a bug.
    expect(
      isExpectedNetworkPathAccessError(
        { code: 'Unknown system error -214545202' },
        String.raw`C:\Users\PC\Nextcloud\Media`,
        'win32',
      ),
    ).toBe(true);
  });

  it('keeps watch-folder ignore behavior centralized', () => {
    expect(
      shouldIgnoreWatchFolderError(
        'C:/Users/test/cache',
        { code: 'UNKNOWN', syscall: 'stat' },
        'win32',
      ),
    ).toBe(true);
    expect(
      shouldIgnoreWatchFolderError(
        String.raw`\\server\share`,
        { code: 'EISDIR', syscall: 'watch' },
        'win32',
      ),
    ).toBe(true);
    expect(
      shouldIgnoreWatchFolderError(
        'C:/Users/test/cache',
        { code: 'EACCES', syscall: 'watch' },
        'win32',
      ),
    ).toBe(false);
    // Real-world case: chokidar's fs.watch() hitting a file a Google Drive
    // desktop "Mirror files" folder (localized "My Drive (email)" naming,
    // not the /google drive/ marker) is transiently locking mid-sync.
    expect(
      shouldIgnoreWatchFolderError(
        String.raw`C:\Users\PC\Meu Drive (name@example.com)\Media`,
        { code: 'EBUSY', syscall: 'watch' },
        'win32',
      ),
    ).toBe(true);
    // Real-world case (MMM-V2-3FH): the same transient lock (AV real-time
    // scan, search indexer) also hits a plain local Documents folder with
    // no cloud sync involved, so EBUSY-on-watch isn't gated on the
    // network-path heuristic like EISDIR/UNKNOWN are.
    expect(
      shouldIgnoreWatchFolderError(
        String.raw`C:\Users\PC\Documents\M3 media`,
        { code: 'EBUSY', syscall: 'watch' },
        'win32',
      ),
    ).toBe(true);
    expect(
      shouldIgnoreWatchFolderError(
        'C:/Users/test/cache',
        { code: 'EISDIR', syscall: 'watch' },
        'win32',
      ),
    ).toBe(false);
    // Real-world case (MMM-V2-3HQ): chokidar's own lstat check on a Google
    // Drive "My Drive" folder (G:) transiently failing with EINVAL mid-sync.
    expect(
      shouldIgnoreWatchFolderError(
        String.raw`G:\My Drive\Meeting Media`,
        { code: 'EINVAL', syscall: 'lstat' },
        'win32',
      ),
    ).toBe(true);
    expect(
      shouldIgnoreWatchFolderError(
        String.raw`G:\My Drive\Meeting Media`,
        { code: 'UNKNOWN', syscall: 'lstat' },
        'win32',
      ),
    ).toBe(true);
  });

  // Real-world case (MMM-V2-3QD): chokidar's stat check on a Google Drive
  // "My Drive" folder (G:) cancelled mid-sync (ECANCELED), while the drive
  // swaps placeholders. Ignored on cloud-sync/network paths only.
  it('ignores a cancelled stat on cloud-sync watch folders', () => {
    for (const syscall of ['stat', 'lstat']) {
      expect(
        shouldIgnoreWatchFolderError(
          String.raw`G:\My Drive\Meeting Media`,
          { code: 'ECANCELED', syscall },
          'win32',
        ),
      ).toBe(true);
    }
    expect(
      shouldIgnoreWatchFolderError(
        'C:/Users/test/cache',
        { code: 'ECANCELED', syscall: 'stat' },
        'win32',
      ),
    ).toBe(false);
    expect(
      shouldIgnoreWatchFolderError(
        String.raw`G:\My Drive\Meeting Media`,
        { code: 'ECANCELED', syscall: 'watch' },
        'win32',
      ),
    ).toBe(false);
  });

  it('ignores transient scandir errors on cloud-sync/network paths', () => {
    expect(
      shouldIgnoreWatchFolderError(
        String.raw`G:\.shortcut-targets-by-id\1AbCdEfGhIjKlMnOpQrStUvWxYz01234\Shared\Meeting Media\2026-07-04`,
        { code: 'UNKNOWN', syscall: 'scandir' },
        'win32',
      ),
    ).toBe(true);
    expect(
      shouldIgnoreWatchFolderError(
        'G:/Meeting Media/2026-07-04',
        { code: 'ENOENT', syscall: 'scandir' },
        'win32',
      ),
    ).toBe(true);
    expect(
      shouldIgnoreWatchFolderError(
        'C:/Users/test/cache',
        { code: 'UNKNOWN', syscall: 'scandir' },
        'win32',
      ),
    ).toBe(false);
    expect(
      shouldIgnoreWatchFolderError(
        'G:/Meeting Media/2026-07-04',
        { code: 'EACCES', syscall: 'scandir' },
        'win32',
      ),
    ).toBe(false);
  });
});

describe('isInaccessiblePathError', () => {
  // Errors from fs calls exposed through contextBridge keep only their
  // message, so the code is read from it.
  it('recognizes a path M³ may not look at, or that cannot lead to a file', () => {
    for (const message of [
      "EPERM: operation not permitted, stat '/Users/me/Documents/a.mp4'",
      "EACCES: permission denied, stat 'C:/media/a.mp4'",
      "ENOTDIR: not a directory, stat 'C:/media/a.mp4/b.mp4'",
      "ENAMETOOLONG: name too long, stat '/a/b'",
      "ELOOP: too many symbolic links encountered, stat '/a/b'",
    ]) {
      expect(isInaccessiblePathError(new Error(message))).toBe(true);
    }
  });

  it('leaves missing files and real failures alone', () => {
    expect(
      isInaccessiblePathError(
        new Error("ENOENT: no such file or directory, stat 'C:/a.mp4'"),
      ),
    ).toBe(false);
    expect(
      isInaccessiblePathError(new Error("EIO: i/o error, stat 'C:/a.mp4'")),
    ).toBe(false);
    expect(isInaccessiblePathError(new Error('something else'))).toBe(false);
  });
});

describe('isDiskFullError', () => {
  it('recognizes a full disk or a used-up quota by its code', () => {
    const diskFull = Object.assign(new Error('no space'), { code: 'ENOSPC' });
    const quotaFull = Object.assign(new Error('quota'), { code: 'EDQUOT' });

    expect(isDiskFullError(diskFull)).toBe(true);
    expect(isDiskFullError(quotaFull)).toBe(true);
  });

  // MMM-V2-3M9: IPC keeps only the message, with the code no longer first.
  it('recognizes one wrapped by an IPC invoke', () => {
    const wrapped = new Error(
      "Error invoking remote method 'unzip': Error: ENOSPC: no space left on device, write",
    );

    expect(isDiskFullError(wrapped)).toBe(true);
  });

  // MMM-V2-3P8: macOS's updater gave only the system's wording, no code.
  it.each([
    'ditto: /Users/<user>/Library/Caches/sircharlo.meeting-media-manager.ShipIt/update.VNHyhxn/Meeting Media Manager.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Resources/am_FEMININE.lproj: No space left on device',
    'write /tmp/update.zip: Disc quota exceeded',
    'write /tmp/update.zip: Disk quota exceeded',
  ])('recognizes the system saying so: %s', (message) => {
    expect(isDiskFullError(new Error(message))).toBe(true);
  });

  it('leaves other errors alone', () => {
    const notFound = Object.assign(new Error('missing'), { code: 'ENOENT' });

    expect(isDiskFullError(notFound)).toBe(false);
    expect(isDiskFullError(new Error('ffmpeg exited with code 1'))).toBe(false);
    expect(isDiskFullError('ENOSPC')).toBe(false);
    expect(isDiskFullError(null)).toBe(false);
  });
});
