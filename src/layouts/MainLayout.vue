<template>
  <q-layout class="non-selectable column no-wrap" view="hHh LpR lFf">
    <!-- Top bar -->
    <HeaderBase />

    <!-- Side navigation -->
    <NavDrawer v-model="miniState" />

    <!-- Meeting timer, docked at the side (a setting) -->
    <TimerDockPanel
      v-if="isTimerDocked"
      :full-height="isIslandClearOfTimerPanel"
    />

    <DialogCongregationSwitcher />
    <DialogZoomSetupAssistant
      v-model="zoomSetupAssistantOpen"
      :start-step="zoomSetupAssistantStep"
    />
    <DialogZoomAutomationOverlay />
    <DialogZoomCheckPrompt />
    <DialogZoomCheckResult />
    <DialogZoomMeetingMissing />
    <DialogZoomDisplaySetup />
    <ZoomDisplaySetupTour />
    <DialogFeatureNudge />
    <DialogMissingDates />
    <DialogMeetingSongCheck />
    <DialogMusicStartConfirm />
    <DialogTimerPartCounts v-if="currentSettings?.enableTimerDisplay" />
    <MediaConversionConfirm />

    <!-- Main content -->
    <q-page-container class="app-main-scroll main-bg">
      <AnnouncementBanner />
      <PageView />
    </q-page-container>

    <MediaPreview />

    <!-- Footer -->
    <q-footer
      v-if="
        currentSettings?.enableMediaDisplayButton ||
        currentSettings?.enableMusicButton ||
        isRemoteViewOn(currentSettings)
      "
      ref="islandContainer"
      class="q-pb-sm action-island-container"
      :style="`left: calc(50% + ${islandOffset}px) !important`"
    >
      <ZoomOnTvBar />
      <ActionIsland :available-width="islandAvailableWidth" />
    </q-footer>

    <ConfirmDialog
      v-model="macosPermissionPromptOpen"
      :confirm-label="t('choose-a-folder')"
      dialog-id="macos-folder-permission-prompt"
      icon="mmm-folder-open"
      icon-color="primary"
      :message="
        t('macos-folder-permission-message', {
          folder: macosPermissionPromptTarget?.label,
          path: macosPermissionPromptTarget?.path,
        })
      "
      persistent
      :title="t('macos-folder-permission-title')"
      @cancel="cancelMacosPermission"
      @confirm="confirmMacosPermission"
    />

    <ConfirmDialog
      v-model="baseUrlChangeConfirmOpen"
      dialog-id="base-url-change-confirm"
      icon="mmm-warning"
      icon-color="warning"
      :message="
        t('base-url-change-confirm-message', {
          newBaseUrl: baseUrlChangeConfirmDetails?.newBaseUrl,
          oldBaseUrl: baseUrlChangeConfirmDetails?.oldBaseUrl,
        })
      "
      persistent
      :title="t('base-url-change-confirm-title')"
      @cancel="rejectBaseUrlChange"
      @confirm="acceptBaseUrlChange"
    />
  </q-layout>
</template>

<script setup lang="ts">
import { initializeElectronApi } from 'src/helpers/electron-api-manager';
void initializeElectronApi('MainLayout');

import type { LanguageValue } from 'src/constants/locales';
import type {
  DateInfo,
  ElectronIpcListenKey,
  GraphicsMode,
  MediaItem,
  MediaSectionWithConfig,
  SettingsValues,
} from 'src/types';

import {
  useBroadcastChannel,
  useDebounceFn,
  useElementSize,
  useEventListener,
  useIntervalFn,
  useThrottleFn,
  watchDebounced,
  watchImmediate,
  whenever,
} from '@vueuse/core';
import { queues } from 'boot/globals';
import ConfirmDialog from 'components/dialog/ConfirmDialog.vue';
import DialogCongregationSwitcher from 'components/dialog/DialogCongregationSwitcher.vue';
import DialogFeatureNudge from 'components/dialog/DialogFeatureNudge.vue';
import DialogMeetingSongCheck from 'components/dialog/DialogMeetingSongCheck.vue';
import DialogMissingDates from 'components/dialog/DialogMissingDates.vue';
import DialogMusicStartConfirm from 'components/dialog/DialogMusicStartConfirm.vue';
import DialogTimerPartCounts from 'components/dialog/DialogTimerPartCounts.vue';
import DialogZoomAutomationOverlay from 'components/dialog/DialogZoomAutomationOverlay.vue';
import DialogZoomCheckPrompt from 'components/dialog/DialogZoomCheckPrompt.vue';
import DialogZoomCheckResult from 'components/dialog/DialogZoomCheckResult.vue';
import DialogZoomDisplaySetup from 'components/dialog/DialogZoomDisplaySetup.vue';
import DialogZoomMeetingMissing from 'components/dialog/DialogZoomMeetingMissing.vue';
import DialogZoomSetupAssistant from 'components/dialog/DialogZoomSetupAssistant.vue';
import MediaConversionConfirm from 'components/dialog/MediaConversionConfirm.vue';
import HeaderBase from 'components/header/HeaderBase.vue';
import MediaPreview from 'components/media/MediaPreview.vue';
import TimerDockPanel from 'components/media/TimerDockPanel.vue';
import ActionIsland from 'components/ui/ActionIsland.vue';
import AnnouncementBanner from 'components/ui/AnnouncementBanner.vue';
import NavDrawer from 'components/ui/NavDrawer.vue';
import PageView from 'components/ui/PageView.vue';
import ZoomDisplaySetupTour from 'components/ui/ZoomDisplaySetupTour.vue';
import ZoomOnTvBar from 'components/ui/ZoomOnTvBar.vue';
import { storeToRefs } from 'pinia';
import { useMeta, useQuasar } from 'quasar';
import { useClockCorrection } from 'src/composables/useClockCorrection';
import {
  chooseGraphicsMode,
  refreshGraphicsStatus,
} from 'src/composables/useGraphicsStatus';
import useTimer from 'src/composables/useTimer';
import { useTimerPanel } from 'src/composables/useTimerPanel';
import {
  GRAPHICS_MODE_LABEL_KEYS,
  GRAPHICS_MODE_MIGRATION,
  GRAPHICS_SETTINGS_ROUTE,
} from 'src/constants/graphics';
import { ZOOM_HELPER_PLATFORMS } from 'src/constants/zoom';
import {
  cleanCache,
  cleanPersistedStores,
  cleanTempPathOnStartup,
  deleteCacheFiles,
} from 'src/helpers/cleanup';
import { syncMeetingSchedule } from 'src/helpers/congregation-schedule';
import {
  isMwMeetingDay,
  isWeMeetingDay,
  remainingTimeBeforeMeetingStart,
  updateLookupPeriod,
} from 'src/helpers/date';
import { useDevBus } from 'src/helpers/dev-bus';
import { DISK_FULL_ERROR_EVENT, errorCatcher } from 'src/helpers/error-catcher';
import { exportAllDays } from 'src/helpers/export-media';
import { loadUiLocaleFont, setElementFont } from 'src/helpers/fonts';
import { getRendererPlatform, watchExternalFolder } from 'src/helpers/fs';
import {
  clearMeetingCheckStatusPruneTimers,
  downloadSongbookVideos,
  getJwMepsInfo,
  isWatchedItemInFolder,
  isWatchedItemOfFile,
  setUrlVariables,
  watchedItemMapper,
} from 'src/helpers/jw-media';
import {
  executeShortcut,
  registerAllCustomShortcuts,
  unregisterAllCustomShortcuts,
} from 'src/helpers/keyboardShortcuts';
import { dropUnfitLanguageVariant } from 'src/helpers/language-variants';
import {
  markUnplayable,
  removeOrphanedConversions,
} from 'src/helpers/media-conversion';
import {
  keepMediaItemNotes,
  restoreKeptMediaNotes,
} from 'src/helpers/media-item-notes';
import { insertMediaInOrder } from 'src/helpers/media-order';
import {
  getOrCreateMediaSection,
  removeWatchedMediaSectionInfo,
} from 'src/helpers/media-sections';
import { toggleMediaWindowVisibility } from 'src/helpers/mediaPlayback';
import { triggerMediaWindowAutoHide } from 'src/helpers/mediaWindowAutoHide';
import {
  getMeetingFolderPlan,
  moveMeetingFolders,
} from 'src/helpers/meeting-folders';
import {
  syncMemorialDate,
  updateMemorialDates,
} from 'src/helpers/memorial-date';
import {
  checkLowDiskSpaceAndNotify,
  createTemporaryNotification,
  notifyAudioOutputFailed,
  notifyDiskFull,
  notifyYeartextPreviewFailed,
} from 'src/helpers/notifications';
import { syncRemoteView } from 'src/helpers/remote-view';
import {
  isRemoteViewOn,
  remoteViewShowsMedia,
} from 'src/helpers/remote-view-data';
import { remindToConnectSnapInterfaces } from 'src/helpers/snap-connections';
import { noticeUnopenableMedia } from 'src/helpers/unopenable-media';
import { createWatchFolderEventQueue } from 'src/helpers/watch-folder-event-queue';
import { takeYeartextPreviewOffer } from 'src/helpers/yeartext-preview';
import {
  cancelZoomRun,
  openZoomSetupIfNotDone,
  startZoomHostMicMediaSync,
  stopZoomSharingAfterMedia,
  warnIfInstalledZoomOutdated,
} from 'src/helpers/zoom';
import {
  startHandAlertDisplaySync,
  syncZoomHandAlertWatcher,
} from 'src/helpers/zoom-hand-alert';
import { syncZoomLayoutWatcher } from 'src/helpers/zoom-layout';
import {
  scheduleNextZoomStep,
  scheduleZoomAutomations,
} from 'src/helpers/zoom-meeting-day';
import {
  runZoomStartupCheck,
  watchZoomChanges,
} from 'src/helpers/zoom-startup-check';
import { localeOptions } from 'src/i18n';
import { log, type LogPrefix } from 'src/shared/vanilla';
import { useAppSettingsStore } from 'src/stores/app-settings';
import { useCongregationSettingsStore } from 'src/stores/congregation-settings';
import {
  type MediaPlayingStateAction,
  useCurrentStateStore,
} from 'src/stores/current-state';
import { useJwStore } from 'src/stores/jw';
import { fetchYeartext } from 'src/utils/api';
import { clockState } from 'src/utils/correct-time';
import { formatDate } from 'src/utils/date';
import { kebabToCamelCase } from 'src/utils/general';
import { mmmIconMapFn } from 'src/utils/icon-map';
import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  useTemplateRef,
  watch,
} from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

