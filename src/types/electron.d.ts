import type { default as FsExtra } from 'fs-extra';
import type { IAudioMetadata, IOptions } from 'music-metadata';
import type { Stats, WriteFileOptions } from 'node:fs';
import type {
  DebugPackagePreview,
  DebugPackageRendererData,
  DebugPackageSendRequest,
  DebugPackageSendResult,
  SessionLogEntry,
} from 'src/types/debug-package';
import type {
  FileItem,
  JwSiteParams,
  QueryResponseItem,
  SettingsValues,
  VideoDuration,
} from 'src/types/electron';
import type {
  RemoteJwpubRequest,
  RemoteJwpubResult,
  RemoteJwpubSource,
} from 'src/types/fs';
import type { UpdaterState, UpdateVersionInfo } from 'src/types/general';
import type {
  PlaybackConversionProgress,
  PlaybackConversionRequest,
  PlaybackConversionResult,
} from 'src/types/media-conversion';
import type { GraphicsMode, GraphicsStatus } from 'src/types/settings';
import type {
  ZoomCommand,
  ZoomCommandResult,
  ZoomHelperStartResult,
  ZoomLayoutPreferences,
  ZoomLayoutScreens,
  ZoomLayoutTargets,
  ZoomTestParticipantsRequest,
  ZoomTestParticipantsResponse,
} from 'src/types/zoom';
import type {
  basename,
  changeExt,
  dirname,
  extname,
  join,
  normalize,
  parse,
  resolve,
} from 'upath';

import type { TimerData } from './timer';

/**
 * The app store a copy of M³ was installed from, which then delivers its
 * updates (see APP_STORE in src-electron/constants.ts).
 */
export type AppStore =
  'flathub' | 'mac-app-store' | 'microsoft-store' | 'snap-store';

/**
 * How far off the computer's clock is, as far as M³ knows (see
 * src-electron/main/clock.ts). Nothing to correct while it isn't known, when
 * the clock is right, and when the user turned this off.
 */
export interface ClockState {
  /** What to add to the computer's clock to get the correct time. */
  correctionMs: number;
  /**
   * It's off by more than M³ corrects: the date, the time or the time zone
   * isn't set right.
   */
  tooFarOff: boolean;
}

export interface ConversionOptions {
  /**
   * the HEIC file buffer
   */
  buffer: Uint8Array;
  /**
   * output format
   */
  format: 'JPEG' | 'PNG';
  /**
   * the JPEG compression quality, between 0 and 1
   * @default 0.92
   */
  quality?: number;
}

/**
 * Main-process events the dev-only Dev actions popup can have the main
 * process send to the main window, so their real handlers show what a user
 * would see (see devEmit).
 */
export type DevEmitChannel =
  | 'downloadError'
  | 'gpu-crash-detected'
  | 'hardware-acceleration-temporary-disabled'
  | 'media-window-renderer-gone'
  | 'pathProbeNetworkWarning'
  | 'update-error'
  | 'video-capture-crash-detected'
  | 'watchFolderError'
  | 'websiteLoadFailed';

/**
 * Failures the dev-only Dev actions popup can make the main process fake
 * (see setDevFault):
 * - failDownloads: every new download fails at once, as if the server
 *   answered 404;
 * - failPartialJwpubReads: reading single files of a JWPUB on the server
 *   fails, so the whole JWPUB is downloaded instead;
 * - lowDiskSpace: the low disk space check finds under 10 GB free.
 */
export type DevFault =
  'failDownloads' | 'failPartialJwpubReads' | 'lowDiskSpace';

/**
 * Dev-only commands sent from the main process's Demo menu to the main
 * window. The menu only exists in dev builds and the renderer listener
 * (src/boot/dev-menu.ts) no-ops unless `electronApi.isDev`, so these never
 * fire in production.
 */
export type DevMenuCommand =
  | { enabled: boolean; type: 'set-demo-enabled' }
  | { offline: boolean; type: 'set-offline' }
  | { type: 'dismiss-after-panel' }
  | { type: 'dismiss-before-panel' }
  | { type: 'finish-last-song' }
  | { type: 'jump-last-song' }
  | { type: 'jump-pre-meeting' }
  | { type: 'play-music' }
  | { type: 'reseed-demo' }
  | { type: 'reset-demo' }
  | { type: 'reshow-panels' }
  | { type: 'stop-music' }
  | { type: 'toggle-media-window' }
  | { type: 'toggle-timer-window' };

/**
 * Toggle state the renderer reports back so the Demo menu's checkbox and
 * enabled/disabled states reflect the current runtime state.
 */
export interface DevMenuState {
  demoEnabled: boolean;
  /** Whether the app is simulating an offline connection. */
  offline: boolean;
}

export type DiscussionCategory =
  'general' | 'ideas' | 'polls' | 'q-a' | 'translations';

export type Display = Electron.Display & {
  mainWindow?: boolean;
  mainWindowBounds?: Electron.Rectangle;
  mediaWindow?: boolean;
  timerWindow?: boolean;
};

