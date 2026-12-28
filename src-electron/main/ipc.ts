import type {
  ConversionOptions,
  DebugPackageRendererData,
  DevMenuState,
  DiscussionCategory,
  ElectronIpcInvokeKey,
  ElectronIpcSendKey,
  ElectronIpcSendSyncKey,
  ExternalWebsite,
  ExtractNestedZipEntryOptions,
  FileDialogFilter,
  JwSiteParams,
  MediaAccessStatus,
  NavigateWebsiteAction,
  PlaybackConversionRequest,
  RemoteJwpubRequest,
  RemoteJwpubSource,
  SettingsValues,
  UnzipOptions,
  UrlVariables,
  ZoomLayoutScreens,
  ZoomTestParticipantsRequest,
} from 'src/types';

import { bugs, homepage, repository } from 'app/package.json';
import {
  app,
  BrowserWindow,
  ipcMain,
  type IpcMainEvent,
  type IpcMainInvokeEvent,
  screen,
  shell,
  systemPreferences,
} from 'electron';
import { APP_STORE, IS_DEV, PLATFORM } from 'src-electron/constants';
import { getClockState, setClockCorrection } from 'src-electron/main/clock';
import {
  buildDebugPackage,
  describeOperatingSystem,
  discardDebugPackage,
  sendDebugPackage,
} from 'src-electron/main/debug-package';
import { setDevFault } from 'src-electron/main/dev-faults';
import { devEmit, updateDevMenuState } from 'src-electron/main/dev-menu';
import {
  getLowDiskSpaceStatus,
  markUserWarnedAboutDiskSpace,
} from 'src-electron/main/disk-space';
import {
  cancelAllDownloads,
  downloadFile,
  isDownloadComplete,
  isDownloadErrorExpected,
  pauseAllDownloads,
  resumeAllDownloads,
} from 'src-electron/main/downloads';
import {
  createVideoFromNonVideo,
  getBundledFfmpegPath,
} from 'src-electron/main/ffmpeg';
import {
  ensureMacosFolderPermission,
  extractNestedZipEntry,
  getAppDataPath,
  getZipEntries,
  inspectPath,
  isUsablePath,
  openFileDialog,
  openFolderDialog,
  saveFileDialog,
  setExecutable,
  setPathProbeNotificationPaths,
  startSecurityScopedAccess,
  unwatchFolders,
  unzipFile,
  watchFolder,
} from 'src-electron/main/fs';
import { convertHeic } from 'src-electron/main/heic';
import {
  getKeyPressPermission,
  openKeyPressPermissionSettings,
} from 'src-electron/main/key-press-permission';
import { setStartupTaskEnabled } from 'src-electron/main/msix';
import { openFolder } from 'src-electron/main/open-folder';
import { exportHtmlToPdf } from 'src-electron/main/pdf';
import {
  cancelPlaybackConversion,
  convertForPlayback,
} from 'src-electron/main/playback-conversion';
import { extractFromRemoteJwpub } from 'src-electron/main/remote-jwpub';
import {
  closeRemoteViewPairing,
  forgetRemoteViewDeviceById,
  getRemoteViewDevices,
  openRemoteViewPairing,
  renameRemoteViewDeviceById,
  setRemoteViewEvents,
  setRemoteViewText,
  startRemoteView,
  stopRemoteView,
  updateRemoteView,
} from 'src-electron/main/remote-view';
import { loadRemoteViewDevices } from 'src-electron/main/remote-view-devices';
import { getAllScreens } from 'src-electron/main/screen';
import {
  decryptSecret,
  encryptSecret,
  isSecretEncryptionAvailable,
} from 'src-electron/main/secrets';
import { getSentryTags } from 'src-electron/main/sentry-tags';
import {
  quitStatus,
  setElectronUrlVariables,
  urlVariables,
} from 'src-electron/main/session';
import {
  appendSessionLog,
  type LogSource,
} from 'src-electron/main/session-log';
import {
  registerShortcut,
  unregisterAllShortcuts,
  unregisterShortcut,
} from 'src-electron/main/shortcuts';
import { getSnapConnections } from 'src-electron/main/snap';
import {
  closeAllConnections,
  closeConnection,
  countFailedReads,
  executeQuery,
  isDbCorrupt,
} from 'src-electron/main/sqlite';
import {
  allowTimerRemoteThroughFirewall,
  getTimerRemoteFirewallStatus,
} from 'src-electron/main/timer-remote-firewall';
import {
  getBetaUpdatesPath,
  getUpdaterState,
  getUpdatesDisabledPath,
  quitAndInstallUpdate,
  triggerUpdateCheck,
} from 'src-electron/main/updater';
import {
  captureElectronError,
  capturePreloadErrorReport,
  getSharedDataPath,
  isSelf,
} from 'src-electron/main/utils';
import {
  getChallengeHost,
  passWafChallenge,
} from 'src-electron/main/waf-challenge';
import {
  logToWindow,
  sendToWindow,
} from 'src-electron/main/window/window-base';
import {
  focusMainWindow,
  mainWindowInfo,
  toggleAuthorizedClose,
} from 'src-electron/main/window/window-main';
import {
  fadeMediaWindow,
  focusMediaWindow,
  mediaWindowInfo,
  moveMediaWindow,
  setMediaWindowPrefersWindowed,
} from 'src-electron/main/window/window-media';
import {
  createTimerWindow,
  moveTimerWindow,
  timerWindowInfo,
} from 'src-electron/main/window/window-timer';
import {
  askForMediaAccess,
  createWebsiteWindow,
  navigateWebsiteWindow,
  websiteWindowInfo,
  zoomWebsiteWindow,
} from 'src-electron/main/window/window-website';
import {
  restartZoomHelper,
  runZoomHelperCommand,
  startZoomHelper,
  stopZoomHelper,
} from 'src-electron/main/zoom-helper-manager';
import { isZoomCommand } from 'src-electron/main/zoom-helper-process';
import { getZoomLayoutTargets } from 'src-electron/main/zoom-layout';
import { handleZoomTestParticipants } from 'src-electron/main/zoom-test-participants';
import { getInstalledZoomVersion } from 'src-electron/main/zoom-version';
import { ZOOM_MEETING_ID_PATTERN } from 'src/constants/zoom';

