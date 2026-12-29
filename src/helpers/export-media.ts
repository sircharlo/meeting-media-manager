import type PQueue from 'p-queue';
import type {
  DateInfo,
  FileItem,
  MediaItem,
  MediaSectionWithConfig,
} from 'src/types';

import { i18n } from 'boot/i18n';
import { getMeetingSections } from 'src/constants/media';
import { isCoWeek, isMeetingDay } from 'src/helpers/date';
import { errorCatcher } from 'src/helpers/error-catcher';
import { getRendererPlatform, setupFFmpeg } from 'src/helpers/fs';
import { withLockRetry } from 'src/helpers/fs-retry';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { isExpectedNetworkPathAccessError } from 'src/shared/filesystem-errors';
import { log, sanitizeFilename } from 'src/shared/vanilla';
import { datesAreSame, formatDate, getSpecificWeekday } from 'src/utils/date';
import { getTempPath, trimFilepathAsNeeded } from 'src/utils/fs';
import { pad } from 'src/utils/general';
import { isImage, isJwPlaylist, isVideo } from 'src/utils/media';
import { createQueue } from 'src/utils/queue';
import { useAppSettingsStore } from 'stores/app-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';

const {
  basename,
  createVideoFromNonVideo,
  extname,
  fileUrlToPath,
  fs,
  join,
  readdir,
} = globalThis.electronApi;
const { copy, ensureDir, pathExists, remove, stat } = fs;

// Create a queue to limit the number of exports running at the same time
let folderExportQueue: PQueue | undefined;

// Track days that are currently exporting
export const pendingDays = new Set<string>();
// Track days that requested another export while one was already running
const dirtyDays = new Set<string>();

const getQueue = async () => {
  folderExportQueue ??= await createQueue(2);
  return folderExportQueue;
};

export const addDayToExportQueue = async (targetDate?: Date) => {
  if (!targetDate) return;
  const dateStr = formatDate(targetDate, 'YYYY-MM-DD');

  if (pendingDays.has(dateStr)) {
    // If already exporting, mark as dirty so it runs again after finishing
    dirtyDays.add(dateStr);
    return;
  }
  pendingDays.add(dateStr);

  const queue = await getQueue();

  void queue.add(async () => {
    try {
      // Run the export
      await exportDayToFolder(targetDate);

      // If the day was marked as dirty while running, run it again until it's clean
      while (dirtyDays.has(dateStr)) {
        dirtyDays.delete(dateStr);
        await exportDayToFolder(targetDate); // NOSONAR: sequential - re-runs until no new changes
      }
    } catch (error) {
      errorCatcher(error);
    } finally {
      pendingDays.delete(dateStr);
      dirtyDays.delete(dateStr); // Just in case
    }
  });
};

const exportDayToFolder = async (targetDate?: Date) => {
  try {
    const jwStore = useJwStore();

    if (!targetDate || !shouldExportDay(targetDate)) {
      return;
    }

    const day = findDayData(targetDate, jwStore);
    if (!day?.mediaSections) {
      return;
    }

    const exportFolder = getExportFolder();
    if (!(await ensureExportFolder(exportFolder))) {
      return;
    }

    const destFolder = getDestinationFolder(exportFolder, targetDate);
    if (!(await ensureDestinationFolder(destFolder))) {
      return;
    }

    const { conversionFailures, expectedFiles } = await processAllSections(
      day,
      destFolder,
    );

    await cleanupUnexpectedFiles(destFolder, expectedFiles);

    // FE-9 (full-audit-2026-09-04.md): a conversion failure previously only
    // went to errorCatcher (Sentry/log) - the user found out only by later
    // noticing the file missing from the export folder. Grouped into one
    // notification per day (not per file) since a single ffmpeg/codec
    // problem often fails every non-video item in the same export run.
    if (conversionFailures.size > 0) {
      createTemporaryNotification({
        message: i18n.global.t(
          'media-export-conversion-failed',
          { count: conversionFailures.size },
          conversionFailures.size,
        ),
        type: 'negative',
      });
    }
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          args: {
            targetDate,
          },
          name: 'exportDayToFolder',
        },
      },
    });
  }
};

