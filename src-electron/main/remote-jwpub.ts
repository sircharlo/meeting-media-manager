import type {
  RemoteJwpubEntry,
  RemoteJwpubIndex,
  RemoteJwpubRequest,
  RemoteJwpubResult,
  RemoteJwpubSource,
} from 'src/types';

import { net } from 'electron';
import { createWriteStream } from 'node:fs';
import { mkdir, rename, rm } from 'node:fs/promises';
import { pipeline as pipeStreams, Readable, Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { crc32, createInflateRaw, inflateRawSync } from 'node:zlib';
import { isDevFaultOn } from 'src-electron/main/dev-faults';
import { uuid } from 'src/shared/vanilla';
import { join } from 'upath';

/**
 * Reads single files out of a JWPUB on the server, with HTTP range requests,
 * instead of downloading all of it: a publication cited in a meeting only
 * needs its database and the few pictures of the paragraphs cited, not every
 * picture it holds.
 *
 * A JWPUB is a zip holding a 'contents' entry stored uncompressed, which is
 * itself a zip holding the database and the pictures, each compressed on its
 * own. So reading the end of the file finds both zip directories, and each
 * file inside 'contents' sits at a known place in the JWPUB.
 *
 * An EPUB is a plain zip: with `epub`, its own files are read instead, the
 * same way.
 *
 * Anything unexpected fails the whole request with a reason, never with a
 * partial or unverified file, so the caller can fall back to downloading
 * the full JWPUB:
 * - every response must be a 206 for exactly the range asked, out of a file
 *   of exactly the size the publication media API gave;
 * - every request carries If-Match with the API's checksum (the file's
 *   ETag), so pieces of two versions of a file are never mixed: a file
 *   republished since gets a 412. If-Range is never used, as a mismatch
 *   there answers with the whole file;
 * - every file written is checked against the size and CRC-32 its zip
 *   directory gives.
 */

/** Bytes read from the end of a JWPUB at first: both zip directories are almost always in it. */
const TAIL_SIZE = 64 * 1024;
/** Extra bytes read with a local file header, for an extra field longer than the directory says. */
const LOCAL_HEADER_SLACK = 512;
/** Larger files are streamed to disk instead of read into memory first. */
const IN_MEMORY_ENTRY_SIZE = 4 * 1024 * 1024;
/** No data received for this long is a stuck request (as for full downloads). */
export const REMOTE_JWPUB_STALL_TIMEOUT_MS = 45_000;

const EOCD_SIGNATURE = 0x06054b50;
const EOCD_SIZE = 22;
const CENTRAL_HEADER_SIGNATURE = 0x02014b50;
const CENTRAL_HEADER_SIZE = 46;
const LOCAL_HEADER_SIGNATURE = 0x04034b50;
const LOCAL_HEADER_SIZE = 30;
const ZIP64_MARKER = 0xffffffff;

const METHOD_STORED = 0;
const METHOD_DEFLATED = 8;

interface RangeReader {
  /** Bytes received from the server so far. */
  bytes: number;
  /**
   * Reads [start, end) of the remote file into memory, taking what it can
   * from `tail` instead of asking the server again.
   */
  read: (start: number, end: number) => Promise<Buffer>;
  /** Streams [start, end) of the remote file. */
  stream: (start: number, end: number) => Promise<Readable>;
  /** The end of the remote file, once read. */
  tail?: { data: Buffer; start: number };
}

export class RemoteJwpubError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RemoteJwpubError';
  }
}

const CONTENT_RANGE = /^bytes (\d+)-(\d+)\/(\d+)$/;

/**
 * Checks that a response holds exactly the range asked for, of the file the
 * API described, and says what it got instead when it doesn't.
 */
const checkRangeResponse = (
  response: Response,
  source: RemoteJwpubSource,
  start: number,
  end: number,
) => {
  if (response.status === 412) {
    throw new RemoteJwpubError(
      `the file changed on the server since its checksum ${source.checksum} was given (412)`,
    );
  }
  if (response.status !== 206) {
    throw new RemoteJwpubError(
      `range ${start}-${end - 1} answered with status ${response.status} instead of 206`,
    );
  }
  const contentRange = response.headers.get('content-range') ?? '';
  const match = CONTENT_RANGE.exec(contentRange);
  if (
    match?.[1] !== String(start) ||
    match[2] !== String(end - 1) ||
    match[3] !== String(source.size)
  ) {
    throw new RemoteJwpubError(
      `range ${start}-${end - 1} of ${source.size} bytes answered with Content-Range "${contentRange}"`,
    );
  }
};

