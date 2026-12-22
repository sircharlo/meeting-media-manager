import type {
  CacheAnalysis,
  CacheFile,
  JwLangCode,
  MediaItem,
  PublicationFetcher,
} from 'src/types';

import { runCacheClear } from 'src/helpers/cache-clear-lock';
import { updateLookupPeriod } from 'src/helpers/date';
import { errorCatcher } from 'src/helpers/error-catcher';
import { listLanguageVariants } from 'src/helpers/language-variants';
import { getLastUsedDate, LAST_USED_FILENAME } from 'src/helpers/usage';
import { getDatedFolderDate } from 'src/shared/dated-folders';
import { log } from 'src/shared/vanilla';
import { dateFromString, getSpecificWeekday, isInPast } from 'src/utils/date';
import {
  congPreferencesPath,
  getAdditionalMediaPath,
  getConvertedMediaPath,
  getParentDirectory,
  getPublicationDirectory,
  getPublicationsPath,
  getTempPath,
  removeEmptyDirs,
} from 'src/utils/fs';
import { getPubId } from 'src/utils/jw';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { watch } from 'vue';

const { closeSqliteConnections, fs, join, normalize, readdir } =
  globalThis.electronApi;
const { pathExists, remove } = fs;

/**
 * Builds a map of file sizes by path
 */
function buildFileSizeMap(cacheFiles: CacheFile[]): Map<string, number> {
  const sizeByPath = new Map<string, number>();
  for (const file of cacheFiles) {
    sizeByPath.set(file.path, file.size || 0);
  }
  return sizeByPath;
}

/**
 * Creates a set of normalized parent directories from file URLs
 */
function buildReferencedParentDirectories(fileUrls: Set<string>): Set<string> {
  const parentDirectories = new Set<string>();

  fileUrls.forEach((fileUrl) => {
    const parentDir = normalizePath(getParentDirectory(fileUrl));
    parentDirectories.add(parentDir);
  });

  return parentDirectories;
}

/**
 * Calculates bytes freed from deletion results
 */
function calculateBytesFreed(
  results: PromiseSettledResult<void>[],
  filepaths: string[],
  sizeSource: Map<string, number> | Record<string, number>,
): number {
  let bytesFreed = 0;

  for (let i = 0; i < results.length; i++) {
    if (results[i]?.status !== 'fulfilled') continue;

    const firstPath = filepaths[i];
    if (typeof firstPath !== 'string') continue;

    const size =
      sizeSource instanceof Map
        ? sizeSource.get(firstPath)
        : sizeSource[firstPath];

    bytesFreed += size ?? 0;
  }

  return bytesFreed;
}

/**
 * Collects all file URLs referenced in media items
 */
function collectReferencedFileUrls(media: MediaItem): Set<string> {
  const urls = new Set<string>();
  const urlKeys = [
    'fileUrl',
    'streamUrl',
    'thumbnailUrl',
    'subtitlesUrl',
  ] as const;

  const addUrls = (item?: Partial<MediaItem>) => {
    if (!item) return;
    for (const key of urlKeys) {
      const value = item[key];
      if (value) urls.add(value);
    }
  };

  addUrls(media);

  if (Array.isArray(media?.children)) {
    for (const child of media.children) {
      addUrls(child);
    }
  }

  return urls;
}

/**
 * Counts successful deletions from results
 */
function countSuccessfulDeletions(
  results: PromiseSettledResult<void>[],
): number {
  return results.filter((r) => r.status === 'fulfilled').length;
}

/**
 * Checks if a directory should be considered unused
 */