// Helper functions

const shouldExportDay = (targetDate: Date | undefined): boolean => {
  const currentStateStore = useCurrentStateStore();
  return !!(
    targetDate &&
    currentStateStore?.currentCongregation &&
    currentStateStore.currentSettings?.enableMediaAutoExport &&
    currentStateStore.currentSettings?.mediaAutoExportFolder
  );
};

const findDayData = (
  targetDate: Date,
  jwStore: ReturnType<typeof useJwStore>,
) => {
  const currentStateStore = useCurrentStateStore();
  return jwStore.lookupPeriod?.[currentStateStore.currentCongregation]?.find(
    (d) => d.date && datesAreSame(d.date, targetDate),
  );
};

const getExportFolder = (): string => {
  const currentStateStore = useCurrentStateStore();
  if (!currentStateStore.currentSettings?.mediaAutoExportFolder) {
    throw new Error('No media auto export folder set');
  }
  return currentStateStore.currentSettings.mediaAutoExportFolder;
};

const getDestinationFolder = (exportFolder: string, targetDate: Date) =>
  join(exportFolder, formatDate(targetDate, 'YYYY-MM-DD'));

// Export folders the user was already told about, so that exporting a whole
// calendar of days shows one notification instead of one per day.
const unavailableExportFolders = new Set<string>();

const notifyExportFolderUnavailable = (exportFolder: string) => {
  if (unavailableExportFolders.has(exportFolder)) return;
  unavailableExportFolders.add(exportFolder);
  createTemporaryNotification({
    actions: [
      {
        color: 'white',
        handler: () => {
          globalThis.location.hash = '/settings/mediaAutoExportFolder';
        },
        label: i18n.global.t('go-to-settings'),
      },
    ],
    caption: i18n.global.t('media-export-folder-unavailable-caption', {
      folder: exportFolder,
    }),
    message: i18n.global.t('media-export-folder-unavailable'),
    timeout: 15_000,
    type: 'negative',
  });
};

// The setting can point somewhere that doesn't exist on this computer: a
// drive that isn't connected, or a folder under another Windows user's
// profile, e.g. settings brought over from another computer (MMM-V2-3FW:
// EPERM on mkdir 'C:\Users\<name>', the first missing folder on the way
// down). Only the user can fix that, so tell them instead of retrying and
// reporting it.
const ensureExportFolder = async (exportFolder: string): Promise<boolean> => {
  try {
    if (!(await pathExists(exportFolder))) await ensureDir(exportFolder);
    unavailableExportFolders.delete(exportFolder);
    return true;
  } catch (error) {
    log(
      `Auto-export folder ${exportFolder} is unavailable`,
      'filesystem',
      'warn',
      error,
    );
    notifyExportFolderUnavailable(exportFolder);
    return false;
  }
};

const ensureDestinationFolder = async (
  destFolder: string,
): Promise<boolean> => {
  try {
    // The auto-export destination is commonly a cloud-synced folder
    // (OneDrive, Dropbox, ...) whose sync client can hold a transient lock
    // on a just-created/renamed path.
    await withLockRetry(() => ensureDir(destFolder));
    return true;
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          destFolder,
          name: 'exportDayToFolder ensureDir',
        },
      },
    });
    return false;
  }
};

const processAllSections = async (
  day: DateInfo,
  destFolder: string,
): Promise<{ conversionFailures: Set<string>; expectedFiles: Set<string> }> => {
  const expectedFiles = new Set<string>();
  const conversionFailures = new Set<string>();

  const sortedSections = getSortedSections(day);
  let sectionIndex = 1;

  for (const section of sortedSections) {
    if (!section.items?.length) continue;

    const visibleItems = getVisibleItems(section);
    if (!visibleItems.length) continue;

    const sectionName = i18n.global.t(section.config.uniqueId);
    const sanitizedSectionName = sanitizeFilename(sectionName);
    const sectionPrefix = pad(sectionIndex++);

    const sectionExport = processSectionItems(
      visibleItems,
      destFolder,
      sectionPrefix,
      sanitizedSectionName,
      expectedFiles,
      conversionFailures,
    );
    await sectionExport; // NOSONAR: sequential - avoid flooding the network drive
  }

  return { conversionFailures, expectedFiles };
};

