import type { JwIconKeyword } from 'src/constants/jw-icons';
import type {
  DateInfo,
  MediaItem,
  MediaSection,
  MediaSectionIdentifier,
  MediaSectionWithConfig,
} from 'src/types';

import { i18n } from 'boot/i18n';
import { getMeetingSections, standardSections } from 'src/constants/media';
import { isCoWeek, isMeetingDay } from 'src/helpers/date';
import { withLockRetry } from 'src/helpers/fs-retry';
import { isExpectedNetworkPathAccessError } from 'src/shared/filesystem-errors';
import { log } from 'src/shared/vanilla';
import { useCurrentStateStore } from 'src/stores/current-state';

import { errorCatcher } from './error-catcher';

type WatchedMediaSectionOrder = Record<
  string,
  { order: number; section: MediaSectionIdentifier }
>;

export const defaultAdditionalSection = {
  config: {
    bgColor: 'rgb(148, 94, 181)',
    uniqueId: 'imported-media',
  },
  items: [],
};

// Helper functions for array-based mediaSections
export const findMediaSection: (
  mediaSections: MediaSectionWithConfig[],
  sectionId: MediaSectionIdentifier,
) => MediaSectionWithConfig | undefined = (
  mediaSections: MediaSectionWithConfig[],
  sectionId: MediaSectionIdentifier,
): MediaSectionWithConfig | undefined => {
  return mediaSections.find((section) => section.config.uniqueId === sectionId);
};

export const findMediaSectionIndex = (
  mediaSections: MediaSectionWithConfig[],
  sectionId: MediaSectionIdentifier,
): number => {
  return mediaSections.findIndex(
    (section) => section.config.uniqueId === sectionId,
  );
};

export const getOrCreateMediaSection = (
  mediaSections: MediaSectionWithConfig[],
  sectionId: MediaSectionIdentifier,
  defaultConfig?: Partial<MediaSection>,
): MediaSectionWithConfig => {
  const section = findMediaSection(mediaSections, sectionId);
  if (sectionId === 'imported-media') {
    defaultConfig = defaultAdditionalSection.config;
  }
  if (!section) {
    const newSection = {
      config: {
        uniqueId: sectionId,
        ...defaultConfig,
      },
      items: [],
    };
    mediaSections.push(newSection);
    return findMediaSection(mediaSections, sectionId) || newSection;
  }
  return section;
};

export const removeMediaSection = (
  mediaSections: MediaSectionWithConfig[],
  sectionId: MediaSectionIdentifier,
): MediaSectionWithConfig | undefined => {
  const index = findMediaSectionIndex(mediaSections, sectionId);
  if (index >= 0) {
    return mediaSections.splice(index, 1)[0];
  }
  return undefined;
};

export const addSection = () => {
  const { selectedDateObject } = useCurrentStateStore();
  if (!selectedDateObject) return;

  const newSectionId = 'custom-' + Date.now().toString();

  const newSection: MediaSection = {
    ...defaultAdditionalSection.config,
    bgColor: getRandomColor(), // Override with a random color for variety
    uniqueId: newSectionId,
  };

  // Add the new section to mediaSections with config
  if (!selectedDateObject.mediaSections) {
    selectedDateObject.mediaSections = [];
  }
  selectedDateObject.mediaSections.push({
    config: newSection,
    items: [],
  });

  log('✅ New section created:', 'mediaSections', 'log', {
    config: newSection,
    sectionId: newSectionId,
  });
};

export const deleteSection = (uniqueId: string) => {
  const { selectedDateObject } = useCurrentStateStore();
  if (!selectedDateObject?.mediaSections) return;

  // Find the section to delete
  const sectionToDelete = findMediaSection(
    selectedDateObject.mediaSections,
    uniqueId,
  );
  if (sectionToDelete) {
    // Move media from the deleted section to additional section
    const mediaToMove = sectionToDelete.items;
    if (mediaToMove?.length) {
      const additionalSection = getOrCreateMediaSection(
        selectedDateObject.mediaSections,
        'imported-media',
      );
      additionalSection.items ??= [];
      additionalSection.items.push(...mediaToMove);
    }

    // Actually delete the section from mediaSections
    removeMediaSection(selectedDateObject.mediaSections, uniqueId);

    log('✅ Section deleted:', 'mediaSections', 'log', {
      deletedSectionId: uniqueId,
      remainingSections: selectedDateObject.mediaSections.map(
        (s) => s.config.uniqueId,
      ),
    });
  }
};

