import type { JwLanguage } from './jw/lang';
import type { SettingsValues } from './settings';

export interface FeatureNudge {
  /** i18n key of the button that accepts the suggestion. */
  acceptLabel: string;
  action: FeatureNudgeAction;
  beta?: boolean;
  /** i18n key of the plain-language explanation, which can depend on the setup. */
  getBody: (context: FeatureNudgeContext) => string;
  icon: string;
  id: FeatureNudgeId;
  isEligible: (context: FeatureNudgeContext) => boolean;
  /** i18n key of the title. */
  title: string;
}

/** What accepting a suggestion does. */
export type FeatureNudgeAction =
  /** Dispatches a global event, e.g. to open a setup assistant (at a step). */
  | { detail?: Record<string, unknown>; event: string; type: 'event' }
  /** Opens Settings at this setting, highlighted (`/settings/<setting>`). */
  | { setting: keyof SettingsValues; type: 'settings' };

/** What a suggestion's eligibility rule can look at. */
export interface FeatureNudgeContext {
  congregationCount: number;
  /** The media language's variant for this computer's region, if any. */
  detectedLanguageVariant: JwLanguage | null;
  /** Whether the disk holding the cache is nearly full. */
  lowDiskSpace: boolean;
  /** How many scenes OBS Studio reports, or null while not connected. */
  obsSceneCount: null | number;
  online: boolean;
  platform: NodeJS.Platform;
  screenCount: number;
  settings: SettingsValues;
  /** Whether M³ arranges its window and Zoom's (set per computer). */
  zoomLayoutEnabled: boolean;
}

/** A feature the "Did you know?" dialog can suggest (see constants/feature-nudges). */
export type FeatureNudgeId =
  | 'auto-start'
  | 'language-variant'
  | 'media-notes'
  | 'media-undo'
  | 'meeting-timer'
  | 'obs'
  | 'remote-view'
  | 'remote-view-hands'
  | 'schedule-sync'
  | 'settings-pin'
  | 'shared-folder'
  | 'songbook-videos'
  | 'timer-counsel'
  | 'timer-late-studies'
  | 'zoom'
  | 'zoom-window-layout';

/** A profile's answers to feature suggestions, persisted per congregation. */
export interface FeatureNudgeProfileState {
  responses: Partial<
    Record<FeatureNudgeId, { at: number; response: FeatureNudgeResponse }>
  >;
  /** "Stop suggesting features" was chosen for this profile. */
  stopped?: boolean;
}

/**
 * What the user did with a suggestion. Accepted and declined suggestions are
 * never shown again; a snoozed one goes to the back of the queue.
 */
export type FeatureNudgeResponse = 'accepted' | 'declined' | 'snoozed';