const { openExternal } = shell;

// IPC send/on

function handleIpcSend(
  channel: ElectronIpcSendKey,
  // An async listener is fine: its rejection is caught and reported below.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  listener: (event: IpcMainEvent, ...args: any[]) => Promise<void> | void,
) {
  ipcMain.on(channel, (e, ...args) => {
    if (isSelf(e.senderFrame?.url)) {
      logToWindow(mainWindowInfo.mainWindow, 'on', { args, channel }, 'debug');
    } else {
      logToWindow(
        mainWindowInfo.mainWindow,
        `Blocked IPC send from ${e.senderFrame?.url}`,
        {},
        'warn',
      );
      return;
    }
    // `listener` is fire-and-forget from ipcMain.on's perspective: an async
    // listener's rejection (e.g. a window destroyed mid-await) would
    // otherwise be unobserved by anything. Catch both sync throws and async
    // rejections here once, for every handleIpcSend consumer, rather than
    // requiring each listener to guard itself.
    try {
      Promise.resolve(listener(e, ...args)).catch((error: unknown) => {
        captureElectronError(error, {
          contexts: { fn: { channel, name: 'handleIpcSend' } },
        });
      });
    } catch (error) {
      captureElectronError(error, {
        contexts: { fn: { channel, name: 'handleIpcSend' } },
      });
    }
  });
}

// IPC sendSync/on with event.returnValue

function handleIpcSendSync<T>(
  channel: ElectronIpcSendSyncKey,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  listener: (event: IpcMainEvent, ...args: any[]) => Promise<T> | T,
) {
  ipcMain.on(channel, (e, ...args) => {
    if (!isSelf(e.senderFrame?.url)) {
      logToWindow(
        mainWindowInfo.mainWindow,
        `Blocked IPC sendSync from ${e.senderFrame?.url}`,
        {},
        'warn',
      );
      e.returnValue = undefined;
      return;
    }
    // BE-20 (full-audit-2026-09-05.md): mirrors handleIpcSend's guard - a
    // synchronous throw or async rejection here would otherwise leave
    // e.returnValue unset, and the renderer's blocking sendSync() call
    // waiting forever (a worse failure mode than an unobserved async
    // rejection). An async listener is allowed: setting e.returnValue after
    // an await still answers the call, the renderer just stays blocked until
    // then (needed for safeStorage, whose sync API Electron 46 removes).
    try {
      Promise.resolve(listener(e, ...args)).then(
        (value) => {
          e.returnValue = value;
        },
        (error: unknown) => {
          captureElectronError(error, {
            contexts: { fn: { channel, name: 'handleIpcSendSync' } },
          });
          e.returnValue = undefined;
        },
      );
    } catch (error) {
      captureElectronError(error, {
        contexts: { fn: { channel, name: 'handleIpcSendSync' } },
      });
      e.returnValue = undefined;
    }
  });
}

