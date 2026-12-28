import type {
  DateInfo,
  DownloadProgressItem,
  DownloadProgressItems,
  JwLanguage,
  JwSite,
  MediaItem,
  MediaLink,
  MediaSectionIdentifier,
  MeetingCheckStatuses,
  RemoteViewDevice,
  SettingsGroupKey,
  SettingsItem,
  SettingsItems,
  SettingsValues,
} from 'src/types';
import type { JsonObject } from 'type-fest';

import { defineStore } from 'pinia';
import { i18n } from 'src/boot/i18n';
import { LONG_MEDIA_DURATION } from 'src/constants/jw';
import { settingsDefinitions } from 'src/constants/settings';
import { getZoomHelperErrorMessageKey } from 'src/constants/zoom';
import { isMwMeetingDay, isWeMeetingDay } from 'src/helpers/date';
import { errorCatcher } from 'src/helpers/error-catcher';
import { getRendererPlatform } from 'src/helpers/fs';
import { getHiddenMediaNames } from 'src/helpers/hidden-media';
import {
  createTemporaryNotification,
  dismissAllTemporaryNotifications,
} from 'src/helpers/notifications';
import { log } from 'src/shared/vanilla';
import { correctDate } from 'src/utils/correct-time';
import { datesAreSame, formatDate } from 'src/utils/date';
import { downloadsByFilename } from 'src/utils/download-progress';
import {
  getAdditionalMediaPath,
  getCachedUserDataPath,
  isFileUrl,
  registerCachePathProvider,
} from 'src/utils/fs';
import { isEmpty, isUUID } from 'src/utils/general';
import { getObsSceneField } from 'src/utils/obs-scene';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { isDemoModeActive } from 'stores/demo-mode';
import { useJwStore } from 'stores/jw';
import { useObsStateStore } from 'stores/obs-state';

const { cancelAllDownloads, fs, join } = globalThis.electronApi;
const { ensureDir } = fs;

export interface MediaPlayingState {
  action: MediaPlayingStateAction;
  currentPosition: number;
  /**
   * `Date.now()` timestamp at which `currentPosition` was last set from a
   * media window report. Lets consumers extrapolate the real, current
   * position (accounting for report throttling/round-trip time) instead of
   * treating `currentPosition` as still accurate by the time they read it.
   */
  currentPositionUpdatedAt: number;
  /**
   * The playing item's total duration in seconds, as read from the media
   * window's own decoded element (`loadedmetadata`) - 0 until reported.
   * Lets consumers that never locally decode the file (e.g. the media
   * preview's capture mode, which mirrors the media window's rendered
   * output instead) still show accurate playback progress.
   */
  duration: number;
  pan: Partial<{ x: number; y: number }>;
  /**
   * Set to the current `playToken` once `currentPosition` (driven by the
   * media window's `current-time` reports) is observed actually advancing
   * for that play request, not just reporting a value. Lets consumers like
   * the media preview wait for confirmed, moving playback instead of
   * assuming playback started as soon as it was requested.
   */
  playbackConfirmedToken: number;
  playbackRate: number;
  /** Bumped whenever a genuinely new playback request starts. */
  playToken: number;
  seekTo: number;
  shouldLoop: boolean;
  slideshowAudioUrl: string;
  subtitlesUrl: string;
  uniqueId: string;
  url: string;
  zoom: number;
}

export type MediaPlayingStateAction =
  '' | 'mirroringWebsite' | 'pause' | 'play' | 'previewingWebsite';

export interface Songbook {
  fileformat: 'MP3' | 'MP4';
  pub: 'sjj' | 'sjjm';
  signLanguage: boolean;
}

