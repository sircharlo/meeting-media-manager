import type {
  FeatureNudge,
  FeatureNudgeContext,
  SettingsValues,
} from 'src/types';

import { ZOOM_HELPER_PLATFORMS } from 'src/constants/zoom';

// Features the "Did you know?" dialog (DialogFeatureNudge) can suggest to a
// profile that isn't using them yet, in the order they're suggested. When
// building a new feature, add it here if it's a good candidate: off by
// default, useful to many congregations, and either a safe toggle or with
// its own setup path. Never suggest default-on features (off means the user
// turned them off), troubleshooting options, or automations that could
// misfire without setup. Each suggestion needs its own friendly
// feature-nudge-<id>-title / -body strings in en.json, explaining in plain
// words what it does and why it's worth turning on.

const SCREENS_FOR_TIMER = 3; // main window, media window, timer

// With a media scene, OBS Studio shows the media in Zoom itself.
const obsShowsMedia = (settings: SettingsValues) =>
  !!(
    settings.obsEnable &&
    settings.obsPort &&
    settings.obsPassword &&
    settings.obsMediaScene
  );

/**
 * OBS Studio only used to show the media in Zoom: a camera scene and a media
 * scene, nothing else. The Zoom Meeting Manager does the same more simply.
 * The scene count is only known while OBS Studio is connected.
 */
export const hasSimpleObsSetup = ({
  obsSceneCount,
  settings,
}: FeatureNudgeContext) =>
  obsShowsMedia(settings) &&
  !settings.obsImageScene &&
  obsSceneCount !== null &&
  obsSceneCount <= 2;

