import { beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick, reactive } from 'vue';

const errorCatcherMock = vi.fn();
const readdirMock = vi.fn();
const removeMock = vi.fn();
const pathExistsMock = vi.fn(async () => true);
const closeSqliteConnectionsMock = vi.fn(async () => undefined);
const getAdditionalMediaPathMock = vi.fn(async () => '/additional-media');

const congregationSettingsStore = {
  congregations: {} as Record<string, unknown>,
};
const currentStateStore = reactive({
  currentSettings: undefined as Record<string, unknown> | undefined,
  currentSongbook: { pub: 'sjj' } as { pub?: string },
  isFetchingMeetingMedia: false,
});

vi.mock('src/helpers/date', () => ({
  updateLookupPeriod: vi.fn(),
}));

vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: (...args: unknown[]) => errorCatcherMock(...args),
}));

vi.mock('src/helpers/usage', () => ({
  getLastUsedDate: vi.fn(async () => undefined),
  LAST_USED_FILENAME: '.last-used',
}));

vi.mock('src/shared/vanilla', () => ({
  log: vi.fn(),
}));

vi.mock('src/utils/fs', () => ({
  congPreferencesPath: vi.fn(async () => '/cong-preferences'),
  getAdditionalMediaPath: getAdditionalMediaPathMock,
  getConvertedMediaPath: vi.fn(async () => '/converted-media'),
  getParentDirectory: vi.fn(),
  getPublicationDirectory: vi.fn(),
  getPublicationsPath: vi.fn(async () => '/publications'),
  getTempPath: vi.fn(async () => '/temp'),
  removeEmptyDirs: vi.fn(),
}));

vi.mock('src/utils/jw', () => ({
  getPubId: vi.fn(),
}));

vi.mock('stores/congregation-settings', () => ({
  useCongregationSettingsStore: () => congregationSettingsStore,
}));

vi.mock('stores/current-state', () => ({
  useCurrentStateStore: () => currentStateStore,
}));

vi.mock('stores/jw', () => ({
  useJwStore: () => ({ lookupPeriod: {} }),
}));

// src/utils/date is intentionally left unmocked: the whole point of these
// tests is to exercise the real dateFromString/getSpecificWeekday/isInPast
// logic against the folder-name shapes the app actually creates on disk.

const pad = (n: number) => String(n).padStart(2, '0');

/** A date offset far enough from today that it's unambiguously in the
 * past/future regardless of which weekday the test happens to run on. */
const offsetDate = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
};