function isDirectoryUnused(
  filePath: string,
  parentPath: string,
  usedParentDirectories: Record<string, number>,
  frequentlyUsedDirectories: Set<string>,
  untouchableDirectories: Set<string>,
): boolean {
  const normalizedPath = normalizePath(parentPath);

  // Check if in used directories
  const isInUsed = Object.keys(usedParentDirectories).some((dir) =>
    pathsOverlap(parentPath, dir),
  );

  if (isInUsed) return false;

  // Check if in frequently used directories
  const isInFrequentlyUsed = [...frequentlyUsedDirectories].some((dir) =>
    pathsOverlap(parentPath, dir),
  );

  if (isInFrequentlyUsed) return false;

  // Check if in untouchable directories
  const isInUntouchable = [...untouchableDirectories].some((dir) => {
    const normalizedDir = normalizePath(dir);
    return normalizedPath === normalizedDir;
  });

  if (isInUntouchable) return false;

  // Log debugging information
  log('🗑️ File marked as unused:', 'cleanup', 'log', {
    filePath,
    frequentlyUsedDirs: [...frequentlyUsedDirectories],
    isInFrequentlyUsed,
    isInUntouchable,
    isInUsed,
    parentPath,
    untouchableDirs: [...untouchableDirectories],
    usedParentDirs: Object.keys(usedParentDirectories),
  });

  return true;
}

/**
 * Checks if a file is referenced by checking parent directories
 */
function isFileReferenced(
  normalizedParentPath: string,
  referencedParentDirectories: Set<string>,
): boolean {
  return Array.from(referencedParentDirectories).includes(normalizedParentPath);
}

/**
 * Additional media is stored in per-date (YYYYMMDD) subfolders under
 * `Additional Media/{congId}`. Those folders aren't tied to a fetchable
 * fileUrl the way website media is, so they can't rely on the in-memory
 * store to know they're still needed. Protect any dated subfolder whose
 * date is today or in the future, regardless of what's currently loaded
 * in the store.
 */
function isInFutureDatedFolder(
  parentPath: string,
  dateFolderRoot?: string,
): boolean {
  if (!dateFolderRoot) return false;

  const normalizedRoot = normalizePath(dateFolderRoot);
  const normalizedParent = normalizePath(parentPath);
  if (!normalizedParent.startsWith(normalizedRoot)) return false;

  const relative = parentPath
    .slice(dateFolderRoot.length)
    .replaceAll(/^[/\\]+/g, '');
  const dateSegment = relative.split(/[/\\]/)[0];
  if (!dateSegment || !/^\d{8}$/.test(dateSegment)) return false;

  return !isInPast(dateFromString(dateSegment));
}

/**
 * Checks if a file should be protected from deletion
 */
function isProtectedFile(fileName: string, parentFolder: string): boolean {
  // Never delete .last-used files directly
  if (fileName === LAST_USED_FILENAME) {
    return true;
  }

  // Protect files inside S-34mp_* or S-34_* folders
  const isProtectedS34Folder = /^S-34(?:mp_|_)/.test(parentFolder);
  return isProtectedS34Folder;
}

/**
 * Normalizes a path for cross-platform, case-insensitive comparison
 */
function normalizePath(path: string): string {
  return normalize(path)
    .replaceAll(/[\\/]+/g, '\\')
    .toLowerCase();
}

/**
 * Checks if a path is inside or contains another path (bidirectional)
 */
function pathsOverlap(path1: string, path2: string): boolean {
  const normalized1 = normalizePath(path1);
  const normalized2 = normalizePath(path2);
  return (
    normalized1.startsWith(normalized2) || normalized2.startsWith(normalized1)
  );
}

/**
 * Processes a single cache directory and returns its files
 */
async function processCacheDirectory(
  cacheDir: string,
  referencedParentDirectories: Set<string>,
  dateFolderRoot?: string,
): Promise<CacheFile[]> {
  const files: CacheFile[] = [];

  try {
    const items = await readdir(cacheDir, true, true);

    for (const item of items) {
      if (!item.isFile) continue;

      const filePath = join(item.parentPath, item.name);
      const parentFolder = item.parentPath.split('/').pop() || '';

      // Skip protected files
      if (isProtectedFile(item.name, parentFolder)) {
        continue;
      }

      // Check if file is referenced
      const normalizedParentPath = normalizePath(item.parentPath);
      let isReferenced = isFileReferenced(
        normalizedParentPath,
        referencedParentDirectories,
      );

      // Protect additional media saved for a future/today's meeting, even
      // if the store hasn't (re)loaded that day's media yet this session
      if (!isReferenced) {
        isReferenced = isInFutureDatedFolder(item.parentPath, dateFolderRoot);
      }

      // If not proactively referenced, check the "last used" date
      if (!isReferenced) {
        isReferenced = await wasFileUsedRecently(item.parentPath); // NOSONAR: sequential - avoid flooding the network drive
      }

      files.push({
        orphaned: !isReferenced,
        parentPath: item.parentPath,
        path: filePath,
        size: item.size || 0,
      });
    }
  } catch (error) {
    errorCatcher(error);
  }

  return files;
}

