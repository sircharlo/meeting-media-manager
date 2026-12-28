import type { ElectronApi, ElectronIpcInvokeKey } from 'src/types/electron';

import { contextBridge, webUtils } from 'electron/renderer';
import {
  APP_STORE,
  IS_DEMO_MODE,
  IS_DEV,
  PLATFORM,
} from 'src-electron/constants';
import { initCloseListeners } from 'src-electron/preload/close';
import {
  fileUrlToPath,
  fs,
  getVideoDuration,
  hideFileOnWindows,
  inferExtension,
  parseMediaFile,
  pathToFileURL,
  readDirectory,
  showFileOnWindows,
} from 'src-electron/preload/fs';
import {
  invoke,
  listen,
  removeAllIpcListeners,
  send,
  sendSync,
} from 'src-electron/preload/ipc';
import { capturePreloadError } from 'src-electron/preload/log';
import { sendKeyTap } from 'src-electron/preload/robot';
import { initScreenListeners } from 'src-electron/preload/screen';
import {
  closeWebsiteWindow,
  initWebsiteListeners,
  navigateWebsiteWindow,
  openWebsiteWindow,
  zoomWebsiteWindow,
} from 'src-electron/preload/website';
import { launchZoomMeeting } from 'src-electron/preload/zoom';
import {
  basename,
  changeExt,
  dirname,
  extname,
  join,
  normalize,
  parse,
  resolve,
} from 'upath';

initCloseListeners();
initScreenListeners();
initWebsiteListeners();

const getPathFromFileObject = (fo?: File | string) => {
  if (!fo) {
    return '';
  }
  if (typeof fo === 'string') {
    return fo;
  }
  return webUtils.getPathForFile(fo);
};

/**
 * Invokes a main-process handler whose result the renderer does not wait for
 * (the matching ElectronApi method returns void), reporting a rejected
 * invoke instead of leaving it unhandled in the renderer.
 * @param name The ElectronApi method name, used to group the error report
 * @param channel The IPC channel to invoke
 * @param args The arguments to pass to the handler
 */
const invokeWithoutResult = (
  name: string,
  channel: ElectronIpcInvokeKey,
  ...args: unknown[]
) => {
  invoke(channel, ...args).catch((error: unknown) => {
    capturePreloadError(error, { contexts: { fn: { channel, name } } });
  });
};