export interface ElectronApi {
  /**
   * Allows the timer remote through Windows Firewall, after Windows asks for
   * an administrator's permission, then checks again that it worked.
   */
  allowTimerRemoteThroughFirewall: (
    port: number,
  ) => Promise<TimerRemoteFirewallAllowResult>;
  /**
   * The app store this copy of M³ came from, which updates it; null for M³'s
   * own installers, the AppImage and the portable build.
   */
  /** Sends a window's log entries to the session log (src/boot/session-log.ts). */
  appendSessionLog: (entries: SessionLogEntry[]) => void;
  appStore: AppStore | null;
  askForMediaAccess: () => void;
  basename: typeof basename;
  /**
   * Builds a debug package from what the main window adds, and returns it
   * exactly as it would be sent, for the user to check first.
   */
  buildDebugPackage: (
    data: DebugPackageRendererData,
  ) => Promise<DebugPackagePreview>;
  cancelAllDownloads: () => void;
  /**
   * Stops a conversion started by convertForPlayback, even before its ffmpeg
   * has started. False if none was under way.
   */
  cancelPlaybackConversion: (id: string) => Promise<boolean>;
  changeExt: typeof changeExt;
  checkForUpdates: () => void;
  /** Stops accepting pairing codes (M3's pairing screen closed). */
  closeRemoteViewPairing: () => void;
  closeSqliteConnection: (dbPath: string) => Promise<void>;
  closeSqliteConnections: () => Promise<void>;
  closeWebsiteWindow: () => void;
  /**
   * Converts a file this computer can't play into an H.264 / AAC MP4 (an
   * AAC M4A for an .m4a) at `request.outputPath`, which must be in the
   * app's Temp folder, with progress on onMediaConversionProgress. Rejects
   * with a message containing "conversion-cancelled" once cancelled.
   */
  convertForPlayback: (
    ffmpegPath: string,
    request: PlaybackConversionRequest,
  ) => Promise<PlaybackConversionResult>;
  convertHeic: (image: ConversionOptions) => Promise<ArrayBuffer>;
  /** How many database reads failed since launch: those answer an empty list. */
  countFailedSqliteReads: () => Promise<number>;
  createVideoFromNonVideo: (
    originalFile: string,
    ffmpegPath: string,
    outputDir: string,
  ) => Promise<string>;
  /**
   * Decrypts a secret previously encrypted with {@link encryptSecretSync}.
   * @param cipherText The stored value to decrypt
   */
  decryptSecretSync: (cipherText: string) => string;
  /**
   * Converts a non-video file into a video file.
   *
   * @param originalFile - The path to the original non-video file.
   * @param ffmpegPath - The path to the FFmpeg executable.
   * @param outputDir - Where to write it: the app's Temp folder (getTempPath),
   * the only folder the main process accepts.
   * @returns A promise that resolves to the path of the converted video file.
   */
  /**
   * Dev builds only: has the main process send `channel` to the main window,
   * as if what it reports had happened. Does nothing in production.
   */
  devEmit: (channel: DevEmitChannel, payload?: unknown) => void;
  dirname: typeof dirname;
  /** Forgets a debug package the user closed without sending. */
  discardDebugPackage: (id: string) => void;
  downloadFile: (
    url: string,
    saveDir: string,
    destFilename?: string,
    lowPriority?: boolean,
  ) => Promise<null | { key: string; saveDir: string }>;
  /**
   * Encrypts a secret (e.g. the OBS websocket password) using the OS
   * keychain, so it isn't persisted to disk as plain text.
   * @param plainText The secret to encrypt
   */
  encryptSecretSync: (plainText: string) => string;
  ensureMacosFolderPermission: (
    folderPath: string,
    prompt?: boolean,
  ) => Promise<MacosFolderPermissionResult>;
  executeQuery: <T extends object = QueryResponseItem>(
    dbPath: string,
    query: string,
    params?: (null | number | string)[],
  ) => Promise<T[]>;
  /**
   * Renders HTML to a PDF (through Chromium, so every script and writing
   * direction comes out right) and lets the user choose where to save it.
   */
  exportHtmlToPdf: (
    html: string,
    defaultFileName: string,
  ) => Promise<ExportPdfResult>;
  extname: typeof extname;
  /**
   * Extracts the database and/or named files of a JWPUB's contents from
   * the server with HTTP range requests, without downloading the JWPUB.
   */
  extractFromRemoteJwpub: (
    source: RemoteJwpubSource,
    outputDir: string,
    request: RemoteJwpubRequest,
  ) => Promise<RemoteJwpubResult>;
  extractNestedZipEntry: (
    input: string,
    outerEntryName: string,
    output: string,
    opts: ExtractNestedZipEntryOptions,
  ) => Promise<UnzipResult>;
  /**
   * Converts a file URL to a file path.
   *
   * @param fileurl File URL
   * @returns File path
   *
   * @example
   * fileUrlToPath('file:///home/user/document.pdf')
   *   // => '/home/user/document.pdf'
   */
  fileUrlToPath: (url?: string) => string;
  focusMainWindow: () => void;
  focusMediaWindow: () => void;
  /** Forgets a paired device: its open remote view stops at once. */
  forgetRemoteViewDevice: (id: string) => Promise<boolean>;
  fs: ElectronFsApi;
  getAllScreens: () => Promise<Display[]>;
  getAppDataPath: () => Promise<string>;
  getBetaUpdatesPath: () => Promise<string>;
  /** The FFmpeg that ships with M³, if any (see src-electron/main/ffmpeg.ts). */
  getBundledFfmpegPath: () => Promise<null | string>;
  /** How far off the computer's clock is (see src/utils/correct-time.ts). */
  getClockState: () => Promise<ClockState>;
  getGraphicsStatus: () => Promise<GraphicsStatus>;
  /**
   * The installed Zoom's version, from its files (Windows and macOS); null
   * where it can't be told.
   */
  getInstalledZoomVersion: () => Promise<null | string>;
  /** Null where the system asks no permission for it (not macOS). */
  getKeyPressPermission: () => Promise<KeyPressPermission | null>;
  getLocales: () => Promise<string[]>;
  getLocalPathFromFileObject: (fileObject: File | string | undefined) => string;
  getLowDiskSpaceStatus: () => Promise<boolean>;
  /**
   * The media window's size in device pixels: the most a capture of it
   * should ask for (see getMediaWindowCaptureSourceId). Null if there's no
   * media window.
   */
  getMediaWindowCaptureSize: () => Promise<null | {
    height: number;
    width: number;
  }>;
  /**
   * Returns a capture-source id (via webContents.getMediaSourceId) scoped to
   * the calling renderer, for mirroring the media window's live composited
   * output into a preview instead of re-decoding the same file a second
   * time. Null if there's no media window (or it's been destroyed).
   */
  getMediaWindowCaptureSourceId: () => Promise<null | string>;
  /** The devices paired with the remote view (kept per computer). */
  getRemoteViewDevices: () => Promise<RemoteViewDevice[]>;
  getScreenAccessStatus: () => Promise<MediaAccessStatus>;
  /**
   * The main process's tags for Sentry events (see getSentryTags in
   * src-electron/main/sentry-tags.ts), for the renderer's events too.
   */
  getSentryTags: () => Record<string, string>;
  getSharedDataPath: () => Promise<null | string>;
  /**
   * Which of the snap's interfaces that the user connects themselves are
   * connected, from snapctl (see src-electron/main/snap.ts). Null outside
   * M³'s snap.
   */
  getSnapConnections: () => Promise<null | SnapConnections>;
  /**
   * Whether Windows Firewall lets other devices reach the timer remote on
   * the networks this computer is on.
   */
  getTimerRemoteFirewallStatus: (
    port: number,
  ) => Promise<TimerRemoteFirewallStatus>;
  /**
   * Returns the auto-updater's current lifecycle state (downloading /
   * downloaded) so the renderer can catch up on an update that started
   * before it mounted and missed the push events.
   */
  getUpdaterState: () => Promise<UpdaterState>;
  getUpdatesDisabledPath: () => Promise<string>;
  getUserDataPath: () => Promise<string>;
  /**
   * Parses metadata from a media file.
   *
   * @param filePath - The path to the media file to be parsed.
   * @param options - Optional configuration for parsing the media file.
   * @returns A promise that resolves to the metadata of the media file.
   */
  getVideoDuration: (filePath: string) => Promise<VideoDuration>;
  getZipEntries: (zipPath: string) => Promise<Record<string, number>>;
  /**
   * Where the Zoom window layout puts Zoom's meeting windows and M³'s main
   * window on the screens connected now (Windows only, else null).
   */
  getZoomLayoutTargets: (
    preferences: ZoomLayoutPreferences,
    screens?: ZoomLayoutScreens,
  ) => Promise<null | ZoomLayoutTargets>;
  hideFileOnWindows: (filePath: string) => Promise<void>;
  inferExtension: (filename: string, filetype?: string) => Promise<string>;
  /** Tries to write to a folder, and says what went wrong when it can't. */
  inspectPath: (path: string) => Promise<PathProbe>;
  /** `true` when the app was launched with `M3_DEMO_MODE` set, for automated screenshotting. */
  isDemoMode: boolean;
  /** `true` for a local dev build (`quasar dev`), `false` for packaged/prod/test builds. */
  isDev: boolean;
  isDownloadComplete: (downloadId: string) => Promise<boolean | null>;
  isDownloadErrorExpected: () => Promise<boolean>;
  /**
   * Checks internet connectivity from the main process, where the
   * `is-online` package's outbound IP-lookup requests (icanhazip.com,
   * ipify.org, etc.) aren't subject to the renderer's locked-down
   * `connect-src` CSP.
   */
  isOnline: () => Promise<boolean>;
  /**
   * Whether {@link encryptSecretSync} can actually encrypt (the OS
   * keychain/secret-service is available). When `false`, secrets like the
   * OBS password are stored as plain text - the renderer should warn the
   * user rather than silently accepting that.
   */
  isSecretEncryptionAvailableSync: () => boolean;
  /**
   * Whether the SQLite file at `dbPath` is damaged beyond reading ("file is
   * not a database" / "database disk image is malformed"), so it has to be
   * replaced. A locked, missing or otherwise unavailable file is not
   * corruption and resolves `false`.
   */
  isSqliteDbCorrupt: (dbPath: string) => Promise<boolean>;
  /** Whether M³ can use a folder: {@link inspectPath} without the reason. */
  isUsablePath: (path: string) => Promise<boolean>;
  join: typeof join;
  launchZoomMeeting: (meetingId: string) => void;
  /**
   * Tells the main process the user has seen a disk space warning, so it
   * stops reporting disk-full errors.
   */
  markUserWarnedAboutDiskSpace: () => void;
  moveMediaWindow: (
    targetScreenNumber?: number,
    windowedMode?: boolean,
  ) => void;
  moveTimerWindow: (
    targetScreenNumber?: number,
    windowedMode?: boolean,
  ) => void;
  navigateWebsiteWindow: (action: NavigateWebsiteAction) => void;
  normalize: typeof normalize;
  /**
   * Subscribes to dev-only commands from the main process's Demo menu
   * (present only in dev builds). Returns an unsubscribe function.
   */
  onClockStateChanged: (callback: (state: ClockState) => void) => () => void;
  onDevMenuCommand: (callback: (command: DevMenuCommand) => void) => () => void;
  onDownloadCancelled: (callback: (args: { id: string }) => void) => void;
  onDownloadCompleted: (
    callback: (args: { filePath: string; id: string }) => void,
  ) => void;
  onDownloadError: (
    callback: (args: { diskFull: boolean; id: string }) => void,
  ) => void;
  onDownloadProgress: (
    callback: (args: {
      bytesReceived: number;
      id: string;
      percentCompleted: number;
    }) => void,
  ) => void;
  onDownloadStarted: (
    callback: (args: {
      filename: string;
      id: string;
      totalBytes: number;
    }) => void,
  ) => void;
  onGpuCrashDetected: (callback: () => void) => void;
  onHardwareAccelerationTemporaryDisabled: (callback: () => void) => void;
  onLog: (
    callback: (args: {
      ctx: Record<string, unknown>;
      level: 'error' | 'info' | 'warn';
      msg: string;
    }) => void,
  ) => void;
  onMediaConversionProgress: (
    callback: (progress: PlaybackConversionProgress) => void,
  ) => () => void;
  onMediaWindowRendererGone: (
    callback: (args: { reloading: boolean }) => void,
  ) => void;
  onPathProbeNetworkWarning: (callback: () => void) => void;
  /** What the remote view does: devices pairing, the code changing... */
  onRemoteViewEvent: (callback: (event: RemoteViewEvent) => void) => () => void;
  onShortcut: (
    callback: (args: { shortcut: keyof SettingsValues }) => void,
  ) => void;
  onTimerWindowClosed: (callback: () => void) => () => void;
  onUpdateAvailable: (callback: (args: UpdateVersionInfo) => void) => void;
  onUpdateDownloaded: (callback: (args: UpdateVersionInfo) => void) => void;
  onUpdateDownloadProgress: (
    callback: (args: {
      bytesPerSecond: number;
      delta: number;
      percent: number;
      total: number;
      transferred: number;
    }) => void,
  ) => void;
  /** An update M³ can't install, and why: the user can do something about it. */
  onUpdateError: (
    callback: (reason: 'disk-full' | 'read-only-volume') => void,
  ) => void;
  onVideoCaptureCrashDetected: (callback: () => void) => void;
  onWatchFolderError: (
    callback: (args: {
      folderPath: string;
      isPossiblyNetwork: boolean;
    }) => void,
  ) => void;
  onWatchFolderUpdate: (
    callback: (args: {
      changedPath: string;
      day: string;
      event: string;
    }) => void,
  ) => void;
  /** The website window couldn't load a page for want of a network. */
  onWebsiteLoadFailed: (callback: () => void) => () => void;
  onWebsiteWindowClosed: (callback: () => void) => () => void;
  /**
   * Opens GitHub's bug report form with M³'s version and the operating
   * system filled in, and a debug package's code if there is one.
   */
  openBugReport: (debugPackageCode?: string) => void;
  openDiscussion: (
    category: DiscussionCategory,
    title: string,
    params?: string,
  ) => void;
  openExternal: (website: ExternalWebsite) => void;
  openFileDialog: (
    single?: boolean,
    filter?: FileDialogFilter,
    defaultPath?: string,
  ) => Promise<Electron.OpenDialogReturnValue | undefined>;
  openFolder: (path: string) => Promise<string>;
  openFolderDialog: () => Promise<Electron.OpenDialogReturnValue | undefined>;
  openKeyPressPermissionSettings: () => void;
  /** Starts showing pairing codes (M3's pairing screen opened). */
  openRemoteViewPairing: () => Promise<RemoteViewPairingOpened>;
  openWebsiteWindow: (websiteParams?: JwSiteParams) => void;
  parse: typeof parse;
  parseMediaFile: (
    filePath: string,
    options?: IOptions,
  ) => Promise<IAudioMetadata>;
  /**
   * Clears a bot challenge on the configured Website's WOL host so requests
   * to it can be retried.
   * @param url The URL whose request was challenged
   * @returns Whether the challenge was cleared
   */
  passWafChallenge: (url: string) => Promise<boolean>;
  /**
   * Converts a file path to a file url.
   *
   * @param path File path
   * @returns File URL
   *
   * @example
   * pathToFileURL('/home/user/document.pdf')
   *   // => 'file:///home/user/document.pdf'
   */
  pathToFileURL: (path: string) => string;
  pauseAllDownloads: () => void;
  PLATFORM: string;
  quitAndInstall: () => void;
  readdir: (
    path: string,
    withSizes?: boolean,
    recursive?: boolean,
  ) => Promise<FileItem[]>;
  registerShortcut: (name: keyof SettingsValues, shortcut: string) => void;
  relaunchApp: () => void;
  /** The remote view page's few words, in M3's language. */
  remoteViewText: (text: Record<string, string>) => void;
  /** The latest state, pushed to every paired remote view. */
  remoteViewUpdate: (data: RemoteViewData) => void;
  removeListeners: (channel: ElectronIpcListenKey) => void;
  renameRemoteViewDevice: (id: string, name: string) => Promise<boolean>;
  resolve: typeof resolve;
  restartZoomHelper: () => Promise<ZoomHelperStartResult>;
  resumeAllDownloads: () => void;
  saveFileDialog: (
    defaultPath: string,
    filter?: FileDialogFilter,
  ) => Promise<Electron.SaveDialogReturnValue | undefined>;
  /** Sends the parts of a debug package the user chose, privately. */
  sendDebugPackage: (
    request: DebugPackageSendRequest,
  ) => Promise<DebugPackageSendResult>;
  /**
   * Reports the current dev-only toggle state (demo mode, offline
   * simulation) back to the main process so the Demo menu's checkboxes and
   * enabled/disabled states stay in sync. No-op outside dev builds.
   */
  sendDevMenuState: (state: DevMenuState) => void;
  /**
   * Taps a key, optionally with modifier keys held down.
   * @param key The key to tap.
   * @param modifiers Modifier keys to hold while tapping.
   */
  sendKeyTap: (key: string, modifiers?: string[]) => void;
  setAutoStartAtLogin: (value: boolean) => void;
  /** Turns measuring how far off the computer's clock is on or off. */
  setClockCorrection: (on: boolean) => void;
  /**
   * Dev builds only: turns one of the main process's faked failures on or
   * off. Does nothing in production.
   */
  setDevFault: (fault: DevFault, on: boolean) => void;
  setElectronUrlVariables: (variables: string) => void;
  /**
   * Gives a file the executable bit, on the platforms that have one.
   *
   * @param path - The file to make executable.
   * @returns Whether the file can be executed afterwards. Always true on
   *   Windows, which has no such bit.
   */
  setExecutable: (path: string) => Promise<boolean>;
  setGraphicsMode: (mode: GraphicsMode) => void;
  setPathProbeNotificationPaths: (paths: string[]) => void;
  showFileOnWindows: (filePath: string) => Promise<void>;
  /** Serves the remote view (a read-only page) on the local network. */
  startRemoteView: (port: number) => Promise<RemoteViewStatus>;
  startZoomHelper: () => Promise<ZoomHelperStartResult>;
  stopRemoteView: () => void;
  stopZoomHelper: () => void;
  toggleAuthorizedClose: (authorized: boolean) => void;
  toggleMediaWindow: (
    show: boolean,
    enableFadeTransitions?: boolean,
    prefersWindowed?: boolean,
  ) => void;
  toggleTimerWindow: (show: boolean) => void;
  unregisterAllShortcuts: () => void;
  unregisterShortcut: (shortcut: string) => void;
  unwatchFolders: () => Promise<void>;
  unzip: (
    input: string,
    output: string,
    opts?: UnzipOptions,
  ) => Promise<UnzipResult[]>;
  watchFolder: (path: string) => Promise<void>;
  /** Runs one complete Zoom action through the Zoom helper. */
  zoomCommand: (command: ZoomCommand) => Promise<ZoomCommandResult>;
  /**
   * Development builds only: test participants joining the Zoom test
   * meeting from .env.zoom-test (see scripts/zoom-live/participants.mjs).
   */
  zoomTestParticipants: (
    request: ZoomTestParticipantsRequest,
  ) => Promise<ZoomTestParticipantsResponse>;
  zoomWebsiteWindow: (direction: 'in' | 'out') => void;
}