/**
 * Calculates the sum of values in a record
 */
function sumRecordValues(record: Record<string, number>): number {
  return Object.values(record).reduce((sum, value) => sum + value, 0);
}

/**
 * Checks if a file was used recently based on last-used date
 */
async function wasFileUsedRecently(parentPath: string): Promise<boolean> {
  try {
    // Check current directory and parent directory (for subfolders)
    const lastUsedDateStr =
      (await getLastUsedDate(parentPath)) ??
      (await getLastUsedDate(getParentDirectory(parentPath)));

    if (lastUsedDateStr) {
      const lastUsedDate = dateFromString(lastUsedDateStr);
      return !isInPast(lastUsedDate);
    }

    return false;
  } catch (error) {
    errorCatcher(error);
    return false;
  }
}

const cleanCongregationRecord = (
  record: Partial<Record<string, unknown>> | undefined,
  congIds: Set<string>,
) => {
  if (!record) return;

  Object.keys(record).forEach((congId) => {
    if (!congIds.has(congId)) {
      // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
      delete record[congId];
    }
  });
};

export const cleanPersistedStores = () => {
  const { congregations } = useCongregationSettingsStore();
  const congIds = new Set(Object.keys(congregations));

  cleanCongregationRecord(useJwStore().lookupPeriod, congIds);
};

/**
 * Removes the S-34/S-34mp public talk outline file(s) tagged for a specific
 * congregation ID (filename shape `S-34(mp)?_{congId}_...`).
 */
const removeCongregationPublicTalkPubs = async (
  folder: string,
  congId: string,
) => {
  if (!folder || !congId || !(await pathExists(folder))) return;
  const files = await readdir(folder);

  await Promise.allSettled(
    files
      .filter(
        (f) => /^S-34(?:mp_|_)/.test(f.name) && f.name.split('_')[1] === congId,
      )
      .map((f) => remove(join(folder, f.name))),
  );
};

/**
 * Deletes a specific congregation's cached data (Additional Media,
 * Cong Preferences, S-34 outlines). Congregation IDs are generated locally
 * per install, not tied to a shared account identity, so a machine-wide
 * cache folder can end up holding data for congregations that a *different*
 * install/profile sharing that folder (e.g. a dev build and the installed
 * app) doesn't know about. That means "this process doesn't recognize this
 * congId" is never a safe signal to delete it - only an explicit user action
 * (removing the congregation here) is. Call this right after removing a
 * congregation from the store, while its ID is still known for certain to be
 * gone.
 */
export const removeCongregationCache = async (
  congId: string,
): Promise<void> => {
  if (!congId) return;

  try {
    const additionalMediaPath = await getAdditionalMediaPath();

    await Promise.allSettled([
      remove(join(additionalMediaPath, congId)),
      remove(join(await congPreferencesPath(), congId)),
      removeCongregationPublicTalkPubs(additionalMediaPath, congId),
    ]);
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { congId, name: 'removeCongregationCache' } },
    });
  }
};

/**
 * Matches the two date-folder name shapes this app creates:
 * `YYYYMMDD` (Additional Media, per-congregation) and `YYYY-MM-DD`
 * (mediaAutoExportFolder, converted media) - see dateFromString's
 * parseStringToDate for the same pair of formats. The shared folder's
 * meeting folders can have more after the date (see getDatedFolderDate).
 */