// The sections the media calendar shows for a day, in display order: the
// meeting's own sections (in meeting order), then the day's other sections
// in their stored order - all of them on a non-meeting day, but only the
// ones holding items on a meeting day.
export const getDisplayedMediaSections = (
  day: DateInfo | null | undefined,
  meetingType: 'mw' | 'we' | null,
): MediaSectionWithConfig[] => {
  if (!day?.mediaSections) return [];

  const sectionsToShow: MediaSectionIdentifier[] = [
    ...getMeetingSections(meetingType, isCoWeek(day.date)),
  ];
  const isMeetingToday = isMeetingDay(day.date);
  const sectionsWithConfig = day.mediaSections.filter(
    (section) => !!section.config,
  );

  sectionsWithConfig.forEach((section) => {
    const sectionId = section.config.uniqueId;
    if (sectionsToShow.includes(sectionId)) return;
    if (isMeetingToday && !section.items?.length) return;
    sectionsToShow.push(sectionId);
  });

  return sectionsWithConfig
    .filter((section) => sectionsToShow.includes(section.config.uniqueId))
    .sort(
      (a, b) =>
        sectionsToShow.indexOf(a.config.uniqueId) -
        sectionsToShow.indexOf(b.config.uniqueId),
    );
};

// A section's display name: its own label if it was renamed, otherwise the
// shared name of the custom sections or the meeting section's own name.
export const getMediaSectionLabel = (section: MediaSection | undefined) => {
  if (!section) return '';
  if (section.label) return section.label;
  if (
    section.uniqueId === 'imported-media' ||
    section.uniqueId.startsWith('custom-')
  ) {
    return i18n.global.t('imported-media');
  }
  return i18n.global.t(section.uniqueId);
};

// Hidden items and dividers can land in a Shift-click range without ever
// being highlighted, so, as with a drag (see getDraggedNodes in
// useMediaDragAndDrop), they never move along with a selection.
const isMovableMediaItem = (item: MediaItem) =>
  !item.hidden && item.type !== 'divider';

const isMovableSelectedItem = (item: MediaItem, uniqueIds: Set<string>) =>
  uniqueIds.has(item.uniqueId) && isMovableMediaItem(item);

// The sections that the given items can be moved to: all of `sections`,
// except one that already holds every one of them. Only top-level items
// count, since a group's children never leave their group.
export const getMoveToSectionTargets = (
  sections: MediaSectionWithConfig[],
  uniqueIds: readonly string[],
): MediaSectionWithConfig[] => {
  const ids = new Set(uniqueIds);
  const sourceSections = sections.filter((section) =>
    section.items?.some((item) => isMovableSelectedItem(item, ids)),
  );

  if (!sourceSections.length) return [];
  if (sourceSections.length > 1) return sections;
  return sections.filter((section) => section !== sourceSections[0]);
};

// Moves the given top-level items into one section, appending them in the
// order `sections` lists them (pass the displayed order). Items already in
// that section stay where they are. Returns the items that moved.
export const moveMediaItemsToSection = (
  sections: MediaSectionWithConfig[],
  uniqueIds: readonly string[],
  targetSectionId: MediaSectionIdentifier,
): MediaItem[] => {
  const targetSection = findMediaSection(sections, targetSectionId);
  if (!targetSection) return [];

  const ids = new Set(uniqueIds);
  const movedItems: MediaItem[] = [];

  sections.forEach((section) => {
    if (section === targetSection || !section.items?.length) return;

    const leavingItems = section.items.filter((item) =>
      isMovableSelectedItem(item, ids),
    );
    if (!leavingItems.length) return;

    section.items = section.items.filter(
      (item) => !isMovableSelectedItem(item, ids),
    );
    movedItems.push(...leavingItems);
  });

  if (movedItems.length) {
    targetSection.items = [...(targetSection.items ?? []), ...movedItems];
  }

  return movedItems;
};

export const getRandomColor = () => {
  const min = 80; // Minimum brightness for each RGB channel
  const max = 230; // Maximum brightness for each RGB channel
  const randomChannel = () => Math.floor(Math.random() * (max - min + 1)) + min; // NOSONAR: picks a section's display color

  const r = randomChannel();
  const g = randomChannel();
  const b = randomChannel();

  return `rgb(${r}, ${g}, ${b})`;
};