/**
 * The subset of fs-extra actually used by renderer code, exposed across the
 * context bridge instead of the full fs-extra module so the renderer cannot
 * reach filesystem capabilities (e.g. symlinks, permission changes, raw
 * streams) that no app feature needs.
 *
 * The passthrough fs methods below (copyFile, readFile, readJSON, rename,
 * stat, writeFile) are hand-typed instead of picked from `typeof FsExtra`:
 * @types/fs-extra re-exports these from Node's plain callback/sync `fs`
 * types, which don't reflect that fs-extra wraps them with `universalify`
 * to also support promises. Picking from the merged type produces target
 * signatures the actual (string-path-only) promise-based values can't
 * satisfy.
 */
export type ElectronFsApi = Pick<
  typeof FsExtra,
  | 'copy'
  | 'emptyDir'
  | 'ensureDir'
  | 'ensureFile'
  | 'move'
  | 'pathExists'
  | 'remove'
> & {
  copyFile: (src: string, dest: string, mode?: number) => Promise<void>;
  readFile: {
    (
      path: string,
      options?: null | undefined | { encoding?: null; flag?: string },
    ): Promise<Buffer>;
    (
      path: string,
      options: BufferEncoding | { encoding: BufferEncoding; flag?: string },
    ): Promise<string>;
    (
      path: string,
      options?:
        | null
        | string
        | undefined
        | {
            encoding?: BufferEncoding | null;
            flag?: string;
          },
    ): Promise<Buffer | string>;
  };
  readJSON: (
    file: string,
    options?:
      | null
      | string
      | undefined
      | {
          encoding?: string;
          flag?: string;
          throws?: boolean;
        },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ) => Promise<any>;
  rename: (oldPath: string, newPath: string) => Promise<void>;
  /** Deletes a folder only if it's empty, unlike `remove`. */
  rmdir: (path: string) => Promise<void>;
  stat: (path: string) => Promise<Stats>;
  writeFile: (
    path: string,
    data: NodeJS.ArrayBufferView | string,
    options?: BufferEncoding | WriteFileOptions,
  ) => Promise<void>;
};