handleIpcSendSync('encryptSecretSync', (_e, plainText: string) =>
  encryptSecret(plainText),
);

handleIpcSendSync('decryptSecretSync', (_e, cipherText: string) =>
  decryptSecret(cipherText),
);

handleIpcSendSync('isSecretEncryptionAvailableSync', () =>
  isSecretEncryptionAvailable(),
);

handleIpcSendSync('getSentryTagsSync', () => getSentryTags());

handleIpcSend(
  'toggleMediaWindow',
  async (
    _e,
    show: boolean,
    enableFadeTransitions = false,
    prefersWindowed = false,
  ) => {
    setMediaWindowPrefersWindowed(prefersWindowed === true);

    const win = mediaWindowInfo.mediaWindow;
    if (!win) return;

    if (show) {
      await moveMediaWindow();
      if (timerWindowInfo.timerWindow?.isVisible()) {
        await moveTimerWindow();
      }

      return enableFadeTransitions ? fadeMediaWindow('in') : win.show();
    }

    return enableFadeTransitions ? fadeMediaWindow('out') : win.hide();
  },
);

handleIpcSend('focusMainWindow', () => {
  focusMainWindow();
});

handleIpcSend('focusMediaWindow', () => {
  focusMediaWindow();
});

handleIpcSend('toggleTimerWindow', async (_e, show: boolean) => {
  if (show) {
    createTimerWindow();
    await moveTimerWindow();
  } else {
    timerWindowInfo.timerWindow?.close();
  }
});

handleIpcSend('askForMediaAccess', askForMediaAccess);

handleIpcSend('cancelAllDownloads', () => {
  cancelAllDownloads();
});

handleIpcSend('resumeAllDownloads', () => {
  resumeAllDownloads('renderer-manual');
});

handleIpcSend('pauseAllDownloads', () => {
  pauseAllDownloads('renderer-manual');
});

handleIpcSend('markUserWarnedAboutDiskSpace', () => {
  markUserWarnedAboutDiskSpace();
});

handleIpcSend('checkForUpdates', () => triggerUpdateCheck());

// The preload's isolated world has no Sentry client, so it forwards its
// errors here to be reported (see capturePreloadError in preload/log.ts).
handleIpcSend('capturePreloadError', (_e, report: unknown) => {
  capturePreloadErrorReport(report);
});

// Renderer → main state sync for the dev-only Demo menu (checkboxes and
// enabled/disabled states). updateDevMenuState() no-ops unless the dev menu
// was actually built, so this is harmless in production.
handleIpcSend('dev-menu-state', (_e, state: DevMenuState) => {
  updateDevMenuState(state);
});

// The Dev actions popup's way into the main process. Dev builds only: in
// production, these channels have no handler at all.
if (IS_DEV) {
  handleIpcSend('dev-emit', (_e, channel: unknown, payload: unknown) => {
    devEmit(channel, payload);
  });

  handleIpcSend('dev-set-fault', (_e, fault: unknown, on: unknown) => {
    setDevFault(fault, on);
  });
}

handleIpcSend('setElectronUrlVariables', (_e, variables: string) => {
  try {
    setElectronUrlVariables(JSON.parse(variables) as UrlVariables);
  } catch (error) {
    captureElectronError(error, {
      contexts: { fn: { name: 'setElectronUrlVariables', variables } },
    });
  }
});

handleIpcSend('setPathProbeNotificationPaths', (_e, paths: string[]) => {
  setPathProbeNotificationPaths(paths);
});

handleIpcSend('authorizedClose', () => {
  toggleAuthorizedClose(true);
  if (quitStatus.shouldQuit) app.quit();
  else if (
    mainWindowInfo.mainWindow &&
    !mainWindowInfo.mainWindow.isDestroyed()
  )
    mainWindowInfo.mainWindow.close();
});