/**
 * Aborts a request once no data came for {@link REMOTE_JWPUB_STALL_TIMEOUT_MS}.
 * `touch` restarts the wait, `done` stops it.
 */
const createStallGuard = () => {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const touch = () => {
    clearTimeout(timer);
    timer = setTimeout(
      () =>
        controller.abort(
          new RemoteJwpubError(
            `no data received for ${REMOTE_JWPUB_STALL_TIMEOUT_MS / 1000} seconds`,
          ),
        ),
      REMOTE_JWPUB_STALL_TIMEOUT_MS,
    );
  };
  const done = () => clearTimeout(timer);
  touch();
  return { done, signal: controller.signal, touch };
};

const createRangeReader = (source: RemoteJwpubSource): RangeReader => {
  const reader: RangeReader = {
    bytes: 0,
    read: async (start, end) => {
      const { tail } = reader;
      const cachedFrom =
        tail && end > tail.start ? Math.max(start, tail.start) : end;
      const chunks: Buffer[] = [];
      if (start < cachedFrom) {
        for await (const chunk of await reader.stream(start, cachedFrom)) {
          chunks.push(chunk as Buffer);
        }
      }
      if (tail && cachedFrom < end) {
        chunks.push(
          tail.data.subarray(cachedFrom - tail.start, end - tail.start),
        );
      }
      return Buffer.concat(chunks);
    },
    stream: async (start, end) => {
      if (start < 0 || end > source.size || start >= end) {
        throw new RemoteJwpubError(
          `range ${start}-${end - 1} is outside the ${source.size}-byte file`,
        );
      }
      const stall = createStallGuard();
      const headers: Record<string, string> = {
        Range: `bytes=${start}-${end - 1}`,
      };
      if (source.checksum) headers['If-Match'] = `"${source.checksum}"`;
      let response: Response;
      try {
        // Like full downloads, never kept in Chromium's HTTP cache too.
        response = await net.fetch(source.url, {
          cache: 'no-store',
          headers,
          signal: stall.signal,
        });
      } catch (error) {
        stall.done();
        throw stall.signal.aborted ? stall.signal.reason : error;
      }
      try {
        checkRangeResponse(response, source, start, end);
      } catch (error) {
        stall.done();
        // Never read a whole file the server sent instead of a range.
        await response.body?.cancel().catch(() => undefined);
        throw error;
      }
      if (!response.body) {
        stall.done();
        throw new RemoteJwpubError(`range ${start}-${end - 1} had no body`);
      }

      const expected = end - start;
      let received = 0;
      const counter = new Transform({
        flush(callback) {
          stall.done();
          callback(
            received === expected
              ? null
              : new RemoteJwpubError(
                  `range ${start}-${end - 1} ended after ${received} of ${expected} bytes`,
                ),
          );
        },
        transform(chunk: Buffer, _encoding, callback) {
          stall.touch();
          received += chunk.length;
          reader.bytes += chunk.length;
          if (received > expected) {
            stall.done();
            callback(
              new RemoteJwpubError(
                `range ${start}-${end - 1} sent more than the ${expected} bytes asked for`,
              ),
            );
            return;
          }
          callback(null, chunk);
        },
      });
      const body = Readable.fromWeb(
        response.body as Parameters<typeof Readable.fromWeb>[0],
      );
      // Unlike pipe(), passes a dropped connection on to whoever reads.
      return pipeStreams(body, counter, () => stall.done());
    },
  };
  return reader;
};

interface ZipDirectoryLocation {
  directoryOffset: number;
  directorySize: number;
  entryCount: number;
}

/**
 * Finds the end of central directory record at the end of `tail`, a zip's
 * last bytes. Offsets in it are relative to the zip's start.
 */