// Local state
const miniState = ref(true);

// The action island is centered beside the navigation: the timer panel only
// has to stop above it when the island reaches that far.
const ISLAND_MARGIN = 16;
const NARROW_NAVIGATION_OFFSET = 28;
const islandContainer = useTemplateRef('islandContainer');
const { width: islandWidth } = useElementSize(
  () => islandContainer.value?.$el as HTMLElement | undefined,
);
const { isTimerDocked, panelWidth, windowWidth } = useTimerPanel();
const islandOffset = computed(() =>
  miniState.value ? NARROW_NAVIGATION_OFFSET : 150,
);
// Beside the navigation while it's narrow: it only opens over the window for a
// moment in the windows that are too small for both.
const islandAvailableWidth = computed(
  () => windowWidth.value - 2 * (NARROW_NAVIGATION_OFFSET + ISLAND_MARGIN / 2),
);
const isIslandClearOfTimerPanel = computed(
  () =>
    windowWidth.value / 2 +
      islandOffset.value +
      islandWidth.value / 2 +
      ISLAND_MARGIN <=
    windowWidth.value - panelWidth.value,
);

// Pause flag for yeartext watcher during preview
const yeartextWatcherPaused = ref(false);

const productName = import.meta.env.PRODUCT_NAME;

useMeta({
  titleTemplate: (title) => (title ? `${title} - M³` : `${productName}`),
});

// Icon mapping
const $q = useQuasar();

$q.iconMapFn = mmmIconMapFn;

// Routes and translations
const router = useRouter();
const { locale, t } = useI18n({ useScope: 'global' });

// Store initializations
const congregationSettings = useCongregationSettingsStore();

const appSettings = useAppSettingsStore();
const { displayCameraId, graphicsMode, graphicsModeMigrationNotice } =
  storeToRefs(appSettings);

const currentState = useCurrentStateStore();
const {
  currentCongregation,
  currentLangObject,
  currentSettings,
  downloadProgress,
  isSelectedDayToday,
  mediaIsPlaying,
  mediaPlaying,
  meetingCheckStatus,
  online,
  selectedDate,
  selectedDayMeetingType,
  yeartext,
} = storeToRefs(currentState);

const jwStore = useJwStore();

const { updateJwLanguages } = jwStore;
const { lookupPeriod } = storeToRefs(jwStore);

// The media item playing, whichever day it's on.
const playingMediaItem = computed(() => {
  const { uniqueId } = mediaPlaying.value;
  if (!uniqueId) return undefined;
  for (const day of lookupPeriod.value[currentCongregation.value] ?? []) {
    for (const section of day.mediaSections ?? []) {
      const item = section.items?.find((i) => i.uniqueId === uniqueId);
      if (item) return item;
    }
  }
  return undefined;
});

const {
  basename,
  dirname,
  ensureMacosFolderPermission,
  getGraphicsStatus,
  onDownloadCancelled,
  onDownloadCompleted,
  onDownloadError,
  onDownloadProgress,
  onDownloadStarted,
  onGpuCrashDetected,
  onHardwareAccelerationTemporaryDisabled,
  onLog,
  onMediaWindowRendererGone,
  onPathProbeNetworkWarning,
  onShortcut,
  onTimerWindowClosed,
  onVideoCaptureCrashDetected,
  onWatchFolderError,
  onWatchFolderUpdate,
  PLATFORM,
  relaunchApp,
  removeListeners,
  resolve,
  setAutoStartAtLogin,
  setElectronUrlVariables,
  setGraphicsMode,
  setPathProbeNotificationPaths,
  toggleTimerWindow,
} = globalThis.electronApi;
void updateMemorialDates(online.value);
void updateJwLanguages(online.value);

const hasActiveDownloads = () => currentState.hasActiveMediaWork;

let cacheClearTriggered = false;
let dismissUpdatesDisabledNotification: (() => void) | undefined;
const macosFolderPermissionPrompts = new Set<string>();

type MacosFolderPermissionSetting = Extract<
  keyof SettingsValues,
  | 'cacheFolder'
  | 'folderToWatch'
  | 'mediaAutoExportFolder'
  | 'pinyinSongFolder'
  | 'recordingFolder'
>;

interface MacosFolderPermissionTarget {
  label: string;
  path: string;
  setting: MacosFolderPermissionSetting;
}

const addMacosFolderPermissionTarget = (
  targets: MacosFolderPermissionTarget[],
  setting: MacosFolderPermissionSetting,
  path: null | string | undefined,
  label: string,
) => {
  if (!path) return;
  targets.push({ label, path, setting });
};

const getMacosFolderPermissionTargets = () => {
  const settings = currentSettings.value;
  const targets: MacosFolderPermissionTarget[] = [];
  if (!settings) return targets;

  addMacosFolderPermissionTarget(
    targets,
    'cacheFolder',
    settings.cacheFolder,
    t('cacheFolder'),
  );

  if (settings.enableFolderWatcher) {
    addMacosFolderPermissionTarget(
      targets,
      'folderToWatch',
      settings.folderToWatch,
      t('folderToWatch'),
    );
  }

  if (settings.enableMediaAutoExport) {
    addMacosFolderPermissionTarget(
      targets,
      'mediaAutoExportFolder',
      settings.mediaAutoExportFolder,
      t('mediaAutoExportFolder'),
    );
  }

  if (settings.enablePinyinSongs) {
    addMacosFolderPermissionTarget(
      targets,
      'pinyinSongFolder',
      settings.pinyinSongFolder,
      t('pinyinSongFolder'),
    );
  }

  if (settings.recordingEnable) {
    addMacosFolderPermissionTarget(
      targets,
      'recordingFolder',
      settings.recordingFolder,
      t('recordingFolder'),
    );
  }

  return targets;
};

const macosPermissionPromptOpen = ref(false);

// Opened from Settings, the Zoom popup, or by turning the Zoom Meeting
// Manager on (see the openZoomSetupAssistant settings actions); a feature
// suggestion opens it at its window layout step.
const zoomSetupAssistantOpen = ref(false);
const zoomSetupAssistantStep = ref<'layout' | undefined>();
useEventListener(globalThis, 'openZoomSetupAssistant', (event: Event) => {
  const { detail } = event as CustomEvent<undefined | { step?: string }>;
  zoomSetupAssistantStep.value =
    detail?.step === 'layout' ? 'layout' : undefined;
  zoomSetupAssistantOpen.value = true;
});
// "Test again" on a notice that the Zoom automations are paused (see
// src/helpers/zoom.ts, which the check is built on).
useEventListener(globalThis, 'testZoomAgain', () => {
  void runZoomStartupCheck({ manual: true });
});
const macosPermissionPromptTarget = ref<MacosFolderPermissionTarget | null>(
  null,
);
let resolveMacosPermissionPrompt: ((value: boolean) => void) | null = null;

const confirmMacosFolderPermissionPrompt = (
  target: MacosFolderPermissionTarget,
) => {
  macosPermissionPromptTarget.value = target;
  macosPermissionPromptOpen.value = true;
  return new Promise<boolean>((resolve) => {
    resolveMacosPermissionPrompt = resolve;
  });
};

const confirmMacosPermission = () => {
  macosPermissionPromptOpen.value = false;
  resolveMacosPermissionPrompt?.(true);
  resolveMacosPermissionPrompt = null;
};

const cancelMacosPermission = () => {
  macosPermissionPromptOpen.value = false;
  resolveMacosPermissionPrompt?.(false);
  resolveMacosPermissionPrompt = null;
};

// SEC-4 (full-audit-2026-09-04.md): baseUrl is a free-text "danger zone"
// setting - the app trusts whatever mediator/CDN URLs the resulting
// domain's homepage declares (CSP, CORS, navigation, media permissions), so
// an edit here widens the app's trust boundary to a new domain. Free text is
// kept (rather than an allowlist) so users in regions where jw.org is
// blocked/mirrored can still point at a legitimate alternate address, but a
// real edit now requires explicit confirmation instead of applying silently.
const baseUrlChangeConfirmOpen = ref(false);
const baseUrlChangeConfirmDetails = ref<null | {
  newBaseUrl: string;
  oldBaseUrl: string;
}>(null);
let resolveBaseUrlChangeConfirm: ((value: boolean) => void) | null = null;

const confirmBaseUrlChange = (newBaseUrl: string, oldBaseUrl: string) => {
  baseUrlChangeConfirmDetails.value = { newBaseUrl, oldBaseUrl };
  baseUrlChangeConfirmOpen.value = true;
  return new Promise<boolean>((resolve) => {
    resolveBaseUrlChangeConfirm = resolve;
  });
};

const acceptBaseUrlChange = () => {
  baseUrlChangeConfirmOpen.value = false;
  resolveBaseUrlChangeConfirm?.(true);
  resolveBaseUrlChangeConfirm = null;
};

