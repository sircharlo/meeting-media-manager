import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';

const mkdirMock = vi.fn();
const openMock = vi.fn();
const readdirMock = vi.fn();
const readFileMock = vi.fn();
const rmMock = vi.fn();
const statMock = vi.fn();
const writeFileMock = vi.fn();
const delayMock = vi.fn(() => Promise.resolve());
const captureElectronErrorMock = vi.fn();
const addElectronBreadcrumbMock = vi.fn();
const getSharedDataPathMock = vi.fn();
const setTagMock = vi.fn();
const uuidMock = vi.fn(() => 'test-uuid');
const watchMock = vi.fn();
const sendToWindowMock = vi.fn();
const yauzlOpenMock = vi.fn();
const yauzlFromBufferPromiseMock = vi.fn();
const yauzlFromRandomAccessReaderPromiseMock = vi.fn();
const createReadStreamMock = vi.fn();
const createWriteStreamMock = vi.fn(() => ({ on: vi.fn() }));
const pipelineMock = vi.fn(() => Promise.resolve());

vi.mock('chokidar', () => ({
  watch: watchMock,
}));

vi.mock('electron', () => ({
  app: {
    getPath: vi.fn(),
    once: vi.fn(),
    startAccessingSecurityScopedResource: vi.fn(() => vi.fn()),
  },
  dialog: {
    showOpenDialog: vi.fn(),
  },
}));

vi.mock('fs-extra', () => ({
  ensureDir: vi.fn(),
}));

vi.mock('node:fs', () => ({
  createReadStream: createReadStreamMock,
  createWriteStream: createWriteStreamMock,
}));

vi.mock('node:fs/promises', () => ({
  mkdir: mkdirMock,
  open: openMock,
  readdir: readdirMock,
  readFile: readFileMock,
  rm: rmMock,
  stat: statMock,
  writeFile: writeFileMock,
}));

vi.mock('node:stream/promises', () => ({
  pipeline: pipelineMock,
}));

vi.mock('node:timers/promises', () => ({
  setTimeout: delayMock,
}));

vi.mock('src-electron/main/utils', () => ({
  addElectronBreadcrumb: addElectronBreadcrumbMock,
  captureElectronError: captureElectronErrorMock,
  getSharedDataPath: getSharedDataPathMock,
}));

vi.mock('@sentry/electron/main', () => ({
  setTag: setTagMock,
}));

vi.mock('src-electron/main/window/window-base', () => ({
  sendToWindow: sendToWindowMock,
}));

vi.mock('src-electron/main/window/window-main', () => ({
  mainWindowInfo: {},
}));

vi.mock('src/constants/media', () => ({
  IMG_EXTENSIONS: [],
  JWPUB_EXTENSIONS: [],
  PDF_EXTENSIONS: [],
}));

vi.mock('src/shared/vanilla', () => ({
  log: vi.fn(),
  uuid: uuidMock,
}));

vi.mock('upath', () => {
  const join = vi.fn((...parts: string[]) => parts.join('/'));
  const resolve = vi.fn((value: string) => value);
  const toUnix = vi.fn((value: string) => value.replaceAll('\\', '/'));
  const basename = vi.fn((value: string) => value.split('/').pop() ?? value);
  const dirname = vi.fn();

  return {
    basename,
    default: {
      basename,
      dirname,
      join,
      resolve,
      toUnix,
    },
    dirname,
    join,
    resolve,
    toUnix,
  };
});

vi.mock('yauzl', async () => ({
  default: {
    fromBufferPromise: yauzlFromBufferPromiseMock,
    fromRandomAccessReaderPromise: yauzlFromRandomAccessReaderPromiseMock,
    openPromise: yauzlOpenMock,
  },
  fromBufferPromise: yauzlFromBufferPromiseMock,
  fromRandomAccessReaderPromise: yauzlFromRandomAccessReaderPromiseMock,
  openPromise: yauzlOpenMock,
  // Like the real one, which the in-place reader extends.
  RandomAccessReader: (await import('node:events')).EventEmitter,
}));

const makeDirent = (name: string, isDirectory = false) => ({
  isDirectory: () => isDirectory,
  isFile: () => !isDirectory,
  name,
});

const originalPlatform = Object.getOwnPropertyDescriptor(process, 'platform');

const setPlatform = (value: NodeJS.Platform) => {
  Object.defineProperty(process, 'platform', {
    configurable: true,
    value,
  });
};