const getSortedSections = (day: DateInfo) => {
  const currentStateStore = useCurrentStateStore();

  const meetingType = currentStateStore.getMeetingType(day.date);
  const meetingSections = getMeetingSections(meetingType, isCoWeek(day.date));
  const sectionsToShow = determineSectionsToShow(day, meetingSections);

  return day.mediaSections
    .filter((m) => !!m.config)
    .filter((m) => sectionsToShow.includes(m.config?.uniqueId || ''))
    .sort((a, b) => sortBySectionOrder(a, b, sectionsToShow));
};

const determineSectionsToShow = (
  day: DateInfo,
  meetingSections: string[],
): string[] => {
  const sectionsToShow: string[] = [...meetingSections];
  const isMeetingToday = isMeetingDay(day.date);

  day.mediaSections.forEach((sectionData) => {
    const sectionId = sectionData.config.uniqueId;
    const shouldInclude =
      !sectionsToShow.includes(sectionId) &&
      ((!isMeetingToday && !meetingSections.includes(sectionId)) ||
        (isMeetingToday && sectionData?.items?.length));

    if (shouldInclude) {
      sectionsToShow.push(sectionId);
    }
  });

  return sectionsToShow;
};

const sortBySectionOrder = (
  a: MediaSectionWithConfig,
  b: MediaSectionWithConfig,
  sectionsToShow: string[],
): number => {
  const aId = a.config?.uniqueId || '';
  const bId = b.config?.uniqueId || '';
  const aIndex = sectionsToShow.indexOf(aId);
  const bIndex = sectionsToShow.indexOf(bId);

  if (aIndex !== -1 && bIndex !== -1) {
    return aIndex - bIndex;
  }

  if (aIndex !== -1) return -1;
  if (bIndex !== -1) return 1;

  return aId.localeCompare(bId);
};

const getVisibleItems = (section: MediaSectionWithConfig) => {
  return (
    section.items
      ?.flatMap((item) =>
        Array.isArray(item.children) ? item.children : [item],
      )
      .filter((item) => !item.hidden) || []
  );
};

const processSectionItems = async (
  visibleItems: MediaItem[],
  destFolder: string,
  sectionPrefix: string,
  sanitizedSectionName: string,
  expectedFiles: Set<string>,
  conversionFailures: Set<string>,
) => {
  for (let i = 0; i < visibleItems.length; i++) {
    try {
      const mediaItem = visibleItems[i];
      if (!mediaItem) continue;

      const mediaItemExport = {
        conversionFailures,
        destFolder,
        expectedFiles,
        index: i,
        mediaItem,
        sanitizedSectionName,
        sectionPrefix,
        totalItems: visibleItems.length,
      };
      await processMediaItem(mediaItemExport); // NOSONAR: sequential - avoid flooding the network drive
    } catch (error) {
      // A cloud-synced export folder (Nextcloud, OneDrive, ...) can
      // transiently fail a stat/copy while its sync client holds or swaps the
      // file (MMM-V2-3KX). The next export run retries it; not an app bug.
      if (
        isExpectedNetworkPathAccessError(
          error,
          destFolder,
          getRendererPlatform(),
        )
      ) {
        log(
          `Could not export to cloud/network folder ${destFolder}`,
          'filesystem',
          'warn',
          error,
        );
        continue;
      }
      errorCatcher(error, {
        contexts: {
          fn: {
            destFolder,
            fileUrl: visibleItems[i]?.fileUrl,
            name: 'processSectionItems',
          },
        },
      });
    }
  }
};