// ipcMain.handle / ipcRenderer.invoke channels
export type ElectronIpcInvokeKey =
  | 'allowTimerRemoteThroughFirewall'
  | 'buildDebugPackage'
  | 'cancelPlaybackConversion'
  | 'closeSqliteConnection'
  | 'closeSqliteConnections'
  | 'convertForPlayback'
  | 'convertHeic'
  | 'countFailedSqliteReads'
  | 'createVideoFromNonVideo'
  | 'downloadFile'
  | 'ensureMacosFolderPermission'
  | 'executeQuery'
  | 'exportHtmlToPdf'
  | 'extractFromRemoteJwpub'
  | 'extractNestedZipEntry'
  | 'forgetRemoteViewDevice'
  | 'get-graphics-status'
  | 'getAllScreens'
  | 'getAppDataPath'
  | 'getBetaUpdatesPath'
  | 'getBundledFfmpegPath'
  | 'getClockState'
  | 'getInstalledZoomVersion'
  | 'getKeyPressPermission'
  | 'getLocales'
  | 'getLowDiskSpaceStatus'
  | 'getMediaWindowCaptureSize'
  | 'getMediaWindowCaptureSourceId'
  | 'getRemoteViewDevices'
  | 'getScreenAccessStatus'
  | 'getSharedDataPath'
  | 'getSnapConnections'
  | 'getTimerRemoteFirewallStatus'
  | 'getUpdaterState'
  | 'getUpdatesDisabledPath'
  | 'getUserDataPath'
  | 'getZipEntries'
  | 'getZoomLayoutTargets'
  | 'inspectPath'
  | 'isDownloadComplete'
  | 'isDownloadErrorExpected'
  | 'isOnline'
  | 'isSqliteDbCorrupt'
  | 'isUsablePath'
  | 'openFileDialog'
  | 'openFolder'
  | 'openFolderDialog'
  | 'openRemoteViewPairing'
  | 'passWafChallenge'
  | 'registerShortcut'
  | 'renameRemoteViewDevice'
  | 'restartZoomHelper'
  | 'saveFileDialog'
  | 'sendDebugPackage'
  | 'set-graphics-mode'
  | 'setExecutable'
  | 'startRemoteView'
  | 'startSecurityScopedAccess'
  | 'startZoomHelper'
  | 'unwatchFolders'
  | 'unzip'
  | 'watchFolder'
  | 'zoomCommand'
  | 'zoomTestParticipants';