describe('isUsablePath', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    mkdirMock.mockResolvedValue(undefined);
    writeFileMock.mockResolvedValue(undefined);
    rmMock.mockResolvedValue(undefined);
    statMock.mockResolvedValue({ size: 1024 });
    delayMock.mockResolvedValue(undefined);
    sendToWindowMock.mockClear();
    setPlatform('linux');
  });

  afterAll(() => {
    if (originalPlatform) {
      Object.defineProperty(process, 'platform', originalPlatform);
    }
  });

  it('returns true when the probe file can be created and cleaned up', async () => {
    const { isUsablePath } = await import('../fs');

    await expect(isUsablePath('/tmp/cache')).resolves.toBe(true);

    expect(mkdirMock).toHaveBeenCalledWith('/tmp/cache/.cache-test-test-uuid', {
      recursive: true,
    });
    expect(writeFileMock).toHaveBeenCalledWith(
      '/tmp/cache/.cache-test-test-uuid/test.txt',
      'ok',
    );
    expect(delayMock).toHaveBeenCalledWith(50);
    expect(rmMock).toHaveBeenNthCalledWith(
      1,
      '/tmp/cache/.cache-test-test-uuid/test.txt',
      {
        force: true,
      },
    );
    expect(rmMock).toHaveBeenNthCalledWith(
      2,
      '/tmp/cache/.cache-test-test-uuid',
      {
        force: true,
        recursive: true,
      },
    );
    expect(addElectronBreadcrumbMock).not.toHaveBeenCalled();
    expect(captureElectronErrorMock).not.toHaveBeenCalled();
  });

  it('retries transient Windows cleanup locks and downgrades them to a warning', async () => {
    setPlatform('win32');
    rmMock.mockImplementation(async (target: string) => {
      if (target.endsWith('test.txt')) {
        const error = new Error('busy');
        (error as Error & { code?: string }).code = 'EBUSY';
        throw error;
      }
    });

    const { isUsablePath } = await import('../fs');

    await expect(isUsablePath('C:/cache')).resolves.toBe(true);

    expect(rmMock).toHaveBeenCalledTimes(6);
    expect(delayMock).toHaveBeenCalledTimes(5);
    expect(addElectronBreadcrumbMock).toHaveBeenCalledWith(
      expect.objectContaining({
        category: 'filesystem',
        level: 'warning',
      }),
    );
    expect(captureElectronErrorMock).not.toHaveBeenCalled();
  });

  it('keeps cleanup best-effort but reports unexpected cleanup failures', async () => {
    rmMock.mockImplementation(async (target: string) => {
      if (target.endsWith('.cache-test-test-uuid')) {
        const error = new Error('io failure');
        (error as Error & { code?: string }).code = 'EIO';
        throw error;
      }
    });

    const { isUsablePath } = await import('../fs');

    await expect(isUsablePath('/tmp/cache')).resolves.toBe(true);

    expect(captureElectronErrorMock).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'io failure' }),
      expect.objectContaining({
        contexts: {
          fn: {
            args: {
              basePath: '/tmp/cache',
              stage: 'directory',
              targetPath: '/tmp/cache/.cache-test-test-uuid',
            },
            name: 'isUsablePath.cleanupProbePath',
          },
        },
      }),
    );
  });

  it('treats transient UNKNOWN mkdir failures on network paths as unusable without reporting', async () => {
    setPlatform('win32');
    const error = new Error('unknown error');
    (error as Error & { code?: string }).code = 'UNKNOWN';
    mkdirMock.mockRejectedValue(error);

    const { isUsablePath } = await import('../fs');

    await expect(isUsablePath(String.raw`\\192.168.4.38\Test`)).resolves.toBe(
      false,
    );
    expect(addElectronBreadcrumbMock).toHaveBeenCalledWith(
      expect.objectContaining({
        category: 'filesystem',
        data: expect.objectContaining({
          code: 'UNKNOWN',
          likelyNetworkPath: true,
          resolvedBase: String.raw`\\192.168.4.38\Test`,
          testDir: String.raw`\\192.168.4.38\Test/.cache-test-test-uuid`,
        }),
        level: 'warning',
        message: '[isUsablePath] Probe failed',
      }),
    );
    expect(captureElectronErrorMock).not.toHaveBeenCalled();
  });

  it('treats ENOENT on likely network paths as unusable without reporting', async () => {
    setPlatform('win32');
    const error = new Error(
      String.raw`ENOENT: no such file or directory, mkdir '\?'`,
    );
    (error as Error & { code?: string }).code = 'ENOENT';
    mkdirMock.mockRejectedValue(error);

    const { isUsablePath } = await import('../fs');

    await expect(isUsablePath('G:/My Drive/Meeting Media')).resolves.toBe(
      false,
    );

    expect(addElectronBreadcrumbMock).toHaveBeenCalledWith(
      expect.objectContaining({
        category: 'filesystem',
        data: expect.objectContaining({
          basePath: 'G:/My Drive/Meeting Media',
          code: 'ENOENT',
          likelyNetworkPath: true,
          resolvedBase: 'G:/My Drive/Meeting Media',
          testDir: 'G:/My Drive/Meeting Media/.cache-test-test-uuid',
        }),
        level: 'warning',
      }),
    );
    expect(captureElectronErrorMock).not.toHaveBeenCalled();
  });

  it('does not attempt a probe when a Windows path resolves to the extended-path marker', async () => {
    setPlatform('win32');

    const { isUsablePath } = await import('../fs');

    await expect(isUsablePath(String.raw`\?`)).resolves.toBe(false);

    expect(mkdirMock).not.toHaveBeenCalled();
    expect(addElectronBreadcrumbMock).toHaveBeenCalledWith(
      expect.objectContaining({
        category: 'filesystem',
        data: expect.objectContaining({
          basePath: String.raw`\?`,
          resolvedBase: String.raw`\?`,
          testDir: String.raw`\?/.cache-test-test-uuid`,
        }),
        level: 'error',
      }),
    );
    expect(captureElectronErrorMock).toHaveBeenCalledWith(
      expect.objectContaining({
        message: 'Invalid Windows path resolved for filesystem probe',
      }),
      expect.anything(),
    );
  });

  it('also catches the extended-path marker with a drive letter or UNC prefix still attached', async () => {
    setPlatform('win32');

    const { isUsablePath } = await import('../fs');

    // A drive letter (or UNC prefix) can survive resolution around this
    // malformed shape - only the exact bare '\?'/'\\?' forms were checked
    // before, missing this variant.
    await expect(isUsablePath(String.raw`C:\?`)).resolves.toBe(false);

    expect(mkdirMock).not.toHaveBeenCalled();
    expect(captureElectronErrorMock).toHaveBeenCalledWith(
      expect.objectContaining({
        message: 'Invalid Windows path resolved for filesystem probe',
      }),
      expect.anything(),
    );
  });

  it('notifies renderer on probe errors when one configured folder is likely network-based', async () => {
    setPlatform('win32');
    const error = new Error('unknown error');
    (error as Error & { code?: string }).code = 'UNKNOWN';
    mkdirMock.mockRejectedValue(error);

    const { isUsablePath, setPathProbeNotificationPaths } =
      await import('../fs');
    setPathProbeNotificationPaths([
      String.raw`\\192.168.4.38\Test`,
      'C:/Users/test/cache',
    ]);

    await expect(isUsablePath('C:/Users/test/cache')).resolves.toBe(false);

    expect(sendToWindowMock).toHaveBeenCalledWith(
      undefined,
      'pathProbeNetworkWarning',
    );
  });

  it('says why a folder is unusable, and checks it again the next time', async () => {
    const error = Object.assign(
      new Error("EACCES: permission denied, mkdir '/tmp/cache/.cache-test'"),
      { code: 'EACCES' },
    );
    mkdirMock.mockRejectedValueOnce(error);

    const { inspectPath } = await import('../fs');

    await expect(inspectPath('/tmp/cache')).resolves.toEqual({
      code: 'EACCES',
      message: "EACCES: permission denied, mkdir '/tmp/cache/.cache-test'",
      stage: 'write',
      usable: false,
    });
    await expect(inspectPath('/tmp/cache')).resolves.toEqual({ usable: true });
  });

  it('reports a folder that keeps failing the same way once, checking it each time', async () => {
    const error = Object.assign(
      new Error("EROFS: read-only file system, mkdir '/media/usb/.cache-test'"),
      { code: 'EROFS' },
    );
    mkdirMock.mockRejectedValue(error);

    const { inspectPath } = await import('../fs');

    for (let attempt = 0; attempt < 3; attempt++) {
      await expect(inspectPath('/media/usb')).resolves.toMatchObject({
        code: 'EROFS',
        usable: false,
      });
    }

    expect(mkdirMock).toHaveBeenCalledTimes(3);
    expect(addElectronBreadcrumbMock).toHaveBeenCalledTimes(3);
    expect(captureElectronErrorMock).toHaveBeenCalledOnce();

    // Another folder, or another failure, is still reported.
    await inspectPath('/media/other');
    mkdirMock.mockRejectedValue(
      Object.assign(new Error('EIO'), { code: 'EIO' }),
    );
    await inspectPath('/media/usb');
    expect(captureElectronErrorMock).toHaveBeenCalledTimes(3);
  });

  it('calls no folder at all unusable', async () => {
    const { inspectPath, isUsablePath } = await import('../fs');

    await expect(inspectPath('')).resolves.toEqual({
      message: 'No folder given',
      usable: false,
    });
    await expect(isUsablePath()).resolves.toBe(false);
    expect(mkdirMock).not.toHaveBeenCalled();
  });

  it('also probes an existing file for real readability on macOS', async () => {
    setPlatform('darwin');
    readdirMock.mockResolvedValue([makeDirent('cached.jwpub')]);
    const readMock = vi.fn().mockResolvedValue(undefined);
    const closeMock = vi.fn().mockResolvedValue(undefined);
    openMock.mockResolvedValue({ close: closeMock, read: readMock });

    const { isUsablePath } = await import('../fs');

    await expect(isUsablePath('/tmp/cache')).resolves.toBe(true);

    expect(openMock).toHaveBeenCalledWith('/tmp/cache/cached.jwpub', 'r');
    expect(readMock).toHaveBeenCalled();
    expect(closeMock).toHaveBeenCalled();
  });

  it("reports a folder unusable when an existing file cannot actually be read on macOS (e.g. a stale TCC grant that a create-and-delete probe can't detect)", async () => {
    setPlatform('darwin');
    readdirMock.mockResolvedValue([makeDirent('cached.jwpub')]);
    const permissionError = new Error('operation not permitted');
    (permissionError as Error & { code?: string }).code = 'EPERM';
    openMock.mockRejectedValue(permissionError);

    const { isUsablePath } = await import('../fs');

    await expect(isUsablePath('/tmp/cache')).resolves.toBe(false);

    expect(addElectronBreadcrumbMock).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ probeStage: 'read-existing' }),
        message: '[isUsablePath] Probe failed',
      }),
    );
    // EPERM/EACCES are expected, handleable outcomes here (the caller
    // re-prompts for folder access) - not unexpected failures to report.
    expect(captureElectronErrorMock).not.toHaveBeenCalled();
  });

  it('skips the existing-file read probe when the folder has no pre-existing files yet', async () => {
    setPlatform('darwin');
    readdirMock.mockResolvedValue([]);

    const { isUsablePath } = await import('../fs');

    await expect(isUsablePath('/tmp/cache')).resolves.toBe(true);

    expect(openMock).not.toHaveBeenCalled();
  });

  // MMM-V2-3N4: the probe picked a hidden config temp file that a writer
  // renamed away moments later, so a perfectly usable folder failed the
  // read-existing step with ENOENT. Neither hidden/temp files nor a file
  // vanishing mid-probe should count against the folder.
  it('skips hidden and temporary files when choosing an existing file to read on macOS', async () => {
    setPlatform('darwin');
    readdirMock.mockResolvedValue([
      makeDirent('.sircharlo.meeting-media-manager.7O1lG8'),
      makeDirent('staged.json.tmp'),
      makeDirent('cached.jwpub'),
    ]);
    openMock.mockResolvedValue({ close: vi.fn(), read: vi.fn() });

    const { isUsablePath } = await import('../fs');

    await expect(isUsablePath('/tmp/cache')).resolves.toBe(true);

    expect(openMock).toHaveBeenCalledWith('/tmp/cache/cached.jwpub', 'r');
  });

  it('does not fail the macOS probe when the file it picked vanishes before the read', async () => {
    setPlatform('darwin');
    readdirMock.mockResolvedValue([makeDirent('cached.jwpub')]);
    const vanished = new Error(
      "ENOENT: no such file or directory, open '/tmp/cache/cached.jwpub'",
    );
    (vanished as Error & { code?: string }).code = 'ENOENT';
    openMock.mockRejectedValue(vanished);

    const { isUsablePath } = await import('../fs');

    await expect(isUsablePath('/tmp/cache')).resolves.toBe(true);

    expect(addElectronBreadcrumbMock).not.toHaveBeenCalledWith(
      expect.objectContaining({ message: '[isUsablePath] Probe failed' }),
    );
    expect(captureElectronErrorMock).not.toHaveBeenCalled();
  });
});

