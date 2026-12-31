import type { MessageSchema } from 'boot/i18n';
import type { LanguageValue } from 'src/constants/locales';
import type { RESOLUTIONS } from 'src/constants/settings';

import type { JwLangCode } from './jw/lang';
import type { MediaSectionIdentifier } from './media';
import type {
  MeetingChecklistCategory,
  MeetingChecklistItem,
} from './meeting-quick-actions';
import type { TimerCountdownDisplay, TimerTimeOfDayDisplay } from './timer';

/**
 * How M³ uses the GPU: everything accelerated, interface rasterised on the
 * CPU while video decoding/presentation stay on the GPU, or no GPU at all.
 */
export type GraphicsMode = 'all-software' | 'full' | 'software-ui';

/**
 * What the main process is running and what it will run next. `requested` is
 * the setting; `applied` is what this launch actually uses; `nextLaunch` is
 * what a restart would apply (a crash fallback can make it differ).
 */
export interface GraphicsStatus {
  applied: GraphicsMode;
  featureStatus: Record<string, string> | { error: string };
  forcedThisLaunch: boolean;
  hardwareAccelerationEnabled: boolean | null;
  /**
   * This launch started from a file written by a build before graphics
   * modes, with acceleration turned off by the user (not by a crash).
   */
  legacyAccelerationDisabled: boolean;
  nextLaunch: GraphicsMode;
  requested: GraphicsMode;
}

export type MaxRes = (typeof RESOLUTIONS)[number];

export interface OldAppConfig {
  __internal__: {
    migrations: {
      version: string;
    };
  };
  app: {
    autoOpenFolderWhenDone: boolean;
    autoQuitWhenDone: boolean;
    autoRunAtBoot: boolean;
    autoStartSync: boolean;
    betaUpdates: boolean;
    congregationName: string;
    customCachePath: null | string;
    disableAutoUpdate: boolean;
    disableHardwareAcceleration: boolean;
    localAppLang: string;
    localOutputPath: string;
    obs: {
      cameraScene: null | string;
      enable: boolean;
      imageScene: null | string;
      mediaScene: null | string;
      password: null | string;
      port: null | number;
      useV4: boolean;
      zoomScene: null | string;
    };
    offline: boolean;
    outputFolderDateFormat: string;
    theme: string;
    zoom: {
      autoRename: string[];
      autoStartMeeting: boolean;
      autoStartTime: number;
      enable: boolean;
      hideComponent: boolean;
      id: null | string;
      name: null | string;
      password: null | string;
      spotlight: boolean;
    };
  };
  cong: {
    dir: null | string;
    password: null | string;
    port: null | number;
    server: null | string;
    user: null | string;
  };
  media: {
    autoPlayFirst: boolean;
    autoPlayFirstTime: number;
    enableMediaDisplayButton: boolean;
    enableMp4Conversion: boolean;
    enablePp: boolean;
    enableSubtitles: boolean;
    enableVlcPlaylistCreation: boolean;
    excludeFootnotes: boolean;
    excludeLffImages: boolean;
    excludeTh: boolean;
    hideMediaLogo: boolean;
    hideWinAfterMedia: boolean;
    includePrinted: boolean;
    keepOriginalsAfterConversion: boolean;
    lang: JwLangCode;
    langFallback: JwLangCode | null;
    langSubs: JwLangCode | null;
    langUpdatedLast: string;
    maxRes: MaxRes;
    mediaWinShortcut: string;
    ppBackward: null | string;
    ppForward: null | string;
    preferredOutput: string;
    presentShortcut: string;
  };
  meeting: {
    autoStartMusic: boolean;
    coWeek: null | string;
    enableMusicButton: boolean;
    enableMusicFadeOut: boolean;
    musicFadeOutTime: number;
    musicFadeOutType: string;
    musicVolume: number;
    mwDay: number;
    mwStartTime: string;
    shuffleShortcut: string;
    specialCong: boolean;
    weDay: number;
    weStartTime: string;
  };
}

