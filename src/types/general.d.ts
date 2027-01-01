export interface Announcement {
  actions?: AnnouncementAction[];
  icon?: string;
  id: string;
  maxVersion?: string;
  message: string;
  minVersion?: string;
  persistent?: boolean;
  platform?: 'all' | 'none' | ('linux' | 'mac' | 'win')[];
  scope?: 'obs'[];
  type?: 'error' | 'info' | 'warning';
}
export type AnnouncementAction = 'docs' | 'repo' | 'translate' | 'update';

export interface CacheList<T = unknown> {
  list: T[];
  updated: Date | null | undefined;
}

export type FontName =
  | 'AbyssinicaSIL-Regular'
  | 'jw-icons-all'
  | 'NotoNaskhArabic-Bold'
  | 'NotoNastaliqUrdu-Bold'
  | 'NotoSansGurmukhi-Bold'
  | 'NotoSansKR'
  | 'NotoSansMalayalamSemiCondensed-Bold'
  | 'NotoSansOriya-Bold'
  | 'NotoSansSC'
  | 'NotoSansSC-Bold'
  | 'NotoSansTamil-Bold'
  | 'NotoSansTC'
  | 'NotoSansTC-Bold'
  | 'NotoSansTelugu-Bold'
  | 'NotoSerifArmenian-Bold'
  | 'NotoSerifBengali-Bold'
  | 'NotoSerifDevanagari-Bold'
  | 'NotoSerifGujarati-Bold'
  | 'NotoSerifHebrew-Bold'
  | 'NotoSerifKannada-Bold'
  | 'NotoSerifKhmer-Bold'
  | 'NotoSerifSinhala-Bold'
  | 'Wt-BaeumMyungjo'
  | 'Wt-ClearText-Bold'
  | 'WTClearTextGeorgian'
  | 'WTClearTextJapanese'
  | 'WTMannaSansKaren'
  | 'WTMannaSansMongolian'
  | 'WTMannaSansMyanmar'
  | 'WTMannaSansTibetan'
  | 'WTSetthaSpecial'
  | 'WTTextNew'
  | 'WTUKIJSpecial'
  | 'WTXBZSpecial';

/**
 * Identifies an OS/architecture combination that Electron is dropping
 * prebuilt support for in an upcoming major version.
 */

/**
 * Progress data emitted by electron-updater's `download-progress` event.
 * All fields are optional because they are relayed as-is over IPC.
 */
export interface UpdaterProgressInfo {
  bytesPerSecond?: number;
  delta?: number;
  percent?: number;
  total?: number;
  transferred?: number;
}

/**
 * The auto-updater lifecycle state, as tracked by the main process.
 * Lets the renderer catch up on an in-flight update (e.g. after the
 * window mounts late and missed the `update-available` event).
 */
export interface UpdaterState {
  phase: 'downloaded' | 'downloading' | null;
  progress: null | UpdaterProgressInfo;
  versionInfo: null | UpdateVersionInfo;
}

/**
 * SEC-6 (full-audit backlog): whether a pending update's version is
 * numerically lower than the currently-installed one - expected/legitimate
 * when switching off beta updates (allowDowngrade is always on for exactly
 * that reason), but previously surfaced with no indication to the user at
 * all. Purely informational - never blocks or gates the install.
 */
export interface UpdateVersionInfo {
  /**
   * Whether installing asks for administrator permission first (Windows
   * installs for all users), so the update never installs by itself and waits
   * for the user to choose to install it.
   */
  asksPermission?: boolean;
  /**
   * Whether this downloaded update has waited since an earlier session, so
   * it's installed now, after a countdown the user can postpone, rather than
   * when the app quits (Windows installs for one user).
   */
  installOnLaunch?: boolean;
  isDowngrade: boolean;
  version: string;
}

export interface UrlVariables {
  base: string;
  mediator: string;
  pubMedia: string;
}