describe('getAppDataPath', () => {
  beforeEach(async () => {
    vi.resetModules();
    vi.clearAllMocks();
    const { app } = await import('electron');
    vi.mocked(app.getPath).mockReturnValue('/user-data');
    mkdirMock.mockResolvedValue(undefined);
    writeFileMock.mockResolvedValue(undefined);
    rmMock.mockResolvedValue(undefined);
    getSharedDataPathMock.mockResolvedValue('/shared-data');
    setPlatform('linux');
  });

  afterAll(() => {
    if (originalPlatform) {
      Object.defineProperty(process, 'platform', originalPlatform);
    }
  });

  it('falls back when shared subfolders cannot create nested download directories', async () => {
    const error = new Error('nested directory unavailable');
    (error as Error & { code?: string }).code = 'ENOENT';
    mkdirMock.mockImplementation(async (target: string) => {
      if (target === '/shared-data/Publications/.health-check-test-uuid') {
        throw error;
      }
    });

    const { getAppDataPath } = await import('../fs');

    await expect(getAppDataPath()).resolves.toBe('/user-data');

    expect(mkdirMock).toHaveBeenCalledWith(
      '/shared-data/Publications/.health-check-test-uuid',
      { recursive: true },
    );
    expect(captureElectronErrorMock).toHaveBeenCalledWith(
      error,
      expect.objectContaining({
        contexts: {
          fn: {
            name: 'getAppDataPath.probeSharedSubfolders',
            sharedPath: '/shared-data',
          },
        },
        tags: {
          path_mode: 'shared',
          path_probe_result: 'failed',
        },
      }),
    );
    expect(setTagMock).toHaveBeenCalledWith('path_mode', 'user');
    expect(setTagMock).toHaveBeenCalledWith('path_probe_result', 'failed');
  });
});