export const FEATURE_NUDGES: FeatureNudge[] = [
  {
    acceptLabel: 'feature-nudge-show-me',
    action: { setting: 'relinkCongregationButton', type: 'settings' },
    getBody: () => 'feature-nudge-schedule-sync-body',
    icon: 'mmm-calendar-month',
    id: 'schedule-sync',
    isEligible: ({ online, settings }) =>
      settings.congregationNameModified &&
      !settings.disableMediaFetching &&
      online,
    title: 'feature-nudge-schedule-sync-title',
  },
  {
    acceptLabel: 'feature-nudge-show-me',
    action: { setting: 'langVariant', type: 'settings' },
    getBody: () => 'feature-nudge-language-variant-body',
    icon: 'mmm-media-language',
    id: 'language-variant',
    // Only where this computer's region has its own variant of the language.
    isEligible: ({ detectedLanguageVariant, settings }) =>
      !!detectedLanguageVariant &&
      settings.langVariant === 'none' &&
      !settings.disableMediaFetching,
    title: 'feature-nudge-language-variant-title',
  },
  {
    acceptLabel: 'feature-nudge-set-it-up',
    action: { event: 'openZoomSetupAssistant', type: 'event' },
    beta: true,
    getBody: (context) =>
      hasSimpleObsSetup(context)
        ? 'feature-nudge-zoom-obs-body'
        : 'feature-nudge-zoom-body',
    icon: 'mmm-video-meeting',
    id: 'zoom',
    // Not for halls using the screen-sharing shortcut, which excludes it,
    // nor for OBS Studio setups doing more than showing media.
    isEligible: (context) =>
      ZOOM_HELPER_PLATFORMS.has(context.platform) &&
      !context.settings.zoomMeetingManagerEnable &&
      !context.settings.zoomEnable &&
      (!obsShowsMedia(context.settings) || hasSimpleObsSetup(context)),
    title: 'feature-nudge-zoom-title',
  },
  {
    acceptLabel: 'feature-nudge-set-it-up',
    action: {
      detail: { step: 'layout' },
      event: 'openZoomSetupAssistant',
      type: 'event',
    },
    beta: true,
    getBody: () => 'feature-nudge-zoom-window-layout-body',
    icon: 'mmm-window',
    id: 'zoom-window-layout',
    isEligible: (context) =>
      context.platform === 'win32' &&
      context.settings.zoomMeetingManagerEnable &&
      !context.zoomLayoutEnabled,
    title: 'feature-nudge-zoom-window-layout-title',
  },
  {
    acceptLabel: 'feature-nudge-show-me',
    action: { setting: 'enableFolderWatcher', type: 'settings' },
    getBody: () => 'feature-nudge-shared-folder-body',
    icon: 'mmm-watched-media',
    id: 'shared-folder',
    isEligible: ({ settings }) =>
      !settings.enableFolderWatcher && settings.enableMediaDisplayButton,
    title: 'feature-nudge-shared-folder-title',
  },
  {
    acceptLabel: 'feature-nudge-show-me',
    action: { setting: 'enableTimerDisplay', type: 'settings' },
    beta: true,
    getBody: () => 'feature-nudge-meeting-timer-body',
    icon: 'mmm-time',
    id: 'meeting-timer',
    // Only where a screen is free for it, the ideal timer setup.
    isEligible: ({ screenCount, settings }) =>
      !settings.enableTimerDisplay && screenCount >= SCREENS_FOR_TIMER,
    title: 'feature-nudge-meeting-timer-title',
  },
  {
    acceptLabel: 'feature-nudge-show-me',
    action: { setting: 'timerSeparateCounsel', type: 'settings' },
    beta: true,
    getBody: () => 'feature-nudge-timer-counsel-body',
    icon: 'mmm-time',
    id: 'timer-counsel',
    // Only for congregations already timing their meetings with M³.
    isEligible: ({ settings }) =>
      settings.enableTimerDisplay && !settings.timerSeparateCounsel,
    title: 'feature-nudge-timer-counsel-title',
  },
  {
    acceptLabel: 'feature-nudge-show-me',
    action: { setting: 'timerShortenLateStudies', type: 'settings' },
    beta: true,
    getBody: () => 'feature-nudge-timer-late-studies-body',
    icon: 'mmm-time',
    id: 'timer-late-studies',
    // Only for congregations already counting their meeting parts down.
    isEligible: ({ settings }) =>
      settings.enableTimerDisplay &&
      settings.timerMode === 'countdown' &&
      !settings.timerShortenLateStudies,
    title: 'feature-nudge-timer-late-studies-title',
  },
  {
    acceptLabel: 'feature-nudge-show-me',
    action: { setting: 'remoteViewEnable', type: 'settings' },
    getBody: () => 'feature-nudge-remote-view-body',
    icon: 'mmm-lectern',
    id: 'remote-view',
    // For every congregation, Zoom or not: the countdown to the meeting and
    // the media window need nothing else.
    isEligible: ({ settings }) => !settings.remoteViewEnable,
    title: 'feature-nudge-remote-view-title',
  },
  {
    acceptLabel: 'feature-nudge-show-me',
    action: { setting: 'zoomMeetingManagerHandAlert', type: 'settings' },
    getBody: () => 'feature-nudge-remote-view-hands-body',
    icon: 'mmm-groups',
    id: 'remote-view-hands',
    // The Zoom Meeting Manager without its raised-hand alert: the hands it
    // would list at the lectern, on the remote view.
    isEligible: ({ platform, settings }) =>
      ZOOM_HELPER_PLATFORMS.has(platform) &&
      settings.zoomMeetingManagerEnable &&
      !settings.zoomMeetingManagerHandAlert,
    title: 'feature-nudge-remote-view-hands-title',
  },
  {
    acceptLabel: 'feature-nudge-show-me',
    action: { setting: 'enableExtraCache', type: 'settings' },
    getBody: () => 'feature-nudge-songbook-videos-body',
    icon: 'mmm-music-note',
    id: 'songbook-videos',
    // A few gigabytes to download, so not on a full disk or metered link.
    isEligible: ({ lowDiskSpace, online, settings }) =>
      !settings.enableExtraCache &&
      settings.enableMediaDisplayButton &&
      !settings.disableMediaFetching &&
      !settings.meteredConnection &&
      !lowDiskSpace &&
      online,
    title: 'feature-nudge-songbook-videos-title',
  },
  {
    acceptLabel: 'feature-nudge-show-me',
    action: { setting: 'enableMediaItemNotes', type: 'settings' },
    getBody: () => 'feature-nudge-media-notes-body',
    icon: 'mmm-note',
    id: 'media-notes',
    // For every profile showing media: speakers often give the operator a
    // cue for each picture or video of their talk.
    isEligible: ({ settings }) =>
      !settings.enableMediaItemNotes && settings.enableMediaDisplayButton,
    title: 'feature-nudge-media-notes-title',
  },
  {
    acceptLabel: 'feature-nudge-show-me',
    action: { setting: 'autoStartAtLogin', type: 'settings' },
    getBody: () => 'feature-nudge-auto-start-body',
    icon: 'mmm-play',
    id: 'auto-start',
    // Starting at login has no effect on Linux. It's useful when music
    // starts with M³, and its effect is computer-wide, so only with a
    // single profile.
    isEligible: ({ congregationCount, platform, settings }) =>
      (platform === 'win32' || platform === 'darwin') &&
      !settings.autoStartAtLogin &&
      settings.enableMusicButton &&
      settings.autoStartMusic &&
      congregationCount === 1,
    title: 'feature-nudge-auto-start-title',
  },
  {
    acceptLabel: 'feature-nudge-show-me',
    action: { setting: 'obsEnable', type: 'settings' },
    getBody: () => 'feature-nudge-obs-body',
    icon: 'mmm-obs-studio',
    id: 'obs',
    isEligible: ({ settings }) =>
      !settings.obsEnable &&
      !settings.zoomEnable &&
      !settings.zoomMeetingManagerEnable,
    title: 'feature-nudge-obs-title',
  },
  {
    acceptLabel: 'feature-nudge-show-me',
    action: { setting: 'settingsPin', type: 'settings' },
    getBody: () => 'feature-nudge-settings-pin-body',
    icon: 'mmm-settings',
    id: 'settings-pin',
    isEligible: ({ settings }) => !settings.settingsPin,
    title: 'feature-nudge-settings-pin-title',
  },
  {
    acceptLabel: 'feature-nudge-show-me',
    action: { setting: 'enableMediaListUndo', type: 'settings' },
    getBody: () => 'feature-nudge-media-undo-body',
    icon: 'mmm-reset',
    id: 'media-undo',
    isEligible: ({ settings }) => !settings.enableMediaListUndo,
    title: 'feature-nudge-media-undo-title',
  },
];
