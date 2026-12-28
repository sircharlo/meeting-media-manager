import type { MultimediaItem, PathProbe, Publication } from 'src/types';

import { fetchPubMediaLinks, fetchRaw } from 'src/utils/api';
import { findBestResolution, isMediaLink } from 'src/utils/jw';
import { findDb } from 'src/utils/sqlite';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const errorCatcherMock = vi.fn();
const logMock = vi.fn();
const updateLookupPeriodMock = vi.fn();
const formatDateMock = vi.fn(
  (date: Date) => date.toISOString().split('T')[0] ?? '',
);
const isInPastMock = vi.fn(() => false);
const pathExistsMock = vi.fn(async () => false);
const statMock = vi.fn();
const downloadFileMock = vi.fn();
const joinMock = vi.fn((...parts: string[]) => parts.join('/'));
const basenameMock = vi.fn(
  (value: string) => value.split(/[\\/]/).pop() ?? value,
);
const extnameMock = vi.fn(() => '.mp4');
const isUsablePathMock = vi.fn(async () => true);
const inspectPathMock = vi.fn<(path: string) => Promise<PathProbe>>();

const currentStateStore = {
  currentCongregation: '',
  currentLangObject: undefined as undefined | { isSignLanguage?: boolean },
  currentSettings: {} as Record<string, unknown>,
  currentSongbook: undefined as
    undefined | { fileformat?: string; pub?: string },
  downloadProgress: {} as Record<
    string,
    {
      complete?: boolean;
      error?: boolean;
      filename?: string;
      loaded?: number;
      total?: number;
    }
  >,
  extractedFiles: {} as Record<string, string | undefined>,
  getMeetingType: vi.fn((): null | string => null),
  meetingCheckStatus: {} as Record<string, string>,
  online: true,
};

const jwStore = {
  jwBibleFiles: {} as Record<
    string,
    undefined | { list: Partial<Publication>[]; updated: Date }
  >,
  jwLanguages: { list: [] as { isSignLanguage?: boolean; langcode: string }[] },
  jwMepsLanguages: { list: [] as { LanguageId: number; Symbol: string }[] },
  jwSongs: {} as Record<string, undefined | { list: unknown[]; updated: Date }>,
  lookupPeriod: {} as Record<string, unknown[]>,
  urlVariables: {} as Record<string, string>,
};

vi.mock('boot/globals', () => ({
  queues: { meetings: {} as Record<string, unknown> },
}));

vi.mock('boot/i18n', () => ({
  i18n: {
    global: {
      t: vi.fn((key: string) => key),
    },
  },
}));

vi.mock('src/constants/jw', () => ({
  FEB_2023: '',
  FOOTNOTE_TARGET_PARAGRAPH: 0,
  LAST_SONG_ORDINAL: 0,
  LONG_MEDIA_DURATION: 0,
  MAX_SONGS: 100,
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
  isReplacedByMemorial: vi.fn(() => false),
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
  createTemporaryNotification: vi.fn(),
}));

vi.mock('src/helpers/usage', () => ({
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
  dateFromString: vi.fn((value: Date) => value),
  datesAreSame: vi.fn(),
  formatDate: formatDateMock,
  getDateDiff: vi.fn(() => 0),
  getSpecificWeekday: vi.fn((date: Date) => date),
  isInPast: isInPastMock,
  subtractFromDate: vi.fn(),
}));