describe('macOS folder permissions', () => {
  beforeEach(async () => {
    vi.resetModules();
    vi.clearAllMocks();
    const { app } = await import('electron');
    const { mainWindowInfo } =
      await import('src-electron/main/window/window-main');
    vi.mocked(app.getPath).mockReturnValue('/user-data');
    (
      mainWindowInfo as typeof mainWindowInfo & {
        mainWindow: Electron.BrowserWindow;
      }
    ).mainWindow = {} as Electron.BrowserWindow;
    readFileMock.mockRejectedValue(new Error('no stored bookmarks'));
    mkdirMock.mockResolvedValue(undefined);
    writeFileMock.mockResolvedValue(undefined);
    rmMock.mockResolvedValue(undefined);
    readdirMock.mockResolvedValue([]);
    setPlatform('darwin');
  });

  afterAll(() => {
    if (originalPlatform) {
      Object.defineProperty(process, 'platform', originalPlatform);
    }
  });

  it('stores security scoped bookmarks returned by the folder dialog', async () => {
    const { dialog } = await import('electron');
    vi.mocked(dialog.showOpenDialog).mockResolvedValue({
      bookmarks: ['bookmark-data'],
      canceled: false,
      filePaths: ['/Users/test/Documents'],
    });

    const { openFolderDialog } = await import('../fs');

    await expect(openFolderDialog()).resolves.toMatchObject({
      canceled: false,
      filePaths: ['/Users/test/Documents'],
    });

    expect(dialog.showOpenDialog).toHaveBeenCalledWith(
      expect.objectContaining({}),
      expect.objectContaining({
        properties: ['openDirectory'],
        securityScopedBookmarks: true,
      }),
    );
    expect(writeFileMock).toHaveBeenCalledWith(
      '/user-data/security-scoped-bookmarks.json',
      JSON.stringify({ '/Users/test/Documents': 'bookmark-data' }, null, 2),
      'utf8',
    );
  });

  it('opens a folder picker when a macOS permission probe fails', async () => {
    const { dialog } = await import('electron');
    const permissionError = new Error('operation not permitted');
    (permissionError as Error & { code?: string }).code = 'EPERM';
    mkdirMock
      .mockRejectedValueOnce(permissionError)
      .mockResolvedValue(undefined);
    vi.mocked(dialog.showOpenDialog).mockResolvedValue({
      canceled: false,
      filePaths: ['/Users/test/Documents/Meeting Media'],
    });

    const { ensureMacosFolderPermission } = await import('../fs');

    await expect(
      ensureMacosFolderPermission('/Users/test/Documents/Meeting Media'),
    ).resolves.toEqual({
      path: '/Users/test/Documents/Meeting Media',
      selectedPath: '/Users/test/Documents/Meeting Media',
      status: 'granted',
    });

    expect(dialog.showOpenDialog).toHaveBeenCalledWith(
      expect.objectContaining({}),
      expect.objectContaining({
        defaultPath: '/Users/test/Documents/Meeting Media',
        properties: ['openDirectory'],
        securityScopedBookmarks: true,
      }),
    );
  });

  it('gives a caller that arrives while the stored bookmarks are still loading the stored bookmark too', async () => {
    const { app } = await import('electron');
    const bookmarksRead = Promise.withResolvers<string>();
    readFileMock.mockReturnValueOnce(bookmarksRead.promise);

    const { startSecurityScopedAccess } = await import('../fs');

    const first = startSecurityScopedAccess('/Users/test/Stored/a.mp4');
    const second = startSecurityScopedAccess('/Users/test/Stored/b.mp4');
    bookmarksRead.resolve(
      JSON.stringify({ '/Users/test/Stored': 'stored-bookmark' }),
    );

    await expect(Promise.all([first, second])).resolves.toEqual([true, true]);
    expect(readFileMock).toHaveBeenCalledTimes(1);
    expect(app.startAccessingSecurityScopedResource).toHaveBeenCalledTimes(1);
    expect(app.startAccessingSecurityScopedResource).toHaveBeenCalledWith(
      'stored-bookmark',
    );
  });

  it('keeps the stored bookmarks when a new one is saved while they are still loading', async () => {
    const { dialog } = await import('electron');
    const bookmarksRead = Promise.withResolvers<string>();
    readFileMock.mockReturnValueOnce(bookmarksRead.promise);
    vi.mocked(dialog.showOpenDialog).mockResolvedValue({
      bookmarks: ['new-bookmark'],
      canceled: false,
      filePaths: ['/Users/test/New'],
    });

    const { openFolderDialog, startSecurityScopedAccess } =
      await import('../fs');

    const access = startSecurityScopedAccess('/Users/test/Stored/a.mp4');
    const picked = openFolderDialog();
    // Let the folder dialog reach the bookmark store while the stored
    // bookmarks file read is still pending.
    await new Promise((resolve) => {
      setImmediate(resolve);
    });
    bookmarksRead.resolve(
      JSON.stringify({ '/Users/test/Stored': 'stored-bookmark' }),
    );
    await Promise.all([access, picked]);

    expect(writeFileMock).toHaveBeenCalledTimes(1);
    const [file, contents] = writeFileMock.mock.calls[0] as [string, string];
    expect(file).toBe('/user-data/security-scoped-bookmarks.json');
    expect(JSON.parse(contents)).toEqual({
      '/Users/test/New': 'new-bookmark',
      '/Users/test/Stored': 'stored-bookmark',
    });
  });

  it('can probe macOS folder permissions without opening the picker', async () => {
    const { dialog } = await import('electron');
    const permissionError = new Error('operation not permitted');
    (permissionError as Error & { code?: string }).code = 'EPERM';
    mkdirMock.mockRejectedValue(permissionError);

    const { ensureMacosFolderPermission } = await import('../fs');

    await expect(
      ensureMacosFolderPermission('/Users/test/Documents/Meeting Media', false),
    ).resolves.toEqual({
      path: '/Users/test/Documents/Meeting Media',
      status: 'failed',
    });

    expect(dialog.showOpenDialog).not.toHaveBeenCalled();
  });
});

