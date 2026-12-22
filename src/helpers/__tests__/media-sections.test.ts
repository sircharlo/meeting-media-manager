import type { MediaSectionWithConfig } from 'src/types';

import { beforeEach, describe, expect, it, vi } from 'vitest';

const files = new Map<string, string>();
const writes = new Map<string, string>();
const pathExistsMock = vi.fn();
const hideFileOnWindowsMock = vi.fn();
const readJsonMock = vi.fn();
const removeMock = vi.fn();
const renameMock = vi.fn();
const showFileOnWindowsMock = vi.fn();
const writeFileMock = vi.fn();

const { errorCatcherMock } = vi.hoisted(() => ({ errorCatcherMock: vi.fn() }));

vi.mock('../error-catcher', () => ({ errorCatcher: errorCatcherMock }));

const toPath = (fileUrl: string) => fileUrl.replace('file://', '');

const currentStateStore = {
  currentSettings: { folderToWatch: '/watched' } as Record<string, unknown>,
};

vi.mock('src/stores/current-state', () => ({
  useCurrentStateStore: () => currentStateStore,
}));

vi.mock('boot/i18n', () => ({
  i18n: {
    global: {
      t: (key: string) =>
        ({
          ayfm: 'Apply Yourself to the Field Ministry',
          'circuit-overseer': 'Circuit Overseer',
          lac: 'Living as Christians',
          pt: 'Public talk',
          tgw: "Treasures from God's Word",
          wt: 'Watchtower Study',
        })[key] ?? key,
    },
  },
}));

describe('getExportedFilenamePlacement', () => {
  it('parses the section and item number out of an exported filename', async () => {
    const { getExportedFilenamePlacement } = await import('../media-sections');

    expect(
      getExportedFilenamePlacement('01 Public talk - 01 MTG Start.mp4'),
    ).toEqual({ order: 1001, section: 'pt' });

    expect(
      getExportedFilenamePlacement(
        '02 Watchtower Study - 04 In-home conversation.jpg',
      ),
    ).toEqual({ order: 2004, section: 'wt' });
  });

  it('still returns the parsed order when the section name is unrecognized', async () => {
    const { getExportedFilenamePlacement } = await import('../media-sections');

    expect(
      getExportedFilenamePlacement('05 Some Custom Segment - 02 Foo.mp4'),
    ).toEqual({ order: 5002, section: undefined });
  });

  it('returns null for filenames with no export naming convention', async () => {
    const { getExportedFilenamePlacement } = await import('../media-sections');

    expect(getExportedFilenamePlacement('MTG Start.mp4')).toBeNull();
    expect(getExportedFilenamePlacement('Video1.mp4')).toBeNull();
  });

  it.each([
    [
      'extra spaces before the section name',
      '03   Public talk - 07 Foo.mp4',
      3007,
      'pt',
    ],
    [
      'a tab before the section name',
      '03\tPublic talk - 07 Foo.mp4',
      3007,
      'pt',
    ],
    [
      'a section name with its own " - "',
      '04 A - B - 02 Foo.mp4',
      4002,
      undefined,
    ],
    [
      'a title with its own " - "',
      '01 Public talk - 01 Foo - 99 Bar.mp4',
      1001,
      'pt',
    ],
  ])('parses a filename with %s', async (_name, filename, order, section) => {
    const { getExportedFilenamePlacement } = await import('../media-sections');

    expect(getExportedFilenamePlacement(filename)).toEqual({ order, section });
  });

  it.each([
    ['a section number over three digits', '1234 Public talk - 01 Foo.mp4'],
    ['an item number over three digits', '01 Public talk - 1234 Foo.mp4'],
    ['no space after the item number', '01 Public talk - 01.mp4'],
    ['a blank section name', '01   - 02 Foo.mp4'],
  ])('returns null for a filename with %s', async (_name, filename) => {
    const { getExportedFilenamePlacement } = await import('../media-sections');

    expect(getExportedFilenamePlacement(filename)).toBeNull();
  });
});