interface Store {
  /**
   * Which Settings-page category (rail item) is active, per congregation
   * profile. Deliberately session-only (not in this store's `persist.pick`
   * allowlist below) - it only needs to survive navigating away from and
   * back to the Settings page within a running session, not an app
   * restart.
   */
  activeSettingsGroup: Partial<Record<string, SettingsGroupKey>>;
  autoReturnFromWebsite: boolean;
  /**
   * Whether the congregation switcher opened as part of the app's initial
   * bootstrap (fresh launch, no congregation selected yet) rather than a
   * manual reopen. Mirrors the old `/initial-congregation-selector` route's
   * `isHomePage` distinction: only the bootstrap open auto-selects a lone
   * existing congregation.
   */
  congregationSwitcherBootstrap: boolean;
  congregationSwitcherOpen: boolean;
  currentCongregation: string;
  downloadProgress: DownloadProgressItems;
  extractedFiles: Partial<Record<string, string>>;
  ffmpegPath: string;
  lastCacheClearAt: number;
  lookupInProgress: boolean;
  mediaPlaying: MediaPlayingState;
  mediaRefreshPending: boolean;
  mediaWindowCustomBackground: string;
  mediaWindowVisible: boolean;
  meetingCheckStatus: MeetingCheckStatuses;
  meetingDay: boolean;
  online: boolean;
  onlyShowInvalidSettings: boolean;
  /**
   * Section identifiers with an add-media operation in flight (song/video/
   * publication import, etc). One entry per concurrent operation targeting
   * that section, so a section can appear more than once. Lets MediaList
   * show a skeleton placeholder for the gap between picking media and it
   * landing in the store, since that step can involve a network fetch
   * (thumbnail download) before the item exists to render.
   */
  pendingSectionImports: MediaSectionIdentifier[];
  pinyinActive: boolean;
  /** The devices paired with the remote view, and which are connected. */
  remoteViewDevices: RemoteViewDevice[];
  /** Where the remote view can be opened, best first, while it's served. */
  remoteViewUrls: string[];
  selectedDate: string;
  /** Wrong settings PINs entered per profile, since M³ started. */
  settingsPinFailedAttempts: Record<string, number>;
  /** The settings PIN was entered; never persisted, so it locks on restart. */
  settingsUnlocked: boolean;
  timerWindowVisible: boolean;
  websiteSelection: JwSite;
  zoomHelperLogs: string[];
}

const settingDefinitionEntries = Object.entries(settingsDefinitions) as [
  keyof SettingsItems,
  SettingsItem,
][];

let zoomHelperSyncInProgress = false;

// Closes the notification that M³'s Zoom helper couldn't start, which stays
// until closed.
let dismissHelperStartFailed: (() => void) | undefined;

/**
 * Closes the notification that M³'s Zoom helper couldn't start, if it's
 * showing: a failed check's result, which gives the same reason, replaces it
 * (see zoom-startup-check.ts).
 */
export const dismissZoomHelperStartFailedNotice = () => {
  dismissHelperStartFailed?.();
  dismissHelperStartFailed = undefined;
};

/** Local time with milliseconds, e.g. 14:03:12.345. */
const formatLogTime = (date: Date) =>
  date.toLocaleTimeString('en-GB', {
    fractionalSecondDigits: 3,
    hour: '2-digit',
    hour12: false,
    minute: '2-digit',
    second: '2-digit',
  });