const rejectBaseUrlChange = () => {
  baseUrlChangeConfirmOpen.value = false;
  resolveBaseUrlChangeConfirm?.(false);
  resolveBaseUrlChangeConfirm = null;
};

const checkMacosFolderPermission = async (
  target: MacosFolderPermissionTarget,
) => {
  if (PLATFORM !== 'darwin') return;
  if (macosFolderPermissionPrompts.has(target.path)) return;

  macosFolderPermissionPrompts.add(target.path);
  try {
    const probe = await ensureMacosFolderPermission(target.path, false);
    if (probe.status === 'granted' || probe.status === 'not-needed') return;

    const confirmed = await confirmMacosFolderPermissionPrompt(target);
    if (!confirmed) return;

    const result = await ensureMacosFolderPermission(target.path, true);
    if (result.status !== 'granted') {
      createTemporaryNotification({
        message: t('macos-folder-permission-failed'),
        type: 'negative',
      });
      return;
    }

    if (
      result.selectedPath &&
      result.selectedPath !== target.path &&
      currentSettings.value
    ) {
      currentSettings.value[target.setting] = result.selectedPath;
    }
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          name: 'checkMacosFolderPermission',
          path: target.path,
          setting: target.setting,
        },
      },
    });
  } finally {
    macosFolderPermissionPrompts.delete(target.path);
  }
};

const checkMacosProfileFolderPermissions = async () => {
  if (PLATFORM !== 'darwin') return;
  for (const target of getMacosFolderPermissionTargets()) {
    await checkMacosFolderPermission(target); // NOSONAR: sequential - one OS permission prompt at a time
  }
};

const delayedCacheClear = () => {
  if (!currentSettings.value?.enableCacheAutoClear || cacheClearTriggered)
    return;

  cacheClearTriggered = true;
  log(
    '🗑️ Waiting 30 seconds and for downloads to complete before clearing cache...',
    'cacheAutoClear',
    'info',
  );

  // Wait at least 30 seconds and until no active downloads
  const checkAndClear = () => {
    if (hasActiveDownloads()) {
      log(
        '⏳ Downloads still in progress, waiting...',
        'cacheAutoClear',
        'info',
      );
      setTimeout(checkAndClear, 10_000); // Check again in 10 seconds
      return;
    }

    log(
      '✅ No active downloads, proceeding with cache clear...',
      'cacheAutoClear',
      'info',
    );
    deleteCacheFiles('smart')
      .then(({ itemsDeleted }) => {
        if (itemsDeleted) {
          log(
            `Cleared ${itemsDeleted} cache item(s)`,
            'cacheAutoClear',
            'info',
          );
        } else {
          log('No cache items needed clearing', 'cacheAutoClear', 'info');
        }
      })
      .catch((error) => {
        errorCatcher(error);
      });
  };

  // Start checking after 30 seconds
  setTimeout(checkAndClear, 30_000);
};

const showCongregationSwitcher = (opts?: { isBootstrap?: boolean }) => {
  try {
    currentState.openCongregationSwitcher(opts);
    selectedDate.value = '';
  } catch (error) {
    errorCatcher(error);
  }
};

const { post: postCameraStream } = useBroadcastChannel<
  null | string,
  null | string
>({
  name: 'camera-stream',
});

const getTargetSectionId = (
  originalSection?: string,
  weMeeting?: boolean,
  mwMeeting?: boolean,
) => {
  if (originalSection) return originalSection;
  if (weMeeting) return 'pt';
  if (mwMeeting) return 'lac';
  return 'imported-media';
};

async function handleAddWatchFolderEvent(
  dayObj: DateInfo,
  day: string,
  changedPath?: string,
) {
  if (!changedPath) return;

  const watchedItems = (await watchedItemMapper(day, changedPath)) || [];

  for (const watchedItem of watchedItems) {
    const weMeeting = isWeMeetingDay(dayObj.date);
    const mwMeeting = isMwMeetingDay(dayObj.date);

    const targetSectionId = getTargetSectionId(
      watchedItem.originalSection,
      weMeeting,
      mwMeeting,
    );

    dayObj.mediaSections ??= [];
    let existingItem: MediaItem | undefined;
    let existingSection: MediaSectionWithConfig | undefined;
    let existingItemIndex = -1;

    for (const section of dayObj.mediaSections) {
      const itemIndex =
        section.items?.findIndex((i) => i.uniqueId === watchedItem.uniqueId) ??
        -1;
      if (itemIndex === -1) continue;

      existingItem = section.items?.[itemIndex];
      existingSection = section;
      existingItemIndex = itemIndex;
      break;
    }

    const itemWithSavedPlacement = {
      ...(existingItem ?? watchedItem),
      // The file it plays is whatever the folder has now: the watched file,
      // or its copy converted to play on this computer (which can appear, or
      // be cleaned up, between two looks at the folder).
      fileUrl: watchedItem.fileUrl,
      originalSection: watchedItem.originalSection,
      sortOrderOriginal: watchedItem.sortOrderOriginal,
      thumbnailUrl: watchedItem.thumbnailUrl,
    };

    const targetSection = getOrCreateMediaSection(
      dayObj.mediaSections,
      targetSectionId,
    );
    targetSection.items ??= [];

    if (!existingItem || !existingSection) {
      // The note of the file's item taken off the list before, if any (see
      // removeWatchedItems).
      restoreKeptMediaNotes(dayObj, itemWithSavedPlacement);
      insertMediaInOrder(targetSection.items, itemWithSavedPlacement);
      continue;
    }

    if (existingSection.config.uniqueId === targetSection.config.uniqueId) {
      targetSection.items[existingItemIndex] = itemWithSavedPlacement;
      continue;
    }

    existingSection.items?.splice(existingItemIndex, 1);
    insertMediaInOrder(targetSection.items, itemWithSavedPlacement);
  }
}

/**
 * A dated folder that appeared (it's about to be read again) or went away:
 * takes its files' items off the list. Only that folder's, since a date can
 * have more than one (`2026-12-27` and `2026-12-27 Sunday`).
 */
function handleDayFolderEvent(
  dayObj: DateInfo,
  day: string,
  folderPath?: string,
) {
  if (!folderPath) return;
  removeWatchedItems(
    dayObj,
    (item) => !!item && isWatchedItemInFolder(item, day, folderPath),
  );
}

async function handleUnlinkCleanup(changedPath: string) {
  try {
    const filename = basename(changedPath);
    const watchedDayFolder = dirname(changedPath);
    if (watchedDayFolder) {
      await removeWatchedMediaSectionInfo(watchedDayFolder, filename);
    }
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          changedPath,
          name: 'handleUnlinkCleanup',
        },
      },
    });
  }
}

async function handleUnlinkWatchFolderEvent(
  dayObj: DateInfo,
  day: string,
  changedPath?: string,
) {
  if (!changedPath) return;
  // Also the item playing its converted copy, and then that copy.
  const removed = removeWatchedItems(
    dayObj,
    (item) => !!item && isWatchedItemOfFile(item, day, changedPath),
  );
  removeOrphanedConversions(removed.map((item) => item.fileUrl));
  await handleUnlinkCleanup(changedPath);
}

/**
 * Takes the items `predicate` picks off the day's list, keeping their notes
 * for when the same files are read again: the folder is read again from
 * scratch each time M³ starts watching it, and a cloud drive can briefly
 * remove a file it updates. @returns Those items.
 */
function removeWatchedItems(
  dayObj: DateInfo,
  predicate: (item: MediaItem) => boolean,
) {
  const removed: MediaItem[] = [];
  for (const section of dayObj.mediaSections) {
    if (!section.items) continue;
    removed.push(...section.items.filter(predicate));
    // reassign instead of splicing to reduce reactive churn
    section.items = section.items.filter((item) => !predicate(item));
  }
  keepMediaItemNotes(dayObj, removed);
  return removed;
}

const updateWatchFolderRef = async ({
  changedPath,
  day,
  event,
}: Record<string, string>) => {
  try {
    // Prevent self-feedback loops when auto-export writes into (or under)
    // the watched folder. Those events could trigger expensive watched-item
    // remapping on startup/playback and cause a temporary UI freeze. Only
    // applies while auto-export is actually enabled, and only to the export
    // folder itself or a genuine subfolder of it — a plain startsWith would
    // also match unrelated sibling folders that merely share a name prefix
    // (e.g. export folder "temp" would wrongly swallow watch folder "temp2").
    if (
      changedPath &&
      currentSettings.value?.enableMediaAutoExport &&
      currentSettings.value?.mediaAutoExportFolder
    ) {
      const normalizedChangedPath = resolve(changedPath);
      const normalizedExportFolder = resolve(
        currentSettings.value.mediaAutoExportFolder,
      );
      if (
        normalizedChangedPath === normalizedExportFolder ||
        normalizedChangedPath.startsWith(`${normalizedExportFolder}/`)
      ) {
        return;
      }
    }

    day = day?.replaceAll('-', '/');
    if (!day) return;

    const dayObj = lookupPeriod.value[currentCongregation.value]?.find(
      (d) => formatDate(d.date, 'YYYY/MM/DD') === day,
    );
    if (!dayObj) return;

    switch (event) {
      case 'add':
        await handleAddWatchFolderEvent(dayObj, day, changedPath);
        break;

      case 'addDir':
      /* falls through */

      case 'unlinkDir':
        handleDayFolderEvent(dayObj, day, changedPath);
        break;

      case 'unlink':
        await handleUnlinkWatchFolderEvent(dayObj, day, changedPath);
        break;
    }
  } catch (error) {
    errorCatcher(error);
  }
};

const watchFolderEventQueue = createWatchFolderEventQueue(updateWatchFolderRef);

void cleanCache();
cleanPersistedStores();

const closeAttempts = ref(0);
const watchFolderErrorShown = ref(false);
const pathProbeNetworkWarningShown = ref(false);