const DATE_FOLDER_NAME = /^(?:\d{8}|\d{4}-\d{2}-\d{2})$/;

const getDateFolderDate = (name: string) =>
  DATE_FOLDER_NAME.test(name) ? name : undefined;

/**
 * Deletes a folder's date folders whose week is over.
 * @param root The folder holding them.
 * @param getFolderDate A folder's date, or undefined if it isn't a date
 * folder.
 */
const cleanDateFolders = async (
  root?: string,
  getFolderDate: (name: string) => string | undefined = getDateFolderDate,
) => {
  if (!root || !(await pathExists(root))) return;

  const folders = await readdir(root);

  await Promise.allSettled(
    folders
      .filter((f) => f.isDirectory)
      .filter((f) => !f.name.includes('.jwlplaylist'))
      .filter((f) => {
        const date = getFolderDate(f.name);
        return !!date && isInPast(getSpecificWeekday(date, 6));
      })
      .map((f) => remove(join(root, f.name))),
  );
};

/**
 * Collects all languages used by any congregation
 */
const collectAllCongregationLanguages = (): Set<JwLangCode> => {
  const congregationStore = useCongregationSettingsStore();
  const currentState = useCurrentStateStore();
  const languages = new Set<JwLangCode>();

  Object.values(congregationStore.congregations).forEach((congSettings) => {
    if (congSettings?.lang) {
      languages.add(congSettings.lang);
      if (congSettings.langVariant !== 'none') {
        listLanguageVariants(congSettings.lang).forEach((variant) =>
          languages.add(variant.langcode),
        );
      }
    }
    if (congSettings?.langFallback) {
      languages.add(congSettings.langFallback);
    }
  });

  // Fallback if no congregations exist
  if (languages.size === 0) {
    languages.add(currentState.currentSettings?.lang ?? 'E');
  }

  return languages;
};

/**
 * Gets the publication directory for a single language
 */
const getPublicationDirectoryForLanguage = async (
  pub: string,
  langwritten: JwLangCode,
  issue?: number | string,
): Promise<string> => {
  // Special handling for "any" issue: protect all issue-tagged folders
  if (issue === 'any') {
    const baseId = getPubId({ langwritten, pub });
    const pubsRootDefault = await getPublicationsPath();
    return join(pubsRootDefault, baseId);
  }

  const directoryParams: PublicationFetcher = {
    issue,
    langwritten,
    pub,
  };
  return getPublicationDirectory(directoryParams);
};

/**
 * Gets publication directories for given languages
 */
const getPublicationDirectories = async (
  pub: string,
  languages: Set<JwLangCode>,
  issue?: number | string,
  includeEnglish?: boolean,
): Promise<string[]> => {
  const languagesToUse = new Set<JwLangCode>(languages);

  if (includeEnglish) {
    languagesToUse.add('E');
  }

  return Promise.all(
    [...languagesToUse].map((langwritten) =>
      getPublicationDirectoryForLanguage(pub, langwritten, issue),
    ),
  );
};

/**
 * Adds S-34 directories to the list
 */
const addS34Directories = async (directories: string[]): Promise<void> => {
  try {
    const pubsRootDefault = await getPublicationsPath();
    const items = await readdir(pubsRootDefault);

    items
      .filter((i) => i.isDirectory && /^S-34(?:mp_|_)/.test(i.name))
      .forEach((i) => directories.push(join(pubsRootDefault, i.name)));
  } catch (error) {
    errorCatcher(error);
  }
};

// Watchtower and Awake! issues (and Watchtower public editions) stay cached
// for this many months after their issue date. The meetings use each study
// edition for a couple of months after it's dated; older issues, which the
// workbook often cites only once, are left to the usual cleanup and simply
// downloaded again on the rare occasion they're cited again.
const RECENT_MAGAZINE_MONTHS = 12;
const MAGAZINE_ISSUE_FOLDER = /^(?:g|w|wp)_([^_]+)_(\d{6})\d{2}$/;