export const isStandardSection = (section: MediaSectionIdentifier) => {
  if (!section) return false;
  return standardSections.includes(section);
};

function getMeetingSectionConfigs(
  section?: MediaSectionIdentifier,
): MediaSection {
  if (!section) {
    return { bgColor: getRandomColor(), uniqueId: '' };
  }

  // Sections that have icons
  const iconSections: JwIconKeyword[] = [
    'ayfm',
    'lac',
    'tgw',
    'wt',
    'pt',
    'circuit-overseer',
  ];

  if (iconSections.includes(section)) {
    return {
      jwIconKeyword: section,
      uniqueId: section,
    };
  }

  // Fallback for unknown sections
  return {
    bgColor: getRandomColor(),
    uniqueId: section,
  };
}

export const createMeetingSections = (day: DateInfo) => {
  const currentState = useCurrentStateStore();
  const { getMeetingType } = currentState;
  const meetingType = getMeetingType(day.date);

  // Debug logging to help identify the issue
  if (day.date && typeof day.date === 'object' && !(day.date instanceof Date)) {
    errorCatcher(new Error('createMeetingSections: Received non-Date object'), {
      contexts: {
        fn: {
          dayDate: day.date,
          name: 'createMeetingSections',
          type: typeof day.date,
          value: day.date,
        },
      },
    });
  }

  const sections = getMeetingSections(meetingType, isCoWeek(day.date));
  sections.forEach((section) => {
    const calculatedConfig = getMeetingSectionConfigs(section);
    const mediaSection = getOrCreateMediaSection(day.mediaSections, section);
    const existingTitle = mediaSection.config.documentTitle;
    mediaSection.config = calculatedConfig;
    // Preserve a manually set public talk title across media refreshes. The
    // Watchtower title is reapplied separately via applyFetchedSectionTitles,
    // so only the pt section needs its title carried over here.
    if (section === 'pt' && existingTitle && !calculatedConfig.documentTitle) {
      mediaSection.config.documentTitle = existingTitle;
    }
  });
};

export const getSectionBgColor = (section: MediaSection | undefined) => {
  if (!section || isStandardSection(section.uniqueId))
    return 'var(--q-primary)';
  return section.bgColor || 'var(--q-primary)'; // NOSONAR: '' means not set
};

// Parses a "#rgb"/"#rrggbb" or "rgb(a)(...)" color string into channels.
const parseColorToRgb = (color: string): [number, number, number] | null => {
  let b, g, r;
  if (color.startsWith('#')) {
    const hex = color.replace('#', '');
    [r, g, b] = [0, 1, 2].map((i) =>
      Number.parseInt(
        hex.length === 3
          ? hex.charAt(i) + hex.charAt(i)
          : hex.slice(i * 2, i * 2 + 2),
        16,
      ),
    );
  } else if (color.startsWith('rgb')) {
    [r, g, b] = color
      .replaceAll(/rgba?|\(|\)|\s/g, '')
      .split(',')
      .map(Number);
  } else {
    return null;
  }

  return r === undefined || g === undefined || b === undefined
    ? null
    : [r, g, b];
};

// Relative luminance of one 0-255 color channel
const luminance = (val: number) => {
  val /= 255;
  return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
};

const getLuminance = ([r, g, b]: [number, number, number]) =>
  0.2126 * luminance(r) + 0.7152 * luminance(g) + 0.0722 * luminance(b);

// Gamma-corrected relative-luminance black/white contrast pick, usable for
// any bgColor string (hex or rgb()) - not just a MediaSection's own color.
// getTextColor() below wraps this for the section-shaped call sites; other
// consumers needing text-on-arbitrary-color contrast (e.g. the congregation
// switcher's hashed avatar colors) should call this directly rather than
// re-implementing their own luminance math.
export const getTextColorForBgColor = (bgColor?: string) => {
  if (!bgColor) return '#ffffff';

  const rgb = parseColorToRgb(bgColor);
  if (!rgb) {
    errorCatcher(new Error('Invalid color format'), {
      contexts: {
        fn: {
          bgColor,
          name: 'getTextColorForBgColor',
        },
      },
    });
    return '#ffffff'; // Default to white if invalid input
  }

  // Return white or black based on contrast
  return getLuminance(rgb) > 0.3 ? '#000000' : '#ffffff';
};