const bcClose = new BroadcastChannel('closeAttempts');
bcClose.onmessage = (event) => {
  if (event?.data?.attemptedClose) {
    const meetingDay =
      isSelectedDayToday.value && !!selectedDayMeetingType.value;
    if (
      (mediaIsPlaying.value ||
        (currentCongregation.value && // a congregation is selected
          !currentSettings.value?.disableMediaFetching && // media fetching is enabled
          meetingDay && // today is a meeting day
          remainingTimeBeforeMeetingStart() < 90)) && // meeting is starting in less than 90 seconds
      closeAttempts.value === 0
    ) {
      createTemporaryNotification({
        caption: t('clicking-the-close-button-again-will-close-app'),
        message: t('make-sure-that-m-is-in-not-use-before-quitting'),
        noClose: true,
        timeout: 10_000,
        type: 'warning',
      });
      closeAttempts.value += 1;
      setTimeout(() => {
        closeAttempts.value = 0;
      }, 10_000);
    } else {
      bcClose.postMessage({ authorizedClose: true });
    }
  }
};

// Whether the GPU-decode-failure recommendation was already shown this
// session (MMM-V2-3MH) - the media window reports every failure, but the
// user only needs to hear the recommendation once.
let gpuDecodeNoticeShown = false;

const initListeners = () => {
  onLog(({ ctx, level, msg }) => {
    log(`[main] ${msg}`, ctx as unknown as LogPrefix, level, ctx);
    if (msg.startsWith('[Zoom Helper')) {
      currentState.addZoomHelperLog(msg);
    }
  });

  onShortcut(({ shortcut }) => {
    // The cancel shortcut for Zoom automations is only registered while one
    // runs, and must work whatever the keyboard-shortcuts setting says.
    if (shortcut === 'zoomCancelAutomationShortcut') {
      void cancelZoomRun();
      return;
    }
    if (!currentSettings.value?.enableKeyboardShortcuts) return;
    executeShortcut(shortcut as keyof SettingsValues);
  });

  // The timer window can be closed from outside M³ (Alt+F4, the OS): the
  // island button and the popup must not go on showing it as open.
  onTimerWindowClosed(() => {
    currentState.setTimerWindowVisible(false);
  });

  onWatchFolderError(() => {
    if (!watchFolderErrorShown.value) {
      watchFolderErrorShown.value = true;
      createTemporaryNotification({
        caption: t('watch-folder-error-caption'),
        message: t('watch-folder-error-message'),
        timeout: 15_000,
        type: 'negative',
      });
    }
  });

  onPathProbeNetworkWarning(() => {
    if (!pathProbeNetworkWarningShown.value) {
      pathProbeNetworkWarningShown.value = true;
      createTemporaryNotification({
        caption: t('path-probe-network-warning-caption'),
        // Shared with MediaItem's same warning, so the two show as one.
        group: 'pathProbeNetworkWarning',
        message: t('path-probe-network-warning-message'),
        timeout: 15_000,
        type: 'negative',
      });
    }
  });

  onWatchFolderUpdate(({ changedPath, day, event }) => {
    watchFolderEventQueue.queue({ changedPath, day, event });
  });

  onDownloadStarted((args) => {
    const existing = downloadProgress.value[args.id];
    downloadProgress.value[args.id] = {
      ...existing,
      complete: existing?.complete,
      error: existing?.error,
      filename: args.filename,
      loaded: existing?.loaded,
      meetingDate: existing?.meetingDate ?? '',
      progressCategory: existing?.progressCategory,
      // 0 when the server didn't say (a compressed response, say): keep the
      // size the media's own details gave, if any.
      total: args.totalBytes > 0 ? args.totalBytes : existing?.total,
    };
  });

  onDownloadCancelled((args) => {
    const existing = downloadProgress.value[args.id];
    if (existing) existing.error = true;
  });

  onDownloadCompleted((args) => {
    const existing = downloadProgress.value[args.id];
    if (existing) {
      existing.complete = true;
      delete existing.loaded;
    }
  });

  onDownloadError((args) => {
    const existing = downloadProgress.value[args.id];
    if (existing) existing.error = true;
    if (args.diskFull) notifyDiskFull();
  });

  onDownloadProgress((args) => {
    const existing = downloadProgress.value[args.id];
    if (existing) existing.loaded = args.bytesReceived;
  });

  const goToGraphicsModeSetting = () => {
    void router.push(GRAPHICS_SETTINGS_ROUTE);
  };

  const showGpuCrashNotification = async () => {
    let crashedMode: GraphicsMode = 'full';
    try {
      crashedMode = (await getGraphicsStatus()).applied;
    } catch (error) {
      errorCatcher(error);
    }

    createTemporaryNotification({
      actions: [
        {
          color: 'white',
          handler: () => {
            relaunchApp();
          },
          label: t('restart-app'),
        },
        // Only offer this when it is actually a step down from the crashed
        // mode; from software UI or all software it would do nothing useful.
        ...(crashedMode === 'full'
          ? [
              {
                color: 'white',
                handler: () => {
                  chooseCrashNoticeGraphicsMode('software-ui', crashedMode);
                  goToGraphicsModeSetting();
                },
                label: t('graphics-safe-mode-try-software-ui'),
              },
            ]
          : []),
        {
          color: 'white',
          handler: goToGraphicsModeSetting,
          label: t('go-to-settings'),
        },
      ],
      caption: t('gpu-crash-detected-restarting'),
      group: 'gpu-crash',
      message: t('gpu-crash-detected'),
      timeout: 0,
      type: 'warning',
    });
  };

  onGpuCrashDetected(() => {
    refreshGraphicsStatus();
    void showGpuCrashNotification();
  });

  onVideoCaptureCrashDetected(() => {
    createTemporaryNotification({
      caption: t('camera-access-required-explain'),
      message: t('camera-access-required'),
      timeout: 10_000,
      type: 'negative',
    });
  });

  // A crash forced a less-accelerated mode for this launch. Let the user keep
  // it, step back up to software UI, or go look at the setting themselves.
  onHardwareAccelerationTemporaryDisabled(() => {
    refreshGraphicsStatus();
    getGraphicsStatus()
      .then((status) => {
        if (!status.forcedThisLaunch) return;

        const forcedModeLabel = t(GRAPHICS_MODE_LABEL_KEYS[status.applied]);
        dismissGraphicsSafeModeNotification?.();
        dismissGraphicsSafeModeNotification = createTemporaryNotification({
          actions: [
            {
              color: 'white',
              handler: () => {
                dismissGraphicsSafeModeNotification?.();
                chooseCrashNoticeGraphicsMode(status.applied, status.applied);
              },
              label: t('graphics-safe-mode-keep', { mode: forcedModeLabel }),
            },
            ...(status.applied === 'all-software'
              ? [
                  {
                    color: 'white',
                    handler: () => {
                      dismissGraphicsSafeModeNotification?.();
                      chooseCrashNoticeGraphicsMode(
                        'software-ui',
                        status.applied,
                      );
                    },
                    label: t('graphics-safe-mode-try-software-ui'),
                  },
                ]
              : []),
            {
              color: 'white',
              handler: goToGraphicsModeSetting,
              label: t('go-to-settings'),
            },
            {
              color: 'white',
              icon: 'close',
              round: true,
            },
          ],
          caption: t('graphics-safe-mode-explain', { mode: forcedModeLabel }),
          group: 'graphics-safe-mode',
          message: t('graphics-safe-mode'),
          timeout: 0,
          type: 'warning',
        });
      })
      .catch((error: unknown) => errorCatcher(error));
  });

  // A video the media window couldn't decode (MMM-V2-3MH): the file played
  // fine up to that point, so this points at the device's decoder, not the
  // file. Suggest what actually helps, once per session and never when M³ is
  // already running fully in software.
  whenever(gpuDecodeFailed, () => {
    if (gpuDecodeNoticeShown || appSettings.graphicsMode === 'all-software') {
      return;
    }
    gpuDecodeNoticeShown = true;
    createTemporaryNotification({
      actions: [
        {
          color: 'white',
          handler: goToGraphicsModeSetting,
          label: t('go-to-settings'),
        },
        {
          color: 'white',
          icon: 'close',
          round: true,
        },
      ],
      caption: t('media-decode-failed-explain'),
      group: 'gpu-crash',
      message: t('media-decode-failed'),
      timeout: 15_000,
      type: 'negative',
    });
  });

  // The media window's page died (see handleMediaWindowRendererGone in
  // window-media.ts). Whatever it was playing is gone and will never send
  // end-of-media, so stop playback here like a manual stop does - before the
  // reloaded page asks for the current state, which would otherwise hand it
  // the stale item to replay from the start.
  onMediaWindowRendererGone(({ reloading }) => {
    const wasPlaying = !!mediaPlaying.value.url;
    if (wasPlaying) {
      mediaPlaying.value = {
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
      };
      triggerMediaWindowAutoHide(false);
      stopZoomSharingAfterMedia();
    }

    if (!reloading) {
      createTemporaryNotification({
        actions: [
          {
            color: 'white',
            handler: () => {
              relaunchApp();
            },
            label: t('restart-app'),
          },
          {
            color: 'white',
            handler: goToGraphicsModeSetting,
            label: t('go-to-settings'),
          },
        ],
        caption: t('media-window-keeps-stopping-explain'),
        group: 'mediaWindowRendererGone',
        message: t('media-window-keeps-stopping'),
        timeout: 0,
        type: 'negative',
      });
    } else if (wasPlaying) {
      createTemporaryNotification({
        caption: t('media-window-restarted-explain'),
        group: 'mediaWindowRendererGone',
        message: t('media-window-restarted'),
        timeout: 15_000,
        type: 'warning',
      });
    }
  });
};