/**
 * Adds the folders of magazine issues dated within the last
 * RECENT_MAGAZINE_MONTHS months (or later), in the given languages
 */
const addRecentMagazineDirectories = async (
  directories: string[],
  languages: Set<JwLangCode>,
): Promise<void> => {
  try {
    const now = new Date();
    const oldest = new Date(
      now.getFullYear(),
      now.getMonth() - RECENT_MAGAZINE_MONTHS,
      1,
    );
    const oldestYearMonth = oldest.getFullYear() * 100 + oldest.getMonth() + 1;
    const pubsRootDefault = await getPublicationsPath();
    const items = await readdir(pubsRootDefault);

    for (const item of items) {
      const match = item.isDirectory
        ? MAGAZINE_ISSUE_FOLDER.exec(item.name)
        : null;
      if (
        match &&
        languages.has(match[1] as JwLangCode) &&
        Number(match[2]) >= oldestYearMonth
      ) {
        directories.push(join(pubsRootDefault, item.name));
      }
    }
  } catch (error) {
    errorCatcher(error);
  }
};

const loadFrequentlyUsedDirectories = async (): Promise<Set<string>> => {
  try {
    const currentState = useCurrentStateStore();
    const allLanguages = collectAllCongregationLanguages();

    // Helper function to get directories for a publication
    const getDir = (
      pub: string,
      issue?: number | string,
      includeEnglish?: boolean,
    ) => getPublicationDirectories(pub, allLanguages, issue, includeEnglish);

    const directories = (
      await Promise.all([
        // Meeting music and videos
        getDir(currentState.currentSongbook.pub, undefined, true),
        getDir(currentState.currentSongbook.pub, 0, true),
        // Bibles
        getDir('nwt'),
        getDir('nwtsty', undefined, true),
        // Frequently used during MW meetings
        getDir('ip-1', 0),
        getDir('ip-2', 0),
        getDir('it', 0),
        getDir('lff', 0),
        getDir('lmd', 0),
        getDir('lmdv', 0),
        getDir('ijwbv', 0),
        // Congregation Bible Study books, each studied for months
        getDir('gwt', 0),
        getDir('wcg', 0),
        // Public Talk media
        getDir('S-34', 'any'),
        getDir('S-34mp', 'any'),
        // Various publication info
        getDir('jwlb', undefined, true),
      ])
    ).flat();

    // Add S-34 directories
    await addS34Directories(directories);
    await addRecentMagazineDirectories(directories, allLanguages);

    return new Set<string>(directories.filter(Boolean));
  } catch (error) {
    errorCatcher(error);
    return new Set<string>();
  }
};

const fetchUntouchableDirectories = async (): Promise<Set<string>> => {
  try {
    return new Set([
      await getAdditionalMediaPath(),
      await getPublicationsPath(),
      await getTempPath(),
    ]);
  } catch (error) {
    errorCatcher(error);
    return new Set();
  }
};

/**
 * Collects all media items from all congregations and dates
 */
const collectAllMediaItems = (): MediaItem[] => {
  const jwStore = useJwStore();

  return Object.values(jwStore.lookupPeriod).flatMap(
    (congregationLookupPeriods) =>
      congregationLookupPeriods?.flatMap((lookupPeriod) => {
        if (!lookupPeriod?.mediaSections) return [];

        const allMedia: MediaItem[] = [];
        Object.values(lookupPeriod.mediaSections).forEach((sectionMedia) => {
          allMedia.push(...(sectionMedia.items || []));
        });

        return allMedia;
      }) || [],
  );
};

/**
 * Builds the set of all referenced file URLs from media items
 */
const buildReferencedFileUrls = (mediaItems: MediaItem[]): Set<string> => {
  const referencedFileUrls = new Set<string>();

  mediaItems.forEach((media) => {
    const urls = collectReferencedFileUrls(media);
    urls.forEach((url) => referencedFileUrls.add(url));
  });

  return referencedFileUrls;
};