describe('getZipEntries', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    statMock.mockResolvedValue({ size: 1024 });
  });

  it('does not report missing zip files as Electron errors', async () => {
    const error = new Error('missing zip');
    (error as Error & { code?: string }).code = 'ENOENT';
    statMock.mockRejectedValue(error);

    const { getZipEntries } = await import('../fs');

    await expect(getZipEntries('/tmp/missing.jwpub')).rejects.toMatchObject({
      code: 'ENOENT',
    });

    expect(yauzlOpenMock).not.toHaveBeenCalled();
    expect(addElectronBreadcrumbMock).toHaveBeenCalledWith(
      expect.objectContaining({
        category: 'zip',
        data: expect.objectContaining({
          errorCode: 'ENOENT',
          zipPath: '/tmp/missing.jwpub',
        }),
        level: 'info',
        message: 'Zip file unavailable before listing entries',
      }),
    );
    expect(captureElectronErrorMock).not.toHaveBeenCalled();
  });

  it('reports unexpected stat errors before opening zip files', async () => {
    const error = new Error('permission denied');
    (error as Error & { code?: string }).code = 'EACCES';
    statMock.mockRejectedValue(error);

    const { getZipEntries } = await import('../fs');

    await expect(getZipEntries('/tmp/locked.jwpub')).rejects.toMatchObject({
      code: 'EACCES',
    });

    expect(yauzlOpenMock).not.toHaveBeenCalled();
    expect(captureElectronErrorMock).toHaveBeenCalledWith(
      error,
      expect.objectContaining({
        contexts: expect.objectContaining({
          fn: {
            args: { zipPath: '/tmp/locked.jwpub' },
            name: 'getZipEntries stat',
          },
        }),
      }),
    );
  });

  it('adds diagnostics but does not report zip files deleted after stat', async () => {
    const error = new Error('missing after stat');
    (error as Error & { code?: string }).code = 'ENOENT';
    yauzlOpenMock.mockRejectedValue(error);

    const { getZipEntries } = await import('../fs');

    await expect(getZipEntries('/tmp/raced.jwpub')).rejects.toMatchObject({
      code: 'ENOENT',
    });

    expect(yauzlOpenMock).toHaveBeenCalledWith('/tmp/raced.jwpub');
    expect(addElectronBreadcrumbMock).toHaveBeenCalledWith(
      expect.objectContaining({
        category: 'zip',
        data: expect.objectContaining({
          errorCode: 'ENOENT',
          fileSize: 1024,
          zipPath: '/tmp/raced.jwpub',
        }),
        level: 'info',
        message: 'Error opening zip entries',
      }),
    );
    expect(captureElectronErrorMock).not.toHaveBeenCalled();
  });

  it('adds entry samples and contents size to zip entry diagnostics', async () => {
    const entries = [
      { compressedSize: 50, fileName: 'contents', uncompressedSize: 100 },
      { compressedSize: 25, fileName: 'manifest.json', uncompressedSize: 75 },
    ];
    const zipfile = {
      close: vi.fn(),
      eachEntry: async function* () {
        yield* entries;
      },
    };
    yauzlOpenMock.mockResolvedValue(zipfile);

    const { getZipEntries } = await import('../fs');

    await expect(getZipEntries('/tmp/parent.jwpub')).resolves.toEqual({
      contents: 100,
      'manifest.json': 75,
    });
    expect(addElectronBreadcrumbMock).toHaveBeenCalledWith(
      expect.objectContaining({
        category: 'zip',
        data: expect.objectContaining({
          contentsSize: 100,
          entryCount: 2,
          entryNamesSample: ['contents', 'manifest.json'],
          fileSize: 1024,
          totalUncompressedSize: 175,
          zipPath: '/tmp/parent.jwpub',
        }),
        message: 'Finished reading zip entries',
      }),
    );
  });

  it('retries timed out cloud zip reads before reporting an error', async () => {
    const timeoutError = new Error('ETIMEDOUT: connection timed out, read');
    (timeoutError as Error & { code?: string }).code = 'ETIMEDOUT';
    const zipfileMock = {
      close: vi.fn(),
      eachEntry: async function* () {
        yield* [];
      },
    };

    yauzlOpenMock
      .mockRejectedValueOnce(timeoutError)
      .mockResolvedValueOnce(zipfileMock);

    const { getZipEntries } = await import('../fs');

    await expect(
      getZipEntries(
        '/Users/test/Library/Mobile Documents/com~apple~CloudDocs/Downloads/publication.jwpub',
      ),
    ).resolves.toEqual({});

    expect(yauzlOpenMock).toHaveBeenCalledTimes(2);
    expect(delayMock).toHaveBeenCalledWith(1000);
    expect(addElectronBreadcrumbMock).toHaveBeenCalledWith(
      expect.objectContaining({
        category: 'zip',
        data: expect.objectContaining({
          cloudProvider: 'iCloud',
          errorCode: 'ETIMEDOUT',
          isCloudStoragePath: true,
          retrying: true,
        }),
        message: 'Error opening zip entries',
      }),
    );
    expect(captureElectronErrorMock).not.toHaveBeenCalled();
  });

  it('retries truncated zip reads before reporting an error', async () => {
    const truncatedError = new Error(
      'End of central directory record signature not found. Either not a zip file, or file is truncated.',
    );
    const zipfileMock = {
      close: vi.fn(),
      eachEntry: async function* () {
        yield* [];
      },
    };

    yauzlOpenMock
      .mockRejectedValueOnce(truncatedError)
      .mockResolvedValueOnce(zipfileMock);

    const { getZipEntries } = await import('../fs');

    await expect(getZipEntries('/tmp/raced.jwpub')).resolves.toEqual({});

    expect(yauzlOpenMock).toHaveBeenCalledTimes(2);
    expect(delayMock).toHaveBeenCalledWith(1000);
    expect(addElectronBreadcrumbMock).toHaveBeenCalledWith(
      expect.objectContaining({
        category: 'zip',
        data: expect.objectContaining({
          errorCode: undefined,
          retrying: true,
          zipPath: '/tmp/raced.jwpub',
        }),
        message: 'Error opening zip entries',
      }),
    );
    expect(captureElectronErrorMock).not.toHaveBeenCalled();
  });

  it('retries zip files that disappear before opening during unzip', async () => {
    const error = new Error('missing during unzip');
    (error as Error & { code?: string }).code = 'ENOENT';
    const zipfile = {
      close: vi.fn(),
      eachEntry: async function* () {
        yield* [];
      },
    };

    yauzlOpenMock.mockRejectedValueOnce(error).mockResolvedValueOnce(zipfile);

    const { unzipFile } = await import('../fs');

    await expect(unzipFile('/tmp/raced.jwpub', '/tmp/out')).resolves.toEqual(
      [],
    );

    expect(yauzlOpenMock).toHaveBeenCalledTimes(2);
    expect(delayMock).toHaveBeenCalledWith(1000);
    expect(addElectronBreadcrumbMock).toHaveBeenCalledWith(
      expect.objectContaining({
        category: 'unzip',
        data: expect.objectContaining({
          errorCode: 'ENOENT',
          input: '/tmp/raced.jwpub',
          retrying: true,
        }),
        level: 'info',
        message: 'Error opening zipfile',
      }),
    );
    expect(captureElectronErrorMock).not.toHaveBeenCalled();
  });

  // MMM-V2-3KB..3KF: opening a jwpub a fraction of a second after its
  // download finished failed with EPERM (post-download AV/quarantine scan),
  // while the same file read fine a moment later.
  it('retries a zip that is briefly locked right after download', async () => {
    const error = new Error(
      "EPERM: operation not permitted, open 'E:/M3/Publications/w_E_202507.jwpub'",
    );
    (error as Error & { code?: string }).code = 'EPERM';
    const zipfile = {
      close: vi.fn(),
      eachEntry: async function* () {
        yield* [];
      },
    };

    yauzlOpenMock.mockRejectedValueOnce(error).mockResolvedValueOnce(zipfile);

    const { unzipFile } = await import('../fs');

    await expect(unzipFile('/tmp/locked.jwpub', '/tmp/out')).resolves.toEqual(
      [],
    );

    expect(yauzlOpenMock).toHaveBeenCalledTimes(2);
    expect(delayMock).toHaveBeenCalledWith(1000);
    expect(captureElectronErrorMock).not.toHaveBeenCalled();
  });

  it('reads entries from a JWPUB that was already extracted into a directory', async () => {
    statMock.mockImplementation(async (path: string) => {
      if (path === '/tmp/parent-dir.jwpub') {
        return { isDirectory: () => true, size: 0 };
      }
      if (path === '/tmp/parent-dir.jwpub/manifest.json') {
        return { isDirectory: () => false, size: 75 };
      }
      if (path === '/tmp/parent-dir.jwpub/contents') {
        return { isDirectory: () => false, size: 100 };
      }
      throw new Error(`unexpected stat: ${path}`);
    });
    readdirMock.mockResolvedValue([
      makeDirent('manifest.json'),
      makeDirent('contents'),
    ]);

    const { getZipEntries } = await import('../fs');

    await expect(getZipEntries('/tmp/parent-dir.jwpub')).resolves.toEqual({
      contents: 100,
      'manifest.json': 75,
    });

    expect(yauzlOpenMock).not.toHaveBeenCalled();
    expect(addElectronBreadcrumbMock).toHaveBeenCalledWith(
      expect.objectContaining({
        category: 'zip',
        data: expect.objectContaining({
          isDirectorySource: true,
          zipPath: '/tmp/parent-dir.jwpub',
        }),
        message: 'Finished reading zip entries',
      }),
    );
  });

  it('copies files straight from an already-extracted JWPUB directory instead of unzipping', async () => {
    statMock.mockImplementation(async (path: string) => {
      if (path === '/tmp/parent-dir.jwpub') {
        return { isDirectory: () => true, size: 0 };
      }
      if (path === '/tmp/parent-dir.jwpub/contents') {
        return { isDirectory: () => false, size: 4 };
      }
      throw new Error(`unexpected stat: ${path}`);
    });
    readdirMock.mockResolvedValue([makeDirent('contents')]);
    createReadStreamMock.mockReturnValue({ readStream: true });
    createWriteStreamMock.mockReturnValue({ on: vi.fn() });
    pipelineMock.mockResolvedValue(undefined);

    const { unzipFile } = await import('../fs');

    await expect(
      unzipFile('/tmp/parent-dir.jwpub', '/tmp/out', {
        includes: ['contents'],
      }),
    ).resolves.toEqual([{ path: 'contents' }]);

    expect(yauzlOpenMock).not.toHaveBeenCalled();
    expect(createReadStreamMock).toHaveBeenCalledWith(
      '/tmp/parent-dir.jwpub/contents',
    );
    expect(pipelineMock).toHaveBeenCalled();
    expect(addElectronBreadcrumbMock).toHaveBeenCalledWith(
      expect.objectContaining({
        category: 'unzip',
        data: expect.objectContaining({ isDirectorySource: true }),
        message: 'Starting unzip',
      }),
    );
  });
});

