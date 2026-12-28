import type { RemoteJwpubSource } from 'src/types';

import { randomBytes } from 'node:crypto';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { crc32, deflateRawSync } from 'node:zlib';
import { join } from 'upath';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ fetch: vi.fn() }));

vi.mock('electron', () => ({ net: { fetch: mocks.fetch } }));

const { extractFromRemoteJwpub, REMOTE_JWPUB_STALL_TIMEOUT_MS } =
  await import('src-electron/main/remote-jwpub');

interface ZipFile {
  data: Buffer;
  deflate?: boolean;
  name: string;
}

/** A plain zip, with each file stored or deflated as asked. */
const buildZip = (files: ZipFile[]) => {
  const locals: Buffer[] = [];
  const centrals: Buffer[] = [];
  let offset = 0;
  for (const file of files) {
    const name = Buffer.from(file.name);
    const body = file.deflate ? deflateRawSync(file.data) : file.data;
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(file.deflate ? 8 : 0, 8);
    local.writeUInt32LE(crc32(file.data), 14);
    local.writeUInt32LE(body.length, 18);
    local.writeUInt32LE(file.data.length, 22);
    local.writeUInt16LE(name.length, 26);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(file.deflate ? 8 : 0, 10);
    central.writeUInt32LE(crc32(file.data), 16);
    central.writeUInt32LE(body.length, 20);
    central.writeUInt32LE(file.data.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt32LE(offset, 42);
    locals.push(local, name, body);
    centrals.push(central, name);
    offset += local.length + name.length + body.length;
  }
  const directory = Buffer.concat(centrals);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(directory.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, directory, end]);
};

const DB = Buffer.from('SQLite format 3\0'.repeat(4000));
const PICTURE_A = randomBytes(30_000);
const PICTURE_B = randomBytes(40_000);
/** Larger than what is read into memory: streamed. */
const LARGE_PICTURE = randomBytes(4.5 * 1024 * 1024);
const FILLER = randomBytes(200_000);

/** A JWPUB as published: a deflated manifest, then contents stored as is. */
const buildJwpub = (contentsFiles?: ZipFile[]) =>
  buildZip([
    {
      data: Buffer.from('{"name":"pub.jwpub"}'),
      deflate: true,
      name: 'manifest.json',
    },
    {
      data: buildZip(
        contentsFiles ?? [
          { data: FILLER, name: 'filler.jpg' },
          { data: DB, deflate: true, name: 'pub_E.db' },
          { data: PICTURE_A, deflate: true, name: 'a.jpg' },
          { data: PICTURE_B, name: 'b.jpg' },
          { data: LARGE_PICTURE, name: 'large.jpg' },
        ],
      ),
      name: 'contents',
    },
  ]);

const CHECKSUM = 'd41d8cd98f00b204e9800998ecf8427e';
const URL = 'https://cdn.example/pub_E.jwpub';

interface ServerOptions {
  /** What the server holds, if it changed since the source was given. */
  current?: Buffer;
  currentChecksum?: string;
  /** Sends the whole file with a 200, as a server without ranges does. */
  ignoreRange?: boolean;
  /** Cuts every response this many bytes short. */
  truncate?: number;
}

/** A CDN serving `file` with ranges and If-Match, as cfp2.jw-cdn.org does. */
const serve = (file: Buffer, options: ServerOptions = {}) => {
  const cancelled: string[] = [];
  const requests: string[] = [];
  mocks.fetch.mockImplementation(
    async (_url: string, init: { headers: Record<string, string> }) => {
      const served = options.current ?? file;
      const range = init.headers['Range'] ?? '';
      requests.push(range);
      const ifMatch = init.headers['If-Match'];
      if (ifMatch && ifMatch !== `"${options.currentChecksum ?? CHECKSUM}"`) {
        return new Response(null, { status: 412 });
      }
      const body = (bytes: Buffer) =>
        new ReadableStream<Uint8Array>({
          cancel: () => {
            cancelled.push(range);
          },
          pull(controller) {
            controller.enqueue(new Uint8Array(bytes));
            controller.close();
          },
        });
      if (options.ignoreRange) {
        return new Response(body(served), { status: 200 });
      }
      const [, from, to] = /bytes=(\d+)-(\d+)/.exec(range) ?? [];
      const start = Number(from);
      const end = Number(to) + 1;
      const part = served.subarray(start, end - (options.truncate ?? 0));
      return new Response(body(part), {
        headers: {
          'Content-Range': `bytes ${start}-${end - 1}/${served.length}`,
        },
        status: 206,
      });
    },
  );
  return { cancelled, requests };
};