// BrowserWindow.webContents.send / ipcRenderer.on channels
export type ElectronIpcListenKey =
  | 'attemptedClose'
  | 'clockStateChanged'
  | 'dev-menu-command'
  | 'downloadCancelled'
  | 'downloadCompleted'
  | 'downloadError'
  | 'downloadProgress'
  | 'downloadStarted'
  | 'gpu-crash-detected'
  | 'hardware-acceleration-temporary-disabled'
  | 'log'
  | 'media-window-renderer-gone'
  | 'mediaConversionProgress'
  | 'pathProbeNetworkWarning'
  | 'remoteViewEvent'
  | 'screenChange'
  | 'screenPrefsChange'
  | 'setShouldQuit'
  | 'shortcut'
  | 'syncMeetingSchedule'
  | 'timerWindowClosed'
  | 'update-available'
  | 'update-download-progress'
  | 'update-downloaded'
  | 'update-error'
  | 'video-capture-crash-detected'
  | 'watchFolderError'
  | 'watchFolderUpdate'
  | 'websiteLoadFailed'
  | 'websiteWindowClosed';

// ipcMain.on / ipcRenderer.send channels
export type ElectronIpcSendKey =
  | 'appendSessionLog'
  | 'askForMediaAccess'
  | 'authorizedClose'
  | 'cancelAllDownloads'
  | 'capturePreloadError'
  | 'checkForUpdates'
  | 'closeRemoteViewPairing'
  | 'dev-emit'
  | 'dev-menu-state'
  | 'dev-set-fault'
  | 'discardDebugPackage'
  | 'focusMainWindow'
  | 'focusMediaWindow'
  | 'launchZoomMeeting'
  | 'markUserWarnedAboutDiskSpace'
  | 'moveMediaWindow'
  | 'moveTimerWindow'
  | 'navigateWebsiteWindow'
  | 'openBugReport'
  | 'openDiscussion'
  | 'openExternal'
  | 'openKeyPressPermissionSettings'
  | 'pauseAllDownloads'
  | 'quitAndInstall'
  | 'relaunchApp'
  | 'remoteViewText'
  | 'remoteViewUpdate'
  | 'resumeAllDownloads'
  | 'setClockCorrection'
  | 'setElectronUrlVariables'
  | 'setPathProbeNotificationPaths'
  | 'stopRemoteView'
  | 'stopZoomHelper'
  | 'toggleMediaWindow'
  | 'toggleOpenAtLogin'
  | 'toggleTimerWindow'
  | 'toggleWebsiteWindow'
  | 'unregisterAllShortcuts'
  | 'unregisterShortcut'
  | 'websiteWindowClosed'
  | 'zoomWebsiteWindow';