const processMediaItem = async ({
  conversionFailures,
  destFolder,
  expectedFiles,
  index,
  mediaItem,
  sanitizedSectionName,
  sectionPrefix,
  totalItems,
}: {
  conversionFailures: Set<string>;
  destFolder: string;
  expectedFiles: Set<string>;
  index: number;
  mediaItem: MediaItem;
  sanitizedSectionName: string;
  sectionPrefix: string;
  totalItems: number;
}) => {
  const sourceFilePath = fileUrlToPath(mediaItem.fileUrl);
  if (!sourceFilePath || !(await pathExists(sourceFilePath))) return;

  const destFilePath = buildDestinationPath({
    destFolder,
    index,
    mediaItem,
    sanitizedSectionName,
    sectionPrefix,
    sourceFilePath,
    totalItems,
  });

  const fileBaseName = basename(destFilePath);

  if (await canSkipFile(sourceFilePath, destFilePath)) {
    expectedFiles.add(fileBaseName);
    return;
  }

  const finalSourcePath = await convertIfNeeded(
    sourceFilePath,
    conversionFailures,
  );
  if (!finalSourcePath) return;

  expectedFiles.add(fileBaseName);
  await copy(finalSourcePath, destFilePath);
};

const buildDestinationPath = ({
  destFolder,
  index,
  mediaItem,
  sanitizedSectionName,
  sectionPrefix,
  sourceFilePath,
  totalItems,
}: {
  destFolder: string;
  index: number;
  mediaItem: MediaItem;
  sanitizedSectionName: string;
  sectionPrefix: string;
  sourceFilePath: string;
  totalItems: number;
}): string => {
  const currentStateStore = useCurrentStateStore();

  const shouldConvert =
    !isVideo(sourceFilePath) &&
    !isJwPlaylist(sourceFilePath) &&
    currentStateStore.currentSettings?.convertFilesToMp4;

  const effectiveExt = shouldConvert ? '.mp4' : extname(sourceFilePath);
  const mediaPrefix = pad(index + 1, totalItems > 99 ? 3 : 2);

  const mediaTitle = mediaItem.title
    ? sanitizeFilename(mediaItem.title.replace(extname(sourceFilePath), ''))
    : basename(sourceFilePath, extname(sourceFilePath));

  const songPrefix =
    mediaItem.tag?.type === 'song' && mediaItem.tag?.value
      ? `${i18n.global.t('song')} ${mediaItem.tag.value} - `
      : '';

  const destFileName = `${sectionPrefix} ${sanitizedSectionName} - ${mediaPrefix} ${songPrefix}${mediaTitle}${effectiveExt}`;

  return trimFilepathAsNeeded(join(destFolder, destFileName));
};

const canSkipFile = async (
  sourceFilePath: string,
  destFilePath: string,
): Promise<boolean> => {
  if (!(await pathExists(destFilePath))) {
    return false;
  }

  const currentStateStore = useCurrentStateStore();

  const sourceStats = await stat(sourceFilePath);
  const destStats = await stat(destFilePath);

  const shouldConvert =
    !isVideo(sourceFilePath) &&
    !isJwPlaylist(sourceFilePath) &&
    currentStateStore.currentSettings?.convertFilesToMp4;

  if (shouldConvert) {
    // A picture's video made before then may be too large for Zoom.
    const tooOld =
      isImage(sourceFilePath) &&
      destStats.mtimeMs < useAppSettingsStore().exportedPicturesValidSince;
    return (
      !tooOld && destStats.mtimeMs > sourceStats.mtimeMs && destStats.size > 0
    );
  }

  return sourceStats.size === destStats.size;
};

