import type { GraphicsMode, GraphicsStatus } from 'src/types/settings';

import {
  captureException,
  init as initSentry,
  withStaticSpan,
} from '@sentry/electron/main';
import { bugs, homepage, name, repository, version } from 'app/package.json';
import {
  app,
  ipcMain,
  Menu,
  type MenuItem,
  type MenuItemConstructorOptions,
  powerMonitor,
  protocol,
  screen,
  shell,
} from 'electron';
import {
  APP_ID,
  APP_STORE,
  IS_DEV,
  IS_TEST,
  PLATFORM,
  SENTRY_DSN,
  SENTRY_ENVIRONMENT,
} from 'src-electron/constants';
import { configureAppDataPaths } from 'src-electron/main/app-data-paths';
import {
  markCleanExit,
  recordStartupCrashCount,
} from 'src-electron/main/crash-loop';
import { stripDebugPackageEvent } from 'src-electron/main/debug-package';
import { createDevMenu } from 'src-electron/main/dev-menu';
import {
  cancelAllDownloads,
  resumeAllDownloads,
} from 'src-electron/main/downloads';
import {
  clearInheritedElevationBypass,
  handleElevationRequired,
} from 'src-electron/main/elevation-required';
import { cleanupFfmpegConversions } from 'src-electron/main/ffmpeg';
import { cleanupHeicWorker } from 'src-electron/main/heic';
import {
  pruneStaleFallbackEntries,
  pruneStaleTempFiles,
  readJsonResilient,
  readJsonResilientSync,
  writeJsonResilient,
  writeJsonResilientSync,
} from 'src-electron/main/resilient-storage';
import { initScreenListeners } from 'src-electron/main/screen';
import { getSentryTags } from 'src-electron/main/sentry-tags';
import {
  initSessionListeners,
  setAppQuitting,
  setShouldQuit,
} from 'src-electron/main/session';
import {
  flushSessionLogSync,
  startSessionLog,
} from 'src-electron/main/session-log';
import {
  initUpdater,
  isUpdateInstallInProgress,
} from 'src-electron/main/updater';
import {
  captureElectronError,
  isIgnoredUnhandledNetworkEvent,
  isSelf,
} from 'src-electron/main/utils';
import { sendToWindow } from 'src-electron/main/window/window-base';
import {
  authorizedClose,
  createMainWindow,
  focusMainWindow,
  mainWindowInfo,
} from 'src-electron/main/window/window-main';
import 'src-electron/main/ipc';
import 'src-electron/main/security';
import { GRAPHICS_MODES } from 'src/constants/graphics';
import { anonymizeBreadcrumbs, anonymizeSpan } from 'src/shared/anonymize';
import { log, scrubUserPathsDeep } from 'src/shared/vanilla';
import { join } from 'upath';

import { registerQuasarRuntime } from '#q-app/electron/main';

const GPU_DIAGNOSTICS_FILE = 'gpu-diagnostics.json';
const HW_ACCEL_FILE = 'hw-accel-disabled.json';

// What this launch runs, what the user asked for, and what the next launch
// will run. Kept in memory so the renderer can show the difference without
// reading the file, and so the crash handler does not need to parse it again.
let appliedGraphicsMode: GraphicsMode = 'full';
let requestedGraphicsMode: GraphicsMode = 'full';
let nextLaunchGraphicsMode: GraphicsMode = 'full';
let forcedThisLaunch = false;
// This launch started from a file an older build wrote with acceleration
// turned off by the user (see readStoredGraphicsMode).
let legacyAccelerationDisabled = false;

// Keep the interface (canvas, raster) on the CPU while the display compositor
// and hardware video decoding stay on the GPU.
//
// On Windows, also present each window without DirectComposition: Chromium
// then hands Windows one composed picture per window, so none of M³'s
// content - its videos in particular - goes on the display's hardware overlay
// planes, which some older drivers mishandle under load (the taskbar and
// window frames vanishing and the desktop glitching during a Zoom meeting with
// many participants, on an Intel UHD 630 with a 2021 driver). Only Windows
// reads this switch.
const SOFTWARE_UI_SWITCHES = [
  'disable-accelerated-2d-canvas',
  'disable-gpu-rasterization',
  'disable-oop-rasterization',
  ...(PLATFORM === 'win32' ? ['disable-direct-composition'] : []),
];

