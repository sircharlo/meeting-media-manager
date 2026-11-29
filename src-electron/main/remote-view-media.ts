import type { ServerResponse } from 'node:http';

import { randomBytes, timingSafeEqual } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { extname } from 'upath';

// The media the remote view's devices play themselves (beta): the picture
// or video the media window shows, served from its file. Only that one file,
// and only at a random address made for it (a new one for each media item):
// a device never names a path, so there's nothing to guess. The server only
// serves it to paired devices (see remote-view.ts).

// What a device can show. No SVG: opened on its own, it could run script.
const MEDIA_TYPES: Record<string, string> = {
  '.avif': 'image/avif',
  '.bmp': 'image/bmp',
  '.gif': 'image/gif',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.m4v': 'video/mp4',
  '.mov': 'video/quicktime',
  '.mp4': 'video/mp4',
  '.png': 'image/png',
  '.webm': 'video/webm',
  '.webp': 'image/webp',
};

const TOKEN_PATTERN = /^[\w-]{32}$/;

let shared: null | { path: string; token: string; type: string } = null;

/**
 * The address a device plays a media file at, for the file URL the renderer
 * sends: the same address as long as it's the same file, a new one for
 * another file. Null for what can't be served (not a file, another kind).
 */
export const shareMediaFile = (source: unknown): null | string => {
  if (typeof source !== 'string' || !source.startsWith('file:')) return null;
  let path: string;
  try {
    path = fileURLToPath(source);
  } catch {
    return null;
  }
  const type = MEDIA_TYPES[extname(path).toLowerCase()];
  if (!type) return null;
  if (shared?.path !== path) {
    shared = { path, token: randomBytes(24).toString('base64url'), type };
  }
  return `/media/${shared.token}`;
};

/** Nothing shown: the last address stops working. */
export const stopSharingMedia = () => {
  shared = null;
};

const isSharedToken = (token: string) => {
  if (!shared || !TOKEN_PATTERN.test(token)) return false;
  const given = Buffer.from(token);
  const expected = Buffer.from(shared.token);
  return given.length === expected.length && timingSafeEqual(given, expected);
};

interface ByteRange {
  end: number;
  /** Whether the request asked for part of the file (a Range header). */
  partial: boolean;
  start: number;
}

/**
 * The bytes a request asks for: the whole file without a Range header, or
 * null for a range the file can't satisfy.
 */
const parseRange = (
  range: string | undefined,
  size: number,
): ByteRange | null => {
  if (!range) return { end: size - 1, partial: false, start: 0 };
  const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (!match || (!match[1] && !match[2])) return null;
  if (!match[1]) {
    // The last n bytes.
    const suffix = Number(match[2]);
    if (!suffix || !size) return null;
    return { end: size - 1, partial: true, start: Math.max(0, size - suffix) };
  }
  const start = Number(match[1]);
  const end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (start > end || start >= size) return null;
  return { end, partial: true, start };
};

/**
 * Serves the shared file at its address, with byte ranges (a video seeks
 * with them, and Safari plays nothing without). False if the address isn't
 * the shared file's (anymore).
 */
export const serveMediaFile = async (
  token: string,
  rangeHeader: string | undefined,
  res: ServerResponse,
  headers: Record<string, string>,
): Promise<boolean> => {
  if (!isSharedToken(token) || !shared) return false;
  const { path, type } = shared;
  let size: number;
  try {
    const info = await stat(path);
    if (!info.isFile()) return false;
    size = info.size;
  } catch {
    return false;
  }
  const base = { ...headers, 'Accept-Ranges': 'bytes', 'Content-Type': type };
  const range = parseRange(rangeHeader, size);
  if (!range) {
    res.writeHead(416, { ...base, 'Content-Range': `bytes */${size}` }).end();
    return true;
  }
  const { end, partial, start } = range;
  res.writeHead(partial ? 206 : 200, {
    ...base,
    'Content-Length': size ? end - start + 1 : 0,
    ...(partial ? { 'Content-Range': `bytes ${start}-${end}/${size}` } : {}),
  });
  if (!size) {
    res.end();
    return true;
  }
  createReadStream(path, { end, start })
    .on('error', () => res.destroy())
    .pipe(res);
  return true;
};

export const __testables = {
  reset: () => {
    shared = null;
  },
};
