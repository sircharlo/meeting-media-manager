import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

// How the app reacts to its own child processes crashing (electron-main.ts's
// 'child-process-gone' / 'render-process-gone' handling): everything the
// entry module touches is faked, and the test fires those app events.

interface FakeWindow {
  isDestroyed: () => boolean;
  webContents: { send: ReturnType<typeof vi.fn> };
}

type Handler = (...args: unknown[]) => void;

const mocks = vi.hoisted(() => ({
  app: {
    commandLine: {
      appendSwitch: vi.fn(),
      getSwitchValue: vi.fn(() => ''),
      hasSwitch: vi.fn(() => false),
    },
    disableHardwareAcceleration: vi.fn(),
    exit: vi.fn(),
    focus: vi.fn(),
    getGPUFeatureStatus: vi.fn(() => ({})),
    getGPUInfo: vi.fn(async () => ({})),
    getPath: vi.fn(() => '/user-data'),
    isHardwareAccelerationEnabled: vi.fn(() => true),
    isReady: vi.fn(() => false),
    on: vi.fn(),
    once: vi.fn(),
    quit: vi.fn(),
    relaunch: vi.fn(),
    requestSingleInstanceLock: vi.fn(() => true),
    setAppUserModelId: vi.fn(),
    setPath: vi.fn(),
    // Never ready: no window is created.
    whenReady: vi.fn(
      () =>
        new Promise<void>(() => {
          // Never settles.
        }),
    ),
  },
  captureElectronError: vi.fn(),
  captureException: vi.fn(),
  clearInheritedElevationBypass: vi.fn(),
  handleElevationRequired: vi.fn(() => false),
  handlers: new Map<string, Handler>(),
  // The hw-accel-disabled.json file.
  hwAccelFile: { value: null as unknown },
  ipcHandle: vi.fn(),
  log: vi.fn(),
  onceHandlers: new Map<string, Handler>(),
  platform: { value: 'darwin' as NodeJS.Platform },
  startupCrashCount: { value: 0 },
  window: { mainWindow: null as FakeWindow | null },
  writeJsonResilientSync: vi.fn(),
}));

vi.mock('@sentry/electron/main', () => ({
  captureException: mocks.captureException,
  init: vi.fn(),
  withStaticSpan: vi.fn((callback: unknown) => callback),
}));

vi.mock('electron', () => ({
  app: mocks.app,
  ipcMain: { handle: mocks.ipcHandle },
  Menu: { buildFromTemplate: vi.fn(), setApplicationMenu: vi.fn() },
  powerMonitor: { on: vi.fn() },
  protocol: { registerSchemesAsPrivileged: vi.fn() },
  screen: { getAllDisplays: vi.fn(() => []) },
  shell: { openExternal: vi.fn() },
}));

vi.mock('src-electron/constants', () => ({
  APP_ID: 'test.app',
  APP_STORE: null,
  IS_DEMO_MODE: true,
  IS_DEV: false,
  IS_TEST: false,
  // Read when the module loads (SOFTWARE_UI_SWITCHES): set it before loadMain.
  get PLATFORM() {
    return mocks.platform.value;
  },
  PRODUCT_NAME: 'Test',
  SENTRY_DSN: undefined,
  SENTRY_ENVIRONMENT: 'test',
}));

