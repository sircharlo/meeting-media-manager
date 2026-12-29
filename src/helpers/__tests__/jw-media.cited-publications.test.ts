import type {
  MultimediaItem,
  Publication,
  PublicationFetcher,
  RemoteJwpubIndex,
  RemoteJwpubRequest,
  RemoteJwpubResult,
  RemoteJwpubSource,
} from 'src/types';

import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'upath';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  fetchPubMediaLinks: vi.fn(),
  root: { path: '' },
}));

vi.mock('src/utils/api', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  fetchPubMediaLinks: mocks.fetchPubMediaLinks,
}));

vi.mock('src/utils/fs', async (importOriginal) => {
  const { ensureDir } = await import('fs-extra');
  return {
    ...(await importOriginal<object>()),
    getPublicationDirectory: async ({ pub }: PublicationFetcher) => {
      const dir = join(mocks.root.path, `${pub}_E`);
      await ensureDir(dir);
      return dir;
    },
  };
});

vi.mock('stores/current-state', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  useCurrentStateStore: () => ({
    currentSettings: { lang: 'E' },
    currentSongbook: { pub: 'sjjm', signLanguage: false },
    downloadProgress: {},
    extractedFiles: {},
    online: true,
  }),
}));

vi.mock('stores/jw', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  useJwStore: () => ({
    jwLanguages: { list: [] },
    urlVariables: { pubMedia: 'https://pub-media.test/GETPUBMEDIALINKS' },
  }),
}));

const extractFromRemoteJwpub =
  vi.fn<
    (
      source: RemoteJwpubSource,
      outputDir: string,
      request: RemoteJwpubRequest,
    ) => Promise<RemoteJwpubResult>
  >();
const downloadFile = vi.fn(async () => null);
const closeSqliteConnection = vi.fn(async () => undefined);

// jw-media takes these from electronApi when it loads. Loaded here rather
// than in a hook, whose timeout a busy machine can exceed.
Object.assign(globalThis.electronApi, {
  closeSqliteConnection,
  downloadFile,
  extractFromRemoteJwpub,
});
const { ensureCitedPublicationFiles, getCitedPublicationDb } =
  await import('src/helpers/jw-media');

const URL = 'https://cdn.test/a/1/o/gwt_E.jwpub';
const PUBLICATION: PublicationFetcher = { langwritten: 'E', pub: 'gwt' };
const INDEX: RemoteJwpubIndex = {
  contentsEnd: 9000,
  entries: [
    { name: 'gwt_E.db', size: 12 },
    { name: 'cnt_1.jpg', size: 5 },
    { name: 'cnt_2.jpg', size: 6 },
  ].map((entry, i) => ({
    ...entry,
    compressedSize: entry.size,
    crc32: 0,
    encrypted: false,
    method: 8,
    offset: i * 100,
  })),
};

/** The publication media API listing a JWPUB with this checksum. */
const listJwpub = (checksum = 'aaa', size = 5000) => {
  mocks.fetchPubMediaLinks.mockResolvedValue({
    files: {
      E: {
        JWPUB: [{ file: { checksum, url: URL }, filesize: size, track: 0 }],
      },
    },
  } as unknown as Publication);
};

/** A server holding the files of INDEX, each a string of its size. */
const serveFiles = () => {
  extractFromRemoteJwpub.mockImplementation(
    async (_source, outputDir, request) => {
      const names = [
        ...(request.db ? ['gwt_E.db'] : []),
        ...(request.names ?? []),
      ];
      const files: string[] = [];
      for (const name of names) {
        const size =
          INDEX.entries.find((entry) => entry.name === name)?.size ?? 0;
        const path = join(outputDir, name);
        await writeFile(path, 'x'.repeat(size));
        files.push(path);
      }
      return { bytes: 100, files, index: INDEX, ok: true };
    },
  );
};

const folder = () => join(mocks.root.path, 'gwt_E');
const listFolder = async () =>
  new Set((await readdir(folder())).filter((name) => name !== '.last-used'));

const item = (name: string) =>
  ({ FilePath: join(folder(), name) }) as MultimediaItem;

beforeEach(async () => {
  mocks.root.path = await mkdtemp(join(tmpdir(), 'cited-pubs-'));
  listJwpub();
  serveFiles();
});

afterEach(async () => {
  vi.clearAllMocks();
  // Retried: the fetch can still be writing a file in there.
  await rm(mocks.root.path, { force: true, maxRetries: 10, recursive: true });
});