const findEndOfCentralDirectory = (
  tail: Buffer,
  label: string,
): ZipDirectoryLocation => {
  for (let i = tail.length - EOCD_SIZE; i >= 0; i--) {
    if (tail.readUInt32LE(i) !== EOCD_SIGNATURE) continue;
    const commentLength = tail.readUInt16LE(i + 20);
    if (i + EOCD_SIZE + commentLength !== tail.length) continue;
    const entryCount = tail.readUInt16LE(i + 10);
    const directorySize = tail.readUInt32LE(i + 12);
    const directoryOffset = tail.readUInt32LE(i + 16);
    if (
      entryCount === 0xffff ||
      directorySize === ZIP64_MARKER ||
      directoryOffset === ZIP64_MARKER
    ) {
      throw new RemoteJwpubError(`${label} is a zip64 archive`);
    }
    return { directoryOffset, directorySize, entryCount };
  }
  throw new RemoteJwpubError(
    `${label} has no end of central directory in its last ${tail.length} bytes`,
  );
};

/**
 * Lists a zip's central directory. `base` is where the zip starts in the
 * remote file, so the offsets returned are absolute.
 */
const parseCentralDirectory = (
  directory: Buffer,
  entryCount: number,
  base: number,
  label: string,
): RemoteJwpubEntry[] => {
  const entries: RemoteJwpubEntry[] = [];
  let position = 0;
  for (let i = 0; i < entryCount; i++) {
    if (
      position + CENTRAL_HEADER_SIZE > directory.length ||
      directory.readUInt32LE(position) !== CENTRAL_HEADER_SIGNATURE
    ) {
      throw new RemoteJwpubError(
        `${label}'s central directory has ${i} readable entries, not ${entryCount}`,
      );
    }
    const flags = directory.readUInt16LE(position + 8);
    const nameLength = directory.readUInt16LE(position + 28);
    const extraLength = directory.readUInt16LE(position + 30);
    const commentLength = directory.readUInt16LE(position + 32);
    const entry: RemoteJwpubEntry = {
      compressedSize: directory.readUInt32LE(position + 20),
      crc32: directory.readUInt32LE(position + 16),
      encrypted: (flags & 1) === 1,
      method: directory.readUInt16LE(position + 10),
      name: directory.toString(
        'utf8',
        position + CENTRAL_HEADER_SIZE,
        position + CENTRAL_HEADER_SIZE + nameLength,
      ),
      offset: base + directory.readUInt32LE(position + 42),
      size: directory.readUInt32LE(position + 24),
    };
    if (
      entry.compressedSize === ZIP64_MARKER ||
      entry.size === ZIP64_MARKER ||
      entry.offset - base === ZIP64_MARKER
    ) {
      throw new RemoteJwpubError(`${label}'s ${entry.name} is a zip64 entry`);
    }
    entries.push(entry);
    position += CENTRAL_HEADER_SIZE + nameLength + extraLength + commentLength;
  }
  return entries;
};

/**
 * Where an entry's data starts, from its local file header, which can carry
 * a different extra field than the central directory.
 */
const getDataStart = (header: Buffer, entry: RemoteJwpubEntry) => {
  if (
    header.length < LOCAL_HEADER_SIZE ||
    header.readUInt32LE(0) !== LOCAL_HEADER_SIGNATURE
  ) {
    throw new RemoteJwpubError(
      `${entry.name} has no local file header at offset ${entry.offset}`,
    );
  }
  return (
    entry.offset +
    LOCAL_HEADER_SIZE +
    header.readUInt16LE(26) +
    header.readUInt16LE(28)
  );
};

/**
 * Reads where the files inside the remote JWPUB's 'contents' are: its last
 * bytes (usually one request), then the 'contents' local header.
 */
