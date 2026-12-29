import { GRAPHICS_MODE_MIGRATION } from 'src/constants/graphics';

import type { MigrationFunction } from './types';

import { addBaseUrlToAllCongregations } from './add-base-url';
import { autoEnrollMeetingSync } from './auto-enroll-meeting-sync';
import { backfillLastUsed } from './backfill-last-used';
import { clearUnusableZoomMeetingIds } from './clear-unusable-zoom-meeting-id';
import { emptyFontsFolder } from './empty-fonts-folder';
import { firstRun } from './first-run';
import { graphicsModeFromHardwareAcceleration } from './graphics-mode';
import { localStorageToPiniaPersist } from './local-storage-to-pinia';
import { moveAdditionalMediaMaps } from './move-additional-media';
import { moveCacheToMachineWide } from './move-cache-to-machine-wide';
import { newMediaSections } from './new-media-sections';
import { refreshDynamicMedia } from './refresh-dynamic-media';
import { refreshDynamicMediaSignLanguage } from './refresh-dynamic-media-sign-language';
import { remakeExportedPictures } from './remake-exported-pictures';
import { resetYeartextPreview2026 } from './reset-yeartext-preview-2026';
import { timerRemoteToRemoteView } from './timer-remote-to-remote-view';
import { zoomStepsToParts } from './zoom-steps-to-parts';

// In the migration registry, the version is the one that was live when the migration was added
export const MIGRATION_REGISTRY: Record<string, MigrationFunction> = {
  '25.3.2-refreshDynamicMedia': refreshDynamicMedia,
  '25.4.3-refreshDynamicMedia': refreshDynamicMedia,
  '25.8.4-newMediaSections': newMediaSections,
  '25.10.1-refreshDynamicMedia': refreshDynamicMedia,
  '25.11.0-refreshDynamicMedia': refreshDynamicMedia,
  '25.12.0-resetYeartextPreview2026': resetYeartextPreview2026,
  '25.12.1-refreshDynamicMedia': refreshDynamicMedia,
  '25.12.2 (1) moveCacheToMachineWide': moveCacheToMachineWide,
  '25.12.2 (2) refreshDynamicMedia': refreshDynamicMedia,
  '25.12.2 (3) backfillLastUsed': backfillLastUsed,
  '26.1.1 autoEnrollMeetingSync': autoEnrollMeetingSync,
  '26.1.6 refreshDynamicMedia': refreshDynamicMedia,
  '26.1.7 refreshDynamicMedia': refreshDynamicMedia,
  '26.4.6 emptyFontsFolder': emptyFontsFolder,
  '26.7.5 refreshDynamicMedia': refreshDynamicMedia,
  '26.7.9 refreshDynamicMediaSignLanguage': refreshDynamicMediaSignLanguage,
  '26.11.6 timerRemoteToRemoteView': timerRemoteToRemoteView,
  '26.12.3 clearUnusableZoomMeetingIds': clearUnusableZoomMeetingIds,
  '26.12.5 zoomStepsToParts': zoomStepsToParts,
  '26.12.6 remakeExportedPictures': remakeExportedPictures,
  addBaseUrlToAllCongregations,
  firstRun,
  [GRAPHICS_MODE_MIGRATION]: graphicsModeFromHardwareAcceleration,
  localStorageToPiniaPersist,
  moveAdditionalMediaMaps,
};