const removeListenersLocal = () => {
  const listeners: ElectronIpcListenKey[] = [
    'log',
    'pathProbeNetworkWarning',
    'shortcut',
    'watchFolderError',
    'watchFolderUpdate',
    'downloadStarted',
    'downloadCancelled',
    'downloadCompleted',
    'downloadError',
    'downloadProgress',
    'gpu-crash-detected',
    'media-window-renderer-gone',
    'video-capture-crash-detected',
  ];

  listeners.forEach((listener) => {
    try {
      removeListeners(listener);
    } catch (error) {
      errorCatcher(error);
    }
  });
};

const previousState = ref<{
  base: string | undefined;
  mediator: string | undefined;
  wasOnline: boolean;
}>({
  base: undefined,
  mediator: undefined,
  wasOnline: false,
});

// Broadcast the three values to the media player page using useBroadcastChannel
const { post: postUrlVariables } = useBroadcastChannel<
  { base: string | undefined; mediator: string | undefined },
  { base: string | undefined; mediator: string | undefined }
>({
  name: 'url-variables',
});
const { post: postOnline } = useBroadcastChannel<boolean, boolean>({
  name: 'online',
});

const { data: gpuDecodeFailed } = useBroadcastChannel<number, number>({
  name: 'gpu-decode-failed',
});

// The computer's sound output kept failing, which ended the media.
const { data: audioOutputFailed } = useBroadcastChannel<number, number>({
  name: 'audio-output-failed',
});

// A file the media window couldn't play to its end because it's damaged.
const { data: damagedFile } = useBroadcastChannel<
  { at: number; url: string },
  { at: number; url: string }
>({
  name: 'media-file-damaged',
});

// A file the media window has no decoder for on this computer (HEVC on a
// graphics card that can't decode it, say): offer to convert it.
const { data: noDecoderHere } = useBroadcastChannel<
  { at: number; url: string },
  { at: number; url: string }
>({
  name: 'media-no-decoder-here',
});

// Function to check if we should show the yeartext preview notification.
// onDemand: the Dev actions popup asks for it, whatever the month or the
// time, even if it was already offered this session.
const checkYeartextPreview = ({ onDemand = false } = {}) => {
  try {
    // Only run if congregation is selected
    if (!currentCongregation.value) return;

    if (!currentSettings.value) return;

    // Only run if media display is enabled
    if (!currentSettings.value?.enableMediaDisplayButton) return;

    const now = new Date();
    const month = now.getMonth() + 1; // getMonth is 0-based

    // Only run if we're in December
    if (month !== 12 && !onDemand) return;

    // Get current and next year
    const currentYear = now.getFullYear();
    const nextYear = currentYear + 1;

    // Check if yeartext is available (current year)
    const { yeartexts } = jwStore;
    if (!yeartexts[currentYear]) return;

    const appSettingsStore = appSettings;

    // Check if already dismissed for next year
    if (appSettingsStore.yeartextPreviewDismissed[nextYear]) return;

    // Check if online
    if (!online.value) return;

    // Check if base URL available
    if (!jwStore.urlVariables?.base) return;

    // Get the current language
    const lang = currentSettings.value.lang;

    // Check if language is configured
    if (!lang) return;

    log(
      '🔍 [checkYeartextPreview] Showing the yeartext preview notification',
      'mainLayout',
      'log',
    );

    const previewNextYearYeartext = async () => {
      let success = false;
      try {
        // Fetch next year's yeartext
        const result = await fetchYeartext(
          lang,
          jwStore.urlVariables.base,
          nextYear,
        );
        if (result.yeartext) {
          success = true;
          // Pause the yeartext watcher to prevent immediate override
          yeartextWatcherPaused.value = true;

          // Post the next year yeartext temporarily
          postYeartext(result.yeartext);

          // Show success notification
          createTemporaryNotification({
            message: t('yeartext-preview-success', { year: nextYear }),
            timeout: 5000,
            type: 'positive',
          });

          // Auto-dismiss after 10 seconds
          setTimeout(() => {
            // Restore the current yeartext
            const currentYeartext = currentState.yeartext ?? '';
            postYeartext(currentYeartext);
            createTemporaryNotification({
              message: t('yeartext-cleared', {
                currentYear: currentYear,
              }),
              timeout: 5000,
              type: 'info',
            });
            // Save to prevent asking every time
            appSettingsStore.yeartextPreviewDismissed[nextYear] = true;
            // Resume the watcher after a brief delay to allow the current yeartext to be posted
            setTimeout(() => {
              yeartextWatcherPaused.value = false;
            }, 100);
          }, 10_000);
        } else {
          notifyYeartextPreviewFailed(nextYear);
        }
      } catch (error) {
        errorCatcher(error);
        notifyYeartextPreviewFailed(nextYear);
      } finally {
        // Only resume if we didn't succeed (if we succeeded, the timeout will handle it)
        if (!success) {
          yeartextWatcherPaused.value = false;
        }
      }
    };

    // Once per session, and not around meeting time
    if (!onDemand && !takeYeartextPreviewOffer(nextYear)) return;

    // Show notification
    createTemporaryNotification({
      actions: [
        {
          color: 'white',
          handler: () => {
            // Asked again at the next start (see takeYeartextPreviewOffer)
          },
          label: t('later'),
        },
        {
          color: 'white',
          handler: () => {
            appSettingsStore.yeartextPreviewDismissed[nextYear] = true;
          },
          label: t('no'),
        },
        {
          color: 'white',
          handler: () => {
            void previewNextYearYeartext();
          },
          label: t('yes'),
        },
      ],
      group: 'yeartext-preview',
      message: t('yeartext-preview-next-year', { year: nextYear }),
      timeout: 0, // Don't auto-dismiss
      type: 'info',
    });
  } catch (error) {
    errorCatcher(error);
  }
};

// Send current writing script to the media player page for yeartext font selection
const { post: postCurrentScript } = useBroadcastChannel<string, string>({
  name: 'current-script',
});

// Send current language code for language-specific font overrides
const { post: postCurrentLang } = useBroadcastChannel<string, string>({
  name: 'current-lang',
});

// Send yeartext to the media player page using useBroadcastChannel
const { post: postYeartext } = useBroadcastChannel<
  null | string | undefined,
  null | string | undefined
>({
  name: 'yeartext',
});

// Receive media playing action from the media player page using useBroadcastChannel
const { data: mediaPlayingAction } = useBroadcastChannel<
  MediaPlayingStateAction,
  MediaPlayingStateAction
>({
  name: 'media-window-media-action',
});

// Listen for requests to get current media window variables
const { data: getCurrentMediaWindowVariables } = useBroadcastChannel<
  string,
  string
>({
  name: 'get-current-media-window-variables',
});

const { post: postHideMediaLogo } = useBroadcastChannel<
  boolean | undefined,
  boolean | undefined
>({
  name: 'hide-media-logo',
}); // Send hideMediaLogo to the media player page using useBroadcastChannel

const { post: postObsEnabled } = useBroadcastChannel<
  boolean | undefined,
  boolean | undefined
>({
  name: 'obs-enabled',
}); // Send obsEnable to the media player page using useBroadcastChannel

const handleAutoUpdatesToggled = (event: Event) => {
  if (!(event as CustomEvent<boolean>).detail) return;
  dismissUpdatesDisabledNotification?.();
  dismissUpdatesDisabledNotification = undefined;
};

// The remote view plays the media window's pictures and videos itself, in
// step with it: checked on each change to what plays and each position the
// media window reports, it's told at once when the media starts (really
// plays), is paused, stopped, sped up or moved to another point, and every
// 5 seconds while a video plays (see createRemoteViewGate); twice a second
// at most while a picture is zoomed or moved (see the watchers further down).
const pushRemoteViewMedia = () => {
  if (remoteViewShowsMedia(currentSettings.value)) {
    useTimer().updateRemoteView();
  }
};
const pushRemoteViewMediaView = useThrottleFn(pushRemoteViewMedia, 500, true);
// The position alone waits until it settles: dragging the time bar moves
// it many times a second, and the page only needs where it ends up. While a
// video plays, it still goes every half second at most (the gate then sends
// it every 5 seconds, or as soon as it strays from where the page has it).
const pushRemoteViewPosition = useDebounceFn(pushRemoteViewMedia, 200, {
  maxWait: 500,
});

onMounted(() => {
  void cleanTempPathOnStartup();
  congregationSettings.updateCongregationsWithMissingSettings();
  // Guard against clobbering a bootstrap open already triggered by
  // RouteHelper (fresh launch) before this component even mounted - only
  // open it here (as a plain, non-bootstrap open) if nothing already did.
  if (!currentSettings.value && !currentState.congregationSwitcherOpen) {
    showCongregationSwitcher();
  }
  initListeners();
  globalThis.addEventListener('autoUpdatesToggled', handleAutoUpdatesToggled);
});

onBeforeUnmount(() => {
  removeListenersLocal();
  globalThis.removeEventListener(
    'autoUpdatesToggled',
    handleAutoUpdatesToggled,
  );
});

watchImmediate(
  (): [string | undefined, string | undefined, boolean] => [
    jwStore.urlVariables?.base,
    jwStore.urlVariables?.mediator,
    online.value,
  ],
  ([base, mediator, online]: [
    string | undefined,
    string | undefined,
    boolean,
  ]) => {
    const prev = previousState.value;

    postUrlVariables({ base, mediator });
    postOnline(online);

    // Only get fonts and MEPS info if:
    // 1. Coming online for the first time (!prev.wasOnline && online)
    // 2. URL variables changed while online
    const shouldRun =
      (!prev.wasOnline && online) ||
      (online && (prev.base !== base || prev.mediator !== mediator));

    if (shouldRun) {
      void getJwMepsInfo();
      void setElementFont('jw-icons-all');
    }

    // Update previous state
    previousState.value = { base, mediator, wasOnline: online };
  },
);