describe('extractNestedZipEntry', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it('reads the outer entry directly off disk when the JWPUB is a directory', async () => {
    statMock.mockImplementation(async (path: string) => {
      if (path === '/tmp/parent-dir.jwpub') {
        return { isDirectory: () => true, size: 0 };
      }
      if (path === '/tmp/parent-dir.jwpub/contents') {
        return { isDirectory: () => false, size: 4 };
      }
      throw new Error(`unexpected stat: ${path}`);
    });
    readdirMock.mockResolvedValue([makeDirent('contents')]);
    readFileMock.mockResolvedValue(Buffer.from('data'));

    const innerEntry = {
      compressedSize: 4,
      fileName: 'pub.db',
      uncompressedSize: 4,
    };
    const innerZipfile = {
      close: vi.fn(),
      eachEntry: async function* () {
        yield innerEntry;
      },
      openReadStreamPromise: vi.fn(async () => ({ on: vi.fn() })),
    };
    yauzlFromBufferPromiseMock.mockResolvedValue(innerZipfile);
    createWriteStreamMock.mockReturnValue({ on: vi.fn() });
    pipelineMock.mockResolvedValue(undefined);

    const { extractNestedZipEntry } = await import('../fs');

    await expect(
      extractNestedZipEntry('/tmp/parent-dir.jwpub', 'contents', '/tmp/out', {
        innerEntryNameSuffix: '.db',
      }),
    ).resolves.toEqual({ path: '/tmp/out/pub.db' });

    expect(yauzlOpenMock).not.toHaveBeenCalled();
    expect(readFileMock).toHaveBeenCalledWith('/tmp/parent-dir.jwpub/contents');
    expect(yauzlFromBufferPromiseMock).toHaveBeenCalledWith(
      Buffer.from('data'),
    );
  });

  it('reads a zip stored uncompressed in another one in place, under the usual unzip limits', async () => {
    // JW Library's msixbundle stores each msix uncompressed (MMM-V2-3MN): its
    // database is read without writing the 128 MB msix out, or loading it.
    const bundle = '/tmp/jwlb_E/JWLibrary.msixbundle';
    statMock.mockResolvedValue({ isDirectory: () => false, size: 1000 });
    const msixEntry = {
      compressedSize: 500,
      compressionMethod: 0,
      fileName: 'JWLibrary_x64.msix',
      isEncrypted: () => false,
      uncompressedSize: 500,
    };
    const readLocalFileHeaderPromise = vi.fn(async () => ({
      fileDataStart: 120,
    }));
    yauzlOpenMock.mockResolvedValue({
      close: vi.fn(),
      eachEntry: async function* () {
        yield { ...msixEntry, compressionMethod: 8, fileName: 'other.msix' };
        yield msixEntry;
      },
      readLocalFileHeaderPromise,
    });
    const innerEntries = [
      // Over the in-memory limits on its own, like the msix's 120 MB+ dll.
      {
        compressedSize: 100e6,
        fileName: 'JWLibrary.dll',
        uncompressedSize: 260e6,
      },
      { compressedSize: 1, fileName: 'Assets/cache.db', uncompressedSize: 1 },
      { compressedSize: 1, fileName: 'Data/mepsunit.db', uncompressedSize: 1 },
    ];
    const innerZipfile = {
      close: vi.fn(),
      eachEntry: async function* () {
        yield* innerEntries;
      },
      openReadStreamPromise: vi.fn(async () => ({ on: vi.fn() })),
    };
    yauzlFromRandomAccessReaderPromiseMock.mockResolvedValue(innerZipfile);
    pipelineMock.mockResolvedValue(undefined);

    const { extractNestedZipEntry } = await import('../fs');

    await expect(
      extractNestedZipEntry(bundle, 'JWLibrary_x64.msix', '/tmp/out', {
        innerEntryNamePrefix: 'Data/',
        innerEntryNameSuffix: '.db',
      }),
    ).resolves.toEqual({ path: '/tmp/out/Data/mepsunit.db' });

    expect(readLocalFileHeaderPromise).toHaveBeenCalledWith(msixEntry, {
      minimal: true,
    });
    expect(yauzlFromBufferPromiseMock).not.toHaveBeenCalled();
    expect(innerZipfile.openReadStreamPromise).toHaveBeenCalledTimes(1);
    expect(innerZipfile.openReadStreamPromise).toHaveBeenCalledWith(
      innerEntries[2],
    );

    // The reader handed to yauzl reads the msix's own bytes in the bundle.
    const [reader, size] = yauzlFromRandomAccessReaderPromiseMock.mock
      .calls[0] as [
      { _readStreamForRange: (s: number, e: number) => unknown },
      number,
    ];
    expect(size).toBe(500);
    reader._readStreamForRange(0, 22);
    expect(createReadStreamMock).toHaveBeenCalledWith(bundle, {
      end: 141,
      start: 120,
    });
  });
});