export interface ScreenPreferences {
  preferredScreenNumber: number | undefined;
  preferWindowed: boolean | undefined;
}

export interface SettingsGroup {
  description: keyof MessageSchema;
  hidden?: boolean;
  icon: string;
  name: keyof MessageSchema;
  order?: number;
  platforms?: string[];
}

export type SettingsGroupKey =
  | 'advanced'
  | 'app'
  | 'congregationMeetings'
  | 'integrations'
  | 'interfaceShortcuts'
  | 'mediaRetrievalPlayback'
  | 'meetingTimer'
  | 'remoteView';

export type SettingsGroups = Record<SettingsGroupKey, SettingsGroup>;

export interface SettingsItem {
  actions?: SettingsItemAction[];
  beta?: boolean;
  /** i18n key of an action button's label (otherwise its value is shown). */
  buttonLabel?: keyof MessageSchema;
  depends?: (keyof SettingsValues)[] | keyof SettingsValues;
  /** Shown only while these settings have these values, e.g. a 12-hour clock. */
  dependsOnValue?: Partial<SettingsValues>;
  disableWhen?: (keyof SettingsValues)[] | keyof SettingsValues;
  /**
   * The setting that lifts each of these `disableWhen` blockers while it is
   * in effect, e.g. the option to share images via OBS Studio and videos via
   * Zoom lets OBS Studio's media scene and Zoom's media sharing work
   * together.
   */
  disableWhenUnless?: Partial<
    Record<keyof SettingsValues, keyof SettingsValues>
  >;
  group: SettingsGroupKey;
  hidden?: boolean;
  icon?: string;
  list?: SettingsItemListKey;
  max?: number;
  min?: number;
  /**
   * Settings this one only works with, but that live elsewhere in Settings.
   * Unlike `depends`, which hides the setting, it's shown greyed out while one
   * of these isn't in effect, with a note that names it and links to it, so
   * the feature can be found from here.
   */
  needs?: (keyof SettingsValues)[];
  options?: SettingsItemOption[];
  order?: number;
  platforms?: string[];
  rules?: SettingsItemRule[];
  /** The screens it affects, shown as badges beside those that affect others. */
  screens?: SettingsItemScreen[];
  step?: number;
  /** The title of its card, if it has one. */
  subgroup?: SettingsItemSubgroup;
  type: SettingsItemType;
  unless?: (keyof SettingsValues)[] | keyof SettingsValues;
}

export type SettingsItemAction =
  | 'keepMediaInOneIntegration'
  | 'obsConnect'
  | 'openCongregationLookup'
  | 'openRemoteViewPairing'
  | 'openZoomSetupAssistant'
  | 'openZoomSetupAssistantIfNeeded'
  | 'openZoomWindowLayout'
  | 'resetFeatureNudges'
  | 'setBackgroundMusicVolume'
  | 'syncMeetingSchedule';

export type SettingsItemListKey =
  | 'appLanguages'
  | 'darkModes'
  | 'days'
  | 'fontSizes'
  | 'jwLanguages'
  | 'languageVariants'
  | 'obsAllScenes'
  | 'obsScenes'
  | 'resolutions'
  | 'timerCountdownDisplayFormats'
  | 'timerDisplayFormats'
  | 'timerHourFormats'
  | 'timerModes';

export type SettingsItemOption = 'coTuesdays' | 'futureDate' | 'meetingTime';

export type SettingsItemRule =
  'notEmpty' | 'portNumber' | 'regular' | 'zoomMeetingId';

export type SettingsItems = Record<keyof SettingsValues, SettingsItem>;

export type SettingsItemScreen = 'mainWindow' | 'remoteView' | 'timerWindow';