// Also retried on coming back online: a font that couldn't be fetched isn't
// kept as failed, and one already loaded returns at once.
watchImmediate(
  (): [string, boolean] => [locale.value, online.value],
  ([newLocale]) => {
    void loadUiLocaleFont(newLocale);
  },
);

watchImmediate(
  () => currentSettings.value?.hideMediaLogo,
  (newHideMediaLogo) => {
    postHideMediaLogo(newHideMediaLogo);
  },
);

watchImmediate(
  () => currentSettings.value?.obsEnable,
  (newObsEnable) => {
    postObsEnabled(newObsEnable);
  },
);

watchImmediate(
  () => currentState.currentLangObject?.script,
  (script) => {
    if (script) postCurrentScript(script);
  },
);

watchImmediate(
  () => currentSettings.value?.lang,
  (lang) => {
    if (lang) postCurrentLang(lang);
  },
);

watchImmediate(
  () => [
    currentCongregation.value,
    currentSettings.value?.folderToWatch,
    currentSettings.value?.enableFolderWatcher,
  ],
  async ([, newFolderToWatch, newEnableFolderWatcher]) => {
    watchFolderEventQueue.clear();
    await watchExternalFolder(
      newEnableFolderWatcher ? (newFolderToWatch as string) : undefined,
    );
  },
);

// Dev-only: the Dev actions popup offers next year's yeartext whatever the
// month or the time, as often as asked (see dev-bus.ts).
if (import.meta.env.DEV) {
  useDevBus().on((event) => {
    if (event.type === 'offer-yeartext-preview') {
      checkYeartextPreview({ onDemand: true });
    }
  });
}

// Watch for congregation selection and trigger yeartext preview check
watch(
  [currentCongregation, yeartext, online],
  ([newCongregation, newYeartext, newOnline]) => {
    if (newCongregation && newYeartext && newOnline) {
      // Small delay to ensure all data is ready
      setTimeout(() => {
        checkYeartextPreview();
      }, 1000);
    }
  },
);

watchImmediate(
  () => yeartext.value,
  (newYeartext) => {
    if (!yeartextWatcherPaused.value) {
      postYeartext(newYeartext);
    }
  },
);

watchImmediate(
  () => mediaPlayingAction.value,
  (newMediaPlayingAction) => {
    log(
      '🔄 [onMounted] mediaPlayingAction changed:',
      'mainLayout',
      'log',
      newMediaPlayingAction,
    );
    mediaPlaying.value.action = newMediaPlayingAction;
  },
);

watchImmediate(
  () => getCurrentMediaWindowVariables.value,
  () => {
    // Push current values when requested
    postUrlVariables({
      base: jwStore.urlVariables?.base,
      mediator: jwStore.urlVariables?.mediator,
    });
    postOnline(online.value);
    postHideMediaLogo(currentSettings.value?.hideMediaLogo);
    postObsEnabled(currentSettings.value?.obsEnable);
    if (!yeartextWatcherPaused.value) {
      postYeartext(yeartext.value);
    }
  },
);

watch(currentCongregation, async (newCongregation, oldCongregation) => {
  try {
    //
    // --- Part 1: congregation-switch logic ---
    //
    if (oldCongregation && queues.meetings[oldCongregation]) {
      log(
        `⏸️ Pausing meeting fetch queue for congregation switch: ${oldCongregation}`,
        'mediaFetching',
        'warn',
      );
      queues.meetings[oldCongregation].pause();
    }

    if (!newCongregation) {
      toggleMediaWindowVisibility(false);
      toggleTimerWindow(false);
      currentState.setTimerWindowVisible(false);
      showCongregationSwitcher();
      return; // exit early — no need to run notifications
    }

    // The cleanCache() call at startup runs before a congregation has been
    // selected (currentCongregation is still empty then), so its
    // folderToWatch/mediaAutoExportFolder cleanup silently no-ops -
    // currentSettings resolves to undefined until a congregation is active.
    // Re-run it now that one is, and again on every later switch, so those
    // folders actually get cleaned up.
    void cleanCache();

    setElectronUrlVariables(JSON.stringify(jwStore.urlVariables));

    // With the dates fetched so far; updateMemorialDates() syncs again once
    // a fetch started at launch is in.
    syncMemorialDate();

    downloadProgress.value = {};
    clearMeetingCheckStatusPruneTimers();
    meetingCheckStatus.value = {};

    const scheduleChanged = !!(await syncMeetingSchedule());

    if (!scheduleChanged) updateLookupPeriod();
    delayedCacheClear();

    // On macOS, a custom cacheFolder (e.g. under ~/Documents) can lose TCC
    // access between launches. Confirm access — reprompting the user if
    // needed — before the queue starts reading from it; otherwise every
    // file read races the (debounced, human-interactive) permission check
    // and fails until the user responds. No-op on other platforms and when
    // access is already granted, so this adds no latency in the common case.
    await checkMacosProfileFolderPermissions();

    if (queues.meetings[newCongregation]) {
      log(
        `▶️ Starting meeting fetch queue for congregation switch: ${newCongregation}`,
        'mediaFetching',
        'info',
      );
      queues.meetings[newCongregation].start();
    }

    // Auto-open/close timer window
    const timerEnabled = currentSettings.value?.enableTimerDisplay;
    const timerAutoOpen = currentSettings.value?.timerAutoOpen;

    if (!timerEnabled) {
      toggleTimerWindow(false);
      currentState.setTimerWindowVisible(false);
    } else if (timerAutoOpen) {
      toggleTimerWindow(true);
      currentState.setTimerWindowVisible(true);
    }

    //
    // --- Part 2: notifications ---
    //

    const { updatesDisabled } = await import('src/utils/fs');

    const isBetaVersion = import.meta.env.IS_BETA;
    const areUpdatesDisabled = await updatesDisabled();

    // Priority: beta warning first
    if (isBetaVersion) {
      createTemporaryNotification({
        deferWhileDialogOpen: true,
        message: t('beta-version-warning'),
        timeout: 30_000,
        type: 'warning',
      });
    } else if (areUpdatesDisabled) {
      dismissUpdatesDisabledNotification = createTemporaryNotification({
        actions: [
          {
            color: 'white',
            handler: () => {
              void router.push('/settings/autoUpdateApp');
            },
            label: t('go-to-settings'),
          },
        ],
        deferWhileDialogOpen: true,
        message: t('updates-disabled-warning'),
        timeout: 10_000,
        type: 'warning',
      });
    }
  } catch (error) {
    errorCatcher(error);
  }
});

// An installed Zoom older than the version M³ is tested with gets a
// warning, once a session, as soon as an integration that involves Zoom is
// on (see warnIfInstalledZoomOutdated).
watch(
  () => [
    currentCongregation.value,
    currentSettings.value?.obsEnable,
    currentSettings.value?.zoomEnable,
    currentSettings.value?.zoomMeetingManagerEnable,
  ],
  () => {
    void warnIfInstalledZoomOutdated();
  },
  { immediate: true },
);

// In M³'s snap, says how to connect the interfaces the Snap Store doesn't
// connect by itself, once a profile is open: the keyring's only once OBS
// Studio is on (see remindToConnectSnapInterfaces).
watch(
  () => [currentCongregation.value, currentSettings.value?.obsEnable],
  ([congregation, obsEnabled]) => {
    if (!congregation) return;
    void remindToConnectSnapInterfaces({ obsEnabled: !!obsEnabled });
  },
  { immediate: true },
);

watch(
  () => [currentCongregation.value, currentSettings.value?.congregationName],
  (
    [newSelectedCong, newCongregationName],
    [oldSelectedCong, oldCongregationName],
  ) => {
    if (
      !currentSettings?.value ||
      newSelectedCong !== oldSelectedCong ||
      newCongregationName === oldCongregationName ||
      !oldCongregationName ||
      currentState.lookupInProgress
    )
      return;
    currentSettings.value.congregationNameModified = true;
  },
);

watch(
  () => [
    currentCongregation.value,
    currentSettings.value?.congregationNameModified,
  ],
  (
    [newSelectedCong, newCongregationNameModified],
    [oldSelectedCong, oldCongregationNameModified],
  ) => {
    if (
      !currentSettings.value ||
      newSelectedCong !== oldSelectedCong ||
      oldCongregationNameModified === undefined ||
      newCongregationNameModified === undefined
    )
      return;

    if (newCongregationNameModified && !oldCongregationNameModified) {
      // Automatic sync is now disabled for this congregation
      createTemporaryNotification({
        caption: t('automatic-sync-disabled-explain'),
        deferWhileDialogOpen: true,
        message: t('automatic-sync-disabled'),
        timeout: 10_000,
        type: 'warning',
      });
    } else if (!newCongregationNameModified && oldCongregationNameModified) {
      // Automatic sync is now enabled for this congregation
      createTemporaryNotification({
        deferWhileDialogOpen: true,
        message: t('automatic-sync-enabled'),
        timeout: 10_000,
        type: 'positive',
      });
    }
  },
);

watch(online, (isNowOnline) => {
  try {
    const congregation = currentCongregation.value;
    if (!congregation) return;

    const { meetings } = queues;
    const meetingQueue = meetings[congregation];

    if (isNowOnline) {
      log(
        '🌐 Online: starting active congregation meeting queue',
        'mediaFetching',
      );
      meetingQueue?.start();
      void jwStore.updateYeartext({
        isSignLanguage: currentLangObject.value?.isSignLanguage,
        lang: currentSettings.value?.lang,
        langFallback: currentSettings.value?.langFallback,
        online: online.value,
      });
      void jwStore.updateJwLanguages(online.value);
    } else {
      log(
        '📴 Offline: pausing active congregation meeting queue',
        'mediaFetching',
      );
      meetingQueue?.pause();
    }
  } catch (error) {
    errorCatcher(error);
  }
});