export const useCurrentStateStore = defineStore('current-state', {
  actions: {
    addZoomHelperLog(log: string) {
      this.zoomHelperLogs.push(`${formatLogTime(new Date())} ${log}`);
      if (this.zoomHelperLogs.length > 100) {
        this.zoomHelperLogs.shift();
      }
    },
    areDependenciesSatisfied(
      settingsDefinition: SettingsItem,
      congregation: string,
    ): boolean {
      const congregationSettingsStore = useCongregationSettingsStore();
      if (!settingsDefinition.depends) return true;

      if (Array.isArray(settingsDefinition.depends)) {
        return settingsDefinition.depends.every(
          (dep) => congregationSettingsStore.congregations[congregation]?.[dep],
        );
      }

      return !!congregationSettingsStore.congregations[congregation]?.[
        settingsDefinition.depends
      ];
    },
    async getDatedAdditionalMediaDirectory(destDate?: string) {
      try {
        // Falling back to '' here (e.g. right after a congregation switch,
        // before selectedDate has initialized) is dangerous: callers join()
        // it with a filename, producing a bare relative path that Node
        // resolves against process.cwd() - the app's own install directory
        // in a packaged build. Default to today instead of ever returning
        // an unusable empty directory.
        if (!destDate) destDate = this.selectedDate || undefined; // NOSONAR: '' means not set
        const additionalMediaPath = await getAdditionalMediaPath();
        const dateString = formatDate(
          destDate ? new Date(destDate) : new Date(),
          'YYYYMMDD',
        );
        const datedAdditionalMediaDirectory = join(
          additionalMediaPath,
          this.currentCongregation,
          dateString,
        );
        await ensureDir(datedAdditionalMediaDirectory);
        return datedAdditionalMediaDirectory;
      } catch (error) {
        errorCatcher(error);
        return '';
      }
    },
    getInvalidSettings(
      congregation?: number | string,
    ): (keyof SettingsValues)[] {
      try {
        if (!congregation) congregation = this.currentCongregation; // NOSONAR: '' means not set
        if (!congregation) return [];
        const invalidSettings = new Set<keyof SettingsValues>();

        for (const [
          settingsDefinitionId,
          settingsDefinition,
        ] of settingDefinitionEntries) {
          if (!settingsDefinition.rules?.includes('notEmpty')) continue;

          if (
            this.areDependenciesSatisfied(
              settingsDefinition,
              congregation as string,
            ) &&
            !this.isHiddenByUnless(
              settingsDefinition,
              congregation as string,
            ) &&
            this.isSettingInvalid(
              settingsDefinitionId,
              settingsDefinition,
              congregation as string,
            )
          ) {
            invalidSettings.add(settingsDefinitionId);
          }
        }
        return [...invalidSettings];
      } catch (error) {
        errorCatcher(error);
        return [];
      }
    },
    getMeetingType(lookupDate?: Date): 'mw' | 'we' | null {
      try {
        if (!lookupDate || !(lookupDate instanceof Date)) return null;
        const jwStore = useJwStore();
        if (!this.currentCongregation || !jwStore.lookupPeriod) return null;
        const congregationLookupPeriod =
          jwStore.lookupPeriod[this.currentCongregation];
        if (!congregationLookupPeriod) return null;
        const dateInfo = congregationLookupPeriod.find((day) =>
          datesAreSame(day.date, lookupDate),
        );
        if (!dateInfo?.date || !(dateInfo.date instanceof Date)) return null;
        if (isMwMeetingDay(dateInfo.date)) return 'mw';
        if (isWeMeetingDay(dateInfo.date)) return 'we';
        return null;
      } catch (error) {
        errorCatcher(error);
        return null;
      }
    },
    invalidSettings(congregation?: number | string) {
      if (!congregation) congregation = this.currentCongregation; // NOSONAR: '' means not set
      if (!congregation) return false;
      return this.getInvalidSettings(congregation).length > 0;
    },
    // UX-12 (full-audit-2026-09-05.md): mirrors SettingsPage.vue's
    // shouldShowSetting()/checkUnlessEffective() unless-evaluation exactly,
    // but against the given congregation's own settings object rather than
    // the reactive currentSettings computed (this action is called for
    // arbitrary congregations, not just the currently active one). A
    // setting hidden by `unless` must never count as invalid - there would
    // be no visible row for the user to fix it on.
    isHiddenByUnless(
      settingsDefinition: SettingsItem,
      congregation: string,
    ): boolean {
      if (!settingsDefinition.unless) return false;
      const congregationSettingsStore = useCongregationSettingsStore();
      const settings = congregationSettingsStore.congregations[congregation];

      const checkUnlessEffective = (unlessKey: keyof SettingsValues) => {
        const unlessSetting = settingsDefinitions[unlessKey];
        if (!settings?.[unlessKey]) return false; // disabled, so not effective
        return (
          !unlessSetting?.depends ||
          (Array.isArray(unlessSetting.depends)
            ? unlessSetting.depends.every((dep) => settings?.[dep])
            : !!settings?.[unlessSetting.depends])
        );
      };

      if (Array.isArray(settingsDefinition.unless)) {
        return settingsDefinition.unless.some((dep) =>
          checkUnlessEffective(dep),
        );
      }
      return checkUnlessEffective(settingsDefinition.unless);
    },
    isSettingInvalid(
      settingsDefinitionId: keyof SettingsItems,
      settingsDefinition: SettingsItem,
      congregation: string,
    ): boolean {
      const { urlVariables } = useJwStore();
      const congregationSettingsStore = useCongregationSettingsStore();

      if (
        settingsDefinitionId === 'baseUrl' &&
        !(urlVariables?.base && urlVariables?.mediator)
      ) {
        return true;
      }

      const settingValue =
        congregationSettingsStore.congregations[congregation]?.[
          settingsDefinitionId
        ];

      if (isEmpty(settingValue)) {
        const isSkipRule =
          settingsDefinition.rules?.includes('regular') &&
          congregationSettingsStore.congregations[congregation]
            ?.disableMediaFetching;

        if (!isSkipRule) {
          return true;
        }
      }

      return false;
    },
    openCongregationSwitcher(opts?: { isBootstrap?: boolean }) {
      this.congregationSwitcherBootstrap = !!opts?.isBootstrap;
      this.congregationSwitcherOpen = true;
    },
    setCongregation: async function (value: number | string) {
      if (!value) return false;

      // FE-17 (full-audit-2026-09-05.md): captured locally rather than
      // re-read from this.currentCongregation after the await below - a
      // second overlapping setCongregation call (e.g. a rapid double
      // switch) can reassign currentCongregation in between, which would
      // otherwise make this call resolve invalid-settings for whichever
      // congregation happens to be current when it wakes up, not the one
      // it was actually asked to switch to.
      const newCongregation = value.toString();

      // Picking the profile that's already active changes nothing, and
      // nothing would refetch its media: MediaCalendarPage stays mounted
      // and only refetches when currentCongregation changes. Resetting
      // anyway cancelled its downloads and left mediaRefreshPending set
      // for good, so every meeting day showed a loading skeleton.
      if (newCongregation === this.currentCongregation) {
        return this.getInvalidSettings(newCongregation).length > 0;
      }

      // Cancel all pending downloads from the previous congregation
      cancelAllDownloads();
      this.downloadProgress = {};
      this.meetingCheckStatus = {};

      // Set before currentCongregation changes below, so anything watching
      // currentCongregation (e.g. MediaCalendarPage's error/missing-media
      // notifications) already sees a refresh as pending on the very same
      // reactive flush that the switch itself triggers - fetchMedia() (called
      // separately, once the new congregation's page has settled) only
      // reaches its own point of setting this moments later, which would
      // otherwise leave a window where this flag still reads false and the
      // previous congregation's stale leftover status gets shown as current.
      this.mediaRefreshPending = true;

      // Dismiss all active notifications when changing congregation
      dismissAllTemporaryNotifications();

      this.currentCongregation = newCongregation;
      await getCachedUserDataPath();

      await this.syncZoomHelper();

      return this.getInvalidSettings(newCongregation).length > 0;
    },
    setRemoteViewDevices(devices: RemoteViewDevice[]) {
      this.remoteViewDevices = devices;
    },
    setRemoteViewUrls(urls: string[]) {
      this.remoteViewUrls = urls;
    },
    setTimerWindowVisible(visible: boolean) {
      this.timerWindowVisible = visible;
    },
    async syncZoomHelper() {
      // Resolved here rather than at module load: src/helpers/fs imports
      // this store, so a top-level call could run before it's initialized.
      if (getRendererPlatform() === 'linux' || zoomHelperSyncInProgress) {
        return;
      }

      const {
        openKeyPressPermissionSettings,
        startZoomHelper,
        stopZoomHelper,
      } = globalThis.electronApi;

      if (!this.currentSettings?.zoomMeetingManagerEnable) {
        stopZoomHelper();
        return;
      }

      zoomHelperSyncInProgress = true;
      try {
        const result = await startZoomHelper();
        if (!result.ok) {
          log('Zoom helper did not start', 'zoom', 'error', result);
          const t = i18n.global.t as (key: string) => string;
          dismissHelperStartFailed = createTemporaryNotification({
            actions:
              result.error === 'macos-permission-missing'
                ? [
                    {
                      color: 'white',
                      handler: () => openKeyPressPermissionSettings(),
                      label: t('open-system-settings'),
                    },
                  ]
                : undefined,
            caption: t(getZoomHelperErrorMessageKey(result.error)),
            message: t('zoom-helper-start-failed'),
            timeout: 0,
            type: 'negative',
          });
        }
      } finally {
        zoomHelperSyncInProgress = false;
      }
    },
  },
  getters: {
    additionalScenes(): string[] {
      const { scenes } = useObsStateStore();
      const configuredScenes = [
        this.currentSettings?.obsCameraScene,
        this.currentSettings?.obsMediaScene,
        this.currentSettings?.obsImageScene,
      ].filter((s): s is string => !!s);

      const scenesAreUUIDS = configuredScenes.every((element) =>
        isUUID(element),
      );
      const getSceneId = (scene: JsonObject): string => {
        const sceneUuid = getObsSceneField(scene, 'sceneUuid');
        if (scenesAreUUIDS && sceneUuid) return sceneUuid;
        return getObsSceneField(scene, 'sceneName') ?? '';
      };
      return scenes
        .map((scene) => getSceneId(scene))
        .filter((sceneId) => !configuredScenes.includes(sceneId))
        .filter(Boolean);
    },
    configuredScenesAreAllUUIDs(): boolean {
      const configuredScenes = [
        this.currentSettings?.obsCameraScene,
        this.currentSettings?.obsImageScene,
        this.currentSettings?.obsMediaScene,
      ].filter((s): s is string => !!s);
      if (!configuredScenes.length) return true;
      return configuredScenes.every((scene) => isUUID(scene));
    },
    congregationIsSelected: (state) => {
      return state.currentCongregation;
    },
    countItemsForSelectedDate(): number {
      if (!this.selectedDateObject?.mediaSections) return 0;

      let count = 0;

      Object.values(this.selectedDateObject.mediaSections).forEach(
        (sectionMedia) => {
          count += sectionMedia.items?.length ?? 0;
        },
      );

      return count;
    },
    countItemsHiddenForSelectedDate(): number {
      if (!this.selectedDateObject?.mediaSections) return 0;

      let count = 0;

      Object.values(this.selectedDateObject.mediaSections).forEach(
        (sectionMedia) => {
          sectionMedia.items?.forEach((item: MediaItem) => {
            if (item.hidden) count++;

            if (item.children) {
              count += item.children.filter(
                (child: MediaItem) => child.hidden,
              ).length;
            }
          });
        },
      );

      return count;
    },
    currentLangObject(): JwLanguage | undefined {
      const jwStore = useJwStore();
      return jwStore.jwLanguages.list.find(
        (l) => l.langcode === this.currentSettings?.lang,
      );
    },

    currentSettings: (state) => {
      const congregationSettingsStore = useCongregationSettingsStore();
      return Object.keys(congregationSettingsStore.congregations).length > 0
        ? congregationSettingsStore.congregations[state.currentCongregation]
        : null;
    },
    currentSongbook(): Songbook {
      const notSignLanguageSongbook: Songbook = {
        fileformat: 'MP3',
        pub: 'sjjm',
        signLanguage: false,
      };
      try {
        const signLanguageSongbook: Songbook = {
          fileformat: 'MP4',
          pub: 'sjj',
          signLanguage: true,
        };
        const jwStore = useJwStore();
        const currentLanguage = this.currentSettings?.lang;
        if (!currentLanguage || !jwStore.jwLanguages) {
          return notSignLanguageSongbook;
        }

        const currentLanguageIsSignLanguage = !!jwStore.jwLanguages.list?.find(
          (l) => l.langcode === currentLanguage,
        )?.isSignLanguage;

        return currentLanguageIsSignLanguage
          ? signLanguageSongbook
          : notSignLanguageSongbook;
      } catch (error) {
        errorCatcher(error);
        return notSignLanguageSongbook;
      }
    },
    currentSongs(): MediaLink[] {
      const jwStore = useJwStore();
      const currentLanguage = this.currentSettings?.lang;
      if (!currentLanguage) return [];
      return jwStore.jwSongs[currentLanguage]?.list || [];
    },
    // How a media item finds its own download (see downloadsByFilename).
    // Only rebuilt when a download starts, ends or fails: the bytes that
    // arrive in between don't change which download is which.
    downloadsByFilename(): Map<string, DownloadProgressItem> {
      return downloadsByFilename(Object.values(this.downloadProgress));
    },
    // Extracted so BE-8's periodic low-disk-space check (MainLayout.vue) can
    // gate on "downloads specifically" without also polling while only a
    // meeting-schedule check (no disk writes) is in progress.
    hasActiveDownloads(): boolean {
      return Object.values(this.downloadProgress).some(
        (item) =>
          !item.complete &&
          !item.error &&
          (!item.loaded || !item.total || item.loaded < item.total),
      );
    },
    // Single source of truth for "is a meeting refresh doing anything right
    // now" - covers checking meeting dates and downloading files, so the
    // island button, the popup, and the cache auto-clear guard can never
    // disagree with each other.
    hasActiveMediaWork(): boolean {
      return this.isFetchingMeetingMedia || this.hasActiveDownloads;
    },
    /** The names of the selected day's hidden media items (see getHiddenMediaNames). */
    hiddenMediaNamesForSelectedDate(): string[] {
      const t = i18n.global.t as (key: string) => string;
      return getHiddenMediaNames(
        this.selectedDateObject?.mediaSections,
        (songNumber, name) => `${t('song')} ${songNumber}: ${name}`,
      );
    },
    /** Whether the media of at least one meeting is being fetched (see fetchMedia). */
    isFetchingMeetingMedia(): boolean {
      return Object.values(this.meetingCheckStatus).includes('checking');
    },
    isSelectedDayToday(): boolean {
      try {
        const selectedDateObj = this.selectedDateObject;
        if (!selectedDateObj?.date) return false;
        return datesAreSame(selectedDateObj.date, correctDate());
      } catch (error) {
        errorCatcher(error);
        return false;
      }
    },
    // Narrower than mediaIsPlaying, which is really "a media item is loaded
    // /selected" (url !== '') and stays true long after that item finishes
    // playing, until something else is selected or explicitly stopped. Use
    // this one specifically for "is audio/video actively playing right now"
    // checks (e.g. gating background music) - mediaIsPlaying would otherwise
    // keep background music blocked for the rest of the day after the last
    // meeting item finishes.
    mediaIsActivelyPlaying: (state) => state.mediaPlaying.action === 'play',
    // Direct access to media sections - no need for getter methods anymore
    // Use selectedDateObject.mediaSections directly for all media
    // Use selectedDateObject.mediaSections.find(s => s.config.uniqueId === section)?.items.filter(item => !item.hidden) for visible media
    mediaIsPlaying: (state) => {
      return (
        state.mediaPlaying.url !== '' ||
        state.mediaPlaying.action === 'mirroringWebsite' ||
        state.mediaPlaying.action === 'previewingWebsite'
      );
    },
    mediaPaused: (state) => {
      return (
        state.mediaPlaying.url !== '' && state.mediaPlaying.action === 'pause'
      );
    },
    missingMedia(state): MediaItem[] {
      if (
        !state.currentCongregation ||
        !this.selectedDateObject?.mediaSections
      ) {
        return [];
      }

      // The demo's placeholders aren't files, but none of them is missing.
      if (isDemoModeActive()) return [];

      const allMedia: MediaItem[] = [];
      Object.values(this.selectedDateObject.mediaSections).forEach(
        (sectionMedia) => {
          allMedia.push(...(sectionMedia.items || []));
        },
      );

      return allMedia.filter(
        (media) =>
          (media.duration ?? 0) < LONG_MEDIA_DURATION && // Filter out long media
          !media.children?.length && // Filter out media with children
          !isFileUrl(media.fileUrl), // Filter out media with valid file URLs
      );
    },
    selectedDateObject: (state): DateInfo | null => {
      const jwStore = useJwStore();
      if (
        !state.selectedDate ||
        !jwStore.lookupPeriod?.[state.currentCongregation]?.length
      ) {
        return null;
      }
      return (
        jwStore.lookupPeriod?.[state.currentCongregation]?.find((day) =>
          datesAreSame(day.date, state.selectedDate),
        ) ||
        jwStore.lookupPeriod[state.currentCongregation]?.[0] ||
        null
      );
    },
    selectedDayMeetingType(): 'mw' | 'we' | null {
      try {
        const selectedDateObj = this.selectedDateObject;
        if (!selectedDateObj?.date) return null;
        if (isMwMeetingDay(selectedDateObj.date)) return 'mw';
        if (isWeMeetingDay(selectedDateObj.date)) return 'we';
        return null;
      } catch (error) {
        errorCatcher(error);
        return null;
      }
    },
    settingsLocked(): boolean {
      return !!this.currentSettings?.settingsPin && !this.settingsUnlocked;
    },
    someItemsHiddenForSelectedDate(): boolean {
      if (!this.selectedDateObject?.mediaSections) return false;

      return Object.values(this.selectedDateObject.mediaSections).some(
        (sectionMedia) =>
          sectionMedia.items?.some(
            (item: MediaItem) =>
              item.hidden || // NOSONAR: false checks the next condition
              item.children?.some((child: MediaItem) => child.hidden),
          ),
      );
    },
    yeartext(): null | string | undefined {
      const { yeartexts } = useJwStore();

      if (this.currentLangObject?.isSignLanguage || !this.currentSettings)
        return null;

      const year = new Date().getFullYear();
      const textsForYear = yeartexts[year];
      if (!textsForYear) return;

      const { lang, langFallback } = this.currentSettings;

      return textsForYear[lang] || (langFallback && textsForYear[langFallback]); // NOSONAR: empty yeartext uses the fallback language
    },
  },
  persist: {
    pick: ['pinyinActive'],
  },
  state: (): Store => {
    return {
      activeSettingsGroup: {},
      autoReturnFromWebsite: false,
      congregationSwitcherBootstrap: false,
      congregationSwitcherOpen: false,
      currentCongregation: '',
      downloadProgress: {},
      extractedFiles: {},
      ffmpegPath: '',
      lastCacheClearAt: 0,
      lookupInProgress: false,
      mediaPlaying: {
        action: '',
        currentPosition: 0,
        currentPositionUpdatedAt: 0,
        duration: 0,
        pan: { x: 0, y: 0 },
        playbackConfirmedToken: 0,
        playbackRate: 1,
        playToken: 0,
        seekTo: 0,
        shouldLoop: false,
        slideshowAudioUrl: '',
        subtitlesUrl: '',
        uniqueId: '',
        url: '',
        zoom: 1,
      },
      mediaRefreshPending: false,
      mediaWindowCustomBackground: '',
      mediaWindowVisible: true,
      meetingCheckStatus: {},
      meetingDay: false,
      online: true,
      onlyShowInvalidSettings: false,
      pendingSectionImports: [],
      pinyinActive: false,
      remoteViewDevices: [],
      remoteViewUrls: [],
      selectedDate: formatDate(correctDate(), 'YYYY/MM/DD'),
      settingsPinFailedAttempts: {},
      settingsUnlocked: false,
      timerWindowVisible: false,
      websiteSelection: undefined,
      zoomHelperLogs: [],
    };
  },
});

registerCachePathProvider(() => {
  const settings = useCurrentStateStore().currentSettings;
  if (!settings) return undefined;
  return settings.cacheFolder || null; // NOSONAR: '' means not set
});