export const getTextColor = (section?: MediaSectionWithConfig) =>
  getTextColorForBgColor(section?.config?.bgColor);

// Mirrors the hardcoded left-bar colors in the `.media-section` SCSS rules
// for the meeting sections that always use the same color (see app.scss).
// Custom sections (including "imported-media" and "pt") use their own
// stored bgColor instead, applied via the `--bg-color` CSS variable.
const STANDARD_SECTION_COLORS: Record<string, string> = {
  ayfm: 'rgb(214, 143, 0)',
  'circuit-overseer': 'rgb(148, 94, 181)',
  lac: 'rgb(191, 47, 19)',
  tgw: 'rgb(60, 127, 139)',
  wt: 'rgb(214, 143, 0)',
};

/**
 * A section's color. The Watchtower Study takes its article's own color, once
 * it was read (see src/helpers/meeting-program.ts).
 */
export const getSectionAccentColor = (
  sectionId: MediaSectionIdentifier | undefined,
  day?: null | Pick<DateInfo, 'mediaSections' | 'program'>,
  dark = false,
): string => {
  if (sectionId === 'wt' && day?.program?.wtColor) {
    return getVisibleColor(day.program.wtColor, dark);
  }
  const standardColor = sectionId ? STANDARD_SECTION_COLORS[sectionId] : null;
  if (standardColor) return standardColor;

  const section = sectionId
    ? findMediaSection(day?.mediaSections ?? [], sectionId)
    : undefined;
  return section?.config.bgColor || defaultAdditionalSection.config.bgColor; // NOSONAR: '' means not set
};

// The section cards' backgrounds: $white and $dark (quasar.variables.scss).
const CARD_BACKGROUNDS = {
  dark: 'rgb(29, 29, 29)',
  light: 'rgb(255, 255, 255)',
};
// Enough for a bar or an icon to stand out (WCAG's minimum for graphics).
const MIN_COLOR_CONTRAST = 3;
const COLOR_STEP = 0.05;

const getContrast = (colorA: string, colorB: string) => {
  const [lighter = 0, darker = 0] = [colorA, colorB]
    .map((color) => getLuminance(parseColorToRgb(color) ?? [0, 0, 0]))
    .sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
};

/** The color mixed with black (0) or white (255) until it's seen on another. */
const mixUntilVisible = (
  color: string,
  target: 0 | 255,
  background: string,
): string => {
  const rgb = parseColorToRgb(color);
  if (!rgb) return color;
  for (let weight = 0; weight < 1; weight += COLOR_STEP) {
    const [r, g, b] = rgb.map((channel) =>
      Math.round(channel * (1 - weight) + target * weight),
    );
    const mixed = `rgb(${r}, ${g}, ${b})`;
    if (getContrast(mixed, background) >= MIN_COLOR_CONTRAST) return mixed;
  }
  return color;
};

/**
 * A printed color, made darker just enough for the white icons on it to be
 * seen, and lighter just enough to be seen itself on the dark theme's cards.
 */
export const getVisibleColor = (color: string, dark: boolean): string => {
  const underWhite = mixUntilVisible(color, 0, CARD_BACKGROUNDS.light);
  return dark
    ? mixUntilVisible(underWhite, 255, CARD_BACKGROUNDS.dark)
    : underWhite;
};