const isGraphicsMode = (value: unknown): value is GraphicsMode =>
  GRAPHICS_MODES.includes(value as GraphicsMode);

protocol.registerSchemesAsPrivileged([
  {
    privileges: {
      allowServiceWorkers: true,
      corsEnabled: true,
      secure: true,
      standard: true,
      supportFetchAPI: true,
    },
    scheme: 'app',
  },
]);

function findLogFatalMessage(contexts: Record<string, unknown> | undefined) {
  if (!contexts) return undefined;

  for (const context of Object.values(contexts)) {
    if (!context || typeof context !== 'object') continue;

    const direct = (context as Record<string, unknown>).LOG_FATAL;
    if (typeof direct === 'string') return direct;

    // Electron/Crashpad nests custom annotations one level deeper on some platforms.
    const crashpad = (context as Record<string, unknown>).crashpad;
    if (crashpad && typeof crashpad === 'object') {
      const nested = (crashpad as Record<string, unknown>).LOG_FATAL;
      if (typeof nested === 'string') return nested;
    }
  }

  return undefined;
}

if (SENTRY_DSN) {
  const sentryRelease = `${name}@${version}`;

  log('Sentry initialized (main process)', 'sentry', 'debug', {
    dsn: SENTRY_DSN,
    environment: SENTRY_ENVIRONMENT,
    release: sentryRelease,
  });

  initSentry({
    beforeSend(event) {
      if (isIgnoredUnhandledNetworkEvent(event)) return null;

      try {
        const logFatal = findLogFatalMessage(event.contexts);
        if (
          typeof logFatal === 'string' &&
          logFatal.includes("GPU process isn't usable")
        ) {
          event.contexts = {
            ...event.contexts,
            gpuDiagnostic: getGpuDiagnosticSnapshot('sentry-before-send'),
          };
          event.tags = { ...event.tags, gpuFatal: 'unusable-gpu-process' };
        }
      } catch (err) {
        log(err, 'electron', 'error');
      }

      const scrubbedEvent = anonymizeBreadcrumbs(
        scrubUserPathsDeep(stripDebugPackageEvent(event)),
      );
      log('Sentry event sending (main process)', 'sentry', 'debug', {
        dsn: SENTRY_DSN,
        event: scrubbedEvent,
      });
      return scrubbedEvent;
    },
    // Timings (requests, startup) never go through beforeSend.
    beforeSendSpan: withStaticSpan((span) => anonymizeSpan(span)),
    // @sentry/electron v8 replaced sendDefaultPii with dataCollection, whose
    // defaults now have Sentry record the user's IP address on events,
    // sessions and native crash reports, and the requests' cookies and
    // bodies (M³'s downloads, the timer remote's web server). Keep the v7
    // behavior of collecting none of these, like the renderer
    // (src/boot/sentry.ts). See the privacy policy (docs/src/en/privacy.md).
    dataCollection: { cookies: false, httpBodies: [], userInfo: false },
    dsn: SENTRY_DSN,
    environment: SENTRY_ENVIRONMENT,
    // How M³ was installed, and whether it runs under emulation on an ARM
    // computer. The renderer gets the same tags (src/boot/sentry.ts).
    initialScope: { tags: getSentryTags() },
    release: sentryRelease,
    // v8 streams spans by default, which turns every main-process request
    // (each media download, update check, etc.) into its own root span sent
    // to Sentry. Keep the v7 transaction-based model, where requests only
    // produce spans inside an active transaction.
    traceLifecycle: 'static',
    tracesSampleRate: 1,
  });
} else {
  log(
    'Sentry DSN is undefined, Sentry will not be initialized in main process',
    'sentry',
    'debug',
    { SENTRY_DSN },
  );
}

// Without these, an unguarded async error anywhere in the main process (e.g.
// a fire-and-forget IPC listener throwing after an await, or a dynamic
// import() failing) is invisible to Sentry and can terminate the whole app
// via Node's default unhandled-rejection/uncaught-exception behavior. Capture
// and continue instead, mirroring the process.stdout/stderr error handling
// below.
process.on('unhandledRejection', (reason) => {
  captureElectronError(reason, {
    contexts: { fn: { name: 'process.on(unhandledRejection)' } },
  });
});