const readIndex = async (
  reader: RangeReader,
  source: RemoteJwpubSource,
  epub = false,
): Promise<RemoteJwpubIndex> => {
  const tailStart = Math.max(0, source.size - TAIL_SIZE);
  const tail = await reader.read(tailStart, source.size);
  reader.tail = { data: tail, start: tailStart };

  const label = epub ? 'The EPUB' : 'The JWPUB';
  const outer = findEndOfCentralDirectory(tail, label);
  const outerDirectory = await reader.read(
    outer.directoryOffset,
    outer.directoryOffset + outer.directorySize,
  );
  const outerEntries = parseCentralDirectory(
    outerDirectory,
    outer.entryCount,
    0,
    label,
  );
  if (epub) {
    return { contentsEnd: outer.directoryOffset, entries: outerEntries };
  }

  const contents = outerEntries.find((entry) => entry.name === 'contents');
  if (!contents) {
    throw new RemoteJwpubError('The JWPUB has no contents entry');
  }
  if (contents.method !== METHOD_STORED || contents.encrypted) {
    throw new RemoteJwpubError(
      `The JWPUB's contents entry is not stored as is (method ${contents.method})`,
    );
  }

  const contentsHeader = await reader.read(
    contents.offset,
    Math.min(
      source.size,
      contents.offset + LOCAL_HEADER_SIZE + 'contents'.length + 1024,
    ),
  );
  const contentsStart = getDataStart(contentsHeader, contents);
  const contentsEnd = contentsStart + contents.compressedSize;
  if (contentsEnd > source.size) {
    throw new RemoteJwpubError(
      `The JWPUB's contents entry ends at ${contentsEnd}, past the ${source.size}-byte file`,
    );
  }

  // The end of contents is usually in the JWPUB's last bytes, read already.
  const innerTail = await reader.read(
    Math.max(
      contentsStart,
      contentsEnd > tailStart ? tailStart : contentsEnd - TAIL_SIZE,
    ),
    contentsEnd,
  );
  const inner = findEndOfCentralDirectory(innerTail, 'contents');
  const innerDirectoryStart = contentsStart + inner.directoryOffset;
  const innerDirectory = await reader.read(
    innerDirectoryStart,
    innerDirectoryStart + inner.directorySize,
  );
  return {
    contentsEnd,
    entries: parseCentralDirectory(
      innerDirectory,
      inner.entryCount,
      contentsStart,
      'contents',
    ),
  };
};

/** Checks a file's data against its size and CRC-32 as it passes. */
const createEntryCheck = (entry: RemoteJwpubEntry) => {
  let checksum = 0;
  let size = 0;
  return new Transform({
    flush(callback) {
      if (size !== entry.size) {
        callback(
          new RemoteJwpubError(
            `${entry.name} is ${size} bytes, not ${entry.size}`,
          ),
        );
      } else if (checksum !== entry.crc32) {
        callback(
          new RemoteJwpubError(
            `${entry.name} has CRC-32 ${checksum.toString(16)}, not ${entry.crc32.toString(16)}`,
          ),
        );
      } else {
        callback();
      }
    },
    transform(chunk: Buffer, _encoding, callback) {
      checksum = crc32(chunk, checksum);
      size += chunk.length;
      callback(null, chunk);
    },
  });
};

/** A file name 'contents' can hold: never a path. */
const isPlainFileName = (name: string) =>
  !!name &&
  name !== '.' &&
  name !== '..' &&
  !name.includes('/') &&
  !name.includes('\\') &&
  !name.includes('\0');

/** An EPUB's files are in folders: they're written without them. */
const getFileName = (entry: RemoteJwpubEntry, epub: boolean) =>
  epub ? entry.name.slice(entry.name.lastIndexOf('/') + 1) : entry.name;

/**
 * Writes one file of 'contents' to `outputDir`, through a temporary file so
 * an unverified file never appears under its real name.
 */