const toYYYYMMDD = (d: Date) =>
  `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;

const toDashed = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const pastYYYYMMDD = toYYYYMMDD(offsetDate(-14));
const pastDashed = toDashed(offsetDate(-14));
const futureYYYYMMDD = toYYYYMMDD(offsetDate(14));
const futureDashed = toDashed(offsetDate(14));

describe('cleanCache', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.resetModules();

    congregationSettingsStore.congregations = { congA: {} };
    currentStateStore.currentSettings = {
      deletePastWatchedFolders: true,
      enableFolderWatcher: true,
      enableMediaAutoExport: true,
      folderToWatch: '/watch',
      mediaAutoExportFolder: '/export',
    };

    pathExistsMock.mockResolvedValue(true);
    removeMock.mockResolvedValue(undefined);
    getAdditionalMediaPathMock.mockResolvedValue('/additional-media');

    const dir = (name: string, isDirectory = true) => ({
      isDirectory,
      isFile: !isDirectory,
      name,
    });

    readdirMock.mockImplementation(async (root: string) => {
      switch (root) {
        // Additional Media dated folders use YYYYMMDD (no dashes)
        case '/additional-media/congA':
          return [dir(pastYYYYMMDD), dir(futureYYYYMMDD)];
        case '/converted-media':
          return [dir(pastDashed), dir(futureDashed)];
        case '/export':
          return [dir(pastDashed), dir(`${pastDashed} Notes`)];
        // folderToWatch and mediaAutoExportFolder dated folders use
        // YYYY-MM-DD (with dashes) - see ensureWatchedMeetingDayFolders
        // and getDestinationFolder. folderToWatch's can have the weekday
        // (or anything else) after the date.
        case '/watch':
          return [
            dir(pastDashed),
            dir(`${pastDashed} Sunday`),
            dir(`${futureDashed} Sunday`),
            dir('Additional Media'),
            dir('readme.txt', false),
          ];
        default:
          return [];
      }
    });

    vi.stubGlobal('electronApi', {
      fs: {
        pathExists: pathExistsMock,
        remove: removeMock,
      },
      join: (...parts: string[]) => parts.join('/'),
      normalize: (p: string) => p,
      readdir: readdirMock,
    });
  });

  // cleanDateFolders() runs fire-and-forget inside cleanCache(), so give its
  // internal promise chain (readdir -> filter -> Promise.allSettled(remove))
  // a tick to settle before asserting.
  const flush = () =>
    new Promise((resolve) => {
      setTimeout(resolve, 0);
    });

  it('deletes past-dated Additional Media folders (YYYYMMDD) but keeps future ones', async () => {
    const { cleanCache } = await import('../cleanup');
    await cleanCache();
    await flush();
    expect(removeMock).toHaveBeenCalledWith(
      `/additional-media/congA/${pastYYYYMMDD}`,
    );
    expect(removeMock).not.toHaveBeenCalledWith(
      `/additional-media/congA/${futureYYYYMMDD}`,
    );
  });

  it('deletes past-dated folderToWatch folders (YYYY-MM-DD)', async () => {
    const { cleanCache } = await import('../cleanup');
    await cleanCache();
    await flush();
    expect(removeMock).toHaveBeenCalledWith(`/watch/${pastDashed}`);
  });

  it('deletes past folderToWatch folders named with their weekday, but keeps future ones', async () => {
    const { cleanCache } = await import('../cleanup');
    await cleanCache();
    await flush();
    expect(removeMock).toHaveBeenCalledWith(`/watch/${pastDashed} Sunday`);
    expect(removeMock).not.toHaveBeenCalledWith(
      `/watch/${futureDashed} Sunday`,
    );
  });

  it('keeps folders with more than a date in their name in the export folder', async () => {
    const { cleanCache } = await import('../cleanup');
    await cleanCache();
    await flush();
    expect(removeMock).not.toHaveBeenCalledWith(`/export/${pastDashed} Notes`);
  });

  it('keeps past-dated folderToWatch folders when their deletion is turned off', async () => {
    if (currentStateStore.currentSettings) {
      currentStateStore.currentSettings.deletePastWatchedFolders = false;
    }
    const { cleanCache } = await import('../cleanup');
    await cleanCache();
    await flush();
    expect(removeMock).not.toHaveBeenCalledWith(`/watch/${pastDashed}`);
    expect(removeMock).not.toHaveBeenCalledWith(`/watch/${pastDashed} Sunday`);
    // Only the watched folder is affected.
    expect(removeMock).toHaveBeenCalledWith(`/export/${pastDashed}`);
  });

  // Copies of watched files converted to play on this computer.
  it('deletes past-dated Converted Media folders, even when past watched folders are kept', async () => {
    if (currentStateStore.currentSettings) {
      currentStateStore.currentSettings.deletePastWatchedFolders = false;
    }
    const { cleanCache } = await import('../cleanup');
    await cleanCache();
    await flush();
    expect(removeMock).toHaveBeenCalledWith(`/converted-media/${pastDashed}`);
    expect(removeMock).not.toHaveBeenCalledWith(
      `/converted-media/${futureDashed}`,
    );
  });

  it('deletes past-dated mediaAutoExportFolder folders (YYYY-MM-DD)', async () => {
    const { cleanCache } = await import('../cleanup');
    await cleanCache();
    await flush();
    expect(removeMock).toHaveBeenCalledWith(`/export/${pastDashed}`);
  });

  it('skips non-date sibling entries in a watched folder without reporting errors', async () => {
    const { cleanCache } = await import('../cleanup');
    await cleanCache();
    await flush();
    expect(removeMock).not.toHaveBeenCalledWith('/watch/Additional Media');
    expect(removeMock).not.toHaveBeenCalledWith('/watch/readme.txt');
    expect(errorCatcherMock).not.toHaveBeenCalled();
  });

  it('still cleans folderToWatch/mediaAutoExportFolder when Additional Media path resolution fails', async () => {
    getAdditionalMediaPathMock.mockRejectedValue(new Error('IPC not ready'));
    const { cleanCache } = await import('../cleanup');

    await expect(cleanCache()).resolves.toBe(false);
    await flush();

    expect(removeMock).toHaveBeenCalledWith(`/watch/${pastDashed}`);
    expect(removeMock).toHaveBeenCalledWith(`/export/${pastDashed}`);
    expect(errorCatcherMock).toHaveBeenCalledWith(
      expect.any(Error),
      expect.objectContaining({
        contexts: expect.objectContaining({
          fn: expect.objectContaining({
            name: 'cleanCache (additional media)',
          }),
        }),
      }),
    );
  });
});

describe('analyzeCacheFiles', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.resetModules();

    congregationSettingsStore.congregations = { congA: { lang: 'E' } };
    currentStateStore.currentSettings = {};
    currentStateStore.currentSongbook = { pub: 'sjj' };

    pathExistsMock.mockResolvedValue(true);
    readdirMock.mockResolvedValue([]);

    vi.stubGlobal('electronApi', {
      fs: { pathExists: pathExistsMock, remove: removeMock },
      join: (...parts: string[]) => parts.join('/'),
      normalize: (p: string) => p,
      readdir: readdirMock,
    });
  });

  it("keeps the Congregation Bible Study books between the weeks they're studied", async () => {
    const fs = await import('src/utils/fs');
    vi.mocked(fs.getPublicationDirectory).mockImplementation(
      async ({ issue, langwritten, pub }) =>
        `/publications/${pub}_${langwritten}_${issue ?? ''}`,
    );
    const { analyzeCacheFiles } = await import('../cleanup');

    const analysis = await analyzeCacheFiles();

    expect([...(analysis?.frequentlyUsedDirectories ?? [])]).toEqual(
      expect.arrayContaining([
        '/publications/gwt_E_0',
        '/publications/wcg_E_0',
      ]),
    );
  });

  it('keeps magazine issues from the last 12 months, and lets older ones be cleared', async () => {
    const issueTag = (monthsAgo: number, day = '00') => {
      const d = new Date();
      d.setDate(1);
      d.setMonth(d.getMonth() - monthsAgo);
      return `${d.getFullYear()}${pad(d.getMonth() + 1)}${day}`;
    };
    const kept = [
      `w_E_${issueTag(-2)}`, // downloaded ahead of its meetings
      `w_E_${issueTag(2)}`, // this month's Watchtower study
      `g_E_${issueTag(11)}`,
      `wp_E_${issueTag(12, '01')}`,
    ];
    const cleared = [
      `w_E_${issueTag(13)}`,
      'w_E_20061015', // an old issue a workbook cited once
      'g_E_20220700',
      `w_F_${issueTag(2)}`, // a language no congregation uses
    ];
    readdirMock.mockImplementation(async (root: string) =>
      root === '/publications'
        ? [...kept, ...cleared].flatMap((name) => [
            { isDirectory: true, isFile: false, name },
            {
              isDirectory: false,
              isFile: true,
              name: 'pub.db',
              parentPath: `/publications/${name}`,
              size: 1000,
            },
          ])
        : [],
    );
    const fs = await import('src/utils/fs');
    vi.mocked(fs.getPublicationDirectory).mockImplementation(
      async ({ issue, langwritten, pub }) =>
        `/publications/${pub}_${langwritten}_${issue ?? ''}`,
    );
    const jw = await import('src/utils/jw');
    vi.mocked(jw.getPubId).mockImplementation(
      ({ langwritten, pub }) => `${pub}_${langwritten}`,
    );
    const { analyzeCacheFiles } = await import('../cleanup');

    const analysis = await analyzeCacheFiles();

    expect(
      new Set(Object.keys(analysis?.unusedParentDirectories ?? {})),
    ).toEqual(new Set(cleared.map((name) => `/publications/${name}`)));
  });
});

describe('deleteCacheFiles', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.resetModules();

    congregationSettingsStore.congregations = { congA: {} };
    currentStateStore.currentSettings = {};
    currentStateStore.currentSongbook = { pub: 'sjj' };
    currentStateStore.isFetchingMeetingMedia = false;

    pathExistsMock.mockResolvedValue(true);
    removeMock.mockResolvedValue(undefined);
    getAdditionalMediaPathMock.mockResolvedValue('/additional-media');
    readdirMock.mockReset();
    readdirMock.mockResolvedValue([]);

    vi.stubGlobal('electronApi', {
      closeSqliteConnections: closeSqliteConnectionsMock,
      fs: {
        pathExists: pathExistsMock,
        remove: removeMock,
      },
      join: (...parts: string[]) => parts.join('/'),
      normalize: (p: string) => p,
      readdir: readdirMock,
    });
  });

  it('closes sqlite connections before deleting cache files', async () => {
    const { deleteCacheFiles } = await import('../cleanup');

    await deleteCacheFiles('all');

    expect(closeSqliteConnectionsMock).toHaveBeenCalledOnce();
  });

  // Lets everything that isn't waiting for something else finish.
  const settle = () =>
    new Promise<void>((resolve) => {
      setTimeout(resolve, 20);
    });

  // MMM-V2-3JJ: the cache was cleared while a meeting's media was being
  // fetched, so the fetch no longer found the database it had just extracted.
  it.each(['all', 'smart'] as const)(
    "waits for the meetings' media to be fetched before it deletes (%s)",
    async (type) => {
      const { deleteCacheFiles } = await import('../cleanup');
      currentStateStore.isFetchingMeetingMedia = true;

      const clear = deleteCacheFiles(type);
      await settle();
      expect(readdirMock).not.toHaveBeenCalled();
      expect(closeSqliteConnectionsMock).not.toHaveBeenCalled();

      currentStateStore.isFetchingMeetingMedia = false;
      await expect(clear).resolves.toMatchObject({ mode: type });
      expect(closeSqliteConnectionsMock).toHaveBeenCalledOnce();
    },
  );

  it('lists the cache again when a fetch ran while it was being listed', async () => {
    const { deleteCacheFiles } = await import('../cleanup');
    await deleteCacheFiles('smart');
    const readsPerListing = readdirMock.mock.calls.length;
    expect(readsPerListing).toBeGreaterThan(0);
    readdirMock.mockClear();
    closeSqliteConnectionsMock.mockClear();

    readdirMock.mockImplementationOnce(async () => {
      currentStateStore.isFetchingMeetingMedia = true;
      return [];
    });
    const clear = deleteCacheFiles('smart');
    await settle();
    expect(closeSqliteConnectionsMock).not.toHaveBeenCalled();

    currentStateStore.isFetchingMeetingMedia = false;
    await clear;
    expect(readdirMock).toHaveBeenCalledTimes(readsPerListing * 2);
    expect(closeSqliteConnectionsMock).toHaveBeenCalledOnce();
  });

  it('makes a fetch wait while it deletes, also when the deletion fails', async () => {
    const { deleteCacheFiles } = await import('../cleanup');
    const { isClearingCache, waitForCacheClear } =
      await import('../cache-clear-lock');
    const error = new Error('worker gone');
    let failDeletion = () => {
      /* empty */
    };
    closeSqliteConnectionsMock.mockImplementationOnce(
      () =>
        new Promise((_resolve, reject) => {
          failDeletion = () => reject(error);
        }),
    );

    const failure = deleteCacheFiles('all').catch((e: unknown) => e);
    await settle();
    expect(isClearingCache()).toBe(true);
    const fetchStarted = vi.fn();
    const fetch = waitForCacheClear().then(fetchStarted);
    await settle();
    expect(fetchStarted).not.toHaveBeenCalled();

    failDeletion();
    expect(await failure).toBe(error);
    await fetch;
    expect(isClearingCache()).toBe(false);
  });

  it('deletes nothing when cancelled while it waits for a fetch', async () => {
    const { deleteCacheFiles } = await import('../cleanup');
    const controller = new AbortController();
    currentStateStore.isFetchingMeetingMedia = true;

    const clear = deleteCacheFiles('all', controller.signal);
    controller.abort();
    await expect(clear).rejects.toBe(controller.signal.reason);

    currentStateStore.isFetchingMeetingMedia = false;
    await nextTick();
    await settle();
    expect(closeSqliteConnectionsMock).not.toHaveBeenCalled();
    expect(errorCatcherMock).not.toHaveBeenCalled();
  });

  it('deletes nothing when cancelled while the cache is being listed', async () => {
    const { deleteCacheFiles } = await import('../cleanup');
    const controller = new AbortController();
    readdirMock.mockImplementationOnce(async () => {
      controller.abort();
      return [];
    });

    await expect(
      deleteCacheFiles('all', controller.signal),
    ).rejects.toMatchObject({ name: 'AbortError' });
    expect(closeSqliteConnectionsMock).not.toHaveBeenCalled();
  });
});