process.on('uncaughtException', (error) => {
  captureElectronError(error, {
    contexts: { fn: { name: 'process.on(uncaughtException)' } },
  });
});

const gotTheLock = app.requestSingleInstanceLock();

async function captureGpuCrash(
  type: string,
  details: Electron.Details | Electron.RenderProcessGoneDetails,
) {
  const snapshot = getGpuDiagnosticSnapshot(`${type} process gone`, details);
  await writeGpuDiagnosticSnapshot(snapshot);

  const basicGpuInfo = await getBasicGpuInfo();

  captureException(new Error(`${type} process crashed: ${details.reason}`), {
    contexts: {
      gpuDiagnostic: snapshot,
    },
    extra: { ...details, gpuInfo: basicGpuInfo },
    tags: {
      graphicsMode: appliedGraphicsMode,
      reason: details.reason,
      type,
    },
  });
}

function configureChromiumGpuDiagnostics() {
  if (!isTruthyEnvironmentValue(process.env.M3_ENABLE_GPU_DIAGNOSTICS)) return;

  const logFile = join(app.getPath('userData'), 'chromium-gpu.log');
  app.commandLine.appendSwitch('enable-logging', 'file');
  app.commandLine.appendSwitch('log-file', logFile);
  app.commandLine.appendSwitch('log-level', '0');
  app.commandLine.appendSwitch(
    'vmodule',
    'gpu*=2,viz*=2,gl*=2,ui/gl*=2,media/gpu*=2',
  );
  log(`Chromium GPU diagnostics enabled at ${logFile}`, 'electron', 'log');

  if (isTruthyEnvironmentValue(process.env.M3_DISABLE_GPU_SANDBOX)) {
    app.commandLine.appendSwitch('disable-gpu-sandbox');
    log('GPU sandbox disabled by diagnostics environment', 'electron', 'log');
  }

  if (isTruthyEnvironmentValue(process.env.M3_IN_PROCESS_GPU)) {
    app.commandLine.appendSwitch('in-process-gpu');
    log('In-process GPU enabled by diagnostics environment', 'electron', 'log');
  }
}