// ipcMain.on with event.returnValue / ipcRenderer.sendSync channels
export type ElectronIpcSendSyncKey =
  | 'decryptSecretSync'
  | 'encryptSecretSync'
  | 'getSentryTagsSync'
  | 'isSecretEncryptionAvailableSync';

export interface ExportPdfResult {
  /** The user closed the save dialog without choosing a file. */
  canceled: boolean;
  /**
   * 'invalid-html', 'file-not-writable' (the chosen file is locked by
   * another program, read-only, or in a protected folder), or the message of
   * any other failure.
   */
  error?: string;
  filePath?: string;
}

export type ExternalWebsite = 'docs' | 'latestRelease' | 'repo';

export interface ExtractNestedZipEntryOptions {
  innerEntryName?: string;
  /** With innerEntryNameSuffix, the entry must match both. */
  innerEntryNamePrefix?: string;
  innerEntryNameSuffix?: string;
  maxEntrySize?: number;
  maxTotalSize?: number;
}

export type FileDialogFilter =
  'image' | 'image+pdf' | 'json' | 'jwpub' | 'jwpub+image' | 'jwpub+image+pdf';

/** Whether macOS lets M³ press keys in other programs. */
export interface KeyPressPermission {
  granted: boolean;
  /** The page of System Settings that has it, on this version of macOS. */
  page: 'accessibility' | 'device-control' | 'override';
}