describe('watched media layout persistence', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    currentStateStore.currentSettings.folderToWatch = '/watched';
    files.clear();
    writes.clear();
    pathExistsMock.mockImplementation(async (path: string) => files.has(path));
    hideFileOnWindowsMock.mockResolvedValue(undefined);
    readJsonMock.mockImplementation(async (path: string) =>
      JSON.parse(files.get(path) ?? '{}'),
    );
    removeMock.mockImplementation(async (path: string) => {
      files.delete(path);
    });
    showFileOnWindowsMock.mockResolvedValue(undefined);
    writeFileMock.mockImplementation(async (path: string, content: string) => {
      files.set(path, content);
    });
    renameMock.mockImplementation(async (from: string, to: string) => {
      const content = files.get(from) ?? '';
      files.delete(from);
      files.set(to, content);
      writes.set(to, content);
    });

    vi.stubGlobal('electronApi', {
      basename: (value: string) => value.split('/').pop() ?? value,
      dirname: (value: string) => value.split('/').slice(0, -1).join('/'),
      fileUrlToPath: toPath,
      fs: {
        pathExists: pathExistsMock,
        readJSON: readJsonMock,
        remove: removeMock,
        rename: renameMock,
        writeFile: writeFileMock,
      },
      hideFileOnWindows: hideFileOnWindowsMock,
      join: (...parts: string[]) => parts.join('/'),
      PLATFORM: 'linux',
      resolve: (value: string) => value,
      showFileOnWindows: showFileOnWindowsMock,
    });
  });

  it('saves watched media order relative to dynamic media in the same section', async () => {
    const { saveWatchedMediaLayout } = await import('../media-sections');
    const mediaSections: MediaSectionWithConfig[] = [
      {
        config: { uniqueId: 'tgw' },
        items: [
          {
            sortOrderOriginal: 10,
            source: 'dynamic',
            title: 'Opening dynamic item',
            type: 'media',
            uniqueId: 'dynamic-1',
          },
          {
            fileUrl: 'file:///watched/2026-06-11/local-video.mp4',
            sortOrderOriginal: Number.MAX_SAFE_INTEGER,
            source: 'watched',
            title: 'Local video',
            type: 'media',
            uniqueId: 'watched-1',
          },
          {
            sortOrderOriginal: 20,
            source: 'dynamic',
            title: 'Next dynamic item',
            type: 'media',
            uniqueId: 'dynamic-2',
          },
        ],
      },
      {
        config: { uniqueId: 'lac' },
        items: [
          {
            fileUrl: 'file:///watched/2026-06-11/local-image.jpg',
            sortOrderOriginal: Number.MAX_SAFE_INTEGER,
            source: 'watched',
            title: 'Local image',
            type: 'media',
            uniqueId: 'watched-2',
          },
          {
            sortOrderOriginal: 30,
            source: 'dynamic',
            title: 'Later dynamic item',
            type: 'media',
            uniqueId: 'dynamic-3',
          },
        ],
      },
    ];

    await saveWatchedMediaLayout(mediaSections);

    const saved = JSON.parse(
      writes.get('/watched/2026-06-11/.section-order.json') ?? '{}',
    );

    expect(saved).toEqual({
      'local-image.jpg': { order: 29, section: 'lac' },
      'local-video.mp4': { order: 15, section: 'tgw' },
    });
    // Write goes to a temp path first, then gets renamed into place.
    expect(writeFileMock).toHaveBeenCalledWith(
      expect.stringMatching(
        /^\/watched\/2026-06-11\/\.section-order\.json\.\d+\.tmp$/,
      ),
      expect.any(String),
      'utf-8',
    );
    expect(renameMock).toHaveBeenCalledWith(
      writeFileMock.mock.calls[0]?.[0],
      '/watched/2026-06-11/.section-order.json',
    );
    expect(hideFileOnWindowsMock).toHaveBeenCalledWith(
      '/watched/2026-06-11/.section-order.json',
    );
    expect(writeFileMock.mock.invocationCallOrder[0]).toBeLessThan(
      renameMock.mock.invocationCallOrder[0] ?? 0,
    );
    expect(renameMock.mock.invocationCallOrder[0]).toBeLessThan(
      hideFileOnWindowsMock.mock.invocationCallOrder[0] ?? 0,
    );
  });

  it('shows and hides the section order file around reads and writes', async () => {
    files.set(
      '/watched/2026-06-11/.section-order.json',
      JSON.stringify({
        'existing.png': { order: 2, section: 'pt' },
      }),
    );
    vi.stubGlobal('electronApi', {
      ...globalThis.electronApi,
      PLATFORM: 'win32',
    });

    const { saveWatchedMediaLayout } = await import('../media-sections');
    const mediaSections: MediaSectionWithConfig[] = [
      {
        config: { uniqueId: 'tgw' },
        items: [
          {
            fileUrl: 'file:///watched/2026-06-11/local-video.mp4',
            sortOrderOriginal: Number.MAX_SAFE_INTEGER,
            source: 'watched',
            title: 'Local video',
            type: 'media',
            uniqueId: 'watched-1',
          },
        ],
      },
    ];

    await saveWatchedMediaLayout(mediaSections);

    const sectionOrderFilePath = '/watched/2026-06-11/.section-order.json';
    // showFileOnWindows only guards the read now; the write goes to a
    // fresh temp path (never hidden) and only hides the final file after
    // the rename.
    expect(showFileOnWindowsMock).toHaveBeenCalledTimes(1);
    expect(hideFileOnWindowsMock).toHaveBeenCalledTimes(2);
    expect(showFileOnWindowsMock).toHaveBeenNthCalledWith(
      1,
      sectionOrderFilePath,
    );
    expect(hideFileOnWindowsMock).toHaveBeenNthCalledWith(
      1,
      sectionOrderFilePath,
    );
    expect(hideFileOnWindowsMock).toHaveBeenNthCalledWith(
      2,
      sectionOrderFilePath,
    );
    expect(readJsonMock).toHaveBeenCalledWith(sectionOrderFilePath);

    const expectedContent = JSON.stringify(
      {
        'existing.png': { order: 2, section: 'pt' },
        'local-video.mp4': { order: 0, section: 'tgw' },
      },
      null,
      2,
    );
    expect(writeFileMock).toHaveBeenCalledWith(
      expect.stringMatching(
        /^\/watched\/2026-06-11\/\.section-order\.json\.\d+\.tmp$/,
      ),
      expectedContent,
      'utf-8',
    );
    expect(renameMock).toHaveBeenCalledWith(
      writeFileMock.mock.calls[0]?.[0],
      sectionOrderFilePath,
    );

    expect(showFileOnWindowsMock.mock.invocationCallOrder[0]).toBeLessThan(
      readJsonMock.mock.invocationCallOrder[0] ?? 0,
    );
    expect(readJsonMock.mock.invocationCallOrder[0]).toBeLessThan(
      hideFileOnWindowsMock.mock.invocationCallOrder[0] ?? 0,
    );
    expect(hideFileOnWindowsMock.mock.invocationCallOrder[0]).toBeLessThan(
      writeFileMock.mock.invocationCallOrder[0] ?? 0,
    );
    expect(writeFileMock.mock.invocationCallOrder[0]).toBeLessThan(
      renameMock.mock.invocationCallOrder[0] ?? 0,
    );
    expect(renameMock.mock.invocationCallOrder[0]).toBeLessThan(
      hideFileOnWindowsMock.mock.invocationCallOrder[1] ?? 0,
    );
  });

  it('removes a watched item via the same atomic temp-then-rename write as saveWatchedMediaLayout', async () => {
    const sectionOrderFilePath = '/watched/2026-06-11/.section-order.json';
    files.set(
      sectionOrderFilePath,
      JSON.stringify({
        'local-video.mp4': { order: 0, section: 'tgw' },
        'other.png': { order: 1, section: 'pt' },
      }),
    );

    const { removeWatchedMediaSectionInfo } = await import('../media-sections');
    await removeWatchedMediaSectionInfo(
      '/watched/2026-06-11',
      'local-video.mp4',
    );

    // A direct in-place write is what let a cloud sync client (iCloud,
    // OneDrive, ...) interleave with it and leave the next reader a
    // truncated file - see MMM-V2-3GP. This must go through a temp path
    // and rename, same as saveWatchedMediaLayout.
    expect(writeFileMock).toHaveBeenCalledWith(
      expect.stringMatching(
        /^\/watched\/2026-06-11\/\.section-order\.json\.\d+\.tmp$/,
      ),
      expect.any(String),
      'utf-8',
    );
    expect(renameMock).toHaveBeenCalledWith(
      writeFileMock.mock.calls[0]?.[0],
      sectionOrderFilePath,
    );

    const saved = JSON.parse(writes.get(sectionOrderFilePath) ?? '{}');
    expect(saved).toEqual({ 'other.png': { order: 1, section: 'pt' } });
  });

  it('does nothing when the section order file has no entry for the removed item', async () => {
    const sectionOrderFilePath = '/watched/2026-06-11/.section-order.json';
    files.set(
      sectionOrderFilePath,
      JSON.stringify({ 'other.png': { order: 1, section: 'pt' } }),
    );

    const { removeWatchedMediaSectionInfo } = await import('../media-sections');
    await removeWatchedMediaSectionInfo(
      '/watched/2026-06-11',
      'not-tracked.mp4',
    );

    expect(writeFileMock).not.toHaveBeenCalled();
    expect(renameMock).not.toHaveBeenCalled();
  });

  it('refuses to read or write a section-order file outside the configured watch folder', async () => {
    // Regression test for MMM-V2-3H7: a corrupted/stale watched-item fileUrl
    // resolved to a folder outside the user's configured watch folder
    // (there, C:\Windows\System32), and every save kept retrying a doomed
    // write against it.
    const { saveWatchedMediaLayout } = await import('../media-sections');
    const mediaSections: MediaSectionWithConfig[] = [
      {
        config: { uniqueId: 'tgw' },
        items: [
          {
            fileUrl: 'file:///etc/2026-06-11/local-video.mp4',
            sortOrderOriginal: Number.MAX_SAFE_INTEGER,
            source: 'watched',
            title: 'Local video',
            type: 'media',
            uniqueId: 'watched-1',
          },
        ],
      },
    ];

    await saveWatchedMediaLayout(mediaSections);

    expect(pathExistsMock).not.toHaveBeenCalled();
    expect(writeFileMock).not.toHaveBeenCalled();
    expect(renameMock).not.toHaveBeenCalled();
  });

  // MMM-V2-3KR: a Google Drive watch folder briefly failed a section-order
  // read with `EINVAL ... fstat` while syncing.
  it.each([
    ['G:/watched', 'win32', false],
    ['C:/watched', 'win32', true],
  ])(
    'treats a transient EINVAL read in %s (%s) as reportable: %s',
    async (folderToWatch, platform, reported) => {
      currentStateStore.currentSettings.folderToWatch = folderToWatch;
      globalThis.electronApi.PLATFORM = platform;
      const datedFolder = `${folderToWatch}/2026-10-03`;
      files.set(`${datedFolder}/.section-order.json`, '{}');
      readJsonMock.mockRejectedValue(
        Object.assign(new Error('EINVAL: invalid argument, fstat'), {
          code: 'EINVAL',
          syscall: 'fstat',
        }),
      );

      const { getWatchedMediaSectionInfo } = await import('../media-sections');
      const info = await getWatchedMediaSectionInfo(datedFolder, 'video.mp4');

      expect(info).toBeNull();
      expect(errorCatcherMock).toHaveBeenCalledTimes(reported ? 1 : 0);
    },
  );

  // MMM-V2-3N7: a cloud-sync client can leave `.section-order.json` empty
  // or half-written when the watcher reads it mid-sync - the next refresh
  // reads the completed file, so this is transient, not corrupt.
  it('quietly retries an empty section-order file instead of reporting it', async () => {
    const datedFolder = '/watched/2026-10-31';
    files.set(`${datedFolder}/.section-order.json`, '');
    readJsonMock.mockRejectedValue(
      new SyntaxError('Unexpected end of JSON input'),
    );

    const { getWatchedMediaSectionInfo } = await import('../media-sections');
    const info = await getWatchedMediaSectionInfo(datedFolder, 'video.mp4');

    expect(info).toBeNull();
    expect(errorCatcherMock).not.toHaveBeenCalled();
  });

  // MMM-V2-3QG: a Dropbox lock outlasted the retry, the rename failed, and
  // the temp file stayed in the shared folder for everyone who syncs it.
  const watchedVideoSections = (): MediaSectionWithConfig[] => [
    {
      config: { uniqueId: 'tgw' },
      items: [
        {
          fileUrl: 'file:///watched/2026-06-11/local-video.mp4',
          sortOrderOriginal: Number.MAX_SAFE_INTEGER,
          source: 'watched',
          title: 'Local video',
          type: 'media',
          uniqueId: 'watched-1',
        },
      ],
    },
  ];

  const renameLockError = () =>
    Object.assign(
      new Error(
        "EPERM: operation not permitted, rename '/watched/2026-06-11/.section-order.json.1.tmp' -> '/watched/2026-06-11/.section-order.json'",
      ),
      { code: 'EPERM', syscall: 'rename' },
    );

  it('removes its temp file and keeps the old file when the rename fails', async () => {
    const sectionOrderFilePath = '/watched/2026-06-11/.section-order.json';
    const oldContent = JSON.stringify({
      'existing.png': { order: 2, section: 'pt' },
    });
    files.set(sectionOrderFilePath, oldContent);
    const error = renameLockError();
    renameMock.mockRejectedValue(error);

    const { saveWatchedMediaLayout } = await import('../media-sections');
    await saveWatchedMediaLayout(watchedVideoSections());

    const tempPath = writeFileMock.mock.calls[0]?.[0];
    expect(tempPath).toMatch(
      /^\/watched\/2026-06-11\/\.section-order\.json\.\d+\.tmp$/,
    );
    expect(removeMock).toHaveBeenCalledExactlyOnceWith(tempPath);
    expect([...files.keys()]).toEqual([sectionOrderFilePath]);
    expect(files.get(sectionOrderFilePath)).toBe(oldContent);
    expect(errorCatcherMock).toHaveBeenCalledExactlyOnceWith(error, {
      contexts: {
        fn: { name: 'saveWatchedMediaLayout', sectionOrderFilePath },
      },
    });
  });

  it('still reports the rename error when the temp file cannot be removed', async () => {
    const error = renameLockError();
    renameMock.mockRejectedValue(error);
    removeMock.mockRejectedValue(
      Object.assign(new Error('EBUSY: resource busy or locked, unlink'), {
        code: 'EBUSY',
      }),
    );

    const { saveWatchedMediaLayout } = await import('../media-sections');
    await saveWatchedMediaLayout(watchedVideoSections());

    expect(removeMock).toHaveBeenCalledOnce();
    expect(errorCatcherMock).toHaveBeenCalledExactlyOnceWith(
      error,
      expect.anything(),
    );
  });
});