export type SettingsItemSubgroup =
  | 'addMediaButton'
  | 'cache'
  | 'congregationIdentity'
  | 'customEvents'
  | 'dangerZone'
  | 'dragAndDrop'
  | 'featureSuggestions'
  | 'folderWatcher'
  | 'imageZoomPan'
  | 'interfaceDisplay'
  | 'keyboardShortcuts'
  | 'language'
  | 'media-display'
  | 'mediaExport'
  | 'mediaItemNotes'
  | 'meetingRecording'
  | 'meetingSchedule'
  | 'meetingScheduleChange'
  | 'obsStudio'
  | 'pinyin'
  | 'playback'
  | 'quickActions'
  | 'remoteParticipants'
  | 'remoteViewAccess'
  | 'remoteViewAppearance'
  | 'remoteViewDisplay'
  | 'remoteViewNetwork'
  | 'setupWizard'
  | 'setupWizard.backgroundMusic'
  | 'specialDates'
  | 'startup'
  | 'subtitles'
  | 'timerClock'
  | 'timerMainWindow'
  | 'timerParts'
  | 'timerWindow'
  | 'timerWindowColors'
  | 'undo'
  | 'zoomIntegration'
  | 'zoomMeetingManager';

export type SettingsItemType =
  | 'button'
  | 'color'
  | 'date'
  | 'dateFormat'
  | 'list'
  | 'mediaSections'
  | 'path'
  | 'pubSymbols'
  | 'shortcut'
  | 'slider'
  | 'text'
  | 'time'
  | 'toggle';