describe('watchFolder', () => {
  const webDavPath = String.raw`\\server@SSL@2078\DavWWWRoot\Media`;

  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  const mockWatcherRegistration = () => {
    const handlers = new Map<string, (...args: unknown[]) => void>();
    const watcherMock = {
      close: vi.fn(),
      closed: false,
      on: vi.fn((event: string, cb: (...args: unknown[]) => void) => {
        handlers.set(event, cb);
        return watcherMock;
      }),
    };
    watchMock.mockImplementation(() => watcherMock);
    return handlers;
  };

  it('uses polling for network folders to avoid unstable fs.watch behavior', async () => {
    mockWatcherRegistration();
    const { watchFolder } = await import('../fs');

    watchFolder(webDavPath);

    expect(watchMock).toHaveBeenCalledWith(
      webDavPath,
      expect.objectContaining({
        backend: 'polling',
        pollingInterval: 1000,
      }),
    );
  });

  it('lets chokidar pick the native backend for local folders', async () => {
    mockWatcherRegistration();
    const { watchFolder } = await import('../fs');

    watchFolder('/tmp/media');

    expect(watchMock).toHaveBeenCalledWith(
      '/tmp/media',
      expect.objectContaining({ backend: 'auto' }),
    );
  });

  it('ignores known network watch/stat errors instead of reporting them to Sentry', async () => {
    const handlers = mockWatcherRegistration();
    const { watchFolder } = await import('../fs');
    watchFolder(webDavPath);

    handlers.get('error')?.({ code: 'EISDIR', syscall: 'watch' });
    handlers.get('error')?.({ code: 'UNKNOWN', syscall: 'stat' });

    expect(captureElectronErrorMock).not.toHaveBeenCalled();
  });

  it('only watches dated folders that can still show up in the media calendar', async () => {
    mockWatcherRegistration();
    const { watchFolder } = await import('../fs');
    watchFolder('/tmp/media');

    const { ignored } = watchMock.mock.calls[0]?.[1] as {
      ignored: (fp: string, stats?: { isDirectory: () => boolean }) => boolean;
    };
    const folderStats = { isDirectory: () => true };
    const datedFolder = (daysFromToday: number) => {
      const date = new Date();
      date.setDate(date.getDate() + daysFromToday);
      const pad = (n: number) => String(n).padStart(2, '0');
      return `/tmp/media/${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
    };

    expect(ignored('/tmp/media', folderStats)).toBe(false);
    expect(ignored(datedFolder(-30), folderStats)).toBe(true);
    expect(ignored(datedFolder(-6), folderStats)).toBe(false);
    expect(ignored(datedFolder(7), folderStats)).toBe(false);
    expect(ignored(`${datedFolder(-30)} Sunday`, folderStats)).toBe(true);
    expect(ignored(`${datedFolder(7)} Sunday`, folderStats)).toBe(false);
    expect(ignored(`${datedFolder(7)}1`, folderStats)).toBe(true);
    expect(ignored('/tmp/media/Not a date', folderStats)).toBe(true);
  });

  it('reports a change in a folder named with its weekday under its date alone', async () => {
    const handlers = mockWatcherRegistration();
    const { watchFolder } = await import('../fs');
    watchFolder('/tmp/media');

    handlers.get('all')?.('addDir', '/tmp/media/2026-12-27 Sunday', {
      isDirectory: () => true,
    });

    // Sent to the main window, whatever it is in this test
    expect(sendToWindowMock.mock.lastCall?.slice(1)).toEqual([
      'watchFolderUpdate',
      {
        changedPath: '/tmp/media/2026-12-27 Sunday',
        day: '2026-12-27',
        event: 'addDir',
      },
    ]);
  });

  it('treats folders from before the last 7 days as long past', async () => {
    const { isLongPastDayFolder } = await import('../fs');
    const now = new Date(2026, 9, 12, 15, 30);

    expect(isLongPastDayFolder('2026-10-04', now)).toBe(true);
    expect(isLongPastDayFolder('2026-10-05', now)).toBe(false);
    expect(isLongPastDayFolder('2026-10-12', now)).toBe(false);
    expect(isLongPastDayFolder('2026-12-01', now)).toBe(false);
    expect(isLongPastDayFolder('2026-10-04 Sunday', now)).toBe(true);
    expect(isLongPastDayFolder('2026-10-05 Monday', now)).toBe(false);
  });

  it('still reports unexpected watch errors', async () => {
    const handlers = mockWatcherRegistration();
    const { watchFolder } = await import('../fs');
    watchFolder('/tmp/media');

    handlers.get('error')?.({ code: 'EACCES', syscall: 'watch' });

    expect(captureElectronErrorMock).toHaveBeenCalledWith(
      expect.objectContaining({ code: 'EACCES', syscall: 'watch' }),
      expect.objectContaining({
        contexts: {
          fn: { folderPath: '/tmp/media', name: 'watchFolder.error' },
        },
      }),
    );
  });
});