vi.mock('src/utils/fs', () => ({
  findFile: vi.fn(),
  getPublicationDirectory: vi.fn(async () => '/pub-dir'),
  getTempPath: vi.fn(async () => '/tmp'),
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

vi.mock('../meeting-folders', () => ({
  applyPendingMeetingFolderMoves: vi.fn(async () => undefined),
  removeUnusedMovedMeetingFolders: vi.fn(async () => undefined),
}));
vi.mock('../media-sections', () => ({
  createMeetingSections: vi.fn(),
}));

describe('jw-media edge cases', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    currentStateStore.currentCongregation = '';
    currentStateStore.currentLangObject = undefined;
    currentStateStore.currentSettings = {};
    currentStateStore.currentSongbook = { fileformat: 'MP4', pub: 'sjjm' };
    currentStateStore.downloadProgress = {};
    currentStateStore.extractedFiles = {};
    currentStateStore.getMeetingType.mockReturnValue(null);
    currentStateStore.meetingCheckStatus = {};
    jwStore.lookupPeriod = {};
    jwStore.jwBibleFiles = {};
    jwStore.jwSongs = {};
    jwStore.jwMepsLanguages = { list: [] };
    jwStore.jwLanguages = { list: [] };
    isInPastMock.mockReturnValue(false);
    pathExistsMock.mockResolvedValue(false);
    isUsablePathMock.mockResolvedValue(true);
    inspectPathMock.mockReset().mockResolvedValue({ usable: true });
    formatDateMock.mockImplementation(
      (date: Date) => date.toISOString().split('T')[0] ?? '',
    );

    vi.stubGlobal('electronApi', {
      basename: basenameMock,
      changeExt: vi.fn(),
      dirname: vi.fn(),
      downloadFile: downloadFileMock,
      executeQuery: vi.fn(() => []),
      extname: extnameMock,
      extractNestedZipEntry: vi.fn(),
      fileUrlToPath: vi.fn(),
      fs: {
        copy: vi.fn(),
        ensureDir: vi.fn(),
        pathExists: pathExistsMock,
        readdir: vi.fn(async () => []),
        remove: vi.fn(),
        rename: vi.fn(),
        stat: statMock,
      },
      getZipEntries: vi.fn(),
      inspectPath: inspectPathMock,
      isUsablePath: isUsablePathMock,
      join: joinMock,
      pathToFileURL: vi.fn((path: string) => `file://${path}`),
      readdir: vi.fn(async () => []),
      setElectronUrlVariables: vi.fn(),
      unzip: vi.fn(),
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('paragraph number detection', () => {
    it.each([
      ['Korean-shaped reference', '(11항 참조)', '11'],
      ['Spanish-shaped reference', '(Vea el párrafo 7)', '7'],
      ['Russian-shaped reference', '(Смотрите абзац 6.)', '6'],
    ])(
      '%s uses the numeric reference fragment',
      async (_name, caption, expected) => {
        const { getParagraphNumbers } = await import('../jw-media');

        expect(getParagraphNumbers(Number(expected), caption)).toBe(
          Number(expected),
        );
      },
    );

    it('returns no tag value for a stray multilingual caption number', async () => {
      const { getParagraphNumbers } = await import('../jw-media');

      expect(getParagraphNumbers('', '삽화 가: 40개 이상의 셈어식 이름')).toBe(
        '',
      );
      expect(getParagraphNumbers('', 'Picture A: about 1500 B.C.E.')).toBe('');
      expect(
        getParagraphNumbers('', 'Picture B: about 80 kilometers to Jogbehah'),
      ).toBe('');
    });

    it('supports explicit paragraph symbols and ranges without translated words', async () => {
      const { getParagraphNumbers } = await import('../jw-media');

      expect(getParagraphNumbers('', '¶ 11-12')).toBe('11-12');
      expect(getParagraphNumbers('', 'P. 3')).toBe(3);
      expect(getParagraphNumbers(4, 'Vea los párrafos 4 y 5')).toBe('4 y 5');
      expect(getParagraphNumbers(4, 'Смотрите абзацы 4, 5.')).toBe('4, 5');
    });

    it.each([
      [5, 'A collage (See paragraphs 5, 8, 12)*', '5, 8, 12'],
      [6, 'A collage (See paragraphs 6, 9-10, 13-14)*', '6, 9-10, 13-14'],
      [4, 'Una escena (Vea los párrafos 4, 5 y 7).', '4, 5 y 7'],
    ])(
      'keeps every paragraph of a list (¶ %i, "%s")',
      async (label, caption, expected) => {
        const { getParagraphNumbers } = await import('../jw-media');

        expect(getParagraphNumbers(label, caption)).toBe(expected);
      },
    );
  });

  describe('background-music library cache fallback', () => {
    it('falls back to the persisted song list when the live fetch fails', async () => {
      vi.mocked(fetchPubMediaLinks).mockResolvedValue(null);
      vi.mocked(isMediaLink).mockReturnValue(true);
      vi.mocked(findBestResolution).mockImplementation((links) => links?.[0]);

      const cachedSongs = [
        {
          file: { url: 'https://cdn/sjjm_E_001.mp4' },
          filesize: 1000,
          title: 'Song 1',
          track: 1,
        },
        {
          file: { url: 'https://cdn/sjjm_E_002.mp4' },
          filesize: 2000,
          title: 'Song 2',
          track: 2,
        },
      ];
      jwStore.jwSongs = { E: { list: cachedSongs, updated: new Date() } };

      const { fetchBackgroundMusicSongLibrary } = await import('../jw-media');
      const result = await fetchBackgroundMusicSongLibrary('E');

      expect(result.length).toBeGreaterThan(0);
      expect(result.map((s) => s.track)).toEqual(
        expect.arrayContaining([1, 2]),
      );
    });

    it('returns an empty library when there is nothing cached to fall back to either', async () => {
      vi.mocked(fetchPubMediaLinks).mockResolvedValue(null);
      jwStore.jwSongs = {};

      const { fetchBackgroundMusicSongLibrary } = await import('../jw-media');
      const result = await fetchBackgroundMusicSongLibrary('E');

      expect(result).toEqual([]);
    });

    it('prefers the live result over the cache when the live fetch succeeds', async () => {
      vi.mocked(isMediaLink).mockReturnValue(true);
      vi.mocked(findBestResolution).mockImplementation((links) => links?.[0]);
      vi.mocked(fetchPubMediaLinks).mockResolvedValue({
        files: {
          E: {
            MP4: [
              {
                file: { url: 'https://cdn/live.mp4' },
                filesize: 500,
                title: 'Live song',
                track: 9,
              },
            ],
          },
        },
      } as never);

      jwStore.jwSongs = {
        E: {
          list: [
            {
              file: { url: 'https://cdn/cached.mp4' },
              filesize: 1000,
              title: 'Cached song',
              track: 1,
            },
          ],
          updated: new Date(),
        },
      };

      const { fetchBackgroundMusicSongLibrary } = await import('../jw-media');
      const result = await fetchBackgroundMusicSongLibrary('E');

      expect(result.map((s) => s.track)).toContain(9);
      expect(result.map((s) => s.track)).not.toContain(1);
    });
  });

  describe('fetchMedia queue handling', () => {
    it('leaves an already-complete cached day untouched while another day in the same batch fails', async () => {
      const futureDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
      const completeDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

      const cachedSections = [
        {
          config: { uniqueId: 'imported-media' },
          items: [{ source: 'watched', uniqueId: 'existing-1' }],
        },
      ];

      currentStateStore.currentCongregation = 'cong-1';
      currentStateStore.getMeetingType.mockReturnValue('we');
      jwStore.urlVariables = {
        base: 'jw.org',
        mediator: 'https://b.jw-cdn.org/apis/mediator',
      };
      jwStore.lookupPeriod = {
        'cong-1': [
          {
            date: completeDate,
            mediaSections: cachedSections,
            status: 'complete',
          },
          {
            date: futureDate,
            mediaSections: [],
            status: null,
          },
        ],
      };

      const { fetchMedia } = await import('../jw-media');
      await fetchMedia();

      const days = jwStore.lookupPeriod['cong-1'] as {
        date: Date;
        mediaSections: unknown[];
        status: null | string;
      }[];
      const completeDay = days.find((d) => d.date === completeDate);
      const refreshedDay = days.find((d) => d.date === futureDate);

      // The already-complete day was never a refresh candidate, so its
      // cached mediaSections must survive completely untouched.
      expect(completeDay?.status).toBe('complete');
      expect(completeDay?.mediaSections).toBe(cachedSections);

      // The other day was refreshed; with no real db/mediator wiring in
      // this test it resolves as an error, but it must resolve - not hang.
      expect(refreshedDay?.status).toBe('error');

      // Neither day's meetingCheckStatus is left stuck on 'checking'.
      expect(Object.values(currentStateStore.meetingCheckStatus)).not.toContain(
        'checking',
      );
    });

    it('does not leave meetingCheckStatus stuck on checking when formatDate throws mid-batch', async () => {
      const dayA = { date: new Date(), mediaSections: [], status: null };
      const dayB = {
        date: new Date(Date.now() + 24 * 60 * 60 * 1000),
        mediaSections: [],
        status: null,
      };

      currentStateStore.currentCongregation = 'cong-1';
      currentStateStore.getMeetingType.mockReturnValue('we');
      jwStore.urlVariables = {
        base: 'jw.org',
        mediator: 'https://b.jw-cdn.org/apis/mediator',
      };
      jwStore.lookupPeriod = { 'cong-1': [dayA, dayB] };

      // First call (dedupe pass) succeeds normally; the second real call -
      // marking dayB 'checking' - throws, matching a malformed date mid-batch.
      let calls = 0;
      formatDateMock.mockImplementation((date: Date) => {
        calls++;
        if (calls > 2 && date === dayB.date) {
          throw new Error('malformed date');
        }
        return date.toISOString().split('T')[0] ?? '';
      });

      const { fetchMedia } = await import('../jw-media');
      await fetchMedia();

      expect(errorCatcherMock).toHaveBeenCalled();
      expect(Object.values(currentStateStore.meetingCheckStatus)).not.toContain(
        'checking',
      );
    });

    // MMM-V2-3JJ: a fetch running while the cache was cleared lost the files
    // it was reading.
    it('waits for a cache clear to finish before it picks the days to fetch', async () => {
      currentStateStore.currentCongregation = 'cong-1';
      currentStateStore.getMeetingType.mockReturnValue('we');
      jwStore.urlVariables = {
        base: 'jw.org',
        mediator: 'https://b.jw-cdn.org/apis/mediator',
      };
      jwStore.lookupPeriod = {
        'cong-1': [{ date: new Date(), mediaSections: [], status: null }],
      };

      const { fetchMedia } = await import('../jw-media');
      const { runCacheClear } = await import('../cache-clear-lock');
      let finishClear = () => {
        /* empty */
      };
      const clear = runCacheClear(
        () =>
          new Promise<void>((resolve) => {
            finishClear = resolve;
          }),
      );

      const fetch = fetchMedia();
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 20);
      });
      expect(updateLookupPeriodMock).not.toHaveBeenCalled();

      finishClear();
      await clear;
      await fetch;
      expect(updateLookupPeriodMock).toHaveBeenCalledOnce();
      expect(Object.values(currentStateStore.meetingCheckStatus)).toEqual([
        'error',
      ]);
    });

    it('picks the days again when the cache was cleared while it picked them', async () => {
      const day = {
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        mediaSections: [] as unknown[],
        status: 'complete' as null | string,
      };
      currentStateStore.currentCongregation = 'cong-1';
      jwStore.urlVariables = {
        base: 'jw.org',
        mediator: 'https://b.jw-cdn.org/apis/mediator',
      };
      jwStore.lookupPeriod = { 'cong-1': [day] };

      const { fetchMedia } = await import('../jw-media');
      const { runCacheClear } = await import('../cache-clear-lock');
      let finishClear = () => {
        /* empty */
      };
      let clear: Promise<void> | undefined;
      currentStateStore.getMeetingType.mockImplementation(() => {
        clear ??= runCacheClear(
          () =>
            new Promise<void>((resolve) => {
              finishClear = () => {
                day.status = null; // as clearing the whole cache does
                resolve();
              };
            }),
        );
        return 'we';
      });

      const fetch = fetchMedia();
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 20);
      });
      expect(currentStateStore.meetingCheckStatus).toEqual({});

      finishClear();
      await clear;
      await fetch;
      // Fetched after all, which fails here without a database to read.
      expect(Object.values(currentStateStore.meetingCheckStatus)).toEqual([
        'error',
      ]);
    });

    it('does not abort days an overlapping run queued after its own days were done', async () => {
      currentStateStore.currentCongregation = 'cong-1';
      currentStateStore.currentSettings = {
        enableFolderWatcher: true,
        folderToWatch: '/watched',
      };
      jwStore.urlVariables = {
        base: 'jw.org',
        mediator: 'https://b.jw-cdn.org/apis/mediator',
      };

      const { fetchMedia } = await import('../jw-media');
      const { queues } = await import('boot/globals');

      // Another fetchMedia() run queues its days on the shared congregation
      // queue while this one, already past onIdle(), checks the watched
      // folder. Two days take both concurrency slots, so the third waits.
      let releaseRunningDays = () => {
        /* empty */
      };
      const runningDays = new Promise<void>((resolve) => {
        releaseRunningDays = resolve;
      });
      let overlappingDays: Promise<string>[] = [];
      isUsablePathMock.mockImplementationOnce(async () => {
        const queue = queues.meetings['cong-1'];
        if (!queue) throw new Error('meeting queue missing');
        overlappingDays = ['a', 'b', 'c'].map((day) =>
          queue.add(async () => {
            await runningDays;
            return day;
          }),
        );
        return false;
      });

      await fetchMedia();
      releaseRunningDays();

      await expect(Promise.all(overlappingDays)).resolves.toEqual([
        'a',
        'b',
        'c',
      ]);
    });
  });

  describe("a meeting's program", () => {
    const PAGE = '<header><div class="du-bgColor--indigo-600"></div></header>';
    const STYLES = '.du-bgColor--indigo-600{background-color:#3f3c6d}';
    const extractFromRemoteJwpub = vi.fn();
    const remove = vi.fn(async () => undefined);
    const dayWithMedia = () => ({
      date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      mediaSections: [
        {
          config: { uniqueId: 'wt' },
          items: [{ source: 'dynamic', uniqueId: 'picture' }],
        },
      ],
      program: undefined as unknown,
      status: 'complete',
    });

    /** Languages the EPUB is published in, and what its page says. */
    const setUp = async (languages: string[], page = PAGE) => {
      vi.mocked(findDb).mockResolvedValue('/pub-dir/w.db');
      vi.mocked(isMediaLink).mockReturnValue(true);
      const { subtractFromDate } = await import('src/utils/date');
      vi.mocked(subtractFromDate).mockImplementation((date) => date as Date);
      pathExistsMock.mockResolvedValue(true);
      const meetingYear = dayWithMedia().date.getUTCFullYear();
      vi.mocked(fetchPubMediaLinks).mockImplementation(
        async ({ fileformat, langwritten }) =>
          (fileformat === 'EPUB' && languages.includes(langwritten)
            ? {
                files: {
                  [langwritten]: {
                    EPUB: [
                      {
                        file: {
                          checksum: 'abc',
                          url: `https://cdn.test/w_${langwritten}.epub`,
                        },
                        filesize: 5000,
                      },
                    ],
                  },
                },
              }
            : null) as unknown as Publication,
      );
      extractFromRemoteJwpub
        .mockReset()
        .mockImplementation(
          async (_source, dir: string, { names }: { names: string[] }) => ({
            files: names.map((name) => `${dir}/${name}`),
            ok: true,
          }),
        );
      const electronApi = globalThis.electronApi;
      vi.stubGlobal('electronApi', {
        ...electronApi,
        executeQuery: vi.fn((_db: string, sql: string) => {
          if (sql.startsWith('PRAGMA')) return [];
          if (sql.includes('MepsDocumentId')) {
            return [{ MepsDocumentId: 2026761 }];
          }
          // The formatDate of this file gives '2027-01-04': read as 2027.
          return [{ DocumentId: 3, FirstDateOffset: meetingYear }];
        }),
        extractFromRemoteJwpub,
        fs: {
          ...electronApi.fs,
          readFile: vi.fn(async (path: string) =>
            path.endsWith('.css') ? STYLES : page,
          ),
          remove,
        },
        // The issue itself was downloaded with the media.
        getZipEntries: vi.fn(async () => ({ contents: 1 })),
        isSqliteDbCorrupt: vi.fn(async () => false),
        readdir: vi.fn(async () => [{ isFile: true, name: 'w.jwpub' }]),
      });
    };

    const fetchDay = async (day: ReturnType<typeof dayWithMedia>) => {
      currentStateStore.currentCongregation = 'cong-1';
      currentStateStore.getMeetingType.mockReturnValue('we');
      jwStore.urlVariables = {
        base: 'example.org',
        mediator: 'https://mediator.test',
        pubMedia: 'https://pub-media.test',
      };
      jwStore.lookupPeriod = { 'cong-1': [day] };
      const { fetchMedia } = await import('../jw-media');
      await fetchMedia();
    };

    it('is read for a day whose media is already there, in the written language of a sign language', async () => {
      await setUp(['F', 'E']);
      currentStateStore.currentSettings = { lang: 'LSQ' };
      const day = dayWithMedia();
      const sections = day.mediaSections;
      await fetchDay(day);

      await vi.waitFor(() =>
        expect(day.program).toEqual({
          lang: 'LSQ',
          meeting: 'we',
          wtColor: '#3f3c6d',
        }),
      );
      expect(extractFromRemoteJwpub).toHaveBeenCalledOnce();
      expect(extractFromRemoteJwpub.mock.calls[0]?.[0]).toMatchObject({
        url: 'https://cdn.test/w_F.epub',
      });
      expect(extractFromRemoteJwpub.mock.calls[0]?.[2]).toEqual({
        epub: true,
        names: ['OEBPS/2026761.xhtml', 'OEBPS/css/epubs.css'],
      });
      expect(day.mediaSections).toBe(sections);
      expect(day.status).toBe('complete');
      await vi.waitFor(() => expect(remove).toHaveBeenCalled());
    });

    it('is not looked for offline, which would show a failed download', async () => {
      await setUp(['E']);
      currentStateStore.currentSettings = { lang: 'E' };
      currentStateStore.online = false;
      const day = dayWithMedia();
      await fetchDay(day);
      currentStateStore.online = true;
      expect(fetchPubMediaLinks).not.toHaveBeenCalled();
      expect(currentStateStore.downloadProgress).toEqual({});
      expect(day.program).toBeUndefined();
    });

    it('is left for later when the EPUB is not published', async () => {
      await setUp([]);
      currentStateStore.currentSettings = { lang: 'F' };
      const day = dayWithMedia();
      await fetchDay(day);
      await vi.waitFor(() =>
        expect(fetchPubMediaLinks).toHaveBeenCalledWith(
          expect.objectContaining({ fileformat: 'EPUB', langwritten: 'E' }),
          expect.any(String),
          true,
        ),
      );
      await Promise.resolve();
      expect(day.program).toBeUndefined();
      expect(errorCatcherMock).not.toHaveBeenCalled();
    });

    it('is reported once, with what was found, when the page is not as expected', async () => {
      await setUp(['E'], '<header></header>');
      currentStateStore.currentSettings = { lang: 'E' };
      const day = dayWithMedia();
      await fetchDay(day);
      await vi.waitFor(() =>
        expect(day.program).toEqual({ lang: 'E', meeting: 'we' }),
      );
      expect(errorCatcherMock.mock.calls[0]?.[1]).toMatchObject({
        contexts: { fn: { found: { E: 'banner classes: ' } } },
      });

      await fetchDay(day);
      expect(extractFromRemoteJwpub).toHaveBeenCalledOnce();
    });

    describe("a meeting's program that can't be read", () => {
      it.each([
        ['the EPUB', 'extractFromRemoteJwpub'],
        ['the database', 'executeQuery'],
      ])(
        'leaves the day as it was when reading %s fails',
        async (_what, method) => {
          await setUp(['E']);
          const read = vi.fn(async () => {
            throw new Error('Broken');
          });
          vi.stubGlobal('electronApi', {
            ...globalThis.electronApi,
            [method]: read,
          });
          currentStateStore.currentSettings = { lang: 'E' };
          const day = dayWithMedia();
          const before = structuredClone(day);
          await fetchDay(day);

          await vi.waitFor(() => expect(read).toHaveBeenCalled());
          await new Promise((resolve) => {
            setTimeout(resolve, 50);
          });
          expect(day).toEqual(before);
        },
      );

      it('is looked for in the next language', async () => {
        await setUp(['F', 'E']);
        const { readFile } = globalThis.electronApi.fs;
        vi.mocked(readFile)
          .mockResolvedValueOnce('<header></header>')
          .mockResolvedValueOnce('');
        currentStateStore.currentSettings = { lang: 'F' };
        const day = dayWithMedia();
        await fetchDay(day);

        await vi.waitFor(() =>
          expect(day.program).toEqual({
            lang: 'F',
            meeting: 'we',
            wtColor: '#3f3c6d',
          }),
        );
        expect(errorCatcherMock.mock.calls[0]?.[1]).toMatchObject({
          contexts: { fn: { found: { F: 'banner classes: ' } } },
        });
      });
    });
  });

  describe('stalled download detection', () => {
    it('resolves as an error after sustained zero progress instead of hanging forever', async () => {
      vi.useFakeTimers();
      downloadFileMock.mockResolvedValue({ key: 'dl-1', saveDir: '/dir' });
      currentStateStore.downloadProgress = { 'dl-1': {} };

      const { downloadFileIfNeeded } = await import('../jw-media');
      const promise = downloadFileIfNeeded({
        dir: '/dir',
        size: 1000,
        url: 'https://cdn/file.mp4',
      });

      // Let the download start and the initial progress entry get seeded.
      await vi.advanceTimersByTimeAsync(0);

      // Zero progress for the whole stall window.
      await vi.advanceTimersByTimeAsync(46000);

      const result = await promise;
      expect(result).toEqual({ error: true, path: expect.any(String) });
    });

    it('does not treat a genuinely slow (but progressing) download as stalled', async () => {
      vi.useFakeTimers();
      downloadFileMock.mockResolvedValue({ key: 'dl-2', saveDir: '/dir' });
      currentStateStore.downloadProgress = { 'dl-2': {} };
      statMock.mockResolvedValue({ size: 1000 });

      const { downloadFileIfNeeded } = await import('../jw-media');
      const promise = downloadFileIfNeeded({
        dir: '/dir',
        size: 1000,
        url: 'https://cdn/file.mp4',
      });

      await vi.advanceTimersByTimeAsync(0);

      // Trickle in progress well inside the stall window each time, so it
      // never goes 45s without an update, then finish.
      for (let i = 1; i <= 4; i++) {
        currentStateStore.downloadProgress['dl-2'] = {
          ...currentStateStore.downloadProgress['dl-2'],
          loaded: i * 100,
        };
        await vi.advanceTimersByTimeAsync(20000);
      }
      pathExistsMock.mockResolvedValue(true);
      currentStateStore.downloadProgress['dl-2'] = {
        ...currentStateStore.downloadProgress['dl-2'],
        complete: true,
      };
      await vi.advanceTimersByTimeAsync(1000);

      const result = await promise;
      expect(result).toMatchObject({ new: true });
    });
  });

  // MMM-V2-3QB: a folder that couldn't be written to once was remembered as
  // unusable until M³ restarted, and the report didn't say why.
  describe("a publication folder that can't be used", () => {
    const FULL_DISK: PathProbe = {
      code: 'ENOSPC',
      message: "ENOSPC: no space left on device, mkdir '/dir/.cache-test'",
      stage: 'write',
      usable: false,
    };

    // A file that's already there, so nothing is left to download once the
    // folder can be used.
    const download = async () => {
      pathExistsMock.mockResolvedValue(true);
      statMock.mockResolvedValue({ size: 1000 });
      const { downloadFileIfNeeded } = await import('../jw-media');
      return downloadFileIfNeeded({
        dir: '/dir',
        size: 1000,
        url: 'https://cdn/file.mp4',
      });
    };

    it('is checked again on the next try', async () => {
      vi.useFakeTimers({ toFake: ['Date'] });
      inspectPathMock.mockResolvedValueOnce(FULL_DISK);

      await expect(download()).resolves.toMatchObject({ error: true });
      vi.setSystemTime(Date.now() + 30_000);
      await expect(download()).resolves.toEqual({
        new: false,
        path: '/dir/file.mp4',
      });
    });

    // A refresh queues many files to the same folder: they don't each write a
    // test file to it, or wait for a network drive that's gone to answer.
    it('is not checked again for each file queued with the one that found it', async () => {
      vi.useFakeTimers({ toFake: ['Date'] });
      inspectPathMock.mockResolvedValue(FULL_DISK);

      await expect(download()).resolves.toMatchObject({ error: true });
      vi.setSystemTime(Date.now() + 29_000);
      await expect(download()).resolves.toMatchObject({ error: true });

      expect(inspectPathMock).toHaveBeenCalledExactlyOnceWith('/dir');
    });

    it('is not checked again for each file once it can be used', async () => {
      await download();
      await download();

      expect(inspectPathMock).toHaveBeenCalledExactlyOnceWith('/dir');
    });

    it("is reported with the folder's own error", async () => {
      inspectPathMock.mockResolvedValueOnce(FULL_DISK);

      await download();

      expect(errorCatcherMock).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({
          code: 'ENOSPC',
          message: "ENOSPC: no space left on device, mkdir '/dir/.cache-test'",
        }),
        {
          contexts: {
            fn: expect.objectContaining({
              dir: '/dir',
              failedProbeStage: 'write',
              name: 'downloadFileIfNeeded',
            }),
          },
        },
      );
    });
  });

  describe('a file whose size the website lists wrong', () => {
    const url = 'https://cdn/file.mp4';

    const serverSays = (size: number) =>
      vi
        .mocked(fetchRaw)
        .mockResolvedValue(
          new Response(null, { headers: { 'content-length': `${size}` } }),
        );

    const download = async () => {
      vi.useFakeTimers();
      downloadFileMock.mockResolvedValue({ key: 'dl', saveDir: '/dir' });
      const { downloadFileIfNeeded } = await import('../jw-media');
      const promise = downloadFileIfNeeded({ dir: '/dir', size: 1000, url });
      await vi.advanceTimersByTimeAsync(0);
      pathExistsMock.mockResolvedValue(true);
      currentStateStore.downloadProgress.dl = { complete: true };
      await vi.advanceTimersByTimeAsync(5000);
      return promise;
    };

    it('uses the download when the server gives its size', async () => {
      statMock.mockResolvedValue({ size: 990 });
      serverSays(990);

      await expect(download()).resolves.toEqual({
        new: true,
        path: '/dir/file.mp4',
      });
      expect(fetchRaw).toHaveBeenCalledWith(url, { method: 'HEAD' }, true);
    });

    it('still refuses a download that was cut short', async () => {
      statMock.mockResolvedValue({ size: 400 });
      serverSays(990);

      await expect(download()).resolves.toEqual({
        error: true,
        path: '/dir/file.mp4',
      });
    });

    it('does not ask the server about a file with the listed size', async () => {
      statMock.mockResolvedValue({ size: 1000 });

      await expect(download()).resolves.toMatchObject({ new: true });
      expect(fetchRaw).not.toHaveBeenCalled();
    });

    it('does not download a complete file again', async () => {
      pathExistsMock.mockResolvedValue(true);
      statMock.mockResolvedValue({ size: 990 });
      serverSays(990);
      const { downloadFileIfNeeded } = await import('../jw-media');

      await expect(
        downloadFileIfNeeded({ dir: '/dir', size: 1000, url }),
      ).resolves.toEqual({ new: false, path: '/dir/file.mp4' });
      expect(downloadFileMock).not.toHaveBeenCalled();
    });

    it('plays background music from the file on disk', async () => {
      pathExistsMock.mockResolvedValue(true);
      statMock.mockResolvedValue({ size: 990 });
      serverSays(990);
      const { resolveBackgroundMusicPlaybackUrl } = await import('../jw-media');

      await expect(
        resolveBackgroundMusicPlaybackUrl({
          filesize: 1000,
          path: '/dir/file.mp4',
          remoteUrl: url,
          title: 'Song 1',
          track: 1,
        }),
      ).resolves.toBe('file:///dir/file.mp4');
      expect(downloadFileMock).not.toHaveBeenCalled();
    });
  });

  it("plays the demo's background music without downloading it", async () => {
    vi.stubGlobal('electronApi', {
      ...globalThis.electronApi,
      isDemoMode: true,
    });
    try {
      const { downloadBackgroundMusic, resolveBackgroundMusicPlaybackUrl } =
        await import('../jw-media');
      downloadBackgroundMusic();

      await expect(
        resolveBackgroundMusicPlaybackUrl({
          path: 'demo.wav',
          remoteUrl: 'data:audio/wav;base64,',
          title: 'Demo',
        }),
      ).resolves.toBe('data:audio/wav;base64,');
      expect(downloadFileMock).not.toHaveBeenCalled();
      expect(vi.mocked(fetchPubMediaLinks)).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });

  describe('Bible book list with a fallback language', () => {
    // X is the congregation's language and Y its fallback language. Book 10
    // is only recorded in Y, book 30 only in X, book 20 in neither, and every
    // other book in both.
    const allBooks = Array.from({ length: 66 }, (_, i) => i + 1);
    const recordedBooks: Record<string, number[]> = {
      X: allBooks.filter((booknum) => booknum !== 10 && booknum !== 20),
      Y: allBooks.filter((booknum) => booknum !== 20 && booknum !== 30),
    };
    const localBookName = (booknum: number) => `Local name of book ${booknum}`;

    const getBibleBookList = async () => {
      const { getBibleMedia } = await import('../jw-media');
      return (await getBibleMedia()) ?? [];
    };

    beforeEach(() => {
      currentStateStore.currentSettings = { lang: 'X', langFallback: 'Y' };
      vi.mocked(fetchPubMediaLinks).mockImplementation(async (publication) => {
        const { booknum, fileformat, langwritten } = publication;
        // The study Bible JWPUBs (for the local book names) come from the
        // copy already on disk, mocked below.
        if (fileformat !== 'MP3' || !booknum) return null;
        if (!recordedBooks[langwritten]?.includes(booknum)) return null;
        return {
          booknum,
          files: { [langwritten]: { MP3: [] } },
          pubName: `${langwritten} book ${booknum}`,
        } as unknown as Publication;
      });

      // A study Bible already downloaded and extracted, holding the local
      // book names.
      pathExistsMock.mockResolvedValue(true);
      vi.mocked(findDb).mockResolvedValue('/pub-dir/nwt.db');
      vi.stubGlobal('electronApi', {
        ...globalThis.electronApi,
        executeQuery: vi.fn(async () =>
          Array.from({ length: 66 }, (_, i) => ({
            ChapterNumber: i + 1,
            Title: localBookName(i + 1),
          })),
        ),
        getZipEntries: vi.fn(async () => ({ contents: 100 })),
        isSqliteDbCorrupt: vi.fn(async () => false),
        readdir: vi.fn(async () => [{ name: 'nwt.jwpub' }]),
      });
    });

    afterEach(() => {
      vi.mocked(fetchPubMediaLinks).mockReset();
      vi.mocked(findDb).mockReset();
    });

    it('lists a book the main language has once, from the main language', async () => {
      const list = await getBibleBookList();

      for (const booknum of [1, 30]) {
        const books = list.filter((book) => book.booknum === booknum);
        expect(books).toHaveLength(1);
        expect(books[0]?.pubName).toBe(`X book ${booknum}`);
        expect(Object.keys(books[0]?.files ?? {})).toEqual(['X']);
      }
    });

    it('uses the fallback language for a book the main language has no recording of', async () => {
      const books = (await getBibleBookList()).filter(
        (book) => book.booknum === 10,
      );

      expect(books).toHaveLength(1);
      expect(books[0]?.pubName).toBe('Y book 10');
      expect(Object.keys(books[0]?.files ?? {})).toEqual(['Y']);
    });

    it('shows the local name of a book neither language has a recording of, without touching other books', async () => {
      const list = await getBibleBookList();

      expect(list.filter((book) => !book.files)).toEqual([
        { booknum: 20, pubName: localBookName(20) },
      ]);
      expect(list.find((book) => book.booknum === 19)?.pubName).toBe(
        'X book 19',
      );
      expect(list.find((book) => book.booknum === 21)?.pubName).toBe(
        'X book 21',
      );
    });

    it('returns exactly one entry per book, in book order', async () => {
      const list = await getBibleBookList();

      expect(list.map((book) => book.booknum)).toEqual(allBooks);
    });

    it('still uses the fallback language once meeting media has looked up a Bible book in the main language', async () => {
      // A meeting part plays a Bible reading that isn't on disk yet: its
      // download looks the book up in a list of the main language alone.
      const { processMissingMediaInfo } = await import('../jw-media');
      await processMissingMediaInfo({
        allMedia: [
          {
            BookNumber: 1,
            ChapterNumber: 1,
            KeySymbol: 'nwt',
            MimeType: 'audio/mpeg',
          } as MultimediaItem,
        ],
      });
      expect(
        vi
          .mocked(fetchPubMediaLinks)
          .mock.calls.some(
            ([publication]) =>
              publication.booknum === 10 && publication.langwritten === 'X',
          ),
      ).toBe(true);

      // The Bible dialog opened afterwards still lists book 10 from the
      // fallback language, not as a book without a recording.
      const books = (await getBibleBookList()).filter(
        (book) => book.booknum === 10,
      );

      expect(books).toHaveLength(1);
      expect(books[0]?.pubName).toBe('Y book 10');
      expect(Object.keys(books[0]?.files ?? {})).toEqual(['Y']);
    });

    it("still fetches a meeting's other media when a Bible reading's list can't be read", async () => {
      vi.mocked(fetchPubMediaLinks).mockImplementation(
        async ({ booknum, langwritten, pub }) =>
          (pub === 'nwt'
            ? { booknum, files: { [langwritten]: { MP3: [null] } } }
            : null) as unknown as Publication,
      );
      const { processMissingMediaInfo } = await import('../jw-media');

      await processMissingMediaInfo({
        allMedia: [
          {
            BookNumber: 1,
            ChapterNumber: 1,
            KeySymbol: 'nwt',
            MimeType: 'audio/mpeg',
          } as MultimediaItem,
          {
            KeySymbol: 'pk',
            MimeType: 'video/mp4',
            Track: 7,
          } as MultimediaItem,
        ],
      });

      expect(
        vi
          .mocked(fetchPubMediaLinks)
          .mock.calls.some(
            ([publication]) =>
              publication.pub === 'pk' && publication.track === 7,
          ),
      ).toBe(true);
    });
  });
});