handleIpcSend('toggleOpenAtLogin', (_e, openAtLogin: boolean) => {
  // The Microsoft Store build's Run registry key would be virtualized, so
  // Windows would never see it: it has a startup task instead.
  if (APP_STORE !== 'microsoft-store') {
    app.setLoginItemSettings({ openAtLogin });
    return;
  }
  setStartupTaskEnabled(openAtLogin)
    .then((state) => {
      const askedState = openAtLogin ? 'Enabled' : 'Disabled';
      logToWindow(
        mainWindowInfo.mainWindow,
        `[Startup task] Turned ${openAtLogin ? 'on' : 'off'}: now ${state}`,
        {},
        state === askedState ? 'info' : 'warn',
      );
    })
    .catch((error: unknown) => {
      captureElectronError(error, {
        contexts: { fn: { name: 'setStartupTaskEnabled', openAtLogin } },
      });
    });
});

handleIpcSend(
  'toggleWebsiteWindow',
  (_e, show: boolean, websiteParams?: JwSiteParams) => {
    if (show) {
      createWebsiteWindow(websiteParams);
    } else {
      websiteWindowInfo.websiteWindow?.close();
    }
  },
);

handleIpcSend('zoomWebsiteWindow', (_e, direction: 'in' | 'out') => {
  zoomWebsiteWindow(direction);
});

handleIpcSend('launchZoomMeeting', (_e, meetingId: string) => {
  // Only a meeting ID: given anything else, Zoom opens nothing, or never
  // shows the meeting it sets about joining (see ZOOM_MEETING_ID_PATTERN).
  // The renderer reads it out of what was typed in the settings.
  if (!ZOOM_MEETING_ID_PATTERN.test(meetingId)) return;
  openExternal(
    `zoommtg://zoom.us/join?confno=${encodeURIComponent(meetingId)}`,
  ).catch((error: unknown) => {
    captureElectronError(error, {
      contexts: { fn: { name: 'launchZoomMeeting' } },
    });
  });
});

handleIpcSend('navigateWebsiteWindow', (_e, action: NavigateWebsiteAction) => {
  navigateWebsiteWindow(action);
});

handleIpcSend('unregisterShortcut', (_e, keySequence: string) => {
  unregisterShortcut(keySequence);
});

handleIpcSend('unregisterAllShortcuts', () => {
  unregisterAllShortcuts();
});

handleIpcSend('moveMediaWindow', async (_e, displayNr, fullscreen) => {
  await moveMediaWindow(displayNr, fullscreen);
  if (timerWindowInfo.timerWindow?.isVisible()) {
    await moveTimerWindow();
  }
});

handleIpcSend('moveTimerWindow', async (_e, displayNr, fullscreen) => {
  await moveTimerWindow(displayNr, fullscreen);
});

handleIpcInvoke('startRemoteView', async (_e, port: unknown) =>
  startRemoteView(port),
);

handleIpcSend('stopRemoteView', () => {
  stopRemoteView();
});

// What the remote view does (devices pairing and connecting, the code
// changing, someone guessing codes) goes to the main window.
setRemoteViewEvents((event) => {
  sendToWindow(mainWindowInfo.mainWindow, 'remoteViewEvent', event);
});

handleIpcInvoke('openRemoteViewPairing', () => openRemoteViewPairing());

handleIpcSend('closeRemoteViewPairing', () => {
  closeRemoteViewPairing();
});

handleIpcInvoke('getRemoteViewDevices', async () => {
  await loadRemoteViewDevices();
  return getRemoteViewDevices();
});

handleIpcInvoke(
  'renameRemoteViewDevice',
  async (_e, id: unknown, name: unknown) =>
    renameRemoteViewDeviceById(id, name),
);

handleIpcInvoke('forgetRemoteViewDevice', async (_e, id: unknown) =>
  forgetRemoteViewDeviceById(id),
);

handleIpcInvoke('getTimerRemoteFirewallStatus', async (_e, port: unknown) =>
  getTimerRemoteFirewallStatus(port),
);

handleIpcInvoke('allowTimerRemoteThroughFirewall', async (_e, port: unknown) =>
  allowTimerRemoteThroughFirewall(port),
);