watch(currentSettings, (newSettings) => {
  if (!newSettings) showCongregationSwitcher();
});

watchImmediate(
  () => [
    currentSettings.value?.cacheFolder,
    currentSettings.value?.folderToWatch,
    currentSettings.value?.mediaAutoExportFolder,
  ],
  ([cacheFolder, folderToWatch, mediaAutoExportFolder]) => {
    setPathProbeNotificationPaths(
      [cacheFolder, folderToWatch, mediaAutoExportFolder].filter(
        (folderPath): folderPath is string => !!folderPath,
      ),
    );
  },
);

watchDebounced(
  () => [
    currentSettings.value?.cacheFolder,
    currentSettings.value?.enableFolderWatcher,
    currentSettings.value?.folderToWatch,
    currentSettings.value?.enableMediaAutoExport,
    currentSettings.value?.mediaAutoExportFolder,
    currentSettings.value?.enablePinyinSongs,
    currentSettings.value?.pinyinSongFolder,
    currentSettings.value?.recordingEnable,
    currentSettings.value?.recordingFolder,
  ],
  () => checkMacosProfileFolderPermissions(),
  { debounce: 500, immediate: true },
);

watchImmediate(
  () => currentSettings.value?.darkMode,
  (newDarkMode) => {
    $q.dark.set(newDarkMode ?? 'auto');
  },
);

watch(
  () => [
    currentCongregation.value,
    currentSettings.value?.enableMediaAutoExport,
    currentSettings.value?.mediaAutoExportFolder,
    currentSettings.value?.convertFilesToMp4,
  ],
  ([, newMediaAutoExport, newMediaAutoExportFolder]) => {
    if (!!newMediaAutoExport && !!newMediaAutoExportFolder)
      void exportAllDays();
  },
);

whenever(
  () => currentSettings.value?.localAppLang,
  (newAppLang) => {
    // Migrate old language format to new format
    if (newAppLang.includes('-')) {
      newAppLang = kebabToCamelCase(newAppLang) as LanguageValue;
    }

    if (
      currentSettings.value &&
      !localeOptions?.map((option) => option.value).includes(newAppLang)
    ) {
      currentSettings.value.localAppLang = 'en';
    } else {
      locale.value = newAppLang;
    }
  },
);

watchDebounced(
  () => [currentSettings.value?.baseUrl, currentCongregation.value],
  async ([newBaseUrl, newCongregation], [oldBaseUrl, oldCongregation]) => {
    if (!newCongregation || newBaseUrl === oldBaseUrl) return;

    // Only confirm when the currently-active congregation's own baseUrl was
    // actually edited by the user - not when switching to a different,
    // already-configured congregation profile that happens to have a
    // different (already-trusted-when-it-was-set) baseUrl.
    const isUserEdit = newCongregation === oldCongregation && !!oldBaseUrl;
    if (isUserEdit) {
      const confirmed = await confirmBaseUrlChange(
        newBaseUrl ?? '',
        oldBaseUrl,
      );
      if (!confirmed) {
        if (currentSettings.value) currentSettings.value.baseUrl = oldBaseUrl;
        return;
      }
    }

    await setUrlVariables(newBaseUrl);
  },
  { debounce: 500 },
);

watchImmediate(displayCameraId, (newCameraId) => {
  if (mediaIsPlaying.value) return;
  postCameraStream(newCameraId);
  if (!newCameraId) {
    mediaPlaying.value.url = '';
  }
});

watch(() => currentSettings.value?.lang, dropUnfitLanguageVariant);

watch(
  () => currentLangObject.value?.isSignLanguage,
  (newIsSignLanguage) => {
    if (!newIsSignLanguage) {
      displayCameraId.value = null;
    }
  },
);

watch(
  () => [
    currentCongregation.value,
    currentSettings.value?.lang,
    currentSettings.value?.langFallback,
    currentSettings.value?.langSubtitles,
    // Profiles from before this setting get 'none': that's no change
    currentSettings.value?.langVariant ?? 'none',
    currentSettings.value?.enableSubtitles,
    currentSettings.value?.mwDay,
    currentSettings.value?.weDay,
    currentSettings.value?.memorialDate,
    currentSettings.value?.meetingScheduleChangeDate,
    currentSettings.value?.meetingScheduleChangeOnce,
    currentSettings.value?.meetingScheduleChangeMwDay,
    currentSettings.value?.meetingScheduleChangeWeDay,
    currentSettings.value?.disableMediaFetching,
    currentSettings.value?.excludeFootnotes,
    currentSettings.value?.excludeWtParagraphVideos,
    currentSettings.value?.enablePinyinSongs,
  ],
  (newValues, oldValues) => {
    // Skip if this is the initial run (oldValues is undefined)
    if (!oldValues) return;

    const [newCongregation, ...newSettings] = newValues;
    const [oldCongregation, ...oldSettings] = oldValues;

    // Only trigger if congregation hasn't changed but other settings have
    if (newCongregation === oldCongregation) {
      const settingsChanged = newSettings.some(
        (newSetting, index) => newSetting !== oldSettings[index],
      );

      if (settingsChanged) {
        log(
          '⚙️ Settings changed (congregation unchanged), updating lookup period',
          'mainLayout',
          'log',
        );
        updateLookupPeriod({ reset: true });
      }
    }
  },
);

// A meeting's folder in the shared folder follows its date, whatever moved it:
// the schedule, a coming change to it or a circuit overseer's visit.
watch(getMeetingFolderPlan, (newPlan, oldPlan) => {
  void moveMeetingFolders(oldPlan, newPlan);
});

watch(
  () => [currentCongregation.value, currentSettings.value?.coWeek],
  (
    [newCurrentCongregation, newCoWeek],
    [oldCurrentCongregation, oldCoWeek],
  ) => {
    // Skip if this is the initial run (oldValues is undefined)
    if (!oldCurrentCongregation) {
      return;
    }

    if (newCurrentCongregation === oldCurrentCongregation) {
      log(
        '🏢 Congregation unchanged, checking CO week changes...',
        'coWeek',
        'info',
      );

      const weeksToUpdate = [newCoWeek, oldCoWeek].filter((week) => !!week);

      if (weeksToUpdate.length === 0) {
        log('📅 No valid CO weeks to update', 'coWeek', 'info');
        return;
      }

      log(
        `📅 Updating ${weeksToUpdate.length} CO week(s): ${JSON.stringify(weeksToUpdate)}`,
        'coWeek',
        'info',
      );

      for (const changedWeek of weeksToUpdate) {
        if (!changedWeek) continue;
        log(
          `🎯 Updating lookup period for CO week: ${changedWeek}`,
          'coWeek',
          'info',
        );
        updateLookupPeriod({
          onlyForWeekIncluding: changedWeek,
          reset: true,
        });
      }

      log('✅ CO week updates completed', 'coWeek', 'info');
    } else {
      log('🏢 Congregation changed, skipping CO week update', 'coWeek', 'info');
    }
  },
);

watch(
  () => currentSettings.value?.autoStartAtLogin,
  (newAutoStartAtLogin) => {
    setAutoStartAtLogin(!!newAutoStartAtLogin);
  },
);

watch(
  () => [
    currentCongregation.value,
    currentSettings.value?.zoomMeetingManagerEnable,
  ],
  () => {
    currentState.syncZoomHelper().catch((error: unknown) => {
      errorCatcher(error, { contexts: { fn: { name: 'syncZoomHelper' } } });
    });
  },
);

// Watch Zoom for raised hands whenever the raised-hand alert is set up.
watchImmediate(
  () => [
    currentCongregation.value,
    currentSettings.value?.zoomMeetingManagerEnable,
    currentSettings.value?.zoomMeetingManagerHandAlert,
    currentSettings.value?.zoomHandRaisedPhrase,
  ],
  () => {
    startHandAlertDisplaySync();
    syncZoomHandAlertWatcher();
  },
);

// A profile loaded with the Zoom Meeting Manager on but never set up opens
// the setup assistant (see openZoomSetupIfNotDone), on Windows and macOS,
// where Zoom is operated; not over the first-run setup, which offers it itself.
watchImmediate(currentCongregation, (congregationId) => {
  if (!congregationId) return;
  if (!ZOOM_HELPER_PLATFORMS.has(getRendererPlatform())) return;
  if (router.currentRoute.value.path === '/setup-wizard') return;
  openZoomSetupIfNotDone(congregationId);
});

// While M³ shares media in Zoom, mute the host microphone for most of a
// video or an audio file, and unmute it after (see
// followZoomHostMicWithMedia).
startZoomHostMicMediaSync(() => playingMediaItem.value);

// Keep Zoom's meeting window (and M³'s) where the window layout says.
watchImmediate(
  () => [
    currentCongregation.value,
    currentSettings.value?.zoomMeetingManagerEnable,
    appSettings.zoomLayout.enabled,
  ],
  () => {
    syncZoomLayoutWatcher();
  },
);

// Serve the remote view whenever it's turned on (and restart it on a new
// port), stop it otherwise; a change to what it shows is pushed to it.
watchImmediate(
  () => [
    currentCongregation.value,
    currentSettings.value?.enableTimerDisplay,
    currentSettings.value?.remoteViewEnable,
    currentSettings.value?.remoteViewShowTimer,
    currentSettings.value?.remoteViewShowCountdown,
    currentSettings.value?.remoteViewCountdownMinutes,
    currentSettings.value?.remoteViewShowHands,
    currentSettings.value?.remoteViewHandsAsList,
    currentSettings.value?.remoteViewShowMedia,
    currentSettings.value?.remoteViewFocusLayout,
    currentSettings.value?.remoteViewKeepAwake,
    currentSettings.value?.remoteViewPort,
    currentSettings.value?.zoomMeetingManagerEnable,
    currentSettings.value?.zoomMeetingManagerHandAlert,
    locale.value,
    clockState.value,
  ],
  () => {
    void syncRemoteView();
  },
);