const convertIfNeeded = async (
  sourceFilePath: string,
  conversionFailures: Set<string>,
): Promise<null | string> => {
  const currentStateStore = useCurrentStateStore();

  const shouldConvert =
    !isVideo(sourceFilePath) &&
    !isJwPlaylist(sourceFilePath) &&
    currentStateStore.currentSettings?.convertFilesToMp4;

  if (!shouldConvert) {
    return sourceFilePath;
  }

  try {
    const ffmpegPath = await setupFFmpeg();
    // setupFFmpeg() already reported (or deliberately suppressed, e.g. while
    // offline) whatever went wrong and returns '' rather than throwing -
    // asking the main process to convert with no binary would just add a
    // second, uglier "Refusing to use non-FFmpeg path" error on top.
    if (!ffmpegPath) return null;
    // The source file can vanish between the copy phase and conversion
    // (deleted by the user, unplugged volume, etc.) - ffmpeg would then fail
    // in the main process with a raw ENOENT. Skip quietly instead.
    if (!(await pathExists(sourceFilePath))) return null;
    return await createVideoFromNonVideo(
      sourceFilePath,
      ffmpegPath,
      await getTempPath(),
    );
  } catch (error) {
    // FE-9 (full-audit-2026-09-04.md): a genuine conversion failure (as
    // opposed to the two quiet cases above) previously only went to
    // errorCatcher - the user found out only by later noticing the file
    // missing from the export folder. Collected here (not notified
    // directly) so the caller can show one grouped notification per day
    // instead of one per failed file.
    conversionFailures.add(sourceFilePath);
    errorCatcher(error, {
      contexts: { fn: { name: 'convertIfNeeded', sourceFilePath } },
    });
    return null;
  }
};

const cleanupUnexpectedFiles = async (
  destFolder: string,
  expectedFiles: Set<string>,
) => {
  try {
    const dirItems = await readdir(destFolder);
    const filesInDestFolder = dirItems.map((f) => f.name);

    await Promise.allSettled(
      filesInDestFolder
        .filter((f) => !expectedFiles.has(f))
        .map((f) => remove(join(destFolder, f))),
    );
  } catch (error) {
    errorCatcher(error);
  }
};

const deleteOldExportFolders = async () => {
  const currentStateStore = useCurrentStateStore();
  if (
    !currentStateStore.currentSettings?.enableMediaAutoExport ||
    !currentStateStore.currentSettings?.mediaAutoExportFolder
  ) {
    return;
  }

  const destFolder = currentStateStore.currentSettings.mediaAutoExportFolder;

  try {
    if (!(await pathExists(destFolder))) return;

    const dirItems: FileItem[] = await readdir(destFolder);
    const today = new Date();
    const lastMonday = getSpecificWeekday(today, 0);
    const lastMondayStr = formatDate(lastMonday, 'YYYY-MM-DD');

    await Promise.allSettled(
      dirItems
        .filter((f) => {
          // Ensure it's a directory
          if (f.isDirectory === false) return false;
          // Ensure it's a valid date
          if (!/^\d{4}-\d{2}-\d{2}$/.test(f.name)) return false;
          // Ensure it's older than last Monday
          return f.name < lastMondayStr;
        })
        .map((f) => remove(join(destFolder, f.name))),
    );
  } catch (error) {
    errorCatcher(error);
  }
};

export const exportAllDays = async () => {
  await deleteOldExportFolders();
  try {
    const jwStore = useJwStore();
    const currentStateStore = useCurrentStateStore();
    if (
      !currentStateStore.currentSettings?.enableMediaAutoExport ||
      !currentStateStore.currentSettings?.mediaAutoExportFolder
    ) {
      return;
    }
    const daysToExport = (
      jwStore.lookupPeriod[currentStateStore.currentCongregation] || []
    )
      .map((d) => {
        const hasMedia = d.mediaSections
          ? Object.values(d.mediaSections).some(
              (section) => !!section.items?.length,
            )
          : false;
        return hasMedia ? d.date : undefined;
      })
      .filter((d): d is Date => !!d);

    // Call addDayToExportQueue for each day to ensure consolidated queuing logic
    await Promise.all(daysToExport.map((date) => addDayToExportQueue(date)));
  } catch (error) {
    errorCatcher(error);
  }
};