function createApplicationMenu() {
  const appMenu: MenuItem | MenuItemConstructorOptions = { role: 'appMenu' };
  const template: (MenuItem | MenuItemConstructorOptions)[] = [
    ...(PLATFORM === 'darwin' ? [appMenu] : []),
    { role: 'fileMenu' },
    { role: 'editMenu' },
    // Dev-only: a Demo menu for runtime demo mode + manual-testing toggles.
    // Never included in packaged/prod builds (IS_DEV is a compile-time flag
    // that is false for every `quasar build`).
    ...(IS_DEV && !IS_TEST ? [createDevMenu()] : []),
    {
      label: 'View',
      submenu: [
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    { role: 'windowMenu' },
    {
      role: 'help',
      submenu: [
        {
          click: () => {
            openExternalAndCaptureErrors(repository.url.replace('.git', ''));
          },
          label: 'Learn More',
        },
        {
          click: () => {
            openExternalAndCaptureErrors(homepage);
          },
          label: 'Documentation',
        },
        {
          click: () => {
            openExternalAndCaptureErrors(
              repository.url.replace('.git', '/discussions'),
            );
          },
          label: 'Community Discussions',
        },
        {
          click: () => {
            openExternalAndCaptureErrors(bugs);
          },
          label: 'Search Issues',
        },
      ],
    },
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

async function getBasicGpuInfo() {
  try {
    return await app.getGPUInfo('basic');
  } catch (error) {
    return { error: getErrorMessage(error) };
  }
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}

function getGpuDiagnosticSnapshot(reason: string, details?: unknown) {
  return {
    app: {
      hardwareAccelerationEnabled: getHardwareAccelerationEnabled(),
      isReady: app.isReady(),
      name,
      version,
    },
    details,
    environment: {
      desktopSession: process.env.DESKTOP_SESSION,
      display: process.env.DISPLAY,
      nodeEnvironment: process.env.NODE_ENV,
      originalXdgCurrentDesktop: process.env.ORIGINAL_XDG_CURRENT_DESKTOP,
      waylandDisplay: process.env.WAYLAND_DISPLAY,
      xdgCurrentDesktop: process.env.XDG_CURRENT_DESKTOP,
      xdgSessionType: process.env.XDG_SESSION_TYPE,
    },
    gpuFeatureStatus: getGpuFeatureStatus(),
    graphicsMode: {
      applied: appliedGraphicsMode,
      forcedThisLaunch,
      nextLaunch: nextLaunchGraphicsMode,
      requested: requestedGraphicsMode,
    },
    platform: {
      arch: process.arch,
      platform: process.platform,
      release: process.getSystemVersion(),
      versions: process.versions,
    },
    reason,
    screens: getScreenDiagnostics(),
    switches: {
      disableDirectComposition: app.commandLine.hasSwitch(
        'disable-direct-composition',
      ),
      disableGpu: app.commandLine.hasSwitch('disable-gpu'),
      disableGpuSandbox: app.commandLine.hasSwitch('disable-gpu-sandbox'),
      disableSoftwareRasterizer: app.commandLine.hasSwitch(
        'disable-software-rasterizer',
      ),
      enableLogging: app.commandLine.hasSwitch('enable-logging'),
      gtkVersion: app.commandLine.getSwitchValue('gtk-version'),
      inProcessGpu: app.commandLine.hasSwitch('in-process-gpu'),
      logFile: app.commandLine.getSwitchValue('log-file'),
      logLevel: app.commandLine.getSwitchValue('log-level'),
      ozonePlatform: app.commandLine.getSwitchValue('ozone-platform'),
      useGl: app.commandLine.getSwitchValue('use-gl'),
      vmodule: app.commandLine.getSwitchValue('vmodule'),
    },
    time: new Date().toISOString(),
  };
}

function getGpuFeatureStatus() {
  try {
    return app.getGPUFeatureStatus();
  } catch (error) {
    return { error: getErrorMessage(error) };
  }
}

function getHardwareAccelerationEnabled() {
  try {
    return app.isHardwareAccelerationEnabled();
  } catch {
    return null;
  }
}

function getScreenDiagnostics() {
  try {
    if (!app.isReady()) return [];

    return screen.getAllDisplays().map((display) => ({
      bounds: display.bounds,
      id: display.id,
      internal: display.internal,
      label: display.label,
      scaleFactor: display.scaleFactor,
      size: display.size,
      workArea: display.workArea,
    }));
  } catch (error) {
    return [{ error: getErrorMessage(error) }];
  }
}

function isTruthyEnvironmentValue(value: string | undefined) {
  return value === '1' || value?.toLowerCase() === 'true';
}

function logGpuFeatureStatus() {
  try {
    const featureStatus = getGpuFeatureStatus();
    log(
      `GPU feature status: ${JSON.stringify(featureStatus)}`,
      'electron',
      'log',
    );

    const videoDecode =
      'error' in featureStatus ? undefined : featureStatus.video_decode;
    if (
      appliedGraphicsMode === 'software-ui' &&
      videoDecode &&
      !videoDecode.startsWith('enabled')
    ) {
      log(
        `Video decode is not hardware accelerated in software UI mode: ${videoDecode}`,
        'electron',
        'warn',
      );
    }
  } catch (error) {
    captureElectronError(error, {
      contexts: { fn: { name: 'logGpuFeatureStatus' } },
    });
  }
}

async function readGpuDiagnosticSnapshots() {
  try {
    const data = await readJsonResilient(
      app.getPath('userData'),
      GPU_DIAGNOSTICS_FILE,
    );
    return Array.isArray(data) ? data : [];
  } catch (error) {
    log('Failed to read GPU diagnostics:', 'electron', 'warn', error);
    return [];
  }
}

async function writeGpuDiagnosticSnapshot(
  snapshot: ReturnType<typeof getGpuDiagnosticSnapshot>,
) {
  try {
    const existing = await readGpuDiagnosticSnapshots();
    await writeJsonResilient(app.getPath('userData'), GPU_DIAGNOSTICS_FILE, [
      ...existing.slice(-19),
      snapshot,
    ]);
  } catch (error) {
    log('Failed to write GPU diagnostics:', 'electron', 'warn', error);
  }
}

if (gotTheLock) {
  configureAppDataPaths();
  // First, so that the log has everything this launch does.
  startSessionLog();
  clearInheritedElevationBypass();

  // Check for crash loop on startup (see crash-loop.ts for why this is
  // gated on the previous session's clean-exit flag rather than just
  // incrementing on every launch)
  const crashCount = recordStartupCrashCount();
  log(`Startup crash count: ${crashCount}`, 'electron', 'log');

  const storedGraphicsMode = readStoredGraphicsMode();
  requestedGraphicsMode = storedGraphicsMode.requested;
  legacyAccelerationDisabled = storedGraphicsMode.legacyDisabled === true;
  let graphicsMode = storedGraphicsMode.forced ?? storedGraphicsMode.requested;
  const crashLoopForcedGraphics =
    crashCount >= 3 && graphicsMode !== 'all-software';

  if (crashLoopForcedGraphics) {
    log(
      'Detected crash loop (3+ crashes). Switching graphics to all software.',
      'electron',
      'warn',
    );
    graphicsMode = 'all-software';
  }

  forcedThisLaunch =
    storedGraphicsMode.forced !== undefined || crashLoopForcedGraphics;
  appliedGraphicsMode = graphicsMode;
  nextLaunchGraphicsMode = requestedGraphicsMode;
  applyGraphicsMode(graphicsMode);

  // A crash forced software rendering for this launch only. Clear the forced
  // mode now so the next launch uses the user's own choice again, and tell
  // the renderer what happened.
  if (forcedThisLaunch) {
    persistGraphicsMode(requestedGraphicsMode);
    app.on('browser-window-created', (_, window) => {
      window.webContents.on('did-finish-load', () => {
        window.webContents.send('hardware-acceleration-temporary-disabled');
      });
    });
  }

  configureChromiumGpuDiagnostics();

  // One line per launch so a report can show whether video decode really
  // stayed on the GPU in the chosen mode (the point of "software UI").
  // Only once the GPU process has reported: until its first gpu-info-update
  // (still the case at `ready`, and after getGPUInfo('basic')) every feature
  // reads "disabled_software", even with full acceleration, which would log
  // a false video-decode warning on every software UI launch (Electron 45).
  app.once('gpu-info-update', logGpuFeatureStatus);

  app.on('second-instance', () => {
    // Someone tried to run a second instance, we should focus our globalThis.
    app.focus({ steal: true });
    if (!focusMainWindow()) createWindowAndCaptureErrors();
  });

  if (PLATFORM === 'win32') {
    // Not in the Microsoft Store build: Windows gives a packaged app its own
    // ID, which its Start menu entry and taskbar pin go by.
    if (APP_STORE !== 'microsoft-store') app.setAppUserModelId(`${APP_ID}`);
  } else if (PLATFORM === 'linux') {
    app.commandLine.appendSwitch('gtk-version', '3'); // Force GTK 3 on Linux (Workaround for https://github.com/electron/electron/issues/46538)
  }

  void initUpdater();

  initScreenListeners();
  createApplicationMenu();
  initSessionListeners();

  // BE-19 (full-audit backlog): resume any downloads that were paused going
  // into sleep - e.g. the existing auto-stalled-queue pause below, or the
  // low-disk-space pause - so they don't just sit paused indefinitely after
  // wake. Window repositioning is already covered without this: the screen
  // module's own display-added/-removed/-metrics-changed events (wired in
  // initScreenListeners) fire natively on wake whenever the OS-reported
  // display config actually changed, so no separate handling is needed here.
  // A download that was still ACTIVE (not yet paused) going into sleep and
  // comes back with a dead socket isn't covered - that needs a "last
  // progress" staleness signal this app doesn't track today, deliberately
  // left as a separate, more speculative piece of work.
  powerMonitor.on('resume', () => {
    resumeAllDownloads('power-resume');
  });

  let videoCaptureCrashCount = 0;
  let gpuCrashCount = 0;
  let hasRelaunchedForGpuCrash = false;

  function handleProcessCrash(
    type: string,
    details: Electron.Details | Electron.RenderProcessGoneDetails,
  ) {
    const isFatalRendererCrash =
      type === 'Renderer' &&
      'reason' in details &&
      details.reason === 'crashed';

    const isGpuCrash =
      type === 'GPU' &&
      details.reason !== 'killed' &&
      details.reason !== 'clean-exit';

    if (isGpuCrash || isFatalRendererCrash) {
      // Send to telemetry and save local diagnostics before Chromium can abort.
      void captureGpuCrash(type, details);

      // Step down from whichever of "running now" and "queued for next
      // launch" is already the safer one, so a crash during a forced launch
      // can never move the next launch back up in acceleration.
      const fallbackGraphicsMode = getNextGraphicsFallback(
        getMoreSevereGraphicsMode(appliedGraphicsMode, nextLaunchGraphicsMode),
      );

      if (fallbackGraphicsMode) {
        log(
          `Detected ${type} crash (${details.reason}). Switching graphics to ${fallbackGraphicsMode} for next run.`,
          'electron',
          'log',
        );
        forceGraphicsModeForNextLaunch(fallbackGraphicsMode);
      } else if (
        appliedGraphicsMode === 'all-software' &&
        requestedGraphicsMode !== 'all-software'
      ) {
        // Already at the safest mode and it still crashed: keep it for the
        // next launch rather than stepping back up to the requested mode.
        log(
          `Detected ${type} crash (${details.reason}). Keeping all software graphics for the next run.`,
          'electron',
          'log',
        );
        forceGraphicsModeForNextLaunch('all-software');
      }
    }

    if (isGpuCrash && countGpuCrash()) return;

    if (type === 'Video Capture' && details.reason === 'crashed') {
      countVideoCaptureCrash(details);
    }
  }

  /**
   * Counts a GPU crash, relaunching the app on the second one this session if
   * that takes it to a safer graphics mode.
   * @returns Whether the app is relaunching
   */
  function countGpuCrash() {
    gpuCrashCount++;
    log(`GPU crash count this session: ${gpuCrashCount}`, 'electron', 'log');

    // Once Chromium exhausts its own GPU fallback modes it kills the whole
    // browser process (IntentionallyCrashBrowserForUnusableGpuProcess), with
    // no JS event and no chance for the user to see the disabled-hw-accel
    // flag above take effect. Relaunch proactively on a second crash in the
    // same session so the flag is picked up before Chromium can do that.
    //
    // Not when this launch already runs all software: the next one would run
    // the same way, so if the GPU process can't start at all, M³ would
    // relaunch itself without end (MMM-V2-3Q9: 272 launches in 3 minutes).
    if (
      gpuCrashCount >= 2 &&
      !hasRelaunchedForGpuCrash &&
      appliedGraphicsMode !== 'all-software'
    ) {
      hasRelaunchedForGpuCrash = true;
      log(
        'Repeated GPU crashes this session. Relaunching with all software graphics.',
        'electron',
        'warn',
      );
      app.relaunch();
      app.exit(0);
      return true;
    }
    return false;
  }

  /**
   * Counts a Video Capture crash, reporting it and telling the main window
   * from the second one this session on.
   */
  function countVideoCaptureCrash(
    details: Electron.Details | Electron.RenderProcessGoneDetails,
  ) {
    videoCaptureCrashCount++;
    log(
      `Video Capture crash count: ${videoCaptureCrashCount}`,
      'electron',
      'log',
    );

    if (videoCaptureCrashCount < 2) return;

    captureElectronError(
      new Error('Video Capture process crashed multiple times.'),
      {
        contexts: {
          fn: {
            crashCount: videoCaptureCrashCount,
            details,
            name: 'handleProcessCrash',
          },
        },
      },
    );

    if (mainWindowInfo.mainWindow && !mainWindowInfo.mainWindow.isDestroyed()) {
      mainWindowInfo.mainWindow.webContents.send(
        'video-capture-crash-detected',
      );
    }
  }

  // Listen for child process crashes, especially GPU
  app.on('child-process-gone', (_, details) => {
    // Not a graphics problem, even for the GPU process.
    if (handleElevationRequired(details)) return;
    handleProcessCrash(details.type, details);
  });

  app.on('gpu-info-update', () => {
    void writeGpuDiagnosticSnapshot(
      getGpuDiagnosticSnapshot('gpu-info-update'),
    );
  });

  // Listen for renderer crashes
  app.on('render-process-gone', (_, __, details) => {
    handleProcessCrash('Renderer', details);
  });

  // macOS default behavior is to keep the app running even after all windows are closed
  app.on('window-all-closed', () => {
    // Set app quitting state
    setAppQuitting(true);
    try {
      cancelAllDownloads();
    } catch (error) {
      captureElectronError(error, {
        contexts: { fn: { name: 'app.on(window-all-closed)' } },
      });
    }
    if (PLATFORM !== 'darwin') app.quit();
  });

  app.on('before-quit', (e) => {
    setAppQuitting(true);

    // Windows/Linux close prompts are handled by the BrowserWindow 'close'
    // listener. This handler only adds the macOS app-quit prompt, and updater
    // installs must bypass it so quitAndInstall can complete.
    if (PLATFORM !== 'darwin') return;
    if (isUpdateInstallInProgress()) return;
    if (!mainWindowInfo.mainWindow || mainWindowInfo.mainWindow.isDestroyed())
      return;
    if (authorizedClose.authorized) {
      mainWindowInfo.mainWindow.close();
    } else {
      e.preventDefault();
      setShouldQuit(true);
      sendToWindow(mainWindowInfo.mainWindow, 'attemptedClose');
    }
  });

  app.on('will-quit', () => {
    cleanupHeicWorker();
    cleanupFfmpegConversions();
    // will-quit (unlike before-quit) isn't reached until any interactive
    // "confirm quit" prompt is resolved and the app is actually about to
    // exit - see crash-loop.ts's markCleanExit doc comment for why that
    // matters.
    markCleanExit();
    flushSessionLogSync();
  });

  app.on('activate', () => {
    if (!focusMainWindow()) createWindowAndCaptureErrors();
  });

  createWindowAndCaptureErrors();
} else {
  log('Another instance is running. Exiting...', 'electron', 'log');
  app.exit(2);
}

// Silence EPIPE errors on stdout/stderr (common on Linux when quitting)
process.stdout.on('error', (err: NodeJS.ErrnoException) => {
  if (err.code === 'EPIPE') return;
  captureElectronError(err, {
    contexts: { fn: { name: 'process.stdout.on(error)' } },
  });
});
process.stderr.on('error', (err: NodeJS.ErrnoException) => {
  if (err.code === 'EPIPE') return;
  captureElectronError(err, {
    contexts: { fn: { name: 'process.stderr.on(error)' } },
  });
});

function applyGraphicsMode(mode: GraphicsMode) {
  if (mode === 'software-ui') {
    for (const graphicsSwitch of SOFTWARE_UI_SWITCHES) {
      app.commandLine.appendSwitch(graphicsSwitch);
    }
    log('Graphics mode: software UI, hardware video', 'electron', 'log');
    return;
  }

  if (mode === 'all-software') {
    app.disableHardwareAcceleration();
    if (PLATFORM === 'linux') {
      app.commandLine.appendSwitch('disable-gpu-sandbox');
    }
    log('Graphics mode: all software', 'electron', 'log');
    return;
  }

  log('Graphics mode: full hardware acceleration', 'electron', 'log');
}

function createWindowAndCaptureErrors() {
  app
    .whenReady()
    .then(registerQuasarRuntime)
    .then(createMainWindow)
    .catch(captureElectronError);
  app
    .whenReady()
    .then(pruneStaleFallbackEntries)
    .catch((error: unknown) =>
      captureElectronError(error, {
        contexts: { fn: { name: 'pruneStaleFallbackEntries' } },
      }),
    );
  app
    .whenReady()
    .then(pruneStaleTempFiles)
    .catch((error: unknown) =>
      captureElectronError(error, {
        contexts: { fn: { name: 'pruneStaleTempFiles' } },
      }),
    );
}

function forceGraphicsModeForNextLaunch(mode: GraphicsMode) {
  nextLaunchGraphicsMode = mode;
  persistGraphicsMode(requestedGraphicsMode, mode);

  // Only notify about a crash when the mode was changed because of an actual
  // crash, not when the user picked it in settings.
  if (mainWindowInfo.mainWindow && !mainWindowInfo.mainWindow.isDestroyed()) {
    mainWindowInfo.mainWindow.webContents.send('gpu-crash-detected');
  }
}

function getGraphicsStatus(): GraphicsStatus {
  return {
    applied: appliedGraphicsMode,
    featureStatus: getGpuFeatureStatus() as GraphicsStatus['featureStatus'],
    forcedThisLaunch,
    hardwareAccelerationEnabled: getHardwareAccelerationEnabled(),
    legacyAccelerationDisabled,
    nextLaunch: nextLaunchGraphicsMode,
    requested: requestedGraphicsMode,
  };
}

function getMoreSevereGraphicsMode(
  first: GraphicsMode,
  second: GraphicsMode,
): GraphicsMode {
  return GRAPHICS_MODES.indexOf(first) >= GRAPHICS_MODES.indexOf(second)
    ? first
    : second;
}

/** The next less-accelerated mode, or undefined at the bottom of the ladder. */
function getNextGraphicsFallback(mode: GraphicsMode): GraphicsMode | undefined {
  if (mode === 'full') return 'software-ui';
  if (mode === 'software-ui') return 'all-software';
  return undefined;
}

function openExternalAndCaptureErrors(url: string) {
  shell.openExternal(url).catch((error: unknown) =>
    captureElectronError(error, {
      contexts: { fn: { name: 'openExternal', url } },
    }),
  );
}

function persistGraphicsMode(requested: GraphicsMode, forced?: GraphicsMode) {
  try {
    const data: {
      disabled: boolean;
      forced?: GraphicsMode;
      mode: GraphicsMode;
      temporary: boolean;
    } = {
      // Kept for older builds that only understand the boolean.
      disabled: requested === 'all-software',
      mode: requested,
      temporary: forced !== undefined,
    };
    if (forced) data.forced = forced;
    writeJsonResilientSync(app.getPath('userData'), HW_ACCEL_FILE, data);
  } catch (error) {
    log('Failed to write graphics mode:', 'electron', 'warn', error);
  }
}

/**
 * Reads the user's chosen mode and any mode forced by a previous crash.
 * Older versions stored only a boolean `disabled` flag; it still maps to all
 * software so an upgrade never turns acceleration back on behind a user's
 * back. A legacy `disabled` + `temporary` pair was a one-launch fallback, so
 * it keeps its "back to the user's choice afterwards" meaning.
 *
 * `legacyDisabled`: a legacy file with acceleration turned off by the user,
 * not by a crash. The renderer's migration moves such a machine to software
 * UI even when no profile still has the old switch on (the profile that had
 * it may have been deleted): the old build applied this file, whatever the
 * profiles said.
 */
function readStoredGraphicsMode(): {
  forced?: GraphicsMode;
  legacyDisabled?: boolean;
  requested: GraphicsMode;
} {
  try {
    const data = readJsonResilientSync(
      app.getPath('userData'),
      HW_ACCEL_FILE,
    ) as null | {
      disabled?: boolean;
      forced?: unknown;
      mode?: unknown;
      temporary?: boolean;
    };

    let requested: GraphicsMode = 'full';
    if (isGraphicsMode(data?.mode)) {
      requested = data.mode;
    } else if (data?.disabled === true) {
      requested = 'all-software';
    }

    if (isGraphicsMode(data?.forced)) {
      return { forced: data.forced, requested };
    }

    if (data?.temporary === true && data?.disabled === true) {
      return { forced: 'all-software', requested: 'full' };
    }

    if (!isGraphicsMode(data?.mode) && data?.disabled === true) {
      return { legacyDisabled: true, requested };
    }

    return { requested };
  } catch (error) {
    log('Failed to read graphics mode:', 'electron', 'warn', error);
  }
  return { requested: 'full' };
}

function setRequestedGraphicsMode(mode: GraphicsMode) {
  requestedGraphicsMode = mode;
  nextLaunchGraphicsMode = mode;
  persistGraphicsMode(mode);
}

ipcMain.handle('get-graphics-status', (e) => {
  if (!isSelf(e.senderFrame?.url)) {
    log(`Blocked IPC invoke from ${e.senderFrame?.url}`, 'electron', 'warn', {
      channel: 'get-graphics-status',
    });
    return undefined;
  }
  return getGraphicsStatus();
});

// IPC handler to update the graphics mode from the renderer
ipcMain.handle('set-graphics-mode', (e, mode: unknown) => {
  if (!isSelf(e.senderFrame?.url)) {
    log(`Blocked IPC invoke from ${e.senderFrame?.url}`, 'electron', 'warn', {
      channel: 'set-graphics-mode',
    });
    return;
  }
  if (!isGraphicsMode(mode)) {
    log('Ignored invalid graphics mode from renderer', 'electron', 'warn', {
      mode: String(mode),
    });
    return;
  }
  setRequestedGraphicsMode(mode);
});