const getCacheFiles = async (
  cacheDirs: string[],
  dateFolderRoot?: string,
): Promise<CacheFile[]> => {
  try {
    // Collect all media items
    const allMediaItems = collectAllMediaItems();

    // Build set of referenced file URLs
    const referencedFileUrls = buildReferencedFileUrls(allMediaItems);

    // Build set of referenced parent directories (normalized)
    const referencedParentDirectories =
      buildReferencedParentDirectories(referencedFileUrls);

    // Process each cache directory
    const fileArrays = await Promise.all(
      cacheDirs.map((cacheDir) =>
        processCacheDirectory(
          cacheDir,
          referencedParentDirectories,
          dateFolderRoot,
        ),
      ),
    );

    // Flatten the results
    return fileArrays.flat();
  } catch (error) {
    errorCatcher(error);
    return [];
  }
};

/**
 * Calculates used parent directories from cache files
 */
const calculateUsedParentDirectories = (
  cacheFiles: CacheFile[],
): Record<string, number> => {
  const usedCacheFiles = cacheFiles.filter((f) => !f.orphaned);

  return usedCacheFiles.reduce<Record<string, number>>((acc, file) => {
    acc[file.parentPath] = file.size + (acc[file.parentPath] ?? 0);
    return acc;
  }, {});
};

/**
 * Calculates unused parent directories from cache files
 */
const calculateUnusedParentDirectories = (
  cacheFiles: CacheFile[],
  usedParentDirectories: Record<string, number>,
  frequentlyUsedDirectories: Set<string>,
  untouchableDirectories: Set<string>,
): Record<string, number> => {
  return cacheFiles.reduce<Record<string, number>>((acc, file) => {
    if (
      isDirectoryUnused(
        file.path,
        file.parentPath,
        usedParentDirectories,
        frequentlyUsedDirectories,
        untouchableDirectories,
      )
    ) {
      acc[file.parentPath] = file.size + (acc[file.parentPath] ?? 0);
    }
    return acc;
  }, {});
};

export const analyzeCacheFiles = async (): Promise<CacheAnalysis> => {
  try {
    const currentState = useCurrentStateStore();

    // Fetch configuration directories
    const untouchableDirectories = await fetchUntouchableDirectories();
    const frequentlyUsedDirectories = await loadFrequentlyUsedDirectories();

    // Get cache directories
    const additionalMediaCongDir = currentState.currentCongregation
      ? join(await getAdditionalMediaPath(), currentState.currentCongregation)
      : undefined;

    const dirs = [
      ...new Set([
        await getPublicationsPath(),
        await getTempPath(),
        ...(additionalMediaCongDir ? [additionalMediaCongDir] : []),
      ]),
    ];

    const cacheDirs = (
      await Promise.all(
        dirs.map(async (dir) => ((await pathExists(dir)) ? dir : null)),
      )
    ).filter((s) => typeof s === 'string');

    // Get all cache files
    const cacheFiles = await getCacheFiles(cacheDirs, additionalMediaCongDir);

    // Calculate used and unused directories
    const usedParentDirectories = calculateUsedParentDirectories(cacheFiles);

    const unusedParentDirectories = calculateUnusedParentDirectories(
      cacheFiles,
      usedParentDirectories,
      frequentlyUsedDirectories,
      untouchableDirectories,
    );

    // Calculate sizes
    const allCacheFilesSize = cacheFiles.reduce(
      (size, cacheFile) => size + cacheFile.size,
      0,
    );
    const unusedCacheFoldersSize = sumRecordValues(unusedParentDirectories);

    return {
      allCacheFilesSize,
      cacheFiles,
      frequentlyUsedDirectories,
      untouchableDirectories,
      unusedCacheFoldersSize,
      unusedParentDirectories,
      usedParentDirectories,
    };
  } catch (error) {
    errorCatcher(error);
    return {
      allCacheFilesSize: 0,
      cacheFiles: [],
      frequentlyUsedDirectories: new Set(),
      untouchableDirectories: new Set(),
      unusedCacheFoldersSize: 0,
      unusedParentDirectories: {},
      usedParentDirectories: {},
    };
  }
};