describe('getCitedPublicationDb', () => {
  it('reads only the database, and notes where it came from', async () => {
    const db = await getCitedPublicationDb(PUBLICATION, '2027/01/04');

    expect(db).toBe(join(folder(), 'gwt_E.db'));
    expect(extractFromRemoteJwpub).toHaveBeenCalledExactlyOnceWith(
      { checksum: 'aaa', size: 5000, url: URL },
      folder(),
      { db: true },
    );
    expect(downloadFile).not.toHaveBeenCalled();
    expect(await listFolder()).toEqual(
      new Set(['.partial-jwpub.json', 'gwt_E.db']),
    );
    expect(
      JSON.parse(await readFile(join(folder(), '.partial-jwpub.json'), 'utf8')),
    ).toEqual({
      index: INDEX,
      source: { checksum: 'aaa', size: 5000, url: URL },
    });
  });

  it('reuses the database while the JWPUB is unchanged', async () => {
    await getCitedPublicationDb(PUBLICATION, '2027/01/04');

    const db = await getCitedPublicationDb(PUBLICATION, '2027/01/11');

    expect(db).toBe(join(folder(), 'gwt_E.db'));
    expect(extractFromRemoteJwpub).toHaveBeenCalledOnce();
  });

  it('reads the database once for simultaneous requests', async () => {
    const [first, second] = await Promise.all([
      getCitedPublicationDb(PUBLICATION, '2027/01/04'),
      getCitedPublicationDb(PUBLICATION, '2027/01/04'),
    ]);

    expect(first).toBe(second);
    expect(extractFromRemoteJwpub).toHaveBeenCalledOnce();
  });

  it('replaces every file of an earlier version once the JWPUB changed', async () => {
    await getCitedPublicationDb(PUBLICATION, '2027/01/04');
    await ensureCitedPublicationFiles(PUBLICATION, [item('cnt_1.jpg')]);
    await writeFile(join(folder(), 'video.mp4'), 'not from the JWPUB');
    listJwpub('bbb', 6000);

    await getCitedPublicationDb(PUBLICATION, '2027/01/11');

    expect(closeSqliteConnection).toHaveBeenCalledWith(
      join(folder(), 'gwt_E.db'),
    );
    expect(extractFromRemoteJwpub).toHaveBeenLastCalledWith(
      { checksum: 'bbb', size: 6000, url: URL },
      folder(),
      { db: true },
    );
    // cnt_1.jpg of the earlier version is gone; what it didn't write stays.
    expect(await listFolder()).toEqual(
      new Set(['.partial-jwpub.json', 'gwt_E.db', 'video.mp4']),
    );
  });

  it('downloads the JWPUB when the database cannot be read on its own', async () => {
    extractFromRemoteJwpub.mockResolvedValue({
      bytes: 0,
      ok: false,
      reason: 'range 0-9 answered with status 200 instead of 206',
    });

    const db = await getCitedPublicationDb(PUBLICATION, '2027/01/04');

    expect(downloadFile).toHaveBeenCalledWith(
      URL,
      folder(),
      'gwt_E.jwpub',
      expect.any(Boolean),
    );
    // The download fails in this test, so there is no database either way.
    expect(db).toBeNull();
    expect(await listFolder()).toEqual(new Set([]));
  });

  it('keeps using the database read earlier while offline', async () => {
    await getCitedPublicationDb(PUBLICATION, '2027/01/04');
    mocks.fetchPubMediaLinks.mockResolvedValue(null);

    const db = await getCitedPublicationDb(PUBLICATION, '2027/01/11');

    expect(db).toBe(join(folder(), 'gwt_E.db'));
    expect(extractFromRemoteJwpub).toHaveBeenCalledOnce();
  });

  it('leaves a downloaded JWPUB to the usual path, and forgets the partial copy', async () => {
    await getCitedPublicationDb(PUBLICATION, '2027/01/04');
    await writeFile(join(folder(), 'gwt_E.jwpub'), 'a full JWPUB');

    await getCitedPublicationDb(PUBLICATION, '2027/01/11');

    expect(extractFromRemoteJwpub).toHaveBeenCalledOnce();
    expect((await listFolder()).has('.partial-jwpub.json')).toBe(false);
  });
});