export const withAlpha = (color: string, alpha: number): string => {
  const rgb = parseColorToRgb(color);
  if (!rgb) return color;
  const [r, g, b] = rgb;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const mixWithWhite = (color: string, weight: number): string => {
  const rgb = parseColorToRgb(color);
  if (!rgb) return color;
  const [r, g, b] = rgb;
  const mix = (channel: number) =>
    Math.round(channel * (1 - weight) + 255 * weight);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
};

const getNumericSortOrder = (item?: MediaItem) => {
  return typeof item?.sortOrderOriginal === 'number'
    ? item.sortOrderOriginal
    : undefined;
};

const getWatchedOrder = (items: MediaItem[], itemIndex: number) => {
  const itemsBeforeCurrent = items.slice(0, itemIndex);
  const previousAnchorIndex = itemsBeforeCurrent.findLastIndex(
    (item) =>
      item.source !== 'watched' && getNumericSortOrder(item) !== undefined,
  );
  const nextAnchorOffset = items
    .slice(itemIndex + 1)
    .findIndex(
      (item) =>
        item.source !== 'watched' && getNumericSortOrder(item) !== undefined,
    );
  const nextAnchorIndex =
    nextAnchorOffset >= 0 ? itemIndex + 1 + nextAnchorOffset : -1;
  const previousAnchor =
    previousAnchorIndex >= 0 ? items[previousAnchorIndex] : undefined;
  const nextAnchor = nextAnchorIndex >= 0 ? items[nextAnchorIndex] : undefined;
  const previousOrder = getNumericSortOrder(previousAnchor);
  const nextOrder = getNumericSortOrder(nextAnchor);
  const runStart = previousAnchorIndex + 1;
  const runEnd = nextAnchorIndex >= 0 ? nextAnchorIndex : items.length;
  const runItems = items.slice(runStart, runEnd);
  const currentRunOffset = itemIndex - runStart + 1;
  const watchedItemsBeforeCurrent = runItems
    .slice(0, currentRunOffset)
    .filter((item) => item.source === 'watched').length;
  const watchedItemCount = runItems.filter(
    (item) => item.source === 'watched',
  ).length;

  if (previousOrder !== undefined && nextOrder !== undefined) {
    const step = (nextOrder - previousOrder) / (watchedItemCount + 1);
    return previousOrder + step * watchedItemsBeforeCurrent;
  }

  if (previousOrder !== undefined) {
    return previousOrder + watchedItemsBeforeCurrent;
  }

  if (nextOrder !== undefined) {
    return nextOrder - (watchedItemCount - watchedItemsBeforeCurrent + 1);
  }

  return itemIndex;
};

// Sections the media auto-export feature can produce a folder name for (see
// buildDestinationPath in helpers/export-media.ts), used to reverse-match an
// exported section name back to a MediaSectionIdentifier.
const EXPORTABLE_SECTION_IDS: MediaSectionIdentifier[] = [
  ...standardSections,
  'pt',
];

// Matches the naming convention written by the media auto-export feature:
// "<section#> <section name> - <item#> <title>.<ext>". Used as a fallback
// ordering signal for watched items with no .section-order.json entry, e.g.
// files brought into the watch folder from another device's export, or
// copied in manually following the same numbering convention. The section
// name starts at its first non-space character, so the spaces before it
// belong to `\s+` alone (no backtracking between the two).
const EXPORTED_FILENAME_PATTERN = /^(\d{1,3})\s+(\S.*?)\s-\s(\d{1,3})\s/;

const getSectionIdFromExportedName = (
  sectionName: string,
): MediaSectionIdentifier | undefined => {
  const normalized = sectionName.trim().toLowerCase();
  return EXPORTABLE_SECTION_IDS.find(
    (id) => i18n.global.t(id).trim().toLowerCase() === normalized,
  );
};

export const getExportedFilenamePlacement = (
  filename: string,
): null | { order: number; section?: MediaSectionIdentifier } => {
  const match = EXPORTED_FILENAME_PATTERN.exec(filename);
  if (!match) return null;

  const [, sectionNumber, sectionName, itemNumber] = match;
  const sectionIndex = Number.parseInt(sectionNumber ?? '', 10);
  const itemIndex = Number.parseInt(itemNumber ?? '', 10);
  if (Number.isNaN(sectionIndex) || Number.isNaN(itemIndex)) return null;

  return {
    order: sectionIndex * 1000 + itemIndex,
    section: getSectionIdFromExportedName(sectionName ?? ''),
  };
};

// Guards every section-order read/write against a corrupted or stale
// watched-item fileUrl pointing outside the folder the user actually
// configured (e.g. one that ended up resolving to C:\Windows\System32 -
// see MMM-V2-3H7). Without this, a single bad fileUrl persisted in a
// user's layout would make every subsequent save retry a doomed write
// against an arbitrary filesystem location forever.
const isWithinWatchedFolder = (path: string): boolean => {
  const folderToWatch = useCurrentStateStore().currentSettings?.folderToWatch;
  if (!path || !folderToWatch) return false;

  return path.startsWith(globalThis.electronApi.resolve(folderToWatch));
};

const readWatchedMediaSectionOrder = async (
  sectionOrderFilePath: string,
): Promise<WatchedMediaSectionOrder> => {
  try {
    if (!isWithinWatchedFolder(sectionOrderFilePath)) return {};

    const { fs, hideFileOnWindows, showFileOnWindows } = globalThis.electronApi;
    const { pathExists, readJSON } = fs;

    if (!(await pathExists(sectionOrderFilePath))) return {};

    await showFileOnWindows(sectionOrderFilePath);
    const result = await readJSON(sectionOrderFilePath);
    await hideFileOnWindows(sectionOrderFilePath);

    return result;
  } catch (error) {
    // A cloud-sync client can leave the file empty or half-written when the
    // watcher reads it mid-sync (MMM-V2-3N7, same Dropbox race as 3F9):
    // JSON.parse fails on the truncation, and the next refresh reads the
    // completed file. Matched on the message, which survives the
    // contextBridge crossing, rather than the error class, which doesn't.
    const message = error instanceof Error ? error.message : String(error);
    if (
      /unexpected end of json|unexpected token|is not valid json/i.test(message)
    ) {
      log(
        `Section-order file still syncing, will retry on next refresh: ${sectionOrderFilePath}`,
        'mediaSections',
        'warn',
        error,
      );
      return {};
    }
    // A cloud-sync or network drive can briefly fail a read while it swaps
    // placeholders mid-sync (e.g. Google Drive's `EINVAL ... fstat`,
    // MMM-V2-3KR); the next refresh reads it again.
    if (
      isExpectedNetworkPathAccessError(
        error,
        sectionOrderFilePath,
        globalThis.electronApi.PLATFORM as NodeJS.Platform,
      )
    ) {
      log(
        `Section-order file temporarily unreadable: ${sectionOrderFilePath}`,
        'mediaSections',
        'warn',
        error,
      );
      return {};
    }
    errorCatcher(error, {
      contexts: {
        fn: {
          name: 'readWatchedMediaSectionOrder',
          sectionOrderFilePath,
        },
      },
    });
    return {};
  }
};

// Serializes read-modify-write cycles per section-order file. Without this,
// two overlapping saves for the same folder (e.g. rapid reorders that each
// fire an unawaited saveWatchedMediaLayout call) can both write their own
// temp file with the same Date.now()-based name, then race to rename it into
// place - the second rename fails with ENOENT because the first already
// moved that path away.
const sectionOrderWriteLocks = new Map<string, Promise<void>>();

const withSectionOrderLock = (
  sectionOrderFilePath: string,
  task: () => Promise<void>,
): Promise<void> => {
  const previous =
    sectionOrderWriteLocks.get(sectionOrderFilePath) ?? Promise.resolve();
  const next = previous.then(task, task);
  sectionOrderWriteLocks.set(
    sectionOrderFilePath,
    next.catch(() => undefined),
  );
  return next;
};

// A write or rename that still fails after the lock retry (e.g. a cloud-sync
// client holding the file longer, MMM-V2-3QG) would otherwise leave its temp
// file in the shared folder, synced to everyone. The temp name belongs to
// that one write, and the target file is untouched when the rename fails, so
// removing it can't lose anything. A failed removal is only logged, so the
// write's own error is still the one reported.
const removeSectionOrderTempFile = async (tempPath: string) => {
  try {
    await withLockRetry(() => globalThis.electronApi.fs.remove(tempPath));
  } catch (error) {
    log(
      `Could not remove a section-order temp file: ${tempPath}`,
      'mediaSections',
      'warn',
      error,
    );
  }
};

const writeWatchedMediaSectionOrder = async (
  sectionOrderFilePath: string,
  data: WatchedMediaSectionOrder,
) => {
  if (!isWithinWatchedFolder(sectionOrderFilePath)) {
    log(
      `Refused to write section-order file outside the watched folder: ${sectionOrderFilePath}`,
      'mediaSections',
      'warn',
    );
    return;
  }

  const { fs, hideFileOnWindows } = globalThis.electronApi;
  const { rename, writeFile } = fs;

  // Write to a temp file and rename into place rather than writing the
  // target directly. A rename is atomic; a multi-KB write is not, and this
  // file commonly lives in a cloud-synced folder (OneDrive, Dropbox, ...)
  // whose background sync I/O can interleave with an in-place write and
  // leave truncated/corrupted JSON for the next reader to trip over. The
  // sync client can also hold a transient lock on the temp/target file
  // during that same window, so both steps get the Windows lock retry.
  const tempPath = `${sectionOrderFilePath}.${Date.now()}.tmp`;
  try {
    await withLockRetry(() =>
      writeFile(tempPath, JSON.stringify(data, null, 2), 'utf-8'),
    );
    await withLockRetry(() => rename(tempPath, sectionOrderFilePath));
  } catch (error) {
    await removeSectionOrderTempFile(tempPath);
    throw error;
  }
  await hideFileOnWindows(sectionOrderFilePath);
};

export const saveWatchedMediaLayout = async (
  mediaSections: MediaSectionWithConfig[],
): Promise<void> => {
  // Tracked outside the try block so the catch below can report which
  // folder's write actually failed, instead of just the function name.
  let sectionOrderFilePath: string | undefined;

  try {
    const { basename, dirname, fileUrlToPath, join } = globalThis.electronApi;
    const dataByFolder: Record<string, WatchedMediaSectionOrder> = {};

    mediaSections.forEach((section) => {
      const items = section.items ?? [];
      items.forEach((item, index) => {
        if (item.source !== 'watched' || !item.fileUrl) return;

        const localPath = fileUrlToPath(item.fileUrl);
        if (!localPath) return;

        const datedFolderPath = dirname(localPath);
        if (!datedFolderPath) return;

        const filename = basename(localPath);
        dataByFolder[datedFolderPath] ??= {};
        dataByFolder[datedFolderPath][filename] = {
          order: getWatchedOrder(items, index),
          section: section.config.uniqueId,
        };
      });
    });

    for (const [datedFolderPath, layoutData] of Object.entries(dataByFolder)) {
      const currentSectionOrderFilePath = join(
        datedFolderPath,
        '.section-order.json',
      );
      sectionOrderFilePath = currentSectionOrderFilePath;

      const mergeLayoutData = async () => {
        const existingData = await readWatchedMediaSectionOrder(
          currentSectionOrderFilePath,
        );

        await writeWatchedMediaSectionOrder(currentSectionOrderFilePath, {
          ...existingData,
          ...layoutData,
        });
      };
      await withSectionOrderLock(currentSectionOrderFilePath, mergeLayoutData); // NOSONAR: sequential - avoid flooding the network drive
    }
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          name: 'saveWatchedMediaLayout',
          sectionOrderFilePath,
        },
      },
    });
  }
};