handleIpcSend('setClockCorrection', (_e, on: unknown) => {
  setClockCorrection(on === true);
});

handleIpcSend('remoteViewText', (_e, text: unknown) => {
  setRemoteViewText(text);
});

handleIpcSend('remoteViewUpdate', (_e, data: unknown) => {
  updateRemoteView(data);
});

handleIpcSend('openExternal', (_e, website: ExternalWebsite) => {
  let url: string | undefined;

  switch (website) {
    case 'docs':
      url = homepage;
      break;
    case 'latestRelease':
      url = repository.url.replace('.git', '/releases/latest');
      break;
    case 'repo':
      url = repository.url.replace('.git', '');
      break;
  }

  if (!url) return;
  openExternal(url).catch((error: unknown) => {
    captureElectronError(error, {
      contexts: { fn: { name: 'openExternal', website } },
    });
  });
});

handleIpcSend(
  'openDiscussion',
  (_e, category: DiscussionCategory, title: string, params = '{}') => {
    let parsedParams: Record<string, string> = {};
    try {
      parsedParams = JSON.parse(params) as Record<string, string>;
    } catch (error) {
      captureElectronError(error, {
        contexts: { fn: { name: 'openDiscussion', params } },
      });
    }

    const search = new URLSearchParams({
      category,
      title,
      ...parsedParams,
    }).toString();
    openExternal(
      `${repository.url.replace('.git', '/discussions/new')}?${search}`,
    ).catch((error: unknown) => {
      captureElectronError(error, {
        contexts: { fn: { category, name: 'openDiscussion' } },
      });
    });
  },
);

// The bug report form (.github/ISSUE_TEMPLATE/bug_report.yml), with what M³
// can fill in: its version, the operating system and, after the user sent
// one, the debug package's code. Text fields only: GitHub documents filling
// those in from the address, not dropdowns.
handleIpcSend('openBugReport', async (_e, debugPackageCode: unknown) => {
  const params = new URLSearchParams({
    os: await describeOperatingSystem(),
    template: 'bug_report.yml',
    version: app.getVersion(),
  });
  if (
    typeof debugPackageCode === 'string' &&
    /^[A-Z\d]{4,12}$/.test(debugPackageCode)
  ) {
    params.set('debug-package', debugPackageCode);
  }
  await openExternal(`${bugs}/new?${params.toString()}`);
});

handleIpcSend('discardDebugPackage', (_e, id: unknown) => {
  discardDebugPackage(id);
});

const getLogSource = (sender: Electron.WebContents): LogSource => {
  const window = BrowserWindow.fromWebContents(sender);
  if (!window) return 'window';
  if (window === mainWindowInfo.mainWindow) return 'main window';
  if (window === mediaWindowInfo.mediaWindow) return 'media window';
  if (window === timerWindowInfo.timerWindow) return 'timer window';
  if (window === websiteWindowInfo.websiteWindow) return 'website window';
  return 'window';
};

// What a window logged, for the session log. Not through handleIpcSend: its
// debug line about each message would come back from the main window as a
// new entry, and so on.
ipcMain.on('appendSessionLog', (e, entries: unknown) => {
  if (!isSelf(e.senderFrame?.url)) return;
  appendSessionLog(getLogSource(e.sender), entries);
});

// IPC invoke/handle

function handleIpcInvoke<T = unknown>(
  channel: ElectronIpcInvokeKey,
  listener: (
    event: IpcMainInvokeEvent,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ...args: any[]
  ) => Promise<T> | T,
) {
  ipcMain.handle(channel, (e, ...args) => {
    if (isSelf(e.senderFrame?.url)) {
      logToWindow(
        mainWindowInfo.mainWindow,
        'handle',
        { args, channel },
        'debug',
      );
    } else {
      logToWindow(
        mainWindowInfo.mainWindow,
        `Blocked IPC invoke from ${e.senderFrame?.url}`,
        {},
        'warn',
      );
      return null;
    }
    return listener(e, ...args);
  });
}