export interface MacosFolderPermissionResult {
  errorCode?: string;
  path: string;
  selectedPath?: string;
  status: 'cancelled' | 'failed' | 'granted' | 'not-needed';
}

export type MediaAccessStatus =
  'denied' | 'granted' | 'not-determined' | 'restricted' | 'unknown';

export type NavigateWebsiteAction = 'back' | 'forward' | 'refresh';

/** Whether M³ can use a folder, and if not, what it ran into. */
export type PathProbe =
  | {
      /** The filesystem error's code, such as EACCES, when it has one. */
      code?: string;
      /** The error's own message. */
      message: string;
      /** What M³ was doing: writing a file, or reading one already there. */
      stage?: PathProbeStage;
      usable: false;
    }
  | { usable: true };

export type PathProbeStage = 'cleanup' | 'read-existing' | 'write';

/** Sentry capture context a preload error can carry to the main process. */
export interface PreloadErrorContext {
  contexts?: Record<string, Record<string, unknown>>;
}

/**
 * A preload error forwarded to the main process over the
 * `capturePreloadError` channel. The preload's isolated world has no Sentry
 * client, so the main process reports it. Plain data only: a raw Error
 * loses `code`/`syscall` (used for Sentry grouping) to structured clone.
 */
export interface PreloadErrorReport {
  context?: PreloadErrorContext;
  error: SerializedPreloadError;
}

/**
 * What the remote view's page shows: the timer's state (when the remote view
 * shows the timer), the raised hands, and the remote view's own settings.
 */