vi.mock('src-electron/main/crash-loop', () => ({
  markCleanExit: vi.fn(),
  recordStartupCrashCount: vi.fn(() => mocks.startupCrashCount.value),
}));
vi.mock('src-electron/main/debug-package', () => ({
  stripDebugPackageEvent: vi.fn((event: unknown) => event),
}));
vi.mock('src-electron/main/dev-menu', () => ({ createDevMenu: vi.fn() }));
vi.mock('src-electron/main/downloads', () => ({
  cancelAllDownloads: vi.fn(),
  resumeAllDownloads: vi.fn(),
}));
vi.mock('src-electron/main/elevation-required', () => ({
  clearInheritedElevationBypass: mocks.clearInheritedElevationBypass,
  handleElevationRequired: mocks.handleElevationRequired,
}));
vi.mock('src-electron/main/ffmpeg', () => ({
  cleanupFfmpegConversions: vi.fn(),
}));
vi.mock('src-electron/main/heic', () => ({ cleanupHeicWorker: vi.fn() }));
vi.mock('src-electron/main/resilient-storage', () => ({
  pruneStaleFallbackEntries: vi.fn(),
  pruneStaleTempFiles: vi.fn(),
  readJsonResilient: vi.fn(async () => []),
  readJsonResilientSync: vi.fn(() => mocks.hwAccelFile.value),
  writeJsonResilient: vi.fn(async () => undefined),
  writeJsonResilientSync: mocks.writeJsonResilientSync,
}));
vi.mock('src-electron/main/screen', () => ({ initScreenListeners: vi.fn() }));
vi.mock('src-electron/main/session-log', () => ({
  flushSessionLogSync: vi.fn(),
  startSessionLog: vi.fn(),
}));
vi.mock('src-electron/main/session', () => ({
  initSessionListeners: vi.fn(),
  setAppQuitting: vi.fn(),
  setShouldQuit: vi.fn(),
}));
vi.mock('src-electron/main/updater', () => ({
  initUpdater: vi.fn(),
  isUpdateInstallInProgress: vi.fn(() => false),
}));
vi.mock('src-electron/main/utils', () => ({
  captureElectronError: mocks.captureElectronError,
  isIgnoredUnhandledNetworkEvent: vi.fn(() => false),
  isSelf: vi.fn(() => true),
}));
vi.mock('src-electron/main/window/window-base', () => ({
  sendToWindow: vi.fn(),
}));
vi.mock('src-electron/main/window/window-main', () => ({
  authorizedClose: { authorized: false },
  createMainWindow: vi.fn(),
  focusMainWindow: vi.fn(() => true),
  mainWindowInfo: mocks.window,
}));
vi.mock('src-electron/main/ipc', () => ({}));
vi.mock('src-electron/main/security', () => ({}));
vi.mock('src/shared/anonymize', () => ({
  anonymizeBreadcrumbs: vi.fn((event: unknown) => event),
  anonymizeSpan: vi.fn((span: unknown) => span),
}));
vi.mock('src/shared/vanilla', () => ({
  log: mocks.log,
  scrubUserPathsDeep: vi.fn((value: unknown) => value),
}));
vi.mock('#q-app/electron/main', () => ({ registerQuasarRuntime: vi.fn() }));

const flush = async () => {
  for (let i = 0; i < 10; i++) {
    await new Promise<void>((resolve) => {
      setImmediate(resolve);
    });
  }
};

/** Imports electron-main.ts fresh, without it hooking the test's own process. */
const loadMain = async () => {
  const processHooks = new Set(['uncaughtException', 'unhandledRejection']);
  const originalOn = process.on.bind(process);
  const processOn = vi
    .spyOn(process, 'on')
    .mockImplementation((event, listener) =>
      processHooks.has(event as string)
        ? process
        : originalOn(event as 'exit', listener),
    );
  const stdoutOn = vi
    .spyOn(process.stdout, 'on')
    .mockReturnValue(process.stdout);
  const stderrOn = vi
    .spyOn(process.stderr, 'on')
    .mockReturnValue(process.stderr);
  try {
    await import('../electron-main');
  } finally {
    processOn.mockRestore();
    stdoutOn.mockRestore();
    stderrOn.mockRestore();
  }
};

const childProcessGone = (type: string, reason: string) => {
  const details = { exitCode: 1, reason, type };
  mocks.handlers.get('child-process-gone')?.({}, details);
  return details;
};