let outputDir: string;

beforeEach(async () => {
  outputDir = await mkdtemp(join(tmpdir(), 'remote-jwpub-'));
});

afterEach(async () => {
  vi.useRealTimers();
  mocks.fetch.mockReset();
  await rm(outputDir, { force: true, recursive: true });
});

const sourceOf = (file: Buffer): RemoteJwpubSource => ({
  checksum: CHECKSUM,
  size: file.length,
  url: URL,
});

describe('extractFromRemoteJwpub', () => {
  it('reads only the database, in a few requests', async () => {
    const jwpub = buildJwpub();
    const { requests } = serve(jwpub);

    const result = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      db: true,
    });

    expect(result).toMatchObject({
      files: [join(outputDir, 'pub_E.db')],
      ok: true,
    });
    expect(await readFile(join(outputDir, 'pub_E.db'))).toEqual(DB);
    expect(await readdir(outputDir)).toEqual(['pub_E.db']);
    // The end of the file, the contents header, then the database.
    expect(requests).toHaveLength(3);
    expect(result.bytes).toBeLessThan(jwpub.length / 20);
    if (!result.ok) return;
    expect(result.index.entries.map((entry) => entry.name)).toEqual([
      'filler.jpg',
      'pub_E.db',
      'a.jpg',
      'b.jpg',
      'large.jpg',
    ]);
  });

  it('never reads twice what the end of a small JWPUB already held', async () => {
    const db = randomBytes(150_000);
    const jwpub = buildJwpub([
      { data: db, name: 'pub_E.db' },
      { data: PICTURE_A, deflate: true, name: 'a.jpg' },
    ]);
    serve(jwpub);

    const result = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      db: true,
    });

    expect(result.ok).toBe(true);
    expect((await readFile(join(outputDir, 'pub_E.db'))).equals(db)).toBe(true);
    // Only the 'contents' header is read on top of the file's own bytes.
    expect(result.bytes).toBeLessThanOrEqual(jwpub.length + 1100);
  });

  it('reads named files with the index of an earlier request, one request each', async () => {
    const jwpub = buildJwpub();
    serve(jwpub);
    const first = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      db: true,
    });
    if (!first.ok) throw new Error(first.reason);
    const { requests } = serve(jwpub);

    const result = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      index: first.index,
      names: ['a.jpg', 'b.jpg', 'a.jpg'],
    });

    expect(result.ok).toBe(true);
    expect(requests).toHaveLength(2);
    expect(await readFile(join(outputDir, 'a.jpg'))).toEqual(PICTURE_A);
    expect(await readFile(join(outputDir, 'b.jpg'))).toEqual(PICTURE_B);
    expect(new Set(await readdir(outputDir))).toEqual(
      new Set(['a.jpg', 'b.jpg', 'pub_E.db']),
    );
  });

  it('reads pages of an EPUB, whose files are not in a second archive', async () => {
    const epub = buildZip([
      { data: FILLER, name: 'OEBPS/images/filler.jpg' },
      { data: PICTURE_A, deflate: true, name: 'OEBPS/1.xhtml' },
      { data: DB, deflate: true, name: 'OEBPS/css/epubs.css' },
    ]);
    serve(epub);

    const result = await extractFromRemoteJwpub(sourceOf(epub), outputDir, {
      epub: true,
      names: ['OEBPS/1.xhtml', 'OEBPS/css/epubs.css'],
    });

    expect(result).toMatchObject({
      files: [join(outputDir, '1.xhtml'), join(outputDir, 'epubs.css')],
      ok: true,
    });
    expect(await readFile(join(outputDir, '1.xhtml'))).toEqual(PICTURE_A);
    expect(await readFile(join(outputDir, 'epubs.css'))).toEqual(DB);
  });

  it('says which page an EPUB does not have', async () => {
    const epub = buildZip([{ data: PICTURE_A, name: 'OEBPS/1.xhtml' }]);
    serve(epub);

    expect(
      await extractFromRemoteJwpub(sourceOf(epub), outputDir, {
        epub: true,
        names: ['OEBPS/2.xhtml'],
      }),
    ).toMatchObject({
      ok: false,
      reason: expect.stringContaining('OEBPS/2.xhtml'),
    });
  });

  it('streams a file too large to read into memory', async () => {
    const jwpub = buildJwpub();
    serve(jwpub);

    const result = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      names: ['large.jpg'],
    });

    expect(result.ok).toBe(true);
    // toEqual takes seconds on buffers this large.
    expect(
      (await readFile(join(outputDir, 'large.jpg'))).equals(LARGE_PICTURE),
    ).toBe(true);
  });

  it('streams and inflates a large deflated file', async () => {
    const large = randomBytes(4.5 * 1024 * 1024);
    const jwpub = buildJwpub([
      { data: DB, deflate: true, name: 'pub_E.db' },
      { data: large, deflate: true, name: 'large.jpg' },
    ]);
    serve(jwpub);

    const result = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      names: ['large.jpg'],
    });

    expect(result.ok).toBe(true);
    expect((await readFile(join(outputDir, 'large.jpg'))).equals(large)).toBe(
      true,
    );
  });

  it('fails without reading the file when the server ignores the range', async () => {
    const jwpub = buildJwpub();
    const { cancelled } = serve(jwpub, { ignoreRange: true });

    const result = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      db: true,
    });

    expect(result).toEqual({
      bytes: 0,
      ok: false,
      reason: `range ${jwpub.length - 64 * 1024}-${jwpub.length - 1} answered with status 200 instead of 206`,
    });
    expect(cancelled).toHaveLength(1);
    expect(await readdir(outputDir)).toEqual([]);
  });

  it('fails when the file changed on the server since its checksum was given', async () => {
    const jwpub = buildJwpub();
    serve(jwpub, { currentChecksum: 'another' });

    const result = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      db: true,
    });

    expect(result.ok).toBe(false);
    expect(!result.ok && result.reason).toBe(
      `the file changed on the server since its checksum ${CHECKSUM} was given (412)`,
    );
  });

  it('fails when the server holds a file of another size', async () => {
    const jwpub = buildJwpub();
    serve(jwpub);

    const result = await extractFromRemoteJwpub(
      { ...sourceOf(jwpub), size: jwpub.length + 10 },
      outputDir,
      { db: true },
    );

    expect(!result.ok && result.reason).toBe(
      `range ${jwpub.length + 10 - 64 * 1024}-${jwpub.length + 9} of ${jwpub.length + 10} bytes answered with Content-Range "bytes ${jwpub.length + 10 - 64 * 1024}-${jwpub.length + 9}/${jwpub.length}"`,
    );
  });

  it('fails when a response comes short', async () => {
    const jwpub = buildJwpub();
    serve(jwpub, { truncate: 5 });

    const result = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      db: true,
    });

    expect(!result.ok && result.reason).toBe(
      `range ${jwpub.length - 64 * 1024}-${jwpub.length - 1} ended after ${64 * 1024 - 5} of ${64 * 1024} bytes`,
    );
  });

  it('leaves no file behind when a file fails its CRC check', async () => {
    const jwpub = buildJwpub();
    serve(jwpub);
    const first = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      db: true,
    });
    if (!first.ok) throw new Error(first.reason);
    const entry = first.index.entries.find((item) => item.name === 'b.jpg');
    const damaged = Buffer.from(jwpub);
    const position = (entry?.offset ?? 0) + 30 + 'b.jpg'.length + 100;
    damaged.writeUInt8(damaged.readUInt8(position) ^ 0xff, position);
    serve(damaged);

    const result = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      index: first.index,
      names: ['b.jpg'],
    });

    expect(!result.ok && result.reason).toMatch(
      /^b\.jpg has CRC-32 [\da-f]+, not [\da-f]+$/,
    );
    expect(await readdir(outputDir)).toEqual(['pub_E.db']);
  });

  it('names the files contents holds when it has no database', async () => {
    const jwpub = buildJwpub([{ data: PICTURE_A, name: 'a.jpg' }]);
    serve(jwpub);

    const result = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      db: true,
    });

    expect(!result.ok && result.reason).toBe(
      'contents has no .db among: a.jpg',
    );
  });

  it('fails for a file contents does not hold', async () => {
    const jwpub = buildJwpub();
    serve(jwpub);

    const result = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      names: ['missing.jpg'],
    });

    expect(!result.ok && result.reason).toBe('contents has no missing.jpg');
  });

  it('never writes outside the folder', async () => {
    const jwpub = buildJwpub([
      { data: DB, name: 'pub_E.db' },
      { data: PICTURE_A, name: '../escape.jpg' },
    ]);
    serve(jwpub);

    const result = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      names: ['../escape.jpg'],
    });

    expect(!result.ok && result.reason).toBe(
      '../escape.jpg is not a plain file name',
    );
  });

  it('fails for a JWPUB whose contents are compressed', async () => {
    const jwpub = buildZip([
      {
        data: buildZip([{ data: DB, name: 'pub_E.db' }]),
        deflate: true,
        name: 'contents',
      },
    ]);
    serve(jwpub);

    const result = await extractFromRemoteJwpub(sourceOf(jwpub), outputDir, {
      db: true,
    });

    expect(!result.ok && result.reason).toBe(
      "The JWPUB's contents entry is not stored as is (method 8)",
    );
  });

  it('fails for a file that is not a zip', async () => {
    const file = randomBytes(1000);
    serve(file);

    const result = await extractFromRemoteJwpub(sourceOf(file), outputDir, {
      db: true,
    });

    expect(!result.ok && result.reason).toBe(
      'The JWPUB has no end of central directory in its last 1000 bytes',
    );
  });

  it('only reads https URLs', async () => {
    const result = await extractFromRemoteJwpub(
      { size: 100, url: 'http://cdn.example/pub_E.jwpub' },
      outputDir,
      { db: true },
    );

    expect(!result.ok && result.reason).toBe(
      'http://cdn.example/pub_E.jwpub is not an https URL',
    );
    expect(mocks.fetch).not.toHaveBeenCalled();
  });

  it('gives up on a request that stalls', async () => {
    vi.useFakeTimers();
    mocks.fetch.mockImplementation(
      (_url: string, init: { signal: AbortSignal }) =>
        new Promise((_resolve, reject) => {
          init.signal.addEventListener('abort', () => {
            reject(new DOMException('aborted', 'AbortError'));
          });
        }),
    );

    const pending = extractFromRemoteJwpub(
      { checksum: CHECKSUM, size: 1000, url: URL },
      outputDir,
      { db: true },
    );
    await vi.advanceTimersByTimeAsync(REMOTE_JWPUB_STALL_TIMEOUT_MS);

    expect(await pending).toEqual({
      bytes: 0,
      ok: false,
      reason: `no data received for ${REMOTE_JWPUB_STALL_TIMEOUT_MS / 1000} seconds`,
    });
  });
});
