import type { MediaItem, MultimediaItem } from 'src/types';

import { fetchRaw } from 'src/utils/api';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  onTestFinished,
  vi,
} from 'vitest';

const errorCatcherMock = vi.fn();
const createTemporaryNotificationMock = vi.fn();
const logMock = vi.fn();
const updateLookupPeriodMock = vi.fn();
const extractNestedZipEntryMock = vi.fn();
const getZipEntriesMock = vi.fn();
const closeSqliteConnectionMock = vi.fn(async () => undefined);
const closeSqliteConnectionsMock = vi.fn(async () => undefined);
const isSqliteDbCorruptMock = vi.fn<(dbPath: string) => Promise<boolean>>(
  async () => false,
);
const unzipMock = vi.fn();
const statMock = vi.fn();
const removeMock = vi.fn();
const copyMock = vi.fn();
const readFileMock = vi.fn();
const readdirMock = vi.fn();
const pathExistsMock = vi.fn();
const joinMock = vi.fn((...parts: string[]) => parts.join('/'));
const basenameMock = vi.fn(
  (value: string) => value.split(/[\\/]/).pop() ?? value,
);
const ensureDirMock = vi.fn();
const formatDateMock = vi.fn();
const getTempPathMock = vi.fn(async () => '/tmp');
const isUsablePathMock = vi.fn(async () => true);
const invalidateCustomCachePathMock = vi.fn();
const ENGLISH_WEEKDAYS =
  'Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday';
// The app language's weekday names, as the "days-long" string has them
const weekdayNames = { value: ENGLISH_WEEKDAYS };
const currentStateStore = {
  currentCongregation: '',
  currentLangObject: undefined as undefined | { isSignLanguage?: boolean },
  currentSettings: {} as Record<string, unknown>,
  extractedFiles: {} as Record<string, string | undefined>,
  getMeetingType: vi.fn(),
};
interface MepsLanguageMock {
  LanguageId: number;
  PrimaryIetfCode?: string;
  Symbol: string;
}
const jwStore = {
  jwMepsLanguages: { list: [] } as {
    list: MepsLanguageMock[];
    updated?: Date;
  },
  lookupPeriod: {},
  urlVariables: {},
};

const { applyPendingMovesMock, removeUnusedMovedFoldersMock } = vi.hoisted(
  () => ({
    applyPendingMovesMock: vi.fn(async () => undefined),
    removeUnusedMovedFoldersMock: vi.fn(async () => undefined),
  }),
);
vi.mock('../meeting-folders', () => ({
  applyPendingMeetingFolderMoves: applyPendingMovesMock,
  removeUnusedMovedMeetingFolders: removeUnusedMovedFoldersMock,
}));
vi.mock('boot/globals', () => ({
  queues: {},
}));

vi.mock('boot/i18n', () => ({
  i18n: {
    global: {
      t: vi.fn((key: string) =>
        key === 'days-long' ? weekdayNames.value : key,
      ),
    },
  },
}));

vi.mock('src/constants/jw', () => ({
  FEB_2023: '',
  FOOTNOTE_TARGET_PARAGRAPH: 0,
  LAST_SONG_ORDINAL: 0,
  LONG_MEDIA_DURATION: 0,
  MAX_SONGS: 0,
}));

vi.mock('src/constants/media', () => ({
  JPG_EXTENSIONS: ['jpg'],
}));

vi.mock('src/constants/mepslangs', () => ({
  default: {},
}));

vi.mock('src/helpers/date', () => ({
  isCoWeek: vi.fn(),
  isMwMeetingDay: vi.fn(),
  isReplacedByMemorial: vi.fn(),
  isWeMeetingDay: vi.fn(),
  updateLookupPeriod: updateLookupPeriodMock,
}));

vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: errorCatcherMock,
}));

vi.mock('src/helpers/export-media', () => ({
  exportAllDays: vi.fn(),
}));

vi.mock('src/helpers/fs', () => ({
  getRendererPlatform: vi.fn(() => 'win32'),
  getSubtitlesUrl: vi.fn(),
  getThumbnailUrl: vi.fn(),
  registerMediaProviders: vi.fn(),
}));

vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: createTemporaryNotificationMock,
}));

vi.mock('src/helpers/usage', () => ({
  LAST_USED_FILENAME: '.last-used',
  updateLastUsedDate: vi.fn(),
}));

vi.mock('src/shared/vanilla', () => ({
  log: logMock,
  sanitizeFilename: vi.fn((value: string) => value),
  uuid: vi.fn(() => 'uuid'),
}));

vi.mock('src/utils/api', () => ({
  clearFetchCache: vi.fn(),
  fetchMediaItems: vi.fn(),
  fetchPubMediaLinks: vi.fn(),
  fetchRaw: vi.fn(),
}));

vi.mock('src/utils/converters', () => ({
  convertImageIfNeeded: vi.fn(),
}));

vi.mock('src/utils/date', () => ({
  dateFromString: vi.fn(),
  datesAreSame: vi.fn(),
  formatDate: formatDateMock,
  getDateDiff: vi.fn(),
  getSpecificWeekday: vi.fn(),
  isInPast: vi.fn(),
  subtractFromDate: vi.fn(),
}));

vi.mock('src/utils/fs', () => ({
  findFile: vi.fn(),
  getPublicationDirectory: vi.fn(),
  getTempPath: getTempPathMock,
  invalidateCustomCachePath: invalidateCustomCachePathMock,
  trimFilepathAsNeeded: vi.fn(),
}));

vi.mock('src/utils/general', () => ({
  sanitizeId: vi.fn(),
}));

vi.mock('src/utils/jw', () => ({
  findBestResolution: vi.fn(),
  getPubId: vi.fn(),
  isMediaLink: vi.fn(),
}));

vi.mock('src/utils/media', () => ({
  getMetadataFromMediaPath: vi.fn(),
  isAudio: vi.fn(),
  isImage: vi.fn(),
  isJwPlaylist: vi.fn(),
  isJwpub: vi.fn(() => true),
  isLikelyFile: vi.fn(),
  isSong: vi.fn(),
  isVideo: vi.fn(),
}));

vi.mock('src/utils/sqlite', () => ({
  addFullFilePathToMultimediaItem: vi.fn(),
  findDb: vi.fn(async () => undefined),
  getDocumentExtractItems: vi.fn(),
  getDocumentMultimediaItems: vi.fn(),
  getMediaVideoMarkers: vi.fn(),
  getMepsLanguagesByMediaItem: vi.fn(),
  getPublicationInfoFromDb: vi.fn(),
  registerSqliteProviders: vi.fn(),
  tableExists: vi.fn(),
}));

vi.mock('src/utils/time', () => ({
  timeToSeconds: vi.fn(),
}));

vi.mock('stores/current-state', () => ({
  useCurrentStateStore: () => currentStateStore,
}));

vi.mock('stores/jw', () => ({
  replaceMissingMediaByPubMediaId: vi.fn(),
  shouldUpdateList: vi.fn(),
  useJwStore: () => jwStore,
}));

vi.mock('../media-sections', () => ({
  createMeetingSections: vi.fn(),
}));