/**
 * Performs smart cache deletion (only unused directories)
 */
const performSmartDeletion = async (
  filepaths: string[],
  unusedParentDirectories: Record<string, number>,
): Promise<{ bytesFreed: number; itemsDeleted: number }> => {
  const results = await Promise.allSettled(filepaths.map((f) => remove(f)));

  const itemsDeleted = countSuccessfulDeletions(results);
  const bytesFreed = calculateBytesFreed(
    results,
    filepaths,
    unusedParentDirectories,
  );

  return { bytesFreed, itemsDeleted };
};

/**
 * Performs full cache deletion (all files)
 */
const performFullDeletion = async (
  filepaths: string[],
  cacheFiles: CacheFile[],
): Promise<{ bytesFreed: number; itemsDeleted: number }> => {
  const results = await Promise.allSettled(filepaths.map((f) => remove(f)));

  const itemsDeleted = countSuccessfulDeletions(results);
  const sizeByPath = buildFileSizeMap(cacheFiles);
  const bytesFreed = calculateBytesFreed(results, filepaths, sizeByPath);

  return { bytesFreed, itemsDeleted };
};

/**
 * Cleans up empty directories after deletion
 */
const cleanupEmptyDirectories = async (
  untouchableDirectories: Set<string>,
): Promise<void> => {
  try {
    await Promise.allSettled(
      [...untouchableDirectories].map((d) => removeEmptyDirs(d)),
    );
  } catch (error) {
    errorCatcher(error);
  }
};

/**
 * Resolves once no meeting's media is being fetched
 * @param signal Stops waiting, and rejects with the signal's reason
 */
const waitForMeetingMediaFetch = (signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const currentState = useCurrentStateStore();
    if (!currentState.isFetchingMeetingMedia) {
      resolve();
      return;
    }

    log('[Cache] Waiting for the meeting media fetch to finish', 'cleanup');
    const stop = watch(
      () => currentState.isFetchingMeetingMedia,
      (isFetching) => {
        if (isFetching) return;
        stop();
        resolve();
      },
    );
    signal?.addEventListener(
      'abort',
      () => {
        stop();
        reject(signal.reason);
      },
      { once: true },
    );
  });

interface CacheClearResult {
  bytesFreed: number;
  itemsDeleted: number;
  mode: 'all' | 'smart';
}

/**
 * Deletes cached files, once no meeting's media is being fetched: the fetch is
 * reading them. A fetch that starts during the deletion waits for it.
 * @param type 'smart' for the unused folders only, 'all' for every file
 * @param signal Cancels the clear as long as it hasn't started deleting; the
 * returned promise then rejects with the signal's reason
 */
export const deleteCacheFiles = async (
  type: 'all' | 'smart' = 'smart',
  signal?: AbortSignal,
): Promise<CacheClearResult> => {
  await waitForMeetingMediaFetch(signal);

  // Listing the cache can take a while. A fetch that starts meanwhile can use
  // folders the list says are unused, so the list is then made again.
  const currentState = useCurrentStateStore();
  let hasFetched = false;
  const stop = watch(
    () => currentState.isFetchingMeetingMedia,
    () => {
      hasFetched = true;
    },
    { flush: 'sync' },
  );
  const analysis = await analyzeCacheFiles().finally(stop);
  signal?.throwIfAborted();
  if (hasFetched || currentState.isFetchingMeetingMedia) {
    return deleteCacheFiles(type, signal);
  }

  // Nothing is awaited between the check above and this, so no fetch can start
  // in between (see fetchMedia).
  return runCacheClear(() => deleteAnalyzedCacheFiles(type, analysis));
};