const electronApi: ElectronApi = {
  allowTimerRemoteThroughFirewall: (port) =>
    invoke('allowTimerRemoteThroughFirewall', port),
  appendSessionLog: (entries) => send('appendSessionLog', entries),
  appStore: APP_STORE,
  askForMediaAccess: () => send('askForMediaAccess'),
  basename,
  buildDebugPackage: (data) => invoke('buildDebugPackage', data),
  cancelAllDownloads: () => send('cancelAllDownloads'),
  cancelPlaybackConversion: (id) => invoke('cancelPlaybackConversion', id),
  changeExt,
  checkForUpdates: () => send('checkForUpdates'),
  closeRemoteViewPairing: () => send('closeRemoteViewPairing'),
  closeSqliteConnection: (dbPath: string) =>
    invoke('closeSqliteConnection', dbPath),
  closeSqliteConnections: () => invoke('closeSqliteConnections'),
  closeWebsiteWindow,
  convertForPlayback: (ffmpegPath, request) =>
    invoke('convertForPlayback', ffmpegPath, request),
  convertHeic: (image) => invoke('convertHeic', image),
  countFailedSqliteReads: () => invoke('countFailedSqliteReads'),
  createVideoFromNonVideo: (f, fP, oD) =>
    invoke('createVideoFromNonVideo', f, fP, oD),
  decryptSecretSync: (cipherText) => sendSync('decryptSecretSync', cipherText),
  devEmit: (channel, payload) => send('dev-emit', channel, payload),
  dirname,
  discardDebugPackage: (id) => send('discardDebugPackage', id),
  downloadFile: (u, sD, dF, lP) => invoke('downloadFile', u, sD, dF, lP),
  encryptSecretSync: (plainText) => sendSync('encryptSecretSync', plainText),
  ensureMacosFolderPermission: (folderPath, prompt) =>
    invoke('ensureMacosFolderPermission', folderPath, prompt),
  executeQuery: (db, query, params) =>
    invoke('executeQuery', db, query, params),
  exportHtmlToPdf: (html, name) => invoke('exportHtmlToPdf', html, name),
  extname,
  extractFromRemoteJwpub: (source, outputDir, request) =>
    invoke('extractFromRemoteJwpub', source, outputDir, request),
  extractNestedZipEntry: (i, e, o, op) =>
    invoke('extractNestedZipEntry', i, e, o, op),
  fileUrlToPath,
  focusMainWindow: () => send('focusMainWindow'),
  focusMediaWindow: () => send('focusMediaWindow'),
  forgetRemoteViewDevice: (id) => invoke('forgetRemoteViewDevice', id),
  fs,
  getAllScreens: () => invoke('getAllScreens'),
  getAppDataPath: () => invoke('getAppDataPath'),
  getBetaUpdatesPath: () => invoke('getBetaUpdatesPath'),
  getBundledFfmpegPath: () => invoke('getBundledFfmpegPath'),
  getClockState: () => invoke('getClockState'),
  getGraphicsStatus: () => invoke('get-graphics-status'),
  getInstalledZoomVersion: () => invoke('getInstalledZoomVersion'),
  getKeyPressPermission: () => invoke('getKeyPressPermission'),
  getLocales: () => invoke('getLocales'),
  getLocalPathFromFileObject: (fo) => getPathFromFileObject(fo),
  getLowDiskSpaceStatus: () => invoke('getLowDiskSpaceStatus'),
  getMediaWindowCaptureSize: () => invoke('getMediaWindowCaptureSize'),
  getMediaWindowCaptureSourceId: () => invoke('getMediaWindowCaptureSourceId'),
  getRemoteViewDevices: () => invoke('getRemoteViewDevices'),
  getScreenAccessStatus: () => invoke('getScreenAccessStatus'),
  getSentryTags: () => sendSync('getSentryTagsSync') ?? {},
  getSharedDataPath: () => invoke('getSharedDataPath'),
  getSnapConnections: () => invoke('getSnapConnections'),
  getTimerRemoteFirewallStatus: (port) =>
    invoke('getTimerRemoteFirewallStatus', port),
  getUpdaterState: () => invoke('getUpdaterState'),
  getUpdatesDisabledPath: () => invoke('getUpdatesDisabledPath'),
  getUserDataPath: () => invoke('getUserDataPath'),
  getVideoDuration,
  getZipEntries: (p) => invoke('getZipEntries', p),
  getZoomLayoutTargets: (preferences, screens) =>
    invoke('getZoomLayoutTargets', preferences, screens),
  hideFileOnWindows,
  inferExtension,
  inspectPath: (p) => invoke('inspectPath', p),
  isDemoMode: IS_DEMO_MODE,
  isDev: IS_DEV,
  isDownloadComplete: (downloadId: string) =>
    invoke('isDownloadComplete', downloadId),
  isDownloadErrorExpected: () => invoke('isDownloadErrorExpected'),
  isOnline: () => invoke('isOnline'),
  isSecretEncryptionAvailableSync: () =>
    sendSync('isSecretEncryptionAvailableSync'),
  isSqliteDbCorrupt: (dbPath: string) => invoke('isSqliteDbCorrupt', dbPath),
  isUsablePath: (p) => invoke('isUsablePath', p),
  join,
  launchZoomMeeting,
  markUserWarnedAboutDiskSpace: () => send('markUserWarnedAboutDiskSpace'),
  moveMediaWindow: (t, w) => send('moveMediaWindow', t, w),
  moveTimerWindow: (t, w) => send('moveTimerWindow', t, w),
  navigateWebsiteWindow,
  normalize,
  onClockStateChanged: (cb) => listen('clockStateChanged', cb),
  onDevMenuCommand: (cb) => listen('dev-menu-command', cb),
  onDownloadCancelled: (cb) => listen('downloadCancelled', cb),
  onDownloadCompleted: (cb) => listen('downloadCompleted', cb),
  onDownloadError: (cb) => listen('downloadError', cb),
  onDownloadProgress: (cb) => listen('downloadProgress', cb),
  onDownloadStarted: (cb) => listen('downloadStarted', cb),
  onGpuCrashDetected: (cb) => listen('gpu-crash-detected', cb),
  onHardwareAccelerationTemporaryDisabled: (cb) =>
    listen('hardware-acceleration-temporary-disabled', cb),
  onLog: (cb) => listen('log', cb),
  onMediaConversionProgress: (cb) => listen('mediaConversionProgress', cb),
  onMediaWindowRendererGone: (cb) => listen('media-window-renderer-gone', cb),
  onPathProbeNetworkWarning: (cb) => listen('pathProbeNetworkWarning', cb),
  onRemoteViewEvent: (cb) => listen('remoteViewEvent', cb),
  onShortcut: (cb) => listen('shortcut', cb),
  onTimerWindowClosed: (cb) => listen('timerWindowClosed', cb),
  onUpdateAvailable: (cb) => listen('update-available', cb),
  onUpdateDownloaded: (cb) => listen('update-downloaded', cb),
  onUpdateDownloadProgress: (cb) => listen('update-download-progress', cb),
  onUpdateError: (cb) => listen('update-error', cb),
  onVideoCaptureCrashDetected: (cb) =>
    listen('video-capture-crash-detected', cb),
  onWatchFolderError: (cb) => listen('watchFolderError', cb),
  onWatchFolderUpdate: (cb) => listen('watchFolderUpdate', cb),
  onWebsiteLoadFailed: (cb) => listen('websiteLoadFailed', cb),
  onWebsiteWindowClosed: (cb) => listen('websiteWindowClosed', cb),
  openBugReport: (code) => send('openBugReport', code),
  openDiscussion: (c, t, p) => send('openDiscussion', c, t, p),
  openExternal: (w) => send('openExternal', w),
  openFileDialog: (s, f, d) => invoke('openFileDialog', s, f, d),
  openFolder: (path) => invoke('openFolder', path),
  openFolderDialog: () => invoke('openFolderDialog'),
  openKeyPressPermissionSettings: () => send('openKeyPressPermissionSettings'),
  openRemoteViewPairing: () => invoke('openRemoteViewPairing'),
  openWebsiteWindow,
  parse,
  parseMediaFile,
  passWafChallenge: (url) => invoke('passWafChallenge', url),
  pathToFileURL,
  pauseAllDownloads: () => send('pauseAllDownloads'),
  PLATFORM,
  quitAndInstall: () => send('quitAndInstall'),
  readdir: readDirectory,
  registerShortcut: (n, s) =>
    invokeWithoutResult('registerShortcut', 'registerShortcut', n, s),
  relaunchApp: () => send('relaunchApp'),
  remoteViewText: (t) => send('remoteViewText', t),
  remoteViewUpdate: (d) => send('remoteViewUpdate', d),
  removeListeners: (c) => removeAllIpcListeners(c),
  renameRemoteViewDevice: (id, name) =>
    invoke('renameRemoteViewDevice', id, name),
  resolve,
  restartZoomHelper: () => invoke('restartZoomHelper'),
  resumeAllDownloads: () => send('resumeAllDownloads'),
  saveFileDialog: (d, f) => invoke('saveFileDialog', d, f),
  sendDebugPackage: (request) => invoke('sendDebugPackage', request),
  sendDevMenuState: (state) => send('dev-menu-state', state),
  sendKeyTap: (k, m) => sendKeyTap(k, m),
  setAutoStartAtLogin: (v) => send('toggleOpenAtLogin', v),
  setClockCorrection: (on) => send('setClockCorrection', on),
  setDevFault: (fault, on) => send('dev-set-fault', fault, on),
  setElectronUrlVariables: (v) => send('setElectronUrlVariables', v),
  setExecutable: (p) => invoke('setExecutable', p),
  setGraphicsMode: (mode) =>
    invokeWithoutResult('setGraphicsMode', 'set-graphics-mode', mode),
  setPathProbeNotificationPaths: (paths) =>
    send('setPathProbeNotificationPaths', paths),
  showFileOnWindows,
  startRemoteView: (port) => invoke('startRemoteView', port),
  startZoomHelper: () => invoke('startZoomHelper'),
  stopRemoteView: () => send('stopRemoteView'),
  stopZoomHelper: () => send('stopZoomHelper'),
  toggleAuthorizedClose: (v) => send('authorizedClose', v),
  toggleMediaWindow: (s, f, w) => send('toggleMediaWindow', s, f, w),
  toggleTimerWindow: (s) => send('toggleTimerWindow', s),
  unregisterAllShortcuts: () => send('unregisterAllShortcuts'),
  unregisterShortcut: (s) => send('unregisterShortcut', s),
  unwatchFolders: () => invoke('unwatchFolders'),
  unzip: (i, o, op) => invoke('unzip', i, o, op),
  watchFolder: (p) => invoke('watchFolder', p),
  zoomCommand: (c) => invoke('zoomCommand', c),
  zoomTestParticipants: (r) => invoke('zoomTestParticipants', r),
  zoomWebsiteWindow,
};

contextBridge.exposeInMainWorld('electronApi', electronApi);