const rendererGone = (reason: string) => {
  mocks.handlers.get('render-process-gone')?.({}, {}, { exitCode: 1, reason });
};

const loggedMessages = () => mocks.log.mock.calls.map(([message]) => message);

/** The Chromium switches the launch appended. */
const appendedSwitches = () =>
  mocks.app.commandLine.appendSwitch.mock.calls.map(([name]) => name);

/** The per-session crash counts logged, e.g. "GPU crash count this session: 1". */
const crashCountsLogged = () =>
  loggedMessages().filter(
    (message) =>
      typeof message === 'string' &&
      /^(GPU crash count this session|Video Capture crash count):/.test(
        message,
      ),
  );

const graphicsFallbackForCrash = (forced: string) =>
  expect(mocks.writeJsonResilientSync).toHaveBeenCalledWith(
    '/user-data',
    'hw-accel-disabled.json',
    { disabled: false, forced, mode: 'full', temporary: true },
  );

const ipcHandler = (channel: string) =>
  mocks.ipcHandle.mock.calls.find(([name]) => name === channel)?.[1] as
    ((event: unknown, ...args: unknown[]) => unknown) | undefined;

describe('electron-main process crash handling', () => {
  const originalGetSystemVersion = (
    process as { getSystemVersion?: () => string }
  ).getSystemVersion;

  beforeAll(() => {
    // Electron-only, read by the GPU diagnostics snapshot.
    Object.defineProperty(process, 'getSystemVersion', {
      configurable: true,
      value: () => 'test',
      writable: true,
    });
  });

  afterAll(() => {
    Object.defineProperty(process, 'getSystemVersion', {
      configurable: true,
      value: originalGetSystemVersion,
      writable: true,
    });
  });

  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    mocks.handlers.clear();
    mocks.onceHandlers.clear();
    mocks.app.on.mockImplementation((event: string, handler: Handler) => {
      mocks.handlers.set(event, handler);
    });
    mocks.app.once.mockImplementation((event: string, handler: Handler) => {
      mocks.onceHandlers.set(event, handler);
    });
    mocks.app.getGPUFeatureStatus.mockImplementation(() => ({}));
    mocks.handleElevationRequired.mockReturnValue(false);
    mocks.hwAccelFile.value = null;
    mocks.platform.value = 'darwin';
    mocks.startupCrashCount.value = 0;
    mocks.writeJsonResilientSync.mockImplementation(
      (_dir: string, _file: string, data: unknown) => {
        mocks.hwAccelFile.value = data;
      },
    );
    mocks.window.mainWindow = {
      isDestroyed: () => false,
      webContents: { send: vi.fn() },
    };
  });

  it.each(['crashed', 'oom', 'abnormal-exit', 'launch-failed'])(
    'steps graphics down for the next run after a GPU crash (%s), and reports it',
    async (reason) => {
      await loadMain();

      childProcessGone('GPU', reason);

      graphicsFallbackForCrash('software-ui');
      expect(mocks.window.mainWindow?.webContents.send).toHaveBeenCalledWith(
        'gpu-crash-detected',
      );
      expect(mocks.log).toHaveBeenCalledWith(
        `Detected GPU crash (${reason}). Switching graphics to software-ui for next run.`,
        'electron',
        'log',
      );
      expect(mocks.log).toHaveBeenCalledWith(
        'GPU crash count this session: 1',
        'electron',
        'log',
      );
      await vi.waitFor(() => {
        expect(mocks.captureException).toHaveBeenCalledWith(
          expect.objectContaining({
            message: `GPU process crashed: ${reason}`,
          }),
          expect.objectContaining({
            tags: expect.objectContaining({
              graphicsMode: 'full',
              reason,
              type: 'GPU',
            }),
          }),
        );
      });
      expect(mocks.app.relaunch).not.toHaveBeenCalled();
      expect(mocks.app.exit).not.toHaveBeenCalled();
    },
  );

  it('escalates the fallback and relaunches on the second GPU crash in a session', async () => {
    await loadMain();

    childProcessGone('GPU', 'crashed');
    expect(mocks.app.relaunch).not.toHaveBeenCalled();

    childProcessGone('GPU', 'crashed');
    expect(mocks.log).toHaveBeenCalledWith(
      'Repeated GPU crashes this session. Relaunching with all software graphics.',
      'electron',
      'warn',
    );
    expect(mocks.app.relaunch).toHaveBeenCalledTimes(1);
    expect(mocks.app.exit).toHaveBeenCalledWith(0);
    // The first crash asked for software UI; the second steps down to all
    // software.
    expect(mocks.writeJsonResilientSync).toHaveBeenCalledTimes(2);
    expect(mocks.writeJsonResilientSync).toHaveBeenLastCalledWith(
      '/user-data',
      'hw-accel-disabled.json',
      {
        disabled: false,
        forced: 'all-software',
        mode: 'full',
        temporary: true,
      },
    );

    childProcessGone('GPU', 'crashed');
    expect(mocks.log).toHaveBeenCalledWith(
      'GPU crash count this session: 3',
      'electron',
      'log',
    );
    expect(mocks.app.relaunch).toHaveBeenCalledTimes(1);
    expect(mocks.app.exit).toHaveBeenCalledTimes(1);
    await vi.waitFor(() => {
      expect(mocks.captureException).toHaveBeenCalledTimes(3);
    });
  });

  it('leaves the graphics mode alone when it is already all software', async () => {
    mocks.hwAccelFile.value = { disabled: true, temporary: false };
    await loadMain();

    childProcessGone('GPU', 'crashed');

    expect(mocks.writeJsonResilientSync).not.toHaveBeenCalled();
    expect(loggedMessages()).not.toContainEqual(
      expect.stringContaining('Disabling hardware acceleration'),
    );
    expect(mocks.log).toHaveBeenCalledWith(
      'GPU crash count this session: 1',
      'electron',
      'log',
    );
    await vi.waitFor(() => {
      expect(mocks.captureException).toHaveBeenCalledTimes(1);
    });
  });

  // MMM-V2-3Q9: a GPU process that couldn't start at all made M³ relaunch
  // itself over and over, each launch running all software like the last.
  it.each([
    ['chosen in the settings', { disabled: true, mode: 'all-software' }],
    [
      'forced by the previous launch',
      { forced: 'all-software', mode: 'full', temporary: true },
    ],
  ])(
    'does not relaunch when already running all software (%s)',
    async (_, file) => {
      mocks.hwAccelFile.value = file;
      await loadMain();

      for (let i = 0; i < 6; i++) childProcessGone('GPU', 'launch-failed');

      expect(mocks.log).toHaveBeenCalledWith(
        'GPU crash count this session: 6',
        'electron',
        'log',
      );
      expect(mocks.app.relaunch).not.toHaveBeenCalled();
      expect(mocks.app.exit).not.toHaveBeenCalled();
    },
  );

  it('does not take a process Windows wanted to elevate for a graphics problem', async () => {
    mocks.handleElevationRequired.mockReturnValue(true);
    await loadMain();
    expect(mocks.clearInheritedElevationBypass).toHaveBeenCalledOnce();

    const details = childProcessGone('GPU', 'launch-failed');
    childProcessGone('GPU', 'launch-failed');
    await flush();

    expect(mocks.handleElevationRequired).toHaveBeenCalledWith(details);
    expect(mocks.writeJsonResilientSync).not.toHaveBeenCalled();
    expect(mocks.captureException).not.toHaveBeenCalled();
    expect(mocks.app.relaunch).not.toHaveBeenCalled();
    expect(crashCountsLogged()).toEqual([]);
  });

  it.each(['killed', 'clean-exit'])(
    'ignores a GPU process that ended normally (%s)',
    async (reason) => {
      await loadMain();

      childProcessGone('GPU', reason);
      childProcessGone('GPU', reason);
      await flush();

      expect(mocks.writeJsonResilientSync).not.toHaveBeenCalled();
      expect(mocks.captureException).not.toHaveBeenCalled();
      expect(mocks.app.relaunch).not.toHaveBeenCalled();
      expect(crashCountsLogged()).toEqual([]);
    },
  );

  it('treats a crashed renderer like a GPU crash, without counting it towards a relaunch', async () => {
    await loadMain();

    rendererGone('crashed');
    graphicsFallbackForCrash('software-ui');
    expect(mocks.log).toHaveBeenCalledWith(
      'Detected Renderer crash (crashed). Switching graphics to software-ui for next run.',
      'electron',
      'log',
    );

    rendererGone('crashed');
    await vi.waitFor(() => {
      expect(mocks.captureException).toHaveBeenCalledTimes(2);
    });
    expect(mocks.captureException).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'Renderer process crashed: crashed' }),
      expect.objectContaining({
        tags: expect.objectContaining({
          graphicsMode: 'full',
          reason: 'crashed',
          type: 'Renderer',
        }),
      }),
    );
    expect(mocks.app.relaunch).not.toHaveBeenCalled();
    expect(crashCountsLogged()).toEqual([]);
  });

  it.each(['oom', 'killed', 'clean-exit', 'abnormal-exit'])(
    'ignores a renderer that went away without crashing (%s)',
    async (reason) => {
      await loadMain();

      rendererGone(reason);
      await flush();

      expect(mocks.writeJsonResilientSync).not.toHaveBeenCalled();
      expect(mocks.captureException).not.toHaveBeenCalled();
    },
  );

  it('reports Video Capture crashes from the second one on, and tells the main window', async () => {
    await loadMain();

    childProcessGone('Video Capture', 'crashed');
    expect(mocks.log).toHaveBeenCalledWith(
      'Video Capture crash count: 1',
      'electron',
      'log',
    );
    expect(mocks.captureElectronError).not.toHaveBeenCalled();
    expect(mocks.window.mainWindow?.webContents.send).not.toHaveBeenCalled();

    const details = childProcessGone('Video Capture', 'crashed');
    expect(mocks.log).toHaveBeenCalledWith(
      'Video Capture crash count: 2',
      'electron',
      'log',
    );
    expect(mocks.captureElectronError).toHaveBeenCalledWith(
      new Error('Video Capture process crashed multiple times.'),
      {
        contexts: {
          fn: { crashCount: 2, details, name: 'handleProcessCrash' },
        },
      },
    );
    expect(mocks.window.mainWindow?.webContents.send).toHaveBeenCalledWith(
      'video-capture-crash-detected',
    );

    childProcessGone('Video Capture', 'crashed');
    expect(mocks.captureElectronError).toHaveBeenCalledTimes(2);
    expect(mocks.captureElectronError).toHaveBeenLastCalledWith(
      expect.any(Error),
      expect.objectContaining({
        contexts: { fn: expect.objectContaining({ crashCount: 3 }) },
      }),
    );
    expect(mocks.window.mainWindow?.webContents.send).toHaveBeenCalledTimes(2);

    // Not a GPU problem.
    await flush();
    expect(mocks.writeJsonResilientSync).not.toHaveBeenCalled();
    expect(mocks.captureException).not.toHaveBeenCalled();
  });

  it('still reports repeated Video Capture crashes without a main window to tell', async () => {
    const destroyedWindow: FakeWindow = {
      isDestroyed: () => true,
      webContents: { send: vi.fn() },
    };
    mocks.window.mainWindow = destroyedWindow;
    await loadMain();

    childProcessGone('Video Capture', 'crashed');
    childProcessGone('Video Capture', 'crashed');
    mocks.window.mainWindow = null;
    childProcessGone('Video Capture', 'crashed');

    expect(mocks.captureElectronError).toHaveBeenCalledTimes(2);
    expect(destroyedWindow.webContents.send).not.toHaveBeenCalled();
  });

  it('ignores Video Capture exits that are not crashes, and other kinds of processes', async () => {
    await loadMain();

    for (let i = 0; i < 2; i++) {
      childProcessGone('Video Capture', 'killed');
      childProcessGone('Utility', 'crashed');
      childProcessGone('Pepper Plugin', 'oom');
    }
    await flush();

    expect(mocks.captureElectronError).not.toHaveBeenCalled();
    expect(mocks.captureException).not.toHaveBeenCalled();
    expect(mocks.writeJsonResilientSync).not.toHaveBeenCalled();
    expect(mocks.window.mainWindow?.webContents.send).not.toHaveBeenCalled();
    expect(crashCountsLogged()).toEqual([]);
  });

  it('applies the stored software UI mode at startup', async () => {
    mocks.hwAccelFile.value = {
      disabled: false,
      mode: 'software-ui',
      temporary: false,
    };
    await loadMain();

    expect(mocks.app.disableHardwareAcceleration).not.toHaveBeenCalled();
    for (const graphicsSwitch of [
      'disable-accelerated-2d-canvas',
      'disable-gpu-rasterization',
      'disable-oop-rasterization',
    ]) {
      expect(mocks.app.commandLine.appendSwitch).toHaveBeenCalledWith(
        graphicsSwitch,
      );
    }
  });

  it.each([
    ['win32', true],
    ['darwin', false],
    ['linux', false],
  ] as const)(
    'presents without DirectComposition in software UI on %s: %s',
    async (platform, expected) => {
      mocks.platform.value = platform;
      mocks.hwAccelFile.value = { disabled: false, mode: 'software-ui' };
      await loadMain();

      expect(appendedSwitches().includes('disable-direct-composition')).toBe(
        expected,
      );
    },
  );

  it.each([
    { disabled: false, mode: 'full' },
    { disabled: true, mode: 'all-software' },
    { disabled: false, forced: 'all-software', mode: 'software-ui' },
  ])(
    'keeps DirectComposition on Windows outside software UI (%o)',
    async (file) => {
      mocks.platform.value = 'win32';
      mocks.hwAccelFile.value = file;
      await loadMain();

      expect(appendedSwitches()).not.toContain('disable-direct-composition');
    },
  );

  it('logs the GPU feature status only once the GPU process has reported', async () => {
    mocks.hwAccelFile.value = { disabled: false, mode: 'software-ui' };
    // What Electron 45 reports before the GPU process's first update, even
    // with full acceleration: it must not trigger the video-decode warning.
    mocks.app.getGPUFeatureStatus.mockImplementation(() => ({
      video_decode: 'disabled_software',
    }));
    await loadMain();

    const featureStatusLogs = () =>
      loggedMessages().filter(
        (message) =>
          typeof message === 'string' &&
          /^(GPU feature status|Video decode is not hardware accelerated)/.test(
            message,
          ),
      );
    expect(featureStatusLogs()).toEqual([]);

    mocks.app.getGPUFeatureStatus.mockImplementation(() => ({
      video_decode: 'enabled',
    }));
    mocks.onceHandlers.get('gpu-info-update')?.();

    expect(featureStatusLogs()).toEqual([
      'GPU feature status: {"video_decode":"enabled"}',
    ]);
  });

  it('warns when video decode really is in software in software UI mode', async () => {
    mocks.hwAccelFile.value = { disabled: false, mode: 'software-ui' };
    await loadMain();

    mocks.app.getGPUFeatureStatus.mockImplementation(() => ({
      video_decode: 'disabled_software',
    }));
    mocks.onceHandlers.get('gpu-info-update')?.();

    expect(mocks.log).toHaveBeenCalledWith(
      'Video decode is not hardware accelerated in software UI mode: disabled_software',
      'electron',
      'warn',
    );
  });

  it('maps a legacy disabled file to all software, and reports it to the migration', async () => {
    mocks.hwAccelFile.value = { disabled: true, temporary: false };
    await loadMain();

    expect(mocks.app.disableHardwareAcceleration).toHaveBeenCalledTimes(1);
    expect(
      ipcHandler('get-graphics-status')?.({
        senderFrame: { url: 'app://test' },
      }),
    ).toMatchObject({ legacyAccelerationDisabled: true });
  });

  it.each([
    // The old one-launch crash fallback: not the user's choice.
    { disabled: true, temporary: true },
    { disabled: false, temporary: false },
    // Written by this build.
    { disabled: true, mode: 'all-software', temporary: false },
    null,
  ])('does not report a legacy acceleration choice for %o', async (file) => {
    mocks.hwAccelFile.value = file;
    await loadMain();

    expect(
      ipcHandler('get-graphics-status')?.({
        senderFrame: { url: 'app://test' },
      }),
    ).toMatchObject({ legacyAccelerationDisabled: false });
  });

  it('applies a crash-forced mode for one launch, then restores the requested mode', async () => {
    mocks.hwAccelFile.value = {
      forced: 'all-software',
      mode: 'software-ui',
      temporary: true,
    };
    await loadMain();

    expect(mocks.app.disableHardwareAcceleration).toHaveBeenCalledTimes(1);
    expect(mocks.writeJsonResilientSync).toHaveBeenCalledWith(
      '/user-data',
      'hw-accel-disabled.json',
      { disabled: false, mode: 'software-ui', temporary: false },
    );
  });

  it('keeps all software after a crash during a forced all-software launch', async () => {
    mocks.hwAccelFile.value = {
      forced: 'all-software',
      mode: 'full',
      temporary: true,
    };
    await loadMain();
    mocks.writeJsonResilientSync.mockClear();

    childProcessGone('GPU', 'crashed');

    // The requested mode is "full", but the launch that crashed was the
    // safest one, so the next launch must not go back up to "full".
    expect(mocks.writeJsonResilientSync).toHaveBeenCalledWith(
      '/user-data',
      'hw-accel-disabled.json',
      {
        disabled: false,
        forced: 'all-software',
        mode: 'full',
        temporary: true,
      },
    );
  });

  it('forces all software for a launch after a crash loop', async () => {
    mocks.startupCrashCount.value = 3;
    mocks.hwAccelFile.value = { mode: 'software-ui' };
    await loadMain();

    expect(mocks.app.disableHardwareAcceleration).toHaveBeenCalledTimes(1);
    expect(mocks.writeJsonResilientSync).toHaveBeenCalledWith(
      '/user-data',
      'hw-accel-disabled.json',
      { disabled: false, mode: 'software-ui', temporary: false },
    );
  });

  it('rejects an invalid graphics mode from the renderer', async () => {
    await loadMain();

    ipcHandler('set-graphics-mode')?.(
      { senderFrame: { url: 'app://test' } },
      'bogus',
    );

    expect(mocks.writeJsonResilientSync).not.toHaveBeenCalled();
  });

  it('stores a valid graphics mode and reports it as the next launch', async () => {
    await loadMain();

    ipcHandler('set-graphics-mode')?.(
      { senderFrame: { url: 'app://test' } },
      'software-ui',
    );

    expect(mocks.writeJsonResilientSync).toHaveBeenCalledWith(
      '/user-data',
      'hw-accel-disabled.json',
      { disabled: false, mode: 'software-ui', temporary: false },
    );
    expect(
      ipcHandler('get-graphics-status')?.({
        senderFrame: { url: 'app://test' },
      }),
    ).toMatchObject({
      applied: 'full',
      nextLaunch: 'software-ui',
      requested: 'software-ui',
    });
  });
});