// The remote view plays the media window's pictures and videos itself, in
// step with it (see pushRemoteViewMedia): told at once what plays and how,
// and where it is once that settles (see pushRemoteViewPosition).
watch(
  () => [
    mediaPlaying.value.url,
    mediaPlaying.value.action,
    mediaPlaying.value.duration,
    mediaPlaying.value.playbackRate,
    mediaPlaying.value.uniqueId,
    mediaPlaying.value.playToken,
    mediaPlaying.value.playbackConfirmedToken,
  ],
  pushRemoteViewMedia,
);
// Each report counts, the same position at a later time included: once a
// seek is done, the media window reports where it sought to again, from
// when the video plays on from there.
watch(
  () => [
    mediaPlaying.value.currentPosition,
    mediaPlaying.value.currentPositionUpdatedAt,
  ],
  () => {
    void pushRemoteViewPosition();
  },
);
watch(
  () => [
    mediaPlaying.value.zoom,
    mediaPlaying.value.pan?.x,
    mediaPlaying.value.pan?.y,
  ],
  () => {
    void pushRemoteViewMediaView();
  },
);

useClockCorrection();
watch(clockState, scheduleNextZoomStep);

// Once M³ has started (or a congregation is opened), check its Zoom before
// any automation relies on it (once a day), then run the automations due
// before each meeting, in order.
watchImmediate(
  () => currentCongregation.value,
  (congregation) => {
    watchZoomChanges();
    if (congregation) scheduleZoomAutomations();
  },
);

watch(
  () => [
    currentSettings.value?.enableTimerDisplay,
    currentSettings.value?.timerAutoOpen,
  ],
  ([enabled, autoOpen]) => {
    if (!enabled) {
      toggleTimerWindow(false);
      currentState.setTimerWindowVisible(false);
    } else if (autoOpen) {
      toggleTimerWindow(true);
      currentState.setTimerWindowVisible(true);
    }
  },
);

watch(
  () => currentSettings.value?.enableExtraCache,
  (newEnableExtraCache, oldEnableExtraCache) => {
    try {
      if (
        newEnableExtraCache &&
        oldEnableExtraCache !== undefined &&
        oldEnableExtraCache !== newEnableExtraCache
      ) {
        downloadSongbookVideos();
      }
    } catch (error) {
      errorCatcher(error);
    }
  },
);

let dismissHardwareAccelerationDisabledNotification: (() => void) | undefined;
let dismissGraphicsSafeModeNotification: (() => void) | undefined;

// The crash notices' mode buttons (see chooseGraphicsMode).
function chooseCrashNoticeGraphicsMode(
  mode: GraphicsMode,
  runningMode: GraphicsMode,
) {
  chooseGraphicsMode(mode, runningMode, showGraphicsRestartNotification);
}

function showGraphicsRestartNotification() {
  createTemporaryNotification({
    actions: [
      {
        color: 'white',
        handler: () => {
          relaunchApp();
        },
        label: t('restart-app'),
      },
      {
        color: 'white',
        icon: 'close',
        round: true,
      },
    ],
    group: 'graphics-restart',
    message: t('graphics-restart-required'),
    timeout: 0,
    type: 'info',
  });
}

// A software graphics mode is a workaround the user should not forget about;
// the reminder points back to the setting unless they turned it off.
function updateHardwareAccelerationReminder(graphicsMode: GraphicsMode) {
  dismissHardwareAccelerationDisabledNotification?.();
  dismissHardwareAccelerationDisabledNotification = undefined;

  if (
    graphicsMode === 'full' ||
    currentSettings.value?.suppressHardwareAccelerationReminder
  ) {
    return;
  }

  dismissHardwareAccelerationDisabledNotification = createTemporaryNotification(
    {
      actions: [
        {
          color: 'white',
          handler: () => {
            void router.push(GRAPHICS_SETTINGS_ROUTE);
          },
          label: t('go-to-settings'),
        },
      ],
      caption: t('hardwareAccelerationDisabledExplain'),
      message: t('hardwareAccelerationDisabled'),
      timeout: 10_000,
      type: 'info',
    },
  );
}

// Persist the chosen mode and ask for a restart only when the running process
// is not already using it. Hydration must not write before migrations have
// run, or it would overwrite the legacy acceleration choice with the default
// before the migration can read it.
watch(
  graphicsMode,
  (newGraphicsMode, oldGraphicsMode) => {
    const isMigrationChange = appSettings.graphicsModeMigrationNotice;
    const migrationHasRun = appSettings.migrations.includes(
      GRAPHICS_MODE_MIGRATION,
    );
    const isHydration = oldGraphicsMode === undefined;

    // A real change is written at once; remember that the migration must not
    // replace it later. On hydration the file is only written when it actually
    // differs from the store, so a crash fallback queued while the renderer
    // was loading is never cleared behind the user's back.
    if (!isHydration) {
      if (!isMigrationChange) appSettings.graphicsModeUserChosen = true;
      setGraphicsMode(newGraphicsMode);
      refreshGraphicsStatus();
    }

    // The migration notice already offers a restart; showing the generic
    // restart prompt next to it as well is noise.
    if (!isMigrationChange) updateHardwareAccelerationReminder(newGraphicsMode);

    if (isHydration && !migrationHasRun) return;

    getGraphicsStatus()
      .then((status) => {
        if (
          isHydration &&
          !status.forcedThisLaunch &&
          status.requested !== newGraphicsMode
        ) {
          setGraphicsMode(newGraphicsMode);
          refreshGraphicsStatus();
        }

        if (isMigrationChange) return;
        if (isHydration && status.forcedThisLaunch) return;
        if (status.applied !== newGraphicsMode) {
          showGraphicsRestartNotification();
        }
      })
      .catch((error: unknown) => errorCatcher(error));
  },
  { immediate: true },
);

// The profile switcher is the usual migration trigger, but a single-profile
// user may never open it. Run this one at startup so the machine-wide mode and
// its notice do not stay pending; slower migrations keep their usual trigger.
onMounted(() => {
  if (!appSettings.migrations.includes(GRAPHICS_MODE_MIGRATION)) {
    void appSettings.runMigration(GRAPHICS_MODE_MIGRATION);
  }
});

// One-time notice for profiles migrated from the old
// "disable hardware acceleration" toggle to the new graphics modes.
watchImmediate(graphicsModeMigrationNotice, (showNotice) => {
  if (!showNotice) return;
  createTemporaryNotification({
    actions: [
      {
        color: 'white',
        handler: () => {
          relaunchApp();
        },
        label: t('restart-app'),
      },
      {
        color: 'white',
        handler: () => {
          void router.push(GRAPHICS_SETTINGS_ROUTE);
        },
        label: t('go-to-settings'),
      },
      {
        color: 'white',
        icon: 'close',
        round: true,
      },
    ],
    caption: t('graphics-mode-migrated-explain'),
    deferWhileDialogOpen: true,
    group: 'graphics-mode-migrated',
    message: t('graphics-mode-migrated'),
    timeout: 0,
    type: 'info',
  });
  graphicsModeMigrationNotice.value = false;
});

watchImmediate(
  () => [
    currentCongregation.value,
    currentSettings.value?.enableKeyboardShortcuts,
  ],
  ([newCongregation, newEnableKeyboardShortcuts], oldValues = []) => {
    const [oldCongregation, oldEnableKeyboardShortcuts] = oldValues as [
      string | undefined,
      boolean | undefined,
    ];
    const congregationChanged =
      !(!newCongregation && !oldCongregation) &&
      newCongregation !== oldCongregation;
    const shortcutsToggled =
      newEnableKeyboardShortcuts !== oldEnableKeyboardShortcuts;

    const shouldUnregister =
      congregationChanged || (shortcutsToggled && !newEnableKeyboardShortcuts);

    const shouldRegister =
      newEnableKeyboardShortcuts && (congregationChanged || shortcutsToggled);

    if (shouldRegister) {
      // This will internally call unregisterAllCustomShortcuts
      registerAllCustomShortcuts();
    } else if (shouldUnregister) {
      // Only call unregisterAllCustomShortcuts directly if we’re NOT going to register
      unregisterAllCustomShortcuts();
    }
  },
);

// BE-8 (full-audit-2026-09-04.md): the only other low-disk-space check fires
// once, at the moment a congregation is chosen - a long download session
// (e.g. an initial multi-week sync for a newly added congregation) can keep
// consuming space for a long time afterward with no further warning. Poll
// periodically, but only while a download is actually in progress, so this
// doesn't add a recurring background disk check for a user who isn't
// downloading anything.
useIntervalFn(
  () => {
    if (currentState.hasActiveDownloads) {
      void checkLowDiskSpaceAndNotify({ reminder: true });
    }
  },
  2 * 60 * 1000,
);

// Tells the user the disk is full whenever a write fails for lack of space
// (downloads say so through onDownloadError instead).
useEventListener(globalThis, DISK_FULL_ERROR_EVENT, notifyDiskFull);

whenever(audioOutputFailed, notifyAudioOutputFailed);

watch(damagedFile, (failure) => {
  if (!failure?.url) return;
  noticeUnopenableMedia(globalThis.electronApi.fileUrlToPath(failure.url));
});

watch(noDecoderHere, (failure) => {
  if (failure?.url) void markUnplayable(failure.url);
});
</script>