describe('jw-media helpers', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    currentStateStore.currentCongregation = '';
    currentStateStore.currentLangObject = undefined;
    currentStateStore.currentSettings = {};
    currentStateStore.extractedFiles = {};
    currentStateStore.getMeetingType.mockReturnValue(null);
    jwStore.lookupPeriod = {};
    jwStore.jwMepsLanguages = { list: [] };
    weekdayNames.value = ENGLISH_WEEKDAYS;

    extractNestedZipEntryMock.mockResolvedValue({ path: '/tmp/db.db' });
    getZipEntriesMock.mockResolvedValue({});
    unzipMock.mockResolvedValue([]);
    statMock.mockRejectedValue(
      Object.assign(new Error('missing'), { code: 'ENOENT' }),
    );
    removeMock.mockResolvedValue(undefined);
    readdirMock.mockResolvedValue(['contents']);

    vi.stubGlobal('electronApi', {
      basename: basenameMock,
      changeExt: vi.fn(),
      closeSqliteConnection: closeSqliteConnectionMock,
      closeSqliteConnections: closeSqliteConnectionsMock,
      dirname: vi.fn(),
      downloadFile: vi.fn(),
      executeQuery: vi.fn(),
      extname: vi.fn(() => '.jpg'),
      extractNestedZipEntry: extractNestedZipEntryMock,
      fileUrlToPath: vi.fn(),
      fs: {
        copy: copyMock,
        ensureDir: ensureDirMock,
        pathExists: pathExistsMock,
        readdir: readdirMock,
        readFile: readFileMock,
        remove: removeMock,
        rename: vi.fn(),
        stat: statMock,
      },
      getZipEntries: getZipEntriesMock,
      inspectPath: vi.fn(async () => ({ usable: true })),
      isSqliteDbCorrupt: isSqliteDbCorruptMock,
      isUsablePath: isUsablePathMock,
      join: joinMock,
      pathToFileURL: vi.fn(),
      readdir: readdirMock,
      setElectronUrlVariables: vi.fn(),
      unzip: unzipMock,
    });
  });

  describe('paragraph number detection', () => {
    it('uses only a reference-shaped caption fragment', async () => {
      const { getParagraphNumbers } = await import('../jw-media');

      expect(
        getParagraphNumbers(
          '',
          'Picture A: Part of an ancient Egyptian list of slaves that features more than 40 Semitic names, indicating the presence of Israelite slaves in Egypt',
        ),
      ).toBe('');
      expect(getParagraphNumbers(1, 'See paragraph 2')).toBe(2);
      expect(getParagraphNumbers(11, 'See paragraphs 11-12')).toBe('11-12');
      expect(getParagraphNumbers('', '¶ 7')).toBe(7);
    });

    it('retains the paragraph label for captions without a reference', async () => {
      const { getParagraphNumbers } = await import('../jw-media');

      expect(getParagraphNumbers(4, '')).toBe(4);
      expect(getParagraphNumbers(4, 'A list containing 40 names')).toBe('');
      expect(getParagraphNumbers(4, 'John 4:6-9')).toBe('');
      expect(
        getParagraphNumbers(4, 'Choose what is valuable (Compare page 46.)'),
      ).toBe('');
    });
  });

  it('closes sqlite connections before removing files when force-unzipping', async () => {
    const { unzipJwpub } = await import('../jw-media');

    await expect(
      unzipJwpub('/tmp/publication.jwpub', '/tmp/out', true),
    ).rejects.toThrow('JWPUB does not contain contents entry');

    expect(closeSqliteConnectionsMock).toHaveBeenCalled();

    const sqliteCallOrder =
      closeSqliteConnectionsMock.mock.invocationCallOrder[0];
    const removeCallOrder = removeMock.mock.invocationCallOrder[0];

    expect(sqliteCallOrder).toBeDefined();
    expect(removeCallOrder).toBeDefined();
    expect(sqliteCallOrder ?? 0).toBeLessThan(removeCallOrder ?? 0);
  });

  // MMM-V2-3K9: a closeSqliteConnections() failure used to sit inside the
  // try whose catch treats the extraction as corrupt and deletes the jwpub.
  it('does not delete the jwpub when closing sqlite connections fails before re-extracting the db', async () => {
    const { findDb } = await import('src/utils/sqlite');
    vi.mocked(findDb)
      .mockResolvedValueOnce(undefined)
      .mockResolvedValueOnce('/tmp/out/pub.db');
    getZipEntriesMock
      .mockResolvedValueOnce({ contents: 100 })
      .mockResolvedValueOnce({ 'pub.db': 50 });
    statMock.mockImplementation(async (path: string) => {
      if (path === '/tmp/out/contents') return { size: 100 };
      throw Object.assign(new Error('missing'), { code: 'ENOENT' });
    });
    closeSqliteConnectionsMock.mockRejectedValueOnce(
      new Error('Timed out waiting for SQLite worker after 8000ms'),
    );
    const { unzipJwpub } = await import('../jw-media');

    await expect(
      unzipJwpub('/tmp/publication.jwpub', '/tmp/out'),
    ).resolves.toBe('/tmp/out');

    expect(unzipMock).toHaveBeenCalledWith('/tmp/out/contents', '/tmp/out');
    expect(removeMock).not.toHaveBeenCalledWith('/tmp/publication.jwpub');
    expect(errorCatcherMock).toHaveBeenCalledWith(
      expect.any(Error),
      expect.objectContaining({
        contexts: expect.objectContaining({
          fn: expect.objectContaining({
            name: 'jwpubExtractor closeSqliteConnections',
          }),
        }),
      }),
    );
  });

  // MMM-V2-3QW: a damaged S-34 used to take the good one's place, leaving none.
  describe('replacing an unpacked jwpub', () => {
    const staged = '/tmp/import/S-34.jwpub';
    const damaged = new Error(
      "Error invoking remote method 'unzip': Error: invalid local file header signature: 0x0",
    );

    const mockUnpacking = async () => {
      vi.mocked(globalThis.electronApi.dirname).mockImplementation((path) =>
        path.slice(0, path.lastIndexOf('/')),
      );
      // The database is there once the folder's contents were unpacked.
      const { findDb } = await import('src/utils/sqlite');
      vi.mocked(findDb).mockImplementation(async (folder) =>
        unzipMock.mock.calls.some(([path]) => path === `${folder}/contents`)
          ? `${folder}/pub.db`
          : undefined,
      );
      getZipEntriesMock.mockImplementation(async (path: string) =>
        path === staged ? { contents: 100 } : { 'pub.db': 50 },
      );
      statMock.mockRejectedValue(
        Object.assign(new Error('missing'), { code: 'ENOENT' }),
      );
    };

    afterEach(async () => {
      const { findDb } = await import('src/utils/sqlite');
      vi.mocked(findDb).mockImplementation(async () => undefined);
      getZipEntriesMock.mockReset();
      unzipMock.mockReset();
    });

    it('leaves the current one alone when the new one is damaged', async () => {
      await mockUnpacking();
      unzipMock.mockImplementation(async (path: string) => {
        if (path.endsWith('/contents')) throw damaged;
      });
      const { replaceUnzippedJwpub } = await import('../jw-media');

      await expect(replaceUnzippedJwpub(staged, '/pubs/S-34')).rejects.toBe(
        damaged,
      );

      expect(removeMock).not.toHaveBeenCalledWith('/pubs/S-34');
      expect(removeMock).toHaveBeenLastCalledWith('/tmp/import');
    });

    it('replaces it once the new one could be unpacked', async () => {
      await mockUnpacking();
      unzipMock.mockResolvedValue([]);
      const { replaceUnzippedJwpub } = await import('../jw-media');

      await replaceUnzippedJwpub(staged, '/pubs/S-34');

      const lastTrial = unzipMock.mock.calls.findLastIndex(
        ([, output]) => output === '/tmp/import/trial',
      );
      const removed = removeMock.mock.calls.findIndex(
        ([path]) => path === '/pubs/S-34',
      );
      expect(removed).toBeGreaterThan(-1);
      expect(removeMock.mock.invocationCallOrder[removed]).toBeGreaterThan(
        unzipMock.mock.invocationCallOrder[lastTrial] ?? Infinity,
      );
      expect(unzipMock).toHaveBeenLastCalledWith(
        '/pubs/S-34/contents',
        '/pubs/S-34',
      );
      expect(removeMock).toHaveBeenLastCalledWith('/tmp/import');
    });
  });

  // What each failure while extracting a jwpub leaves behind: a corrupt
  // jwpub (or its contents) is deleted so it's downloaded again, while a
  // file that's merely unreachable right now (a cloud placeholder, a
  // permission problem) is kept.
  describe('jwpub extraction failures', () => {
    const jwpubPath = '/tmp/publication.jwpub';
    const contentsPath = '/tmp/out/contents';
    const dbPath = '/tmp/out/pub.db';
    const permissionError = () =>
      Object.assign(new Error('operation not permitted'), { code: 'EPERM' });
    const cloudError = () =>
      Object.assign(new Error('connection timed out'), { code: 'ETIMEDOUT' });

    // What the extracted folder holds besides contents: its files with their
    // sizes, and its subfolders.
    const mockFolder = (
      files: Record<string, number>,
      subfolders: string[] = [],
    ) => {
      const item = (name: string, isFile: boolean, size?: number) => ({
        isDirectory: !isFile,
        isFile,
        name,
        parentPath: '/tmp/out',
        ...(size !== undefined && { size }),
      });
      readdirMock.mockResolvedValue([
        item('contents', true, 100),
        ...Object.entries(files).map(([name, size]) => item(name, true, size)),
        ...subfolders.map((name) => item(name, false)),
      ]);
    };

    // A jwpub whose contents entry is 100 bytes and holds a 50-byte pub.db,
    // extracted into a folder that has every file of its contents (unless
    // `folder` says what it has instead).
    const mockJwpub = ({
      contentsSize,
      dbEntries = { 'pub.db': 50 },
      dbSize,
      folder = dbEntries,
    }: {
      contentsSize?: number;
      dbEntries?: Record<string, number>;
      dbSize?: number;
      folder?: Record<string, number>;
    } = {}) => {
      getZipEntriesMock.mockImplementation(async (path: string) =>
        path === jwpubPath ? { contents: 100 } : dbEntries,
      );
      statMock.mockImplementation(async (path: string) => {
        if (path === contentsPath && contentsSize !== undefined) {
          return { size: contentsSize };
        }
        if (path === dbPath && dbSize !== undefined) return { size: dbSize };
        throw Object.assign(new Error('missing'), { code: 'ENOENT' });
      });
      mockFolder(folder);
    };

    const mockDbFound = async (...results: (string | undefined)[]) => {
      const { findDb } = await import('src/utils/sqlite');
      const mocked = vi.mocked(findDb);
      results.forEach((result) => mocked.mockResolvedValueOnce(result));
    };

    const unzipJwpub = async () => {
      const jwMedia = await import('../jw-media');
      return jwMedia.unzipJwpub(jwpubPath, '/tmp/out');
    };

    const errorCatcherNames = () =>
      errorCatcherMock.mock.calls.map(
        ([, options]) =>
          (options as undefined | { contexts?: { fn?: { name?: string } } })
            ?.contexts?.fn?.name,
      );

    describe('reading the jwpub', () => {
      it('deletes a jwpub whose entries cannot be read', async () => {
        const error = new Error('invalid zip');
        getZipEntriesMock.mockRejectedValue(error);

        await expect(unzipJwpub()).rejects.toBe(error);

        expect(logMock).toHaveBeenCalledWith(
          `[jwpubExtractor] Error reading JWPUB entries for ${jwpubPath}:`,
          'mediaPlayback',
          'error',
          error,
        );
        expect(removeMock).toHaveBeenCalledWith(jwpubPath);
        expect(invalidateCustomCachePathMock).not.toHaveBeenCalled();
      });

      it('keeps a jwpub it is not allowed to read, and stops using the custom cache folder', async () => {
        const error = permissionError();
        getZipEntriesMock.mockRejectedValue(error);

        await expect(unzipJwpub()).rejects.toBe(error);

        expect(invalidateCustomCachePathMock).toHaveBeenCalledWith(error);
        expect(removeMock).not.toHaveBeenCalledWith(jwpubPath);
      });

      it('keeps a jwpub cloud storage could not deliver, and tells the user', async () => {
        const cloudJwpub = '/Users/me/OneDrive/publication.jwpub';
        getZipEntriesMock.mockRejectedValue(cloudError());
        const { unzipJwpub: unzip } = await import('../jw-media');

        await expect(unzip(cloudJwpub, '/tmp/out')).rejects.toThrow(
          'connection timed out',
        );

        expect(removeMock).not.toHaveBeenCalledWith(cloudJwpub);
        expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
          expect.objectContaining({ group: 'cloudJwpubUnavailable' }),
        );
      });
    });

    // MMM-V2-3ND: a damaged contents file of the right size used to pass the
    // size check and fail every read of its entries.
    describe('reading the extracted contents', () => {
      const eocdError = () =>
        new Error(
          'End of central directory record signature not found. Either not a zip file, or file is truncated.',
        );

      const mockContentsEntries = (
        ...results: (Error | Record<string, number>)[]
      ) => {
        let call = 0;
        getZipEntriesMock.mockImplementation(async (path: string) => {
          if (path === jwpubPath) return { contents: 100 };
          const result = results[Math.min(call++, results.length - 1)];
          if (result instanceof Error) throw result;
          return result;
        });
        statMock.mockImplementation(async (path: string) => {
          if (path === contentsPath) return { size: 100 };
          if (path === dbPath) return { size: 50 };
          throw Object.assign(new Error('missing'), { code: 'ENOENT' });
        });
        mockFolder({ 'pub.db': 50 });
      };

      it('re-extracts a contents file that is not a readable zip', async () => {
        mockContentsEntries(eocdError(), { 'pub.db': 50 });
        await mockDbFound(dbPath);

        await expect(unzipJwpub()).resolves.toBe('/tmp/out');

        expect(removeMock).toHaveBeenCalledWith(contentsPath);
        expect(unzipMock).toHaveBeenCalledWith(jwpubPath, '/tmp/out', {
          includes: ['contents'],
        });
        expect(errorCatcherNames()).not.toContain(
          'jwpubExtractor read contents entries',
        );
      });

      it('reports when the re-extracted contents is still unreadable', async () => {
        const error = eocdError();
        mockContentsEntries(error);
        await mockDbFound(dbPath);

        await expect(unzipJwpub()).rejects.toBe(error);

        expect(unzipMock).toHaveBeenCalledTimes(1);
        expect(errorCatcherNames()).toContain(
          'jwpubExtractor read contents entries',
        );
      });

      it('does not re-extract contents cloud storage could not deliver', async () => {
        mockContentsEntries(cloudError());
        await mockDbFound(dbPath);

        await expect(unzipJwpub()).rejects.toThrow('connection timed out');

        expect(removeMock).not.toHaveBeenCalledWith(contentsPath);
        expect(unzipMock).not.toHaveBeenCalled();
      });
    });

    describe('extracting the contents entry', () => {
      it('re-extracts contents of the wrong size', async () => {
        mockJwpub({ contentsSize: 60, dbSize: 50 });
        await mockDbFound(dbPath);

        await expect(unzipJwpub()).resolves.toBe('/tmp/out');

        expect(logMock).toHaveBeenCalledWith(
          `[jwpubExtractor] contents size mismatch: path ${contentsPath}, expected 100, got 60. Re-extracting contents from ${jwpubPath}.`,
          'mediaPlayback',
          'warn',
        );
        expect(unzipMock).toHaveBeenCalledWith(jwpubPath, '/tmp/out', {
          includes: ['contents'],
        });
        expect(unzipMock).toHaveBeenCalledTimes(1);
      });

      it('extracts missing contents without warning about a size mismatch', async () => {
        mockJwpub({ dbSize: 50 });
        await mockDbFound(dbPath);

        await expect(unzipJwpub()).resolves.toBe('/tmp/out');

        expect(unzipMock).toHaveBeenCalledWith(jwpubPath, '/tmp/out', {
          includes: ['contents'],
        });
        expect(logMock).not.toHaveBeenCalledWith(
          expect.stringContaining('contents size mismatch'),
          'mediaPlayback',
          'warn',
        );
      });

      it('deletes a jwpub its contents cannot be extracted from', async () => {
        mockJwpub({ dbSize: 50 });
        const error = new Error('bad zip');
        unzipMock.mockRejectedValueOnce(error);

        await expect(unzipJwpub()).rejects.toBe(error);

        expect(removeMock).toHaveBeenCalledWith(jwpubPath);
        expect(invalidateCustomCachePathMock).not.toHaveBeenCalled();
      });

      it('reports a failure to delete that jwpub, and still fails with the extraction error', async () => {
        mockJwpub({ dbSize: 50 });
        const error = new Error('bad zip');
        const removeError = new Error('busy');
        unzipMock.mockRejectedValueOnce(error);
        removeMock.mockImplementation(async (path: string) => {
          if (path === jwpubPath) throw removeError;
        });

        await expect(unzipJwpub()).rejects.toBe(error);

        expect(errorCatcherMock).toHaveBeenCalledWith(removeError, {
          contexts: {
            fn: {
              args: { jwpubPath, outputPath: '/tmp/out' },
              name: 'jwpubExtractor remove corrupt jwpub',
            },
          },
        });
      });

      it('keeps the jwpub when extracting fails for lack of permission', async () => {
        mockJwpub({ dbSize: 50 });
        const error = permissionError();
        unzipMock.mockRejectedValueOnce(error);

        await expect(unzipJwpub()).rejects.toBe(error);

        expect(removeMock).not.toHaveBeenCalledWith(jwpubPath);
        // Once here, once more by jwpubExtractor itself.
        expect(invalidateCustomCachePathMock).toHaveBeenCalledTimes(2);
        expect(invalidateCustomCachePathMock).toHaveBeenCalledWith(error);
      });

      it('keeps a cloud jwpub its contents could not be extracted from yet, and tells the user', async () => {
        const cloudJwpub = '/Users/me/OneDrive/publication.jwpub';
        getZipEntriesMock.mockResolvedValue({ contents: 100 });
        unzipMock.mockRejectedValueOnce(cloudError());
        const { unzipJwpub: unzip } = await import('../jw-media');

        await expect(unzip(cloudJwpub, '/tmp/out')).rejects.toThrow(
          'connection timed out',
        );

        expect(removeMock).not.toHaveBeenCalledWith(cloudJwpub);
        expect(invalidateCustomCachePathMock).not.toHaveBeenCalled();
        expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
          expect.objectContaining({ group: 'cloudJwpubUnavailable' }),
        );
      });
    });

    describe('extracting the database', () => {
      it('leaves an extracted database of the right size alone', async () => {
        mockJwpub({ contentsSize: 100, dbSize: 50 });
        await mockDbFound(dbPath);

        await expect(unzipJwpub()).resolves.toBe('/tmp/out');

        expect(unzipMock).not.toHaveBeenCalled();
      });

      it("compares against the contents' first database", async () => {
        mockJwpub({
          contentsSize: 100,
          dbEntries: { 'a.txt': 1, 'first.db': 50, 'second.db': 70 },
          dbSize: 50,
        });
        await mockDbFound(dbPath);

        await expect(unzipJwpub()).resolves.toBe('/tmp/out');

        expect(unzipMock).not.toHaveBeenCalled();
      });

      it('re-extracts a database of the wrong size', async () => {
        mockJwpub({ contentsSize: 100, dbSize: 10 });
        await mockDbFound(dbPath, dbPath);

        await expect(unzipJwpub()).resolves.toBe('/tmp/out');

        expect(logMock).toHaveBeenCalledWith(
          `[jwpubExtractor] DB size mismatch: path ${dbPath}, expected 50 (pub.db), got 10. Re-extracting the contents from ${contentsPath}.`,
          'mediaPlayback',
          'warn',
        );
        expect(closeSqliteConnectionsMock).toHaveBeenCalled();
        expect(unzipMock).toHaveBeenCalledWith(contentsPath, '/tmp/out');
      });

      // MMM-V2-3KY: only the database's size decided whether to unzip, so a
      // folder that kept its database but lost its images never got them
      // back.
      describe('when the folder lost files but kept its database', () => {
        const dbEntries = {
          'a_seg_01.svg': 300,
          'a_seg_02.svg': 400,
          'b.jpg': 20,
          'pub.db': 50,
        };

        it('extracts only the missing files again', async () => {
          mockJwpub({
            contentsSize: 100,
            dbEntries,
            dbSize: 50,
            folder: { 'b.jpg': 20, 'pub.db': 50 },
          });
          await mockDbFound(dbPath);

          await expect(unzipJwpub()).resolves.toBe('/tmp/out');

          expect(unzipMock).toHaveBeenCalledTimes(1);
          expect(unzipMock).toHaveBeenCalledWith(contentsPath, '/tmp/out', {
            includes: ['a_seg_01.svg', 'a_seg_02.svg'],
          });
          expect(logMock).toHaveBeenCalledWith(
            `[jwpubExtractor] 2 of the 4 files in ${contentsPath} are missing or incomplete in /tmp/out (a_seg_01.svg, a_seg_02.svg). Extracting them again.`,
            'mediaPlayback',
            'warn',
          );
          expect(closeSqliteConnectionsMock).not.toHaveBeenCalled();
        });

        it('extracts a file cut short again, and leaves a subfolder that is there alone', async () => {
          mockJwpub({
            contentsSize: 100,
            dbEntries: { ...dbEntries, 'img/': 0, 'img/c.jpg': 5 },
            dbSize: 50,
          });
          mockFolder({ ...dbEntries, 'a_seg_02.svg': 10 }, ['img']);
          await mockDbFound(dbPath);

          await expect(unzipJwpub()).resolves.toBe('/tmp/out');

          expect(unzipMock).toHaveBeenCalledWith(contentsPath, '/tmp/out', {
            includes: ['a_seg_02.svg'],
          });
        });

        it('names only the first five missing files', async () => {
          const manyEntries = Object.fromEntries(
            Array.from({ length: 7 }, (_, i) => [`${i + 1}.jpg`, 10]),
          );
          mockJwpub({
            contentsSize: 100,
            dbEntries: { ...manyEntries, 'pub.db': 50 },
            dbSize: 50,
            folder: { 'pub.db': 50 },
          });
          await mockDbFound(dbPath);

          await expect(unzipJwpub()).resolves.toBe('/tmp/out');

          expect(logMock).toHaveBeenCalledWith(
            expect.stringContaining(
              '7 of the 8 files in /tmp/out/contents are missing or incomplete in /tmp/out (1.jpg, 2.jpg, 3.jpg, 4.jpg, 5.jpg, ...).',
            ),
            'mediaPlayback',
            'warn',
          );
        });

        it('removes the folder when the missing files cannot be extracted', async () => {
          mockJwpub({
            contentsSize: 100,
            dbEntries,
            dbSize: 50,
            folder: { 'pub.db': 50 },
          });
          await mockDbFound(dbPath);
          const error = new Error('bad contents');
          unzipMock.mockRejectedValueOnce(error);

          await expect(unzipJwpub()).rejects.toBe(error);

          // So the next lookup extracts the whole publication again.
          expect(removeMock).toHaveBeenCalledWith('/tmp/out');
          expect(errorCatcherNames()).toContain('jwpubExtractor');
        });
      });

      it('extracts a missing database, even from contents without one', async () => {
        mockJwpub({ contentsSize: 100, dbEntries: {} });
        await mockDbFound(undefined, dbPath);

        await expect(unzipJwpub()).resolves.toBe('/tmp/out');

        expect(unzipMock).toHaveBeenCalledWith(contentsPath, '/tmp/out');
        expect(logMock).not.toHaveBeenCalledWith(
          expect.stringContaining('DB size mismatch'),
          'mediaPlayback',
          'warn',
        );
      });

      it('deletes the contents and the jwpub when no database comes out', async () => {
        mockJwpub({ contentsSize: 100 });
        await mockDbFound(undefined, undefined);

        await expect(unzipJwpub()).rejects.toThrow(
          'DB still not found after unzip',
        );

        expect(removeMock).toHaveBeenCalledWith(contentsPath);
        expect(removeMock).toHaveBeenCalledWith(jwpubPath);
      });

      it('deletes the contents and the jwpub when the contents cannot be extracted', async () => {
        mockJwpub({ contentsSize: 100 });
        const error = new Error('bad contents');
        unzipMock.mockRejectedValueOnce(error);

        await expect(unzipJwpub()).rejects.toBe(error);

        expect(removeMock).toHaveBeenCalledWith(contentsPath);
        expect(removeMock).toHaveBeenCalledWith(jwpubPath);
        expect(invalidateCustomCachePathMock).not.toHaveBeenCalled();
      });

      it('reports a failure to delete the contents, and still deletes the jwpub', async () => {
        mockJwpub({ contentsSize: 100 });
        const error = new Error('bad contents');
        const removeError = new Error('busy');
        unzipMock.mockRejectedValueOnce(error);
        removeMock.mockImplementation(async (path: string) => {
          if (path === contentsPath) throw removeError;
        });

        await expect(unzipJwpub()).rejects.toBe(error);

        expect(errorCatcherMock).toHaveBeenCalledWith(removeError, {
          contexts: {
            fn: {
              args: { jwpubPath, outputPath: '/tmp/out' },
              name: 'jwpubExtractor remove contents',
            },
          },
        });
        expect(removeMock).toHaveBeenCalledWith(jwpubPath);
      });

      it('keeps the contents and the jwpub when extracting fails for lack of permission', async () => {
        mockJwpub({ contentsSize: 100 });
        const error = permissionError();
        unzipMock.mockRejectedValueOnce(error);

        await expect(unzipJwpub()).rejects.toBe(error);

        expect(removeMock).not.toHaveBeenCalledWith(contentsPath);
        expect(removeMock).not.toHaveBeenCalledWith(jwpubPath);
        // Once here, once more by jwpubExtractor itself.
        expect(invalidateCustomCachePathMock).toHaveBeenCalledTimes(2);
        expect(errorCatcherNames()).not.toContain(
          'jwpubExtractor remove contents',
        );
      });

      it('keeps the contents and the jwpub when cloud storage could not deliver them', async () => {
        mockJwpub({ contentsSize: 100 });
        unzipMock.mockRejectedValueOnce(cloudError());

        await expect(unzipJwpub()).rejects.toThrow('connection timed out');

        expect(removeMock).not.toHaveBeenCalledWith(contentsPath);
        expect(removeMock).not.toHaveBeenCalledWith(jwpubPath);
        expect(invalidateCustomCachePathMock).not.toHaveBeenCalled();
      });
    });
  });

  // MMM-V2-3JJ: a .db left unreadable by an interrupted write was reused on
  // every launch, since extraction only ran when it was missing.
  describe('getReadableDb', () => {
    const jwpubPath = '/tmp/out/publication.jwpub';
    const dbPath = '/tmp/out/pub.db';

    // What jwpubExtractor needs to re-extract only the .db: the jwpub's
    // contents entry is already extracted at the right size.
    const mockContentsAlreadyExtracted = () => {
      getZipEntriesMock.mockImplementation(async (path: string) =>
        path === jwpubPath ? { contents: 100 } : { 'pub.db': 50 },
      );
      statMock.mockImplementation(async (path: string) => {
        if (path === '/tmp/out/contents') return { size: 100 };
        throw Object.assign(new Error('missing'), { code: 'ENOENT' });
      });
    };

    it('returns a readable db without touching it', async () => {
      const { findDb } = await import('src/utils/sqlite');
      vi.mocked(findDb).mockResolvedValueOnce(dbPath);
      const { getReadableDb } = await import('../jw-media');

      await expect(getReadableDb(jwpubPath, '/tmp/out')).resolves.toBe(dbPath);

      expect(isSqliteDbCorruptMock).toHaveBeenCalledWith(dbPath);
      expect(removeMock).not.toHaveBeenCalled();
      expect(unzipMock).not.toHaveBeenCalled();
    });

    it('returns undefined without probing when there is no db', async () => {
      const { getReadableDb } = await import('../jw-media');

      await expect(getReadableDb(jwpubPath, '/tmp/out')).resolves.toBe(
        undefined,
      );

      expect(isSqliteDbCorruptMock).not.toHaveBeenCalled();
    });

    it('re-extracts a corrupt db from the jwpub', async () => {
      const { findDb } = await import('src/utils/sqlite');
      vi.mocked(findDb)
        .mockResolvedValueOnce(dbPath) // the corrupt copy
        .mockResolvedValueOnce(undefined) // deleted, so extract it again
        .mockResolvedValueOnce(dbPath) // extracted
        .mockResolvedValueOnce(dbPath); // the fresh copy
      isSqliteDbCorruptMock
        .mockResolvedValueOnce(true)
        .mockResolvedValueOnce(false);
      mockContentsAlreadyExtracted();
      // Already extracted earlier this session, which would make unzipJwpub
      // skip the directory.
      currentStateStore.extractedFiles['/tmp/out'] = '/tmp/out';
      const { getReadableDb } = await import('../jw-media');

      await expect(getReadableDb(jwpubPath, '/tmp/out')).resolves.toBe(dbPath);

      expect(closeSqliteConnectionMock).toHaveBeenCalledWith(dbPath);
      expect(removeMock).toHaveBeenCalledWith(dbPath);
      expect(
        closeSqliteConnectionMock.mock.invocationCallOrder[0] ?? 0,
      ).toBeLessThan(removeMock.mock.invocationCallOrder[0] ?? 0);
      expect(unzipMock).toHaveBeenCalledWith('/tmp/out/contents', '/tmp/out');
      // The jwpub itself is fine and must be kept.
      expect(removeMock).not.toHaveBeenCalledWith(jwpubPath);
      expect(logMock).toHaveBeenCalledWith(
        expect.stringContaining('is corrupt, re-extracting it'),
        'mediaFetching',
        'warn',
      );
    });

    it('shares one re-extraction between concurrent lookups', async () => {
      const { findDb } = await import('src/utils/sqlite');
      vi.mocked(findDb)
        .mockResolvedValueOnce(dbPath)
        .mockResolvedValueOnce(undefined)
        .mockResolvedValueOnce(dbPath)
        .mockResolvedValueOnce(dbPath);
      isSqliteDbCorruptMock
        .mockResolvedValueOnce(true)
        .mockResolvedValueOnce(false);
      mockContentsAlreadyExtracted();
      const { getReadableDb } = await import('../jw-media');

      await expect(
        Promise.all([
          getReadableDb(jwpubPath, '/tmp/out'),
          getReadableDb(jwpubPath, '/tmp/out'),
        ]),
      ).resolves.toEqual([dbPath, dbPath]);

      expect(removeMock).toHaveBeenCalledTimes(1);
      expect(unzipMock).toHaveBeenCalledTimes(1);
    });

    it('removes the jwpub and its extraction when the fresh copy is still corrupt', async () => {
      const { findDb } = await import('src/utils/sqlite');
      vi.mocked(findDb)
        .mockResolvedValueOnce(dbPath)
        .mockResolvedValueOnce(undefined)
        .mockResolvedValueOnce(dbPath)
        .mockResolvedValueOnce(dbPath);
      isSqliteDbCorruptMock
        .mockResolvedValueOnce(true)
        .mockResolvedValueOnce(true);
      mockContentsAlreadyExtracted();
      const { getReadableDb } = await import('../jw-media');

      await expect(getReadableDb(jwpubPath, '/tmp/out')).rejects.toThrow(
        'Publication database still corrupt after re-extraction',
      );

      expect(removeMock).toHaveBeenCalledWith(jwpubPath);
      expect(removeMock).toHaveBeenCalledWith('/tmp/out/contents');
      expect(removeMock).toHaveBeenCalledWith(dbPath);
      expect(currentStateStore.extractedFiles['/tmp/out']).toBeUndefined();
    });
  });

  it('closes the identification db connection before removing its temp dir', async () => {
    getZipEntriesMock.mockResolvedValue({ contents: 100 });
    const { identifyJwpub } = await import('../jw-media');

    await identifyJwpub('/tmp/publication.jwpub');

    expect(closeSqliteConnectionMock).toHaveBeenCalledWith('/tmp/db.db');

    const closeCallOrder =
      closeSqliteConnectionMock.mock.invocationCallOrder[0];
    const removeCallOrder = removeMock.mock.invocationCallOrder[0];

    expect(closeCallOrder).toBeDefined();
    expect(removeCallOrder).toBeDefined();
    expect(closeCallOrder ?? 0).toBeLessThan(removeCallOrder ?? 0);
  });

  // MMM-V2-3QF: a JWPUB that isn't a valid archive only said that it couldn't
  // be identified, with the reason hidden in a breadcrumb, and the user was
  // told nothing.
  it('reports why a JWPUB archive could not be read, with file details, and tells the user', async () => {
    const zipError = new Error(
      "Error invoking remote method 'getZipEntries': Error: End of central directory record signature not found. Either not a zip file, or file is truncated.",
    );
    getZipEntriesMock.mockRejectedValueOnce(zipError);
    statMock.mockResolvedValueOnce({ size: 2048 });
    const { identifyJwpub } = await import('../jw-media');

    await expect(
      identifyJwpub('/tmp/staged.jwpub', '/tmp/Downloads/publication.jwpub'),
    ).resolves.toBeUndefined();

    expect(errorCatcherMock).toHaveBeenCalledWith(
      expect.objectContaining({
        message:
          'Could not identify JWPUB file: the JWPUB archive could not be read',
      }),
      expect.objectContaining({
        contexts: expect.objectContaining({
          fn: expect.objectContaining({
            args: expect.objectContaining({
              errorText: zipError.message,
              file: { exists: true, size: 2048 },
              filepath: '/tmp/Downloads/publication.jwpub',
              stage: 'zip-entries',
            }),
            name: 'identifyJwpub',
          }),
        }),
        fingerprint: ['jwpub-identify-failed', 'zip-entries', 'invalid-zip'],
      }),
    );
    expect(createTemporaryNotificationMock).toHaveBeenCalledWith({
      caption: 'jwpub-file-invalid-caption',
      group: 'jwpubIdentifyFailed',
      message: 'jwpub-file-invalid-message',
      timeout: 15_000,
      type: 'negative',
    });
  });

  it('reports a JWPUB without publication contents, with its archive listing, and tells the user', async () => {
    getZipEntriesMock.mockResolvedValueOnce({ 'META-INF/MANIFEST.MF': 10 });
    statMock.mockResolvedValueOnce({ size: 512 });
    const { identifyJwpub } = await import('../jw-media');

    await expect(
      identifyJwpub('/tmp/staged.jwpub', '/tmp/Downloads/publication.jwpub'),
    ).resolves.toBeUndefined();

    expect(errorCatcherMock).toHaveBeenCalledWith(
      expect.objectContaining({
        message:
          'Could not identify JWPUB file: the JWPUB archive has no contents entry',
      }),
      expect.objectContaining({
        contexts: expect.objectContaining({
          fn: expect.objectContaining({
            args: expect.objectContaining({
              file: { exists: true, size: 512 },
              filepath: '/tmp/Downloads/publication.jwpub',
              stage: 'contents-missing',
              zipEntries: {
                contentsSize: undefined,
                entryCount: 1,
                sampleEntries: ['META-INF/MANIFEST.MF'],
                totalUncompressedSize: 10,
              },
            }),
            name: 'identifyJwpub',
          }),
        }),
        fingerprint: ['jwpub-identify-failed', 'contents-missing'],
      }),
    );
    expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        caption: 'jwpub-file-invalid-caption-contents',
        group: 'jwpubIdentifyFailed',
        type: 'negative',
      }),
    );
  });

  it('reports a JWPUB without a publication database, and tells the user', async () => {
    getZipEntriesMock.mockResolvedValueOnce({ contents: 100 });
    extractNestedZipEntryMock.mockResolvedValueOnce({ path: undefined });
    statMock.mockResolvedValueOnce({ size: 1024 });
    const { identifyJwpub } = await import('../jw-media');

    await expect(
      identifyJwpub('/tmp/staged.jwpub', '/tmp/Downloads/publication.jwpub'),
    ).resolves.toBeUndefined();

    expect(errorCatcherMock).toHaveBeenCalledWith(
      expect.objectContaining({
        message:
          'Could not identify JWPUB file: the JWPUB file has no publication database',
      }),
      expect.objectContaining({
        contexts: expect.objectContaining({
          fn: expect.objectContaining({
            args: expect.objectContaining({
              file: { exists: true, size: 1024 },
              filepath: '/tmp/Downloads/publication.jwpub',
              stage: 'db-missing',
              zipEntries: expect.objectContaining({ contentsSize: 100 }),
            }),
            name: 'identifyJwpub',
          }),
        }),
        fingerprint: ['jwpub-identify-failed', 'db-missing'],
      }),
    );
    expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        caption: 'jwpub-file-invalid-caption-database',
        group: 'jwpubIdentifyFailed',
        type: 'negative',
      }),
    );
  });

  it('captures diagnostics when a jwpub is missing the contents entry', async () => {
    const { unzipJwpub } = await import('../jw-media');

    await expect(
      unzipJwpub('/tmp/publication.jwpub', '/tmp/out'),
    ).rejects.toThrow('JWPUB does not contain contents entry');

    expect(logMock).toHaveBeenCalledWith(
      '[jwpubExtractor] Unable to read extracted contents zip at /tmp/out/contents.',
      'mediaPlayback',
      'error',
      expect.objectContaining({
        contentsFile: {
          errorCode: 'ENOENT',
          exists: false,
        },
        outputDirectory: {
          entryCount: 1,
          sampleEntries: ['contents'],
        },
        parentJwpubEntries: {
          contentsSize: undefined,
          entryCount: 0,
          sampleEntries: [],
          totalUncompressedSize: 0,
        },
        parentJwpubFile: {
          errorCode: 'ENOENT',
          exists: false,
        },
      }),
    );

    expect(errorCatcherMock).toHaveBeenCalledWith(
      expect.objectContaining({
        message: 'JWPUB does not contain contents entry',
      }),
      expect.objectContaining({
        contexts: expect.objectContaining({
          fn: expect.objectContaining({
            name: 'jwpubExtractor missing contents entry',
          }),
          jwpubContentsDiagnostics: expect.objectContaining({
            outputDirectory: expect.objectContaining({
              entryCount: 1,
            }),
          }),
        }),
      }),
    );
  });

  it('stages user-provided jwpub files into app temp before reading', async () => {
    const { stageUserJwpubForRead } = await import('../jw-media');

    await expect(
      stageUserJwpubForRead(String.raw`D:\Media\publication.jwpub`),
    ).resolves.toBe('/tmp/jwpub-import-uuid/publication.jwpub');

    expect(copyMock).toHaveBeenCalledWith(
      String.raw`D:\Media\publication.jwpub`,
      '/tmp/jwpub-import-uuid/publication.jwpub',
    );
  });

  it('says so, without reporting it, when a user-provided jwpub cannot be staged', async () => {
    const error = Object.assign(new Error('missing source'), {
      code: 'ENOENT',
    });
    copyMock.mockRejectedValue(error);
    const { stageUserJwpubForRead } = await import('../jw-media');

    await expect(
      stageUserJwpubForRead(String.raw`D:\Media\publication.jwpub`),
    ).resolves.toBeUndefined();

    expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        group: 'jwpubFileUnavailable',
        type: 'negative',
      }),
    );
    expect(errorCatcherMock).not.toHaveBeenCalled();
  });

  it('says so with phone-specific advice when a jwpub on a phone shown by Windows Cross Device cannot be copied', async () => {
    const phoneJwpub = String.raw`C:\Users\PC\CrossDevice\Phone\storage\Download\publication.jwpub`;
    // fs.copy crosses Electron's contextBridge, which strips `code` - only
    // the message survives (MMM-V2-3M1).
    copyMock.mockRejectedValue(
      new Error(
        `UNKNOWN: unknown error, copyfile '${phoneJwpub}' -> 'C:\\temp\\publication.jwpub'`,
      ),
    );
    vi.mocked(globalThis.electronApi.dirname).mockImplementation((path) =>
      path.slice(0, path.lastIndexOf('\\')),
    );
    const { stageUserJwpubForRead } = await import('../jw-media');

    await expect(stageUserJwpubForRead(phoneJwpub)).resolves.toBeUndefined();

    expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        caption: 'jwpub-file-unavailable-caption-phone',
        group: 'jwpubFileUnavailable',
        type: 'negative',
      }),
    );
    expect(errorCatcherMock).not.toHaveBeenCalled();
  });

  describe('when Windows refuses the copy into the temp folder', () => {
    const userJwpub = String.raw`D:\Media\publication.jwpub`;
    // As it reaches the renderer: fs.copy's error crosses the contextBridge,
    // which strips `code` (MMM-V2-3PF).
    const refusedCopy = `EPERM: operation not permitted, copyfile '${userJwpub}' -> '/tmp/jwpub-import-uuid/publication.jwpub'`;

    beforeEach(() => {
      copyMock.mockRejectedValue(new Error(refusedCopy));
    });

    afterEach(() => {
      copyMock.mockReset();
      readFileMock.mockReset();
    });

    it('says M³ may not open the file, without reporting it, when reading it is refused too', async () => {
      readFileMock.mockRejectedValue(
        new Error(`EPERM: operation not permitted, open '${userJwpub}'`),
      );
      const { stageUserJwpubForRead } = await import('../jw-media');

      await expect(stageUserJwpubForRead(userJwpub)).resolves.toBeUndefined();

      expect(readFileMock).toHaveBeenCalledWith(userJwpub);
      expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
        expect.objectContaining({
          caption: 'jwpub-file-unavailable-caption-permission',
          group: 'jwpubFileUnavailable',
          message: 'jwpub-file-unavailable-message',
          type: 'negative',
        }),
      );
      expect(errorCatcherMock).not.toHaveBeenCalled();
    });

    it.each([
      {
        outcome: 'reading the JWPUB itself worked',
        read: () => readFileMock.mockResolvedValue(Buffer.from('jwpub')),
      },
      {
        outcome: `reading the JWPUB itself failed: ENOENT: no such file or directory, open '${userJwpub}'`,
        read: () =>
          readFileMock.mockRejectedValue(
            new Error(`ENOENT: no such file or directory, open '${userJwpub}'`),
          ),
      },
    ])(
      'still throws the copy failure, saying "$outcome"',
      async ({ outcome, read }) => {
        read();
        const { stageUserJwpubForRead } = await import('../jw-media');

        await expect(stageUserJwpubForRead(userJwpub)).rejects.toThrow(
          `${refusedCopy} (${outcome})`,
        );

        expect(createTemporaryNotificationMock).not.toHaveBeenCalled();
      },
    );
  });

  it('says so, without reporting it, when a staged jwpub becomes unavailable while extracting', async () => {
    const error = Object.assign(new Error('missing during extraction'), {
      code: 'ENOENT',
    });
    getZipEntriesMock.mockRejectedValue(error);
    const { unzipJwpub } = await import('../jw-media');

    await expect(
      unzipJwpub('/tmp/jwpub-import-uuid/publication.jwpub', '/tmp/out'),
    ).rejects.toMatchObject({ code: 'ENOENT' });

    expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        group: 'jwpubFileUnavailable',
        type: 'negative',
      }),
    );
    expect(errorCatcherMock).not.toHaveBeenCalled();
  });

  it('does not report a copy failure that is expected flakiness on a cloud-synced additional-media destination', async () => {
    const { trimFilepathAsNeeded } = await import('src/utils/fs');
    const { sanitizeId } = await import('src/utils/general');

    vi.mocked(trimFilepathAsNeeded).mockImplementation((p: string) => p);
    vi.mocked(sanitizeId).mockImplementation((value: string) => value);
    (
      currentStateStore as unknown as {
        getDatedAdditionalMediaDirectory: () => Promise<string>;
      }
    ).getDatedAdditionalMediaDirectory = vi.fn(
      async () =>
        String.raw`C:\Users\test\OneDrive\Pictures\Additional Media\cong\20260801`,
    );
    pathExistsMock.mockResolvedValueOnce(true).mockResolvedValueOnce(false);
    copyMock.mockRejectedValue(
      Object.assign(new Error('UNKNOWN: unknown error, copyfile'), {
        code: 'UNKNOWN',
      }),
    );

    const { copyToDatedAdditionalMedia } = await import('../jw-media');

    await expect(
      copyToDatedAdditionalMedia(
        String.raw`C:\Users\test\OneDrive\Desktop\photo.jpeg`,
        undefined,
      ),
    ).resolves.toBe('');

    expect(errorCatcherMock).not.toHaveBeenCalled();
  });

  it('takes an item converted to play here off the list when a file replaces the one it plays', async () => {
    const { trimFilepathAsNeeded } = await import('src/utils/fs');
    const { sanitizeId } = await import('src/utils/general');
    vi.mocked(trimFilepathAsNeeded).mockImplementation((p: string) => p);
    vi.mocked(sanitizeId).mockImplementation((value: string) => value);
    formatDateMock.mockReturnValue('20261113');
    vi.mocked(globalThis.electronApi.pathToFileURL).mockImplementation(
      (path: string) => `file://${path}`,
    );
    const removeFromAdditionMediaMap = vi.fn();
    Object.assign(jwStore, { removeFromAdditionMediaMap });
    onTestFinished(() => {
      Object.assign(currentStateStore, {
        getDatedAdditionalMediaDirectory: undefined,
        selectedDate: undefined,
        selectedDateObject: undefined,
      });
    });
    // talk.mkv, converted into talk.mp4: the item keeps the MKV's id.
    const selectedDateObject = {
      date: new Date(2026, 10, 13),
      mediaSections: [
        {
          config: { uniqueId: 'imported-media' },
          items: [
            {
              fileUrl: 'file:///dated/talk.mp4',
              source: 'additional',
              uniqueId: '20261113-file:///dated/talk.mkv',
            },
            {
              fileUrl: 'file:///dated/other.mp4',
              source: 'additional',
              uniqueId: '20261113-file:///dated/other.mp4',
            },
          ],
        },
      ],
    };
    Object.assign(currentStateStore, {
      currentCongregation: 'cong',
      getDatedAdditionalMediaDirectory: vi.fn(async () => '/dated'),
      selectedDate: '2026/11/13',
      selectedDateObject,
    });
    pathExistsMock.mockResolvedValue(true);
    copyMock.mockResolvedValue(undefined);

    const { copyToDatedAdditionalMedia } = await import('../jw-media');
    await expect(
      copyToDatedAdditionalMedia('/import/talk.mp4', undefined),
    ).resolves.toBe('/dated/talk.mp4');

    expect(removeMock).toHaveBeenCalledWith('/dated/talk.mp4');
    expect(removeFromAdditionMediaMap.mock.calls.map(([id]) => id)).toEqual([
      '20261113-file:///dated/talk.mp4',
      '20261113-file:///dated/talk.mkv',
    ]);
    expect(copyMock).toHaveBeenCalledWith(
      '/import/talk.mp4',
      '/dated/talk.mp4',
    );
  });

  it("knows a watched file's item when it plays the file's converted copy", async () => {
    const { sanitizeId } = await import('src/utils/general');
    vi.mocked(sanitizeId).mockImplementation((value: string) => value);
    formatDateMock.mockReturnValue('20261113');
    vi.mocked(globalThis.electronApi.pathToFileURL).mockImplementation(
      (path: string) => `file://${path}`,
    );
    const { isWatchedItemOfFile } = await import('../jw-media');
    const watched = (fileUrl: string, uniqueId: string): MediaItem => ({
      fileUrl,
      source: 'watched',
      title: 'Talk',
      type: 'media',
      uniqueId,
    });
    const path = '/watch/2026-11-13/talk.mkv';
    const id = '20261113-file:///watch/2026-11-13/talk.mkv';

    expect(
      isWatchedItemOfFile(watched(`file://${path}`, id), '2026/11/13', path),
    ).toBe(true);
    expect(
      isWatchedItemOfFile(
        watched('file:///cache/Converted Media/2026-11-13/talk-0a1b.mp4', id),
        '2026/11/13',
        path,
      ),
    ).toBe(true);
    expect(
      isWatchedItemOfFile(
        watched(
          'file:///watch/2026-11-13/other.mp4',
          '20261113-file:///watch/2026-11-13/other.mp4',
        ),
        '2026/11/13',
        path,
      ),
    ).toBe(false);
    expect(
      isWatchedItemOfFile(
        { ...watched(`file://${path}`, id), source: 'additional' },
        '2026/11/13',
        path,
      ),
    ).toBe(false);
  });

  it("knows a watched folder's items when its date has more than one folder", async () => {
    const { sanitizeId } = await import('src/utils/general');
    vi.mocked(sanitizeId).mockImplementation((value: string) => value);
    formatDateMock.mockReturnValue('20261227');
    vi.mocked(globalThis.electronApi.pathToFileURL).mockImplementation(
      (path: string) => `file://${path}`,
    );
    const { isWatchedItemInFolder } = await import('../jw-media');
    const watched = (uniqueId: string): MediaItem => ({
      fileUrl: 'file:///anywhere.mp4',
      source: 'watched',
      title: 'Talk',
      type: 'media',
      uniqueId,
    });
    const folder = '/watch/2026-12-27 Sunday';

    expect(
      isWatchedItemInFolder(
        watched('20261227-file:///watch/2026-12-27 Sunday/talk.mp4'),
        '2026/12/27',
        folder,
      ),
    ).toBe(true);
    // The date's other folder
    expect(
      isWatchedItemInFolder(
        watched('20261227-file:///watch/2026-12-27/talk.mp4'),
        '2026/12/27',
        folder,
      ),
    ).toBe(false);
    // A folder whose name starts with this one's
    expect(
      isWatchedItemInFolder(
        watched('20261227-file:///watch/2026-12-27 Sunday 2/talk.mp4'),
        '2026/12/27',
        folder,
      ),
    ).toBe(false);
    // A playlist's item, whose id doesn't tell its folder
    expect(
      isWatchedItemInFolder(
        watched('pub-nwtsty-1-video'),
        '2026/12/27',
        folder,
      ),
    ).toBe(true);
    expect(
      isWatchedItemInFolder(
        {
          ...watched('20261227-file:///watch/2026-12-27 Sunday/talk.mp4'),
          source: 'additional',
        },
        '2026/12/27',
        folder,
      ),
    ).toBe(false);
  });

  it('creates watched folders for meeting days with dynamic media', async () => {
    const meetingDate = new Date('2026-06-14T12:00:00.000Z');
    const childDynamicDate = new Date('2026-06-21T12:00:00.000Z');
    const noDynamicDate = new Date('2026-06-28T12:00:00.000Z');
    const nonMeetingDate = new Date('2026-07-05T12:00:00.000Z');
    currentStateStore.currentCongregation = 'abc';
    currentStateStore.currentSettings = {
      enableFolderWatcher: true,
      folderToWatch: '/watch',
    };
    currentStateStore.getMeetingType.mockImplementation((date: Date) => {
      return date === nonMeetingDate ? null : 'we';
    });
    formatDateMock.mockImplementation((date: Date) => {
      if (date === meetingDate) return '2026-06-14';
      if (date === childDynamicDate) return '2026-06-21';
      if (date === noDynamicDate) return '2026-06-28';
      return '2026-07-05';
    });
    jwStore.lookupPeriod = {
      abc: [
        {
          date: meetingDate,
          mediaSections: [
            {
              items: [{ source: 'dynamic' }],
            },
          ],
        },
        {
          date: childDynamicDate,
          mediaSections: [
            {
              items: [
                {
                  children: [{ source: 'dynamic' }],
                  source: 'additional',
                },
              ],
            },
          ],
        },
        {
          date: noDynamicDate,
          mediaSections: [
            {
              items: [{ source: 'additional' }],
            },
          ],
        },
        {
          date: nonMeetingDate,
          mediaSections: [
            {
              items: [{ source: 'dynamic' }],
            },
          ],
        },
      ],
    };

    const { ensureWatchedMeetingDayFolders } = await import('../jw-media');

    await ensureWatchedMeetingDayFolders();

    expect(ensureDirMock).toHaveBeenCalledTimes(2);
    expect(ensureDirMock).toHaveBeenCalledWith('/watch/2026-06-14 Sunday');
    expect(ensureDirMock).toHaveBeenCalledWith('/watch/2026-06-21 Sunday');
  });

  it('names new watched folders with the weekday in the app language', async () => {
    weekdayNames.value = 'dimanche_lundi_mardi_mercredi_jeudi_vendredi_samedi';
    currentStateStore.currentCongregation = 'abc';
    currentStateStore.currentSettings = {
      enableFolderWatcher: true,
      folderToWatch: '/watch',
    };
    currentStateStore.getMeetingType.mockReturnValue('mw');
    formatDateMock.mockReturnValue('2026-12-31');
    jwStore.lookupPeriod = {
      abc: [
        {
          date: new Date(2026, 11, 31),
          mediaSections: [{ items: [{ source: 'dynamic' }] }],
        },
      ],
    };

    const { ensureWatchedMeetingDayFolders } = await import('../jw-media');

    await ensureWatchedMeetingDayFolders();

    expect(ensureDirMock).toHaveBeenCalledExactlyOnceWith(
      '/watch/2026-12-31 jeudi',
    );
    // A meeting whose date changed keeps its folder: moved before new ones
    // are made, and what's left unused is deleted after.
    expect(applyPendingMovesMock).toHaveBeenCalledBefore(ensureDirMock);
    expect(removeUnusedMovedFoldersMock).toHaveBeenCalledAfter(ensureDirMock);
  });

  it('keeps the folder a meeting already has, whatever follows its date', async () => {
    const meetingDates = [
      new Date(2026, 11, 27),
      new Date(2026, 11, 31),
      new Date(2027, 0, 3),
    ];
    currentStateStore.currentCongregation = 'abc';
    currentStateStore.currentSettings = {
      enableFolderWatcher: true,
      folderToWatch: '/watch',
    };
    currentStateStore.getMeetingType.mockReturnValue('we');
    formatDateMock.mockImplementation((date: Date) =>
      [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, '0'),
        String(date.getDate()).padStart(2, '0'),
      ].join('-'),
    );
    jwStore.lookupPeriod = {
      abc: meetingDates.map((date) => ({
        date,
        mediaSections: [{ items: [{ source: 'dynamic' }] }],
      })),
    };
    readdirMock.mockResolvedValue([
      // Made before folders had their weekday
      { isDirectory: true, name: '2026-12-27' },
      // Made by M³ in another language
      { isDirectory: true, name: '2026-12-31 jeudi' },
      // A file, not a folder
      { isDirectory: false, name: '2027-01-03 Sunday' },
    ]);

    const { ensureWatchedMeetingDayFolders } = await import('../jw-media');

    await ensureWatchedMeetingDayFolders();

    expect(readdirMock).toHaveBeenCalledWith('/watch');
    expect(ensureDirMock).toHaveBeenCalledExactlyOnceWith(
      '/watch/2027-01-03 Sunday',
    );
  });

  it('skips creating watched folders when the watch folder is not a usable path', async () => {
    currentStateStore.currentCongregation = 'abc';
    currentStateStore.currentSettings = {
      enableFolderWatcher: true,
      // What a native folder picker can hand back in rare cases when
      // browsing "Network" without fully selecting a share.
      folderToWatch: String.raw`\\?`,
    };
    jwStore.lookupPeriod = {};
    isUsablePathMock.mockResolvedValueOnce(false);

    const { ensureWatchedMeetingDayFolders } = await import('../jw-media');

    await ensureWatchedMeetingDayFolders();

    expect(isUsablePathMock).toHaveBeenCalledWith(String.raw`\\?`);
    expect(ensureDirMock).not.toHaveBeenCalled();
    expect(errorCatcherMock).not.toHaveBeenCalled();
  });

  it('tolerates a mapped-drive EINVAL when creating a watched folder', async () => {
    const meetingDate = new Date('2026-06-14T12:00:00.000Z');
    currentStateStore.currentCongregation = 'abc';
    currentStateStore.currentSettings = {
      enableFolderWatcher: true,
      // A Google Drive Stream-style virtual drive letter can briefly
      // unmount, making even the drive root fail recursive mkdir.
      folderToWatch: String.raw`H:\Meu Drive\Media`,
    };
    currentStateStore.getMeetingType.mockReturnValue('we');
    formatDateMock.mockReturnValue('2026-06-14');
    jwStore.lookupPeriod = {
      abc: [
        {
          date: meetingDate,
          mediaSections: [{ items: [{ source: 'dynamic' }] }],
        },
      ],
    };
    ensureDirMock.mockRejectedValueOnce(
      Object.assign(new Error("EINVAL: invalid argument, mkdir 'H:'"), {
        code: 'EINVAL',
        syscall: 'mkdir',
      }),
    );

    const { ensureWatchedMeetingDayFolders } = await import('../jw-media');

    await ensureWatchedMeetingDayFolders();

    expect(errorCatcherMock).not.toHaveBeenCalled();
  });

  it('updates the lookup period before fetching meeting media', async () => {
    currentStateStore.currentCongregation = 'abc';
    currentStateStore.currentSettings = {};
    jwStore.lookupPeriod = { abc: [] };
    jwStore.urlVariables = {
      base: 'jw.org',
      mediator: 'https://b.jw-cdn.org/apis/mediator',
    };

    const { fetchMedia } = await import('../jw-media');

    await fetchMedia();

    expect(updateLookupPeriodMock).toHaveBeenCalledOnce();
  });

  it('accepts valid https mediator and pubMedia URLs scraped from the base site', async () => {
    jwStore.urlVariables = {};
    vi.mocked(fetchRaw).mockResolvedValue({
      ok: true,
      text: () =>
        Promise.resolve(
          '<div id="pageConfig" data-mediator_url="https://b.jw-cdn.org/apis/mediator" data-pubmedia_url="https://b.jw-cdn.org/apis/pub-media"></div>',
        ),
    } as Response);

    const { setUrlVariables } = await import('../jw-media');
    await setUrlVariables('jw.org');

    expect(jwStore.urlVariables).toEqual({
      base: 'jw.org',
      mediator: 'https://b.jw-cdn.org/apis/mediator',
      pubMedia: 'https://b.jw-cdn.org/apis/pub-media',
    });
  });

  it('finds the URLs in a whole page, and decodes them', async () => {
    jwStore.urlVariables = {};
    vi.mocked(fetchRaw).mockResolvedValue({
      ok: true,
      text: () =>
        Promise.resolve(
          `<!DOCTYPE html><html lang="en"><head><title>Home</title>
            <script>const html = '<div id="pageConfig"></div>';</script></head>
            <body><p>Not closed<div id="pageConfig" class="hidden"
              data-mediator_url="https://b.jw-cdn.org/apis/mediator?a=1&amp;b=2"
              data-pubmedia_url='https://b.jw-cdn.org/apis/pub-media'></div>
            </body></html>`,
        ),
    } as Response);

    const { setUrlVariables } = await import('../jw-media');
    await setUrlVariables('jw.org');

    expect(jwStore.urlVariables).toEqual({
      base: 'jw.org',
      mediator: 'https://b.jw-cdn.org/apis/mediator?a=1&b=2',
      pubMedia: 'https://b.jw-cdn.org/apis/pub-media',
    });
  });

  it.each([
    ['no configuration', '<html><body><p>Hello</p></body></html>'],
    ['no URLs', '<div id="pageConfig"></div>'],
  ])('resets the url variables when the page has %s', async (_, html) => {
    jwStore.urlVariables = {};
    vi.mocked(fetchRaw).mockResolvedValue({
      ok: true,
      text: () => Promise.resolve(html),
    } as Response);

    const { setUrlVariables } = await import('../jw-media');
    await setUrlVariables('jw.org');

    expect(jwStore.urlVariables).toEqual({
      base: 'jw.org',
      mediator: '',
      pubMedia: '',
    });
  });

  it('discards a scraped mediator URL that is not https and resets url variables', async () => {
    jwStore.urlVariables = {};
    vi.mocked(fetchRaw).mockResolvedValue({
      ok: true,
      text: () =>
        Promise.resolve(
          '<div id="pageConfig" data-mediator_url="javascript:alert(1)" data-pubmedia_url="https://b.jw-cdn.org/apis/pub-media"></div>',
        ),
    } as Response);

    const { setUrlVariables } = await import('../jw-media');
    await setUrlVariables('jw.org');

    expect(jwStore.urlVariables).toEqual({
      base: 'jw.org',
      mediator: '',
      pubMedia: '',
    });
  });

  it('excludes CBS videos from configured publications but keeps CBS images and non-CBS videos', async () => {
    currentStateStore.currentSettings = { excludeCbsPubs: ['WCG'] };

    const { isCoWeek, isMwMeetingDay, isWeMeetingDay } =
      await import('src/helpers/date');
    const { convertImageIfNeeded } = await import('src/utils/converters');
    const { sanitizeId } = await import('src/utils/general');
    const { isLikelyFile } = await import('src/utils/media');

    vi.mocked(isMwMeetingDay).mockReturnValue(true);
    vi.mocked(isWeMeetingDay).mockReturnValue(false);
    vi.mocked(isCoWeek).mockReturnValue(false);
    vi.mocked(convertImageIfNeeded).mockImplementation(
      async (path) => path as string,
    );
    vi.mocked(sanitizeId).mockImplementation((value: string) => value);
    vi.mocked(isLikelyFile).mockReturnValue(false);
    formatDateMock.mockReturnValue('20260615');

    const baseItem = (overrides: Partial<MultimediaItem>): MultimediaItem => ({
      BeginParagraphOrdinal: 0,
      Caption: '',
      CategoryType: 1,
      DocumentId: 1,
      FilePath: '/tmp/file',
      Label: 'Label',
      MajorType: 1,
      MimeType: 'video/mp4',
      MultimediaId: 1,
      TargetParagraphNumberLabel: 0,
      ...overrides,
    });

    // Not in the CBS paragraph range: kept even though it's a wcg video.
    const earlyWcgVideo = baseItem({
      BeginParagraphOrdinal: 5,
      KeySymbol: 'wcg',
    });
    // In the CBS paragraph range and a video from an excluded pub: dropped
    // before mapping/downloading.
    const cbsWcgVideo = baseItem({
      BeginParagraphOrdinal: 24,
      KeySymbol: 'wcg',
    });
    // In the CBS paragraph range but an image, not a video: kept.
    const cbsWcgImage = baseItem({
      BeginParagraphOrdinal: 24,
      IssueTagNumber: 1001,
      KeySymbol: 'wcg',
      MimeType: 'image/jpeg',
    });
    // Real-world case: a video embedded in the wcg reading, but sourced from
    // a different publication (a video compilation). ExtractSymbol carries
    // the reading's own pub ('wcg'), while KeySymbol is the video's own
    // source pub ('jwbcov21') - exclusion must key off ExtractSymbol.
    const cbsVideoFromDifferentSourcePub = baseItem({
      BeginParagraphOrdinal: 24,
      ExtractSymbol: 'wcg',
      IssueTagNumber: 1002,
      KeySymbol: 'jwbcov21',
    });
    // Last item (defines lastParagraph); unrelated pub, kept.
    const lastVideo = baseItem({
      BeginParagraphOrdinal: 25,
      KeySymbol: 'xyz',
    });

    const { dynamicMediaMapper } = await import('../jw-media');

    const result = await dynamicMediaMapper(
      [
        earlyWcgVideo,
        cbsWcgVideo,
        cbsWcgImage,
        cbsVideoFromDifferentSourcePub,
        lastVideo,
      ],
      new Date('2026-06-15'),
      'dynamic',
    );

    expect(errorCatcherMock).not.toHaveBeenCalled();

    const pubMediaIds = result.map((m) => m.pubMediaId);
    expect(pubMediaIds).toContain('wcg');
    expect(pubMediaIds).toContain('wcg_1001');
    expect(pubMediaIds).toContain('xyz');
    expect(pubMediaIds).not.toContain('jwbcov21_1002');
    expect(result).toHaveLength(3);
  });

  it('keeps a video from an excluded CBS publication when it is not actually part of the CBS (e.g. a manual import)', async () => {
    currentStateStore.currentSettings = { excludeCbsPubs: ['wcg'] };

    const { isCoWeek, isMwMeetingDay, isWeMeetingDay } =
      await import('src/helpers/date');
    const { convertImageIfNeeded } = await import('src/utils/converters');
    const { sanitizeId } = await import('src/utils/general');
    const { isLikelyFile } = await import('src/utils/media');

    vi.mocked(isMwMeetingDay).mockReturnValue(true);
    vi.mocked(isWeMeetingDay).mockReturnValue(false);
    vi.mocked(isCoWeek).mockReturnValue(false);
    vi.mocked(convertImageIfNeeded).mockImplementation(
      async (path) => path as string,
    );
    vi.mocked(sanitizeId).mockImplementation((value: string) => value);
    vi.mocked(isLikelyFile).mockReturnValue(false);
    formatDateMock.mockReturnValue('20260615');

    const baseItem = (overrides: Partial<MultimediaItem>): MultimediaItem => ({
      BeginParagraphOrdinal: 0,
      Caption: '',
      CategoryType: 1,
      DocumentId: 1,
      FilePath: '/tmp/file',
      Label: 'Label',
      MajorType: 1,
      MimeType: 'video/mp4',
      MultimediaId: 1,
      TargetParagraphNumberLabel: 0,
      ...overrides,
    });

    // Same paragraph ordinal as the CBS example above, but manually imported
    // (source: 'additional'), so it isn't actually part of the CBS and
    // should not be excluded.
    const manuallyImportedWcgVideo = baseItem({
      BeginParagraphOrdinal: 24,
      KeySymbol: 'wcg',
    });
    const lastVideo = baseItem({
      BeginParagraphOrdinal: 25,
      KeySymbol: 'xyz',
    });

    const { dynamicMediaMapper } = await import('../jw-media');

    const result = await dynamicMediaMapper(
      [manuallyImportedWcgVideo, lastVideo],
      new Date('2026-06-15'),
      'additional',
    );

    expect(errorCatcherMock).not.toHaveBeenCalled();

    const pubMediaIds = result.map((m) => m.pubMediaId);
    expect(pubMediaIds).toContain('wcg');
    expect(result).toHaveLength(2);
    expect(result.find((m) => m.pubMediaId === 'wcg')?.cbs).toBe(false);
  });

  it('lists the pictures of a reference cited by two parts once, with where else they are cited', async () => {
    currentStateStore.currentSettings = {};

    const { isCoWeek, isMwMeetingDay, isWeMeetingDay } =
      await import('src/helpers/date');
    const { convertImageIfNeeded } = await import('src/utils/converters');
    const { sanitizeId } = await import('src/utils/general');
    const { isLikelyFile } = await import('src/utils/media');

    vi.mocked(isMwMeetingDay).mockReturnValue(true);
    vi.mocked(isWeMeetingDay).mockReturnValue(false);
    vi.mocked(isCoWeek).mockReturnValue(false);
    vi.mocked(convertImageIfNeeded).mockImplementation(
      async (path) => path as string,
    );
    vi.mocked(sanitizeId).mockImplementation((value: string) => value);
    vi.mocked(isLikelyFile).mockReturnValue(true);
    vi.mocked(globalThis.electronApi.pathToFileURL).mockImplementation(
      (path: string) => `file://${path}`,
    );
    formatDateMock.mockReturnValue('20270108');

    // The whole appendix A of lmd, cited by two field ministry parts (¶21 and
    // ¶23), as in the workbook week of January 4, 2027.
    const appendixPicture = (
      BeginParagraphOrdinal: number,
      name: string,
    ): MultimediaItem => ({
      BeginParagraphOrdinal,
      Caption: '',
      CategoryType: 8,
      DocumentId: 1,
      ExtractCaption: 'lmd appendix A',
      FilePath: `/pubs/lmd_E/${name}`,
      KeySymbol: 'lmd',
      Label: name,
      MajorType: 1,
      MimeType: 'image/jpeg',
      MultimediaId: Number(name.replace(/\D/g, '')),
      TargetParagraphNumberLabel: 0,
    });
    const song: MultimediaItem = {
      ...appendixPicture(31, 'song.mp4'),
      ExtractCaption: undefined,
      KeySymbol: 'sjjm',
      MimeType: 'video/mp4',
    };

    const { dynamicMediaMapper } = await import('../jw-media');
    const result = await dynamicMediaMapper(
      [
        appendixPicture(21, 'cnt_1.jpg'),
        appendixPicture(21, 'cnt_2.jpg'),
        appendixPicture(23, 'cnt_1.jpg'),
        appendixPicture(23, 'cnt_2.jpg'),
        song,
      ],
      new Date('2027-01-08'),
      'dynamic',
    );

    expect(errorCatcherMock).not.toHaveBeenCalled();
    expect(result).toHaveLength(2);
    const group = result.find((m) => m.extractCaption === 'lmd appendix A');
    expect(group?.children?.map((child) => child.uniqueId)).toEqual([
      '20270108-file:///pubs/lmd_E/cnt_1.jpg',
      '20270108-file:///pubs/lmd_E/cnt_2.jpg',
    ]);
    // For the second part to list them too, once the parts are known.
    expect(group?.children?.map((child) => child.citedAt)).toEqual([
      [{ caption: 'lmd appendix A', paragraph: 23 }],
      [{ caption: 'lmd appendix A', paragraph: 23 }],
    ]);
  });

  it.each([
    // The week of December 14, 2026, where the Bible reading is at 17.
    { bibleReading: 17, expected: ['tgw', 'ayfm', 'ayfm', 'lac'] },
    // The week of November 9, 2026, where it's at 18.
    { bibleReading: 18, expected: ['tgw', 'tgw', 'ayfm', 'lac'] },
    // A week that doesn't tell.
    { bibleReading: null, expected: ['tgw', 'ayfm', 'ayfm', 'lac'] },
  ])(
    'ends Treasures From God\u2019s Word at the Bible reading ($bibleReading)',
    async ({ bibleReading, expected }) => {
      currentStateStore.currentSettings = {};

      const { isCoWeek, isMwMeetingDay, isWeMeetingDay } =
        await import('src/helpers/date');
      const { convertImageIfNeeded } = await import('src/utils/converters');
      const { sanitizeId } = await import('src/utils/general');
      const { isLikelyFile, isSong } = await import('src/utils/media');

      vi.mocked(isMwMeetingDay).mockReturnValue(true);
      vi.mocked(isWeMeetingDay).mockReturnValue(false);
      vi.mocked(isCoWeek).mockReturnValue(false);
      vi.mocked(convertImageIfNeeded).mockImplementation(
        async (path) => path as string,
      );
      vi.mocked(sanitizeId).mockImplementation((value: string) => value);
      vi.mocked(isLikelyFile).mockReturnValue(true);
      vi.mocked(isSong).mockImplementation((item) =>
        item.KeySymbol === 'sjjm' ? '1' : false,
      );
      vi.mocked(globalThis.electronApi.pathToFileURL).mockImplementation(
        (path: string) => `file://${path}`,
      );
      formatDateMock.mockReturnValue('20261215');

      const mediaAt = (
        BeginParagraphOrdinal: number,
        KeySymbol?: string,
      ): MultimediaItem => ({
        BeginParagraphOrdinal,
        Caption: '',
        CategoryType: 8,
        DocumentId: 7,
        FilePath: `/pubs/mwb_E/${BeginParagraphOrdinal}`,
        KeySymbol,
        Label: 'Label',
        MajorType: 1,
        MimeType: KeySymbol ? 'video/mp4' : 'image/jpeg',
        MultimediaId: BeginParagraphOrdinal,
        TargetParagraphNumberLabel: 0,
      });

      const { dynamicMediaMapper } = await import('../jw-media');
      const result = await dynamicMediaMapper(
        [
          mediaAt(3, 'sjjm'),
          mediaAt(5),
          mediaAt(18),
          mediaAt(25),
          mediaAt(30, 'sjjm'),
          mediaAt(34),
        ],
        new Date('2026-12-15'),
        'dynamic',
        bibleReading,
      );
      vi.mocked(isSong).mockReset();

      expect(errorCatcherMock).not.toHaveBeenCalled();
      const pictures = result.filter((item) =>
        ['5', '18', '25', '34'].includes(item.fileUrl?.split('/').pop() ?? ''),
      );
      expect(pictures.map((item) => item.originalSection)).toEqual(expected);
    },
  );

  describe('processMissingMediaInfo language resolution for sign-language congregations', () => {
    // A video embedded inside a nested extract publication (e.g. a lesson
    // pulled in from "lff", referencing a clip from "lrc") that isn't
    // available in the congregation's sign language, but does carry a
    // different, real sign language (here ASL) on its own MepsLanguageIndex.
    const nestedExtractVideo: MultimediaItem = {
      BeginParagraphOrdinal: 20,
      Caption: '',
      CategoryType: 1,
      DocumentId: 21,
      FilePath: '',
      IssueTagNumber: 0,
      KeySymbol: 'lrc',
      Label: '',
      MajorType: 1,
      MepsLanguageIndex: 420,
      MimeType: 'video/mp4',
      MultimediaId: 391,
      TargetParagraphNumberLabel: 0,
      Track: 1,
    };

    const getLoggedLanguageResolution = () =>
      logMock.mock.calls.find(
        (call) => call[0] === '[processMissingMediaInfo] Language resolution',
      )?.[3];

    beforeEach(() => {
      currentStateStore.currentSettings = { lang: 'LSQ', langFallback: 'F' };
      currentStateStore.currentLangObject = { isSignLanguage: true };
      jwStore.jwMepsLanguages = { list: [{ LanguageId: 420, Symbol: 'ASL' }] };
    });

    it('trusts a nested extract video language once verified against that extract database', async () => {
      const { processMissingMediaInfo } = await import('../jw-media');

      await processMissingMediaInfo({
        allMedia: [{ ...nestedExtractVideo }],
        // What getDocumentExtractItems now contributes: language data read
        // directly from the nested extract's own database (see
        // getExtractMultimedia / getMepsLanguagesByMediaItem in sqlite.ts).
        mepsLanguagesByMediaItem: [
          {
            IssueTagNumber: 0,
            KeySymbol: 'lrc',
            MepsLanguageIndex: 420,
            Track: 1,
          },
        ],
      });

      expect(getLoggedLanguageResolution()).toMatchObject({
        langsWritten: ['LSQ', 'ASL', 'F'],
      });
    });

    it('falls back straight to the configured fallback language when the nested video language cannot be verified', async () => {
      const { processMissingMediaInfo } = await import('../jw-media');

      await processMissingMediaInfo({
        allMedia: [{ ...nestedExtractVideo }],
        // No cross-reference data available for this KeySymbol at all (the
        // pre-fix behavior, and still correct when a MepsLanguageIndex truly
        // can't be verified for a sign-language congregation).
        mepsLanguagesByMediaItem: [],
      });

      expect(getLoggedLanguageResolution()).toMatchObject({
        langsWritten: ['LSQ', 'F'],
      });
    });
  });

  describe('JW Library language database', () => {
    const dir = '/pubs/jwlb_E';
    const zipPath = `${dir}/jwlb_E.zip`;
    const bundle = 'JWLibrary_15.9.54.0_x64_arm64.msixbundle';
    const msix = 'JWLibrary_15.9.54.0_x64.msix';
    // Trimmed-down listings of the real archives: each holds far more than
    // the one entry needed from it.
    const zipEntries: Record<string, Record<string, number>> = {
      [`${dir}/${bundle}`]: {
        'AppxBlockMap.xml': 1,
        'JWLibrary_15.9.54.0_ARM64.msix': 1,
        'JWLibrary_15.9.54.0_scale-100.msix': 1,
        [msix]: 1,
      },
      [zipPath]: {
        'Add-AppDevPackage.ps1': 1,
        [bundle]: 1,
        'Dependencies/x64/Microsoft.UI.Xaml.2.8.appx': 1,
        'JWLibrary_15.9.54.0_x64_arm64.cer': 1,
      },
    };
    const folderItem = (name: string, isDirectory = false) => ({
      isDirectory,
      isFile: !isDirectory,
      name,
      parentPath: dir,
    });
    const executeQueryMock = vi.fn();

    beforeEach(() => {
      getZipEntriesMock.mockImplementation(
        async (path: string) => zipEntries[path] ?? {},
      );
      unzipMock.mockImplementation(
        async (
          _input: string,
          _output: string,
          opts?: { includes?: string[] },
        ) => (opts?.includes ?? []).map((path) => ({ path })),
      );
      extractNestedZipEntryMock.mockResolvedValue({
        path: `${dir}/Data/mepsunit.db`,
      });
      executeQueryMock.mockResolvedValue([
        { LanguageId: 0, PrimaryIetfCode: 'EN', Symbol: 'E' },
      ]);
      Object.assign(globalThis.electronApi, {
        dirname: (path: string) => path.slice(0, path.lastIndexOf('/')),
        executeQuery: executeQueryMock,
        extname: (path: string) => path.slice(path.lastIndexOf('.')),
      });
    });

    it('extracts only the bundle, then reads the database from its x64 msix in place', async () => {
      const { extractMepsUnitDb } = await import('../jw-media');

      await expect(extractMepsUnitDb(zipPath)).resolves.toBe(
        `${dir}/Data/mepsunit.db`,
      );

      // MMM-V2-3MN: the msix itself is never written out.
      expect(unzipMock.mock.calls).toEqual([
        [zipPath, dir, { includes: [bundle] }],
      ]);
      expect(extractNestedZipEntryMock).toHaveBeenCalledWith(
        `${dir}/${bundle}`,
        msix,
        dir,
        { innerEntryNamePrefix: 'Data/', innerEntryNameSuffix: '.db' },
      );
    });

    it('stops without extracting anything when an archive lacks the expected entry', async () => {
      getZipEntriesMock.mockResolvedValue({ 'Install.ps1': 1 });
      const { extractMepsUnitDb } = await import('../jw-media');

      await expect(extractMepsUnitDb(zipPath)).resolves.toBeUndefined();
      expect(unzipMock).not.toHaveBeenCalled();
      expect(extractNestedZipEntryMock).not.toHaveBeenCalled();
    });

    describe('getJwMepsInfo', () => {
      beforeEach(async () => {
        Object.assign(currentStateStore, {
          currentSongbook: { pub: 'sjjm', signLanguage: false },
          downloadProgress: {},
        });
        Object.assign(jwStore, { jwLanguages: { list: [] } });
        const { getPublicationDirectory } = await import('src/utils/fs');
        vi.mocked(getPublicationDirectory).mockResolvedValue(dir);
        const { shouldUpdateList } = await import('stores/jw');
        vi.mocked(shouldUpdateList).mockReturnValue(true);
        pathExistsMock.mockResolvedValue(true);
        // The folder as earlier releases left it: an older JW Library's
        // bundle and a full extraction of its msix next to the download.
        readdirMock.mockResolvedValue([
          folderItem('.last-used'),
          folderItem('Assets', true),
          folderItem('Data', true),
          folderItem('JWLibrary.exe.config'),
          folderItem('JWLibrary_15.8.59.0_x64_arm64.msixbundle'),
          folderItem('jwlb_E.zip'),
        ]);
      });

      afterEach(() => {
        Reflect.deleteProperty(currentStateStore, 'currentSongbook');
        Reflect.deleteProperty(currentStateStore, 'downloadProgress');
        Reflect.deleteProperty(jwStore, 'jwLanguages');
      });

      it('stores the language list and removes everything but the download and the database', async () => {
        const { getJwMepsInfo } = await import('../jw-media');

        await getJwMepsInfo();

        expect(executeQueryMock).toHaveBeenCalledWith(
          `${dir}/Data/mepsunit.db`,
          expect.stringContaining('FROM Language'),
        );
        expect(jwStore.jwMepsLanguages).toEqual({
          list: [{ LanguageId: 0, PrimaryIetfCode: 'en', Symbol: 'E' }],
          updated: expect.any(Date),
        });
        expect(removeMock.mock.calls.map(([path]) => path).sort()).toEqual([
          `${dir}/Assets`,
          `${dir}/JWLibrary.exe.config`,
          `${dir}/JWLibrary_15.8.59.0_x64_arm64.msixbundle`,
        ]);
        expect(errorCatcherMock).not.toHaveBeenCalled();
      });

      it('keeps a longer stored list but still records the check', async () => {
        const storedList = [
          { LanguageId: 0, PrimaryIetfCode: 'en', Symbol: 'E' },
          { LanguageId: 1, PrimaryIetfCode: 'es', Symbol: 'S' },
        ];
        jwStore.jwMepsLanguages = { list: storedList, updated: new Date(0) };
        const { getJwMepsInfo } = await import('../jw-media');

        await getJwMepsInfo();

        expect(jwStore.jwMepsLanguages.list).toBe(storedList);
        expect(jwStore.jwMepsLanguages.updated?.getTime()).toBeGreaterThan(0);
      });

      it('still removes the leftovers when extraction fails', async () => {
        const lockError = Object.assign(new Error('EPERM'), { code: 'EPERM' });
        unzipMock.mockRejectedValueOnce(lockError);
        const { getJwMepsInfo } = await import('../jw-media');

        await getJwMepsInfo();

        expect(errorCatcherMock).toHaveBeenCalledWith(
          expect.objectContaining({ cause: lockError }),
          expect.anything(),
        );
        expect(executeQueryMock).not.toHaveBeenCalled();
        expect(removeMock).toHaveBeenCalledWith(`${dir}/JWLibrary.exe.config`);
      });

      it('says which archive could not be read, and its size on disk', async () => {
        // MMM-V2-3F9: all the main process's error says is that some zip
        // had no end-of-central-directory record.
        const notAZip = new Error(
          "Error invoking remote method 'unzip': Error: End of central directory record signature not found. Either not a zip file, or file is truncated.",
        );
        unzipMock.mockRejectedValueOnce(notAZip);
        statMock.mockResolvedValue({ size: 321896744 });
        const { getJwMepsInfo } = await import('../jw-media');

        await getJwMepsInfo();

        expect(errorCatcherMock).toHaveBeenCalledWith(
          expect.objectContaining({ cause: notAZip }),
          {
            contexts: {
              fn: {
                archiveOnDisk: { exists: true, size: 321896744 },
                archivePath: zipPath,
                jwlbZipPath: zipPath,
                name: 'getJwMepsInfo',
              },
            },
          },
        );
      });

      it('names the bundle when its msix could not be read', async () => {
        const gone = new Error(
          "Error invoking remote method 'extractNestedZipEntry': Error: ENOENT",
        );
        extractNestedZipEntryMock.mockRejectedValueOnce(gone);
        statMock.mockResolvedValue({ size: 258967366 });
        const { getJwMepsInfo } = await import('../jw-media');

        await getJwMepsInfo();

        expect(errorCatcherMock).toHaveBeenCalledWith(
          expect.objectContaining({ cause: gone }),
          {
            contexts: {
              fn: expect.objectContaining({
                archivePath: `${dir}/${bundle}`,
              }),
            },
          },
        );
      });

      it("never empties a folder that isn't JW Library's own", async () => {
        const { getPublicationDirectory } = await import('src/utils/fs');
        vi.mocked(getPublicationDirectory).mockResolvedValue('/pubs/Temp');
        const { getJwMepsInfo } = await import('../jw-media');

        await getJwMepsInfo();

        expect(removeMock).not.toHaveBeenCalled();
      });
    });
  });

  describe('watched .jwlplaylist import', () => {
    const TRUNCATED_ZIP = new Error(
      "Error invoking remote method 'unzip': Error: End of central directory record signature not found. Either not a zip file, or file is truncated.",
    );

    const mockPlaylistWatch = async () => {
      const media = await import('src/utils/media');
      vi.mocked(media.isVideo).mockReturnValue(false);
      vi.mocked(media.isAudio).mockReturnValue(false);
      vi.mocked(media.isImage).mockReturnValue(false);
      vi.mocked(media.isJwPlaylist).mockReturnValue(true);
      Object.assign(currentStateStore, {
        getDatedAdditionalMediaDirectory: vi.fn(async () => '/tmp/dated'),
      });
    };

    // MMM-V2-3F9: a playlist read mid-sync is truncated, and the next
    // watcher tick re-reads the completed file - transient, not corrupt.
    it('quietly skips a playlist that is still syncing instead of reporting it', async () => {
      await mockPlaylistWatch();
      unzipMock.mockRejectedValueOnce(TRUNCATED_ZIP);
      const { watchedItemMapper } = await import('../jw-media');

      const result = await watchedItemMapper(
        '2026-10-31',
        '/tmp/Visita.jwlplaylist',
      );

      expect(result).toEqual([]);
      expect(errorCatcherMock).not.toHaveBeenCalled();
      expect(createTemporaryNotificationMock).not.toHaveBeenCalled();
      expect(logMock).toHaveBeenCalledWith(
        expect.stringContaining('still syncing'),
        'watchedFolder',
        'warn',
        expect.anything(),
      );
    });

    it('still reports a genuine playlist failure to Sentry and tells the user', async () => {
      await mockPlaylistWatch();
      unzipMock.mockRejectedValueOnce(new Error('bad zip'));
      const { watchedItemMapper } = await import('../jw-media');

      const result = await watchedItemMapper(
        '2026-10-31',
        '/tmp/Visita.jwlplaylist',
      );

      expect(result).toEqual([]);
      expect(errorCatcherMock).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          contexts: expect.objectContaining({
            fn: expect.objectContaining({ name: 'getMediaFromJwPlaylist' }),
          }),
        }),
      );
      expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
        expect.objectContaining({ group: 'jwPlaylistWatchedImportFailed' }),
      );
    });
  });
});