describe('ensureCitedPublicationFiles', () => {
  it('reads only the files the items need that the folder lacks', async () => {
    await getCitedPublicationDb(PUBLICATION, '2027/01/04');
    await writeFile(join(folder(), 'cnt_2.jpg'), 'x'.repeat(6));

    await ensureCitedPublicationFiles(PUBLICATION, [
      item('cnt_1.jpg'),
      item('cnt_1.jpg'),
      item('cnt_2.jpg'),
      // Not in the JWPUB: a video comes from elsewhere.
      item('video_r720P.mp4'),
    ]);

    expect(extractFromRemoteJwpub).toHaveBeenLastCalledWith(
      { checksum: 'aaa', size: 5000, url: URL },
      folder(),
      { index: INDEX, names: ['cnt_1.jpg'] },
    );
    expect(await listFolder()).toEqual(
      new Set(['.partial-jwpub.json', 'cnt_1.jpg', 'cnt_2.jpg', 'gwt_E.db']),
    );
  });

  it('reads a file again when it is there at another size', async () => {
    await getCitedPublicationDb(PUBLICATION, '2027/01/04');
    await writeFile(join(folder(), 'cnt_2.jpg'), 'x');

    await ensureCitedPublicationFiles(PUBLICATION, [item('cnt_2.jpg')]);

    expect(extractFromRemoteJwpub).toHaveBeenLastCalledWith(
      expect.anything(),
      folder(),
      { index: INDEX, names: ['cnt_2.jpg'] },
    );
  });

  it('does nothing for a publication read from its downloaded JWPUB', async () => {
    await ensureCitedPublicationFiles(PUBLICATION, [item('cnt_1.jpg')]);

    expect(extractFromRemoteJwpub).not.toHaveBeenCalled();
  });

  it('downloads the JWPUB when a file cannot be read', async () => {
    await getCitedPublicationDb(PUBLICATION, '2027/01/04');
    extractFromRemoteJwpub.mockResolvedValue({
      bytes: 10,
      ok: false,
      reason: 'cnt_1.jpg has CRC-32 1, not 2',
    });

    await ensureCitedPublicationFiles(
      PUBLICATION,
      [item('cnt_1.jpg')],
      '2027/01/04',
    );

    expect(downloadFile).toHaveBeenCalledWith(
      URL,
      folder(),
      'gwt_E.jwpub',
      expect.any(Boolean),
    );
  });

  it('keeps what it read when the JWPUB cannot be downloaded either, and reads the rest later', async () => {
    await getCitedPublicationDb(PUBLICATION, '2027/01/04');
    await ensureCitedPublicationFiles(PUBLICATION, [item('cnt_1.jpg')]);
    // Offline: neither single files nor the JWPUB come through.
    extractFromRemoteJwpub.mockResolvedValue({
      bytes: 0,
      ok: false,
      reason: 'fetch failed',
    });

    await ensureCitedPublicationFiles(PUBLICATION, [
      item('cnt_1.jpg'),
      item('cnt_2.jpg'),
    ]);

    expect(downloadFile).toHaveBeenCalledOnce();
    expect(closeSqliteConnection).not.toHaveBeenCalled();
    expect(await listFolder()).toEqual(
      new Set(['.partial-jwpub.json', 'cnt_1.jpg', 'gwt_E.db']),
    );
    // Still offline: the database read earlier still serves.
    mocks.fetchPubMediaLinks.mockResolvedValue(null);
    expect(await getCitedPublicationDb(PUBLICATION, '2027/01/11')).toBe(
      join(folder(), 'gwt_E.db'),
    );

    // Back online, only the file still missing is read.
    listJwpub();
    serveFiles();
    await ensureCitedPublicationFiles(PUBLICATION, [
      item('cnt_1.jpg'),
      item('cnt_2.jpg'),
    ]);

    expect(extractFromRemoteJwpub).toHaveBeenLastCalledWith(
      { checksum: 'aaa', size: 5000, url: URL },
      folder(),
      { index: INDEX, names: ['cnt_2.jpg'] },
    );
    expect(await listFolder()).toEqual(
      new Set(['.partial-jwpub.json', 'cnt_1.jpg', 'cnt_2.jpg', 'gwt_E.db']),
    );
  });

  it('serves a later citation of the same publication with only its new pictures', async () => {
    await getCitedPublicationDb(PUBLICATION, '2027/01/04');
    await ensureCitedPublicationFiles(PUBLICATION, [item('cnt_1.jpg')]);

    // A later week cites another paragraph, with another picture.
    await getCitedPublicationDb(PUBLICATION, '2027/01/11');
    await ensureCitedPublicationFiles(PUBLICATION, [item('cnt_2.jpg')]);

    expect(
      extractFromRemoteJwpub.mock.calls.map(([, , request]) => request),
    ).toEqual([
      { db: true },
      { index: INDEX, names: ['cnt_1.jpg'] },
      { index: INDEX, names: ['cnt_2.jpg'] },
    ]);
    expect(downloadFile).not.toHaveBeenCalled();
  });
});