/**
 * Get section information for a watched media item from the section order file
 */
export const getWatchedMediaSectionInfo = async (
  datedFolderPath: string,
  filename: string,
): Promise<null | { order: number; section: MediaSectionIdentifier }> => {
  try {
    const { join } = globalThis.electronApi;

    const sectionOrderFilePath = join(datedFolderPath, '.section-order.json');
    const sectionOrderData =
      await readWatchedMediaSectionOrder(sectionOrderFilePath);

    return sectionOrderData[filename] || null;
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          datedFolderPath,
          filename,
          name: 'getWatchedMediaSectionInfo',
        },
      },
    });
    return null;
  }
};

/**
 * Remove section information for a watched media item when it's moved or deleted
 */
export const removeWatchedMediaSectionInfo = async (
  datedFolderPath: string,
  filename: string,
): Promise<void> => {
  try {
    const { join } = globalThis.electronApi;
    const sectionOrderFilePath = join(datedFolderPath, '.section-order.json');

    // Goes through the same read/write helpers (and lock) as
    // saveWatchedMediaLayout, rather than reading/writing this file
    // directly: a direct in-place write here was exactly the kind of
    // non-atomic write that a cloud sync client (iCloud, OneDrive, ...) can
    // interleave with and leave truncated for the next reader - see the
    // comment on writeWatchedMediaSectionOrder.
    await withSectionOrderLock(sectionOrderFilePath, async () => {
      const sectionOrderData =
        await readWatchedMediaSectionOrder(sectionOrderFilePath);

      if (!sectionOrderData[filename]) return;

      // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
      delete sectionOrderData[filename];

      await writeWatchedMediaSectionOrder(
        sectionOrderFilePath,
        sectionOrderData,
      );
      log(
        '✅ Removed the section info of a watched file',
        'mediaSections',
        'log',
      );
    });
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          datedFolderPath,
          filename,
          name: 'removeWatchedMediaSectionInfo',
        },
      },
    });
  }
};