const extractEntry = async (
  reader: RangeReader,
  index: RemoteJwpubIndex,
  entry: RemoteJwpubEntry,
  outputDir: string,
  epub = false,
) => {
  const fileName = getFileName(entry, epub);
  if (!isPlainFileName(fileName)) {
    throw new RemoteJwpubError(`${entry.name} is not a plain file name`);
  }
  if (entry.encrypted) {
    throw new RemoteJwpubError(`${entry.name} is encrypted`);
  }
  if (entry.method !== METHOD_STORED && entry.method !== METHOD_DEFLATED) {
    throw new RemoteJwpubError(
      `${entry.name} uses compression method ${entry.method}`,
    );
  }

  const target = join(outputDir, fileName);
  // Not named after the file: a lookup for the .db must never find it.
  const temporary = join(outputDir, `.remote-jwpub-${uuid()}.part`);
  const headerEnd = Math.min(
    index.contentsEnd,
    entry.offset +
      LOCAL_HEADER_SIZE +
      Buffer.byteLength(entry.name) +
      LOCAL_HEADER_SLACK,
  );

  try {
    if (entry.compressedSize <= IN_MEMORY_ENTRY_SIZE) {
      // One request for the header and the data together.
      const end = Math.min(index.contentsEnd, headerEnd + entry.compressedSize);
      let buffer = await reader.read(entry.offset, end);
      const dataStart = getDataStart(buffer, entry);
      const dataEnd = dataStart + entry.compressedSize;
      if (dataEnd > index.contentsEnd) {
        throw new RemoteJwpubError(
          `${entry.name} ends at ${dataEnd}, past the end of contents`,
        );
      }
      if (dataEnd > end) {
        buffer = Buffer.concat([buffer, await reader.read(end, dataEnd)]);
      }
      const data = buffer.subarray(
        dataStart - entry.offset,
        dataEnd - entry.offset,
      );
      const content =
        entry.method === METHOD_DEFLATED ? inflateRawSync(data) : data;
      await pipeline(
        Readable.from([content]),
        createEntryCheck(entry),
        createWriteStream(temporary),
      );
    } else {
      const header = await reader.read(entry.offset, headerEnd);
      const dataStart = getDataStart(header, entry);
      const data = await reader.stream(
        dataStart,
        dataStart + entry.compressedSize,
      );
      await (entry.method === METHOD_DEFLATED
        ? pipeline(
            data,
            createInflateRaw(),
            createEntryCheck(entry),
            createWriteStream(temporary),
          )
        : pipeline(
            data,
            createEntryCheck(entry),
            createWriteStream(temporary),
          ));
    }
    await rename(temporary, target);
    return target;
  } catch (error) {
    await rm(temporary, { force: true }).catch(() => undefined);
    throw error;
  }
};

const describeError = (error: unknown) => {
  if (error instanceof RemoteJwpubError) return error.message;
  // Requests are only ever aborted by their stall guard.
  if (error instanceof Error && error.name === 'AbortError') {
    return `no data received for ${REMOTE_JWPUB_STALL_TIMEOUT_MS / 1000} seconds`;
  }
  const cause = (error as { cause?: unknown })?.cause;
  const message = error instanceof Error ? error.message : String(error);
  return cause instanceof RemoteJwpubError ? cause.message : message;
};

/**
 * Extracts the database and/or the named files of a JWPUB's 'contents'
 * from the server, without downloading the JWPUB, or the named files of an
 * EPUB. See the top of this file.
 */
export const extractFromRemoteJwpub = async (
  source: RemoteJwpubSource,
  outputDir: string,
  request: RemoteJwpubRequest,
): Promise<RemoteJwpubResult> => {
  const reader = createRangeReader(source);
  try {
    if (isDevFaultOn('failPartialJwpubReads')) {
      throw new RemoteJwpubError('faked from the Dev actions popup');
    }
    if (!source.url.startsWith('https://')) {
      throw new RemoteJwpubError(`${source.url} is not an https URL`);
    }
    if (!Number.isSafeInteger(source.size) || source.size <= 0) {
      throw new RemoteJwpubError(`the file size ${source.size} is not usable`);
    }

    const index =
      request.index ?? (await readIndex(reader, source, request.epub));
    const wanted: RemoteJwpubEntry[] = [];
    if (request.db) {
      const db = index.entries.find((entry) => entry.name.endsWith('.db'));
      if (!db) {
        const names = index.entries.map((entry) => entry.name).join(', ');
        throw new RemoteJwpubError(`contents has no .db among: ${names}`);
      }
      wanted.push(db);
    }
    for (const name of new Set(request.names ?? [])) {
      const entry = index.entries.find((candidate) => candidate.name === name);
      if (!entry) {
        const container = request.epub ? 'The EPUB' : 'contents';
        throw new RemoteJwpubError(`${container} has no ${name}`);
      }
      wanted.push(entry);
    }

    await mkdir(outputDir, { recursive: true });
    const files: string[] = [];
    for (const entry of wanted) {
      files.push(
        await extractEntry(reader, index, entry, outputDir, request.epub),
      ); // NOSONAR: sequential - one request at a time per publication
    }
    return { bytes: reader.bytes, files, index, ok: true };
  } catch (error) {
    return { bytes: reader.bytes, ok: false, reason: describeError(error) };
  }
};