handleIpcInvoke('buildDebugPackage', async (_e, data: unknown) =>
  buildDebugPackage(data as DebugPackageRendererData),
);
handleIpcInvoke('sendDebugPackage', async (_e, request: unknown) =>
  sendDebugPackage(request),
);
handleIpcInvoke('getAppDataPath', async () => getAppDataPath());
handleIpcInvoke('getBetaUpdatesPath', async () => getBetaUpdatesPath());
handleIpcInvoke('getBundledFfmpegPath', () => getBundledFfmpegPath());
handleIpcInvoke('getClockState', () => getClockState());
handleIpcInvoke('getLowDiskSpaceStatus', async () => getLowDiskSpaceStatus());
handleIpcInvoke('getUpdatesDisabledPath', async () => getUpdatesDisabledPath());
handleIpcInvoke('getUpdaterState', () => getUpdaterState());
handleIpcInvoke('getSharedDataPath', async () => getSharedDataPath());
handleIpcInvoke('getSnapConnections', () => getSnapConnections());
handleIpcInvoke('getUserDataPath', () => app.getPath('userData'));
handleIpcInvoke('getLocales', () => app.getPreferredSystemLanguages());
handleIpcInvoke('isUsablePath', async (_e, p: string) => isUsablePath(p));
handleIpcInvoke('inspectPath', async (_e, p: string) => inspectPath(p));
handleIpcInvoke('startZoomHelper', async () => startZoomHelper());
handleIpcSend('stopZoomHelper', () => stopZoomHelper());
handleIpcInvoke('restartZoomHelper', async () => restartZoomHelper());

handleIpcInvoke('isOnline', async () => {
  const { default: isOnline } = await import('is-online');
  return isOnline();
});

handleIpcInvoke('getScreenAccessStatus', (): MediaAccessStatus =>
  PLATFORM === 'linux'
    ? 'granted'
    : systemPreferences.getMediaAccessStatus('screen'),
);

handleIpcInvoke('getKeyPressPermission', () => getKeyPressPermission());
handleIpcSend('openKeyPressPermissionSettings', () =>
  openKeyPressPermissionSettings(),
);

handleIpcInvoke('getAllScreens', () => getAllScreens());

// Media-preview capture mode: lets MediaPreview.vue mirror the media
// window's actual composited pixels via getUserMedia({chromeMediaSource})
// instead of re-decoding the same file a second time. Deliberately not
// reusing window-website.ts's setDisplayMediaRequestHandler pattern - that's
// registered once per session, and since all windows share the default
// session, a second registration here would silently replace the existing
// website-mirror handler and break OBS/Zoom screen-share.
handleIpcInvoke('getMediaWindowCaptureSourceId', (e) => {
  const media = mediaWindowInfo.mediaWindow;
  if (!media || media.isDestroyed()) return null;
  return media.webContents.getMediaSourceId(e.sender);
});
// The media window's size in device pixels: the most a capture of it should
// ask for. A capture asking for more makes Chromium render the media window
// itself at up to twice its size for as long as the capture runs.
handleIpcInvoke('getMediaWindowCaptureSize', () => {
  const media = mediaWindowInfo.mediaWindow;
  if (!media || media.isDestroyed()) return null;
  const [width = 0, height = 0] = media.getContentSize();
  const { scaleFactor } = screen.getDisplayMatching(media.getBounds());
  return {
    height: Math.round(height * scaleFactor),
    width: Math.round(width * scaleFactor),
  };
});
handleIpcInvoke('closeSqliteConnection', async (_e, dbPath: string) =>
  closeConnection(dbPath),
);
handleIpcInvoke('closeSqliteConnections', async () => closeAllConnections());
handleIpcInvoke('countFailedSqliteReads', () => countFailedReads());
handleIpcInvoke('isSqliteDbCorrupt', async (_e, dbPath: string) =>
  isDbCorrupt(dbPath),
);
handleIpcInvoke(
  'executeQuery',
  async (
    _e,
    dbPath: string,
    query: string,
    params?: (null | number | string)[],
  ) => executeQuery(dbPath, query, params),
);
handleIpcInvoke('isDownloadComplete', (_e, downloadId: string) =>
  isDownloadComplete(downloadId),
);
handleIpcInvoke('isDownloadErrorExpected', async () =>
  isDownloadErrorExpected(),
);

handleIpcInvoke('passWafChallenge', async (_e, url: string) => {
  const host = getChallengeHost(url, urlVariables.base);
  return host ? passWafChallenge(host) : false;
});

handleIpcInvoke(
  'registerShortcut',
  (_e, name: keyof SettingsValues, keySequence: string) =>
    registerShortcut(name, keySequence),
);