const deleteAnalyzedCacheFiles = async (
  type: 'all' | 'smart',
  analysis: CacheAnalysis,
): Promise<CacheClearResult> => {
  try {
    log('[Cache] Analyzed cache:', 'cleanup', 'log', analysis);

    const filepathsToDelete =
      type === 'smart'
        ? Object.keys(analysis.unusedParentDirectories)
        : analysis.cacheFiles.map((f) => f.path);

    log('[Cache] Filepaths to delete:', 'cleanup', 'log', filepathsToDelete);

    // Release any open read-only SQLite handles (and their cached results)
    // before deleting, so a publication .db being removed/replaced doesn't
    // fail with EBUSY/EPERM on Windows or leave stale query results behind.
    await closeSqliteConnections();

    // Delete cache files/directories
    const deletionResult =
      type === 'smart'
        ? await performSmartDeletion(
            filepathsToDelete,
            analysis.unusedParentDirectories,
          )
        : await performFullDeletion(filepathsToDelete, analysis.cacheFiles);

    // Remove empty directories
    await cleanupEmptyDirectories(analysis.untouchableDirectories);

    // Let mounted media items know they should re-verify local file presence
    if (deletionResult.itemsDeleted > 0) {
      useCurrentStateStore().lastCacheClearAt = Date.now();
    }

    // Update lookup period if deleting all cache
    if (type === 'all') {
      log(
        '[Cache] Updating lookup period (all cache cleared)',
        'cleanup',
        'log',
      );
      updateLookupPeriod({ reset: true });
    }

    log('[Cache] Cleared successfully', 'cleanup', 'log', {
      ...deletionResult,
      filepathsToDelete,
      mode: type,
    });

    return { ...deletionResult, mode: type };
  } catch (error) {
    errorCatcher(error);
    throw error;
  }
};

export const cleanCache = async () => {
  let ok = true;

  // Isolated from the settings-based branches below: a failure resolving
  // additionalMediaPath (e.g. the base-path IPC call not being ready yet
  // right after window creation - see getCachePath's own fallback handling)
  // used to abort the whole function, silently skipping mediaAutoExportFolder
  // and folderToWatch cleanup too, even though neither depends on it.
  try {
    const congregationStore = useCongregationSettingsStore();
    const congIds = new Set(Object.keys(congregationStore.congregations));
    const additionalMediaPath = await getAdditionalMediaPath();

    congIds.forEach((congId) => {
      void cleanDateFolders(join(additionalMediaPath, congId));
    });
  } catch (error) {
    ok = false;
    errorCatcher(error, {
      contexts: {
        fn: { name: 'cleanCache (additional media)' },
      },
    });
  }

  // Converted copies of watched-folder files, by the date they're for. This
  // computer's own, so they go once past even when the watched folder's
  // past dates are kept.
  try {
    void cleanDateFolders(await getConvertedMediaPath());
  } catch (error) {
    ok = false;
    errorCatcher(error, {
      contexts: { fn: { name: 'cleanCache (converted media)' } },
    });
  }

  try {
    const settings = useCurrentStateStore().currentSettings;

    if (settings?.enableMediaAutoExport && settings?.mediaAutoExportFolder) {
      void cleanDateFolders(settings.mediaAutoExportFolder);
    }

    // Deleting from a shared folder also deletes for everyone who syncs it,
    // so users can opt out and keep past folders.
    if (
      settings?.enableFolderWatcher &&
      settings?.folderToWatch &&
      settings?.deletePastWatchedFolders
    ) {
      void cleanDateFolders(settings.folderToWatch, getDatedFolderDate);
    }
  } catch (error) {
    ok = false;
    errorCatcher(error, {
      contexts: {
        fn: { name: 'cleanCache (watched/export folders)' },
      },
    });
  }

  return ok;
};

let startupTempPathCleaned = false;

export const cleanTempPathOnStartup = async () => {
  if (startupTempPathCleaned) return;
  startupTempPathCleaned = true;

  try {
    const tempPath = await getTempPath();
    if (!(await pathExists(tempPath))) return;

    const tempItems = await readdir(tempPath);
    await Promise.allSettled(
      tempItems.map((item) => remove(join(tempPath, item.name))),
    );

    log('[Temp] Cleared startup temp files', 'cleanup', 'log', {
      itemsDeleted: tempItems.length,
      tempPath,
    });
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          name: 'cleanTempPathOnStartup',
        },
      },
    });
  }
};