// MMM-V2-3N2: the download status getPubMediaLinks flags, read for the
// songbook background music plays from.
describe('isSongbookDownloadFailed', () => {
  const withSongbookProgress = (
    downloadProgress: Record<string, { error?: boolean }>,
  ) => {
    Object.assign(currentStateStore, {
      currentSongbook: { fileformat: 'MP3', pub: 'sjjm' },
      downloadProgress,
    });
    onTestFinished(() => {
      Object.assign(currentStateStore, {
        currentSongbook: undefined,
        downloadProgress: undefined,
      });
    });
  };

  it("is true once the songbook's song list failed to download", async () => {
    withSongbookProgress({ sjjm_T_MP3: { error: true } });
    const { getPubId } = await import('src/utils/jw');
    vi.mocked(getPubId).mockReturnValue('sjjm_T_MP3');
    const { isSongbookDownloadFailed } = await import('../jw-media');

    expect(isSongbookDownloadFailed('T')).toBe(true);
    expect(getPubId).toHaveBeenCalledWith(
      { fileformat: 'MP3', langwritten: 'T', maxTrack: 0, pub: 'sjjm' },
      true,
    );
  });

  it('is false while it downloads, or for another publication', async () => {
    withSongbookProgress({
      sjjm_T_MP3: { error: false },
      w_T_20261100_JWPUB: { error: true },
    });
    const { getPubId } = await import('src/utils/jw');
    vi.mocked(getPubId).mockReturnValue('sjjm_T_MP3');
    const { isSongbookDownloadFailed } = await import('../jw-media');

    expect(isSongbookDownloadFailed('T')).toBe(false);
  });
});