handleIpcInvoke('convertHeic', async (_e, image: ConversionOptions) =>
  convertHeic(image),
);

handleIpcInvoke(
  'createVideoFromNonVideo',
  // Its paths are checked there (see conversion-paths.ts).
  (_e, path: string, ffmpegPath: string, outputDir: string) =>
    createVideoFromNonVideo(path, ffmpegPath, outputDir),
);

handleIpcInvoke(
  'convertForPlayback',
  async (event, ffmpegPath: string, request: PlaybackConversionRequest) =>
    convertForPlayback(ffmpegPath, request, (progress) => {
      if (!event.sender.isDestroyed()) {
        event.sender.send('mediaConversionProgress', progress);
      }
    }),
);

handleIpcInvoke('cancelPlaybackConversion', (_e, id: string) =>
  cancelPlaybackConversion(id),
);

handleIpcInvoke('setExecutable', async (_e, path: string) =>
  setExecutable(path),
);

handleIpcInvoke(
  'downloadFile',
  async (
    _e,
    url: string,
    saveDir: string,
    destFilename?: string,
    lowPriority = false,
  ) => downloadFile(url, saveDir, destFilename, lowPriority),
);

handleIpcInvoke(
  'openFileDialog',
  async (_e, single: boolean, filter: FileDialogFilter, defaultPath?: string) =>
    openFileDialog(single, filter, defaultPath),
);

handleIpcInvoke('openFolderDialog', async () => openFolderDialog());

handleIpcInvoke(
  'ensureMacosFolderPermission',
  async (_e, folderPath: string, prompt?: boolean) =>
    ensureMacosFolderPermission(folderPath, prompt),
);

handleIpcInvoke('startSecurityScopedAccess', async (_e, filePath: string) =>
  startSecurityScopedAccess(filePath),
);

handleIpcInvoke(
  'saveFileDialog',
  async (_e, defaultPath: string, filter?: FileDialogFilter) =>
    saveFileDialog(defaultPath, filter),
);

handleIpcInvoke(
  'exportHtmlToPdf',
  async (_e, html: unknown, defaultFileName: unknown) =>
    exportHtmlToPdf(html, defaultFileName),
);

handleIpcInvoke('openFolder', async (_e, path: unknown) => openFolder(path));

handleIpcInvoke(
  'unzip',
  async (_e, input: string, output: string, opts?: UnzipOptions) =>
    unzipFile(input, output, opts),
);

handleIpcInvoke('unwatchFolders', async () => unwatchFolders());
handleIpcInvoke('watchFolder', (_e, folderPath: string) =>
  watchFolder(folderPath),
);

handleIpcInvoke('zoomCommand', async (_e, command: unknown) => {
  if (!isZoomCommand(command)) {
    return { error: 'invalid-command', ok: false };
  }
  return runZoomHelperCommand(command);
});

handleIpcInvoke('getInstalledZoomVersion', () => getInstalledZoomVersion());

handleIpcInvoke(
  'getZoomLayoutTargets',
  (_e, preferences: unknown, screens?: ZoomLayoutScreens) =>
    preferences && typeof preferences === 'object'
      ? getZoomLayoutTargets(preferences, screens)
      : null,
);

handleIpcInvoke(
  'zoomTestParticipants',
  async (_e, request: ZoomTestParticipantsRequest) =>
    handleZoomTestParticipants(request),
);

handleIpcInvoke('getZipEntries', async (_e, zipPath: string) =>
  getZipEntries(zipPath),
);

handleIpcInvoke(
  'extractNestedZipEntry',
  async (
    _e,
    input: string,
    outerEntryName: string,
    output: string,
    opts: ExtractNestedZipEntryOptions,
  ) => extractNestedZipEntry(input, outerEntryName, output, opts),
);

handleIpcInvoke(
  'extractFromRemoteJwpub',
  async (
    _e,
    source: RemoteJwpubSource,
    outputDir: string,
    request: RemoteJwpubRequest,
  ) => extractFromRemoteJwpub(source, outputDir, request),
);

handleIpcSend('quitAndInstall', () => {
  quitAndInstallUpdate();
});

handleIpcSend('relaunchApp', () => {
  toggleAuthorizedClose(true);
  app.relaunch();
  app.quit();
});