export interface SettingsValues {
  addMediaButtonSections: MediaSectionIdentifier[];
  autoStartAtLogin: boolean;
  autoStartMusic: boolean;
  baseUrl: string;
  beginPlaybackPaused: boolean;
  cacheFolder: null | string;
  compactAddMediaButton: boolean;
  congregationName: null | string;
  congregationNameModified: boolean;
  convertFilesToMp4: boolean;
  coWeek: `${number}/${number}/${number}` | null;
  customEventLastSongShortcut: null | string;
  customEventMediaPauseShortcut: null | string;
  customEventMediaPlayShortcut: null | string;
  customEventMediaStopShortcut: null | string;
  darkMode: 'auto' | boolean;
  deletePastWatchedFolders: boolean;
  disableMediaFetching: boolean;
  enableAutomaticMeetingScheduleUpdates: boolean;
  enableCacheAutoClear: boolean;
  enableCustomEvents: boolean;
  enableExtraCache: boolean;
  enableFolderWatcher: boolean;
  /** Shift + drag moves a zoomed-in image's thumbnail along one axis only. */
  enableImagePanAxisLock: boolean;
  enableKeyboardShortcuts: boolean;
  enableMediaAutoExport: boolean;
  enableMediaDisplayButton: boolean;
  /** Notes on media items, for the operator only (MediaItem.note). */
  enableMediaItemNotes: boolean;
  /** Undo hiding, deleting and moving media (session only, per day shown). */
  enableMediaListUndo: boolean;
  enableMediaPreview: boolean;
  enableMediaWindowFadeTransitions: boolean;
  enableMeetingQuickActions: boolean;
  enableMusicButton: boolean;
  enablePinyinSongs: boolean;
  enablePlaybackSpeedControl: boolean;
  enableSubtitles: boolean;
  enableTimerDisplay: boolean;
  excludeCbsPubs: string[];
  excludeFootnotes: boolean;
  excludeTh: boolean;
  excludeWtParagraphVideos: boolean;
  firstDayOfWeek: number;
  folderToWatch: string;
  hideMediaLogo: boolean;
  includePrinted: boolean;
  lang: JwLangCode;
  langFallback: JwLangCode | null;
  langSubtitles: JwLangCode | null;
  /**
   * The regional variant of the media language whose videos are preferred:
   * the one of this computer's region ('auto'), one picked by hand, or none.
   */
  langVariant: 'auto' | 'none' | JwLangCode;
  localAppLang: LanguageValue;
  localDateFormat: string;
  maxRes: MaxRes;
  mediaAutoExportFolder: string;
  meetingQuickActionsAllowDismiss: boolean;
  meetingQuickActionsCategoriesAfter: MeetingChecklistCategory[];
  meetingQuickActionsCategoriesBefore: MeetingChecklistCategory[];
  meetingQuickActionsChecklistAfter: MeetingChecklistItem[];
  meetingQuickActionsChecklistBefore: MeetingChecklistItem[];
  meetingScheduleChangeDate: `${number}/${number}/${number}` | null;
  meetingScheduleChangeMwDay: `${number}` | null;
  meetingScheduleChangeMwStartTime: `${number}:${number}` | null;
  meetingScheduleChangeOnce: boolean;
  meetingScheduleChangeWeDay: `${number}` | null;
  meetingScheduleChangeWeStartTime: `${number}:${number}` | null;
  meetingStopBufferSeconds: number;
  memorialDate: `${number}/${number}/${number}` | null;
  meteredConnection: boolean;
  musicVolume: number;
  mwDay: `${number}` | null;
  mwStartTime: `${number}:${number}` | null;
  obsCameraScene: null | string;
  obsEnable: boolean;
  obsEnableRecordingControls: boolean;
  obsHideIcons: boolean;
  obsImageScene: null | string;
  obsMediaScene: null | string;
  obsPassword: null | string;
  obsPort: null | string;
  obsPostponeImages: boolean;
  obsQuickToggle: boolean;
  obsRememberPreviouslyUsedScene: boolean;
  obsSplitMediaWithZoom: boolean;
  obsSwitchSceneAfterMedia: boolean;
  pinyinSongFolder: null | string;
  recordingEnable: boolean;
  recordingFolder: null | string;
  recordingStartShortcut: null | string;
  recordingStopShortcut: null | string;
  relinkCongregationButton: boolean;
  /**
   * The remote view's countdown to the meeting's start, from this many
   * minutes before it (from the meeting schedule, not the timer).
   */
  remoteViewCountdownMinutes: number;
  /** A read-only page on the local network for paired tablets and phones. */
  remoteViewEnable: boolean;
  remoteViewFocusLayout: boolean;
  /** Show raised hands as the numbered list even without focus layout or media. */
  remoteViewHandsAsList: boolean;
  /** Keep the paired devices' screens on while they show the remote view. */
  remoteViewKeepAwake: boolean;
  /** Button: opens the pairing screen (code, QR code, paired devices). */
  remoteViewPair: null;
  /**
   * On meeting days, show the pairing screen after the Zoom steps and the
   * song check, unless a paired device has already connected that day.
   */
  remoteViewPairBeforeMeeting: boolean;
  remoteViewPort: null | string;
  remoteViewShowCountdown: boolean;
  remoteViewShowHands: boolean;
  /** The pictures and videos the media window shows, on the remote view (beta). */
  remoteViewShowMedia: boolean;
  remoteViewShowTimer: boolean;
  resetFeatureSuggestions: null;
  reSyncMeetingScheduleButton: boolean;
  settingsPin: null | string;
  shortcutMediaNext: null | string;
  shortcutMediaPauseResume: null | string;
  shortcutMediaPrevious: null | string;
  shortcutMediaStop: null | string;
  shortcutMediaWindow: null | string;
  shortcutMusic: null | string;
  /** Hold-to-pan arrows on a zoomed-in image's thumbnail. */
  showImagePanButtons: boolean;
  showMediaDragHandle: boolean;
  /**
   * Hides the reminder to re-enable hardware acceleration while a software
   * graphics mode is selected.
   */
  suppressHardwareAccelerationReminder: boolean;
  timerAutoOpen: boolean;
  timerBackgroundColor: string;
  timerClockShowAmPm: boolean;
  timerClockShowSeconds: boolean;
  timerClockSmallSeconds: boolean;
  timerCountdownDisplay: TimerCountdownDisplay;
  timerCountdownWarningIndicator: boolean;
  timerDockedPanel: boolean;
  timerEnableMeetingAheadBehind: boolean;
  timerEnableMeetingCountdown: boolean;
  timerHourFormat: '12h' | '24h';
  timerIslandHoverControls: boolean;
  timerMeetingCountdownMinutes: number;
  timerMode: 'countdown' | 'countup';
  timerOvertimeAnimation: boolean;
  timerOvertimeBackgroundColor: string;
  timerOvertimeIndicator: boolean;
  timerOvertimeShowAmountOnly: boolean;
  timerOvertimeTextColor: string;
  /**
   * Time the minute of counsel after the Bible reading and each Apply
   * Yourself part as a part of its own. The schedule stays the same.
   */
  timerSeparateCounsel: boolean;
  /**
   * Count the Congregation Bible Study and the Watchtower Study down to
   * their scheduled end even when left at their default end time, so one
   * that starts late is shortened. Never longer than the study's duration.
   */
  timerShortenLateStudies: boolean;
  timerShowOnActionIsland: boolean;
  timerShowPlannedStartTimes: boolean;
  timerTextColor: string;
  /** A CSS size, or FILL_WINDOW_SIZE. */
  timerTextSize: string;
  timerTimeOfDayDisplay: TimerTimeOfDayDisplay;
  weDay: `${number}` | null;
  weStartTime: `${number}:${number}` | null;
  zoomAskToUnmuteTitle: null | string;
  zoomAutoFocusMediaWindow: boolean;
  zoomCancelAutomationShortcut: null | string;
  /**
   * Before each meeting, ask whether anyone on the program is on Zoom, and
   * help put Zoom's window full screen on the TV, behind the media display.
   */
  zoomDisplaySetupHelp: boolean;
  zoomEnable: boolean;
  /** Zoom's plain Raise hand button, on accounts where reactions are off. */
  zoomHandButtonTitle: null | string;
  zoomHandRaisedPhrase: null | string;
  zoomJoinAudioTitle: null | string;
  /** Zoom's version when the learned names last passed a check. */
  zoomLearnedVersion: null | string;
  zoomLowerHandTitle: null | string;
  zoomMeetingManagerAutoLaunchMeeting: boolean;
  zoomMeetingManagerAutomateMediaSharing: boolean;
  zoomMeetingManagerAutomateMeetingAudioSettings: boolean;
  zoomMeetingManagerAutomatePostMeetingAudioSettings: boolean;
  zoomMeetingManagerEnable: boolean;
  zoomMeetingManagerHandAlert: boolean;
  zoomMeetingManagerHandAlertNotifyOnly: boolean;
  zoomMeetingManagerMeetingId: null | string;
  /**
   * While M³ shares a video or an audio file in Zoom, mute the host
   * microphone, and unmute it once the media is finished.
   */
  zoomMeetingManagerMuteHostMicDuringMedia: boolean;
  zoomMeetingManagerPostMeetingAskToUnmute: boolean;
  /** No value: the setting is the button opening the setup assistant. */
  zoomMeetingManagerSetupAssistant: null;
  zoomMeetingManagerStartupCheck: boolean;
  /** Button: opens the setup assistant's window layout steps (kept per computer). */
  zoomMeetingManagerWindowLayout: null;
  zoomMicOffTitle: null | string;
  zoomMicOnTitle: null | string;
  zoomMuteAllTitle: null | string;
  zoomParticipantMuteTitle: null | string;
  zoomParticipantsButtonTitle: null | string;
  zoomParticipantsPanelTitle: null | string;
  zoomReactButtonTitle: null | string;
  zoomScreenShareShortcut: null | string;
  zoomShareButtonTitle: null | string;
  zoomStopShareTitle: null | string;
  zoomVideoOffTitle: null | string;
  zoomVideoOnTitle: null | string;
}