export interface RemoteViewData extends TimerData {
  /**
   * What to add to the computer's clock, which the page follows, for the
   * time of day (see ClockState); absent: nothing.
   */
  clockCorrectionMs?: number;
  /**
   * Counts down to the meeting's start from this many minutes before it
   * (from the meeting schedule, not the timer); 0 or absent: no countdown.
   */
  countdownMinutes?: number;
  /** The focus layout: a progress ring, and the raised hands beside it. */
  focusLayout?: boolean;
  /** Show raised hands as the list even without the focus layout or media. */
  handsAsList?: boolean;
  /** Whether the page keeps the device's screen on (an M3 setting). */
  keepAwake?: boolean;
  /** What the media window shows, while the remote view shows media (beta). */
  media?: null | RemoteViewMedia;
}

/** A device paired with the remote view (see remote-view-devices.ts). */
export interface RemoteViewDevice {
  /** The browser's user agent when it paired. */
  agent: string;
  /** Whether it has the remote view open right now. */
  connected: boolean;
  id: string;
  lastSeenAt: number;
  name: string;
  pairedAt: number;
}

/** What the remote view tells M3 as it happens. */
export type RemoteViewEvent =
  | { address: string; failures: number; type: 'guessing' }
  | { device: RemoteViewDevice; type: 'paired' }
  | { devices: RemoteViewDevice[]; type: 'devices' }
  | { state: RemoteViewPairingState; type: 'pairing' };

/** What the media window shows, for the remote view's media mirror. */
export interface RemoteViewMedia {
  /** Seconds; 0 for a picture. */
  duration: number;
  /**
   * Where a trimmed video or song stops (seconds into its file); absent:
   * at its end.
   */
  end?: number;
  /** A song or other audio file has no picture: its title and time left. */
  kind: 'audio' | 'image' | 'video';
  /** Whether it plays again from its start (or its trimmed start) at its end. */
  loop?: boolean;
  paused: boolean;
  /** Seconds into it, as the media window last reported (see positionAt). */
  position: number;
  /**
   * When `position` was the media window's, by this computer's clock (ms):
   * the page carries it on from then by M3's clock (see /api/clock), so the
   * network's delay doesn't put a video behind.
   */
  positionAt: number;
  /** Playback speed. */
  rate: number;
  /**
   * The picture or video the device plays itself. From the renderer, the
   * file's URL; the main process swaps it for the one-time address it serves
   * that file at (see remote-view-media.ts), so no path reaches a device.
   */
  source?: string;
  /**
   * Where a trimmed video or song starts (seconds into its file); absent:
   * at 0.
   */
  start?: number;
  /**
   * Asked to play, not playing in the media window yet (`paused` until it
   * does): the page holds its frame without showing it as paused.
   */
  starting?: boolean;
  title?: string;
  /** How the media window shows a picture: zoomed, and moved (in its widths). */
  view?: { x: number; y: number; zoom: number };
}

/** The pairing state when M3 opens its pairing screen, with the addresses. */
export type RemoteViewPairingOpened = RemoteViewPairingState & {
  urls: string[];
};

/**
 * The code a device can pair with, while M3 shows it: 6 digits, a new one
 * every minute; the key goes in the QR code's link and works once.
 */
export type RemoteViewPairingState =
  | { code: string; expiresAt: number; key: string; open: true }
  | { open: false };

export interface RemoteViewStatus {
  /** `invalid-port`, `port-in-use` or `start-failed`. */
  error?: string;
  running: boolean;
  /** Where the page can be opened from other devices on the network, best first. */
  urls: string[];
}

export interface SerializedPreloadError {
  code?: string;
  message: string;
  name: string;
  stack?: string;
  syscall?: string;
}

/**
 * Which of the snap's interfaces that the user connects themselves (see
 * SNAP_MANUAL_INTERFACES in src/constants/snap.ts) are connected. An
 * interface snapctl couldn't tell about is left out.
 */
export type SnapConnections = Partial<Record<SnapInterface, boolean>>;

/**
 * One of the snap's interfaces that the Snap Store doesn't connect by
 * itself (see SNAP_MANUAL_INTERFACES in src/constants/snap.ts).
 */
export type SnapInterface = 'password-manager-service' | 'removable-media';

export interface TimerRemoteFirewallAllowResult {
  /**
   * `cancelled`: the permission was refused. `still-blocked`: done, but
   * something M³ can't change still blocks it, such as an organization's
   * rule.
   */
  outcome: 'allowed' | 'cancelled' | 'failed' | 'still-blocked';
  /** The firewall's state afterwards. */
  status: TimerRemoteFirewallStatus;
}

/**
 * Whether Windows Firewall lets other devices reach the timer remote, on the
 * network types this computer is on now: no rule allows it (`not-allowed`), a
 * rule blocks it (`blocked`), or the firewall blocks every incoming
 * connection there (`blocks-all`). `unknown` when the computer isn't on a
 * network or the check couldn't read the firewall; `unsupported` outside
 * Windows and in the Microsoft Store build, whose package allows it.
 */
export type TimerRemoteFirewallState =
  | 'allowed'
  | 'blocked'
  | 'blocks-all'
  | 'not-allowed'
  | 'unknown'
  | 'unsupported';

export interface TimerRemoteFirewallStatus {
  state: TimerRemoteFirewallState;
}

export interface UnzipOptions {
  includes?: string[];
}

export interface UnzipResult {
  path: string;
}
