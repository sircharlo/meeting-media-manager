// Windows' MAX_PATH, terminating NUL included. A path of this many characters
// or more fails in any Win32 call that isn't given the \\?\ prefix, since
// neither Electron nor Chromium is long-path aware (and LongPathsEnabled is
// off by default). Node's fs adds the prefix by itself, so a long path can
// look fine (it can be written, listed and stat'ed) and still fail in the
// code it's handed to next. Measured with M³'s Electron (45.8):
// - SQLite (node:sqlite): "unable to open database file" (errcode 14)
//   (MMM-V2-3JJ). Works with the prefix.
// - nativeImage.createFromPath: an empty image. Works with the prefix.
// - Chromium's file:// loading (<img>, <video>, fetch, net.fetch):
//   ERR_FILE_NOT_FOUND. A file:// URL can't carry the prefix, so such a
//   file can only be shown from a shorter path.
// - attrib: exits 0 without doing anything, and rejects the prefix.
// - ffmpeg: works (it adds the prefix itself).
export const WINDOWS_MAX_PATH = 260;

const DRIVE_PATH = /^[a-z]:[\\/]/i;
const UNC_PATH = /^[\\/]{2}[^\\/?.]/;

/**
 * A path that Win32 calls can open whatever its length: on Windows, an
 * absolute path that (plus `reserve` characters) would reach MAX_PATH gets
 * the \\?\ prefix (\\?\UNC\ for a network path), which lifts the limit.
 * Every other path is returned as is, so short paths never change. Only for
 * APIs that take a path, never for a file:// URL (see above).
 * @param path An absolute path, with forward or back slashes
 * @param platform The platform the path is for (process.platform)
 * @param reserve How many characters the code it's handed to may add, such
 * as SQLite's "-journal" file suffix
 * @returns The path to hand over
 */
export const toWindowsLongPath = (
  path: string,
  platform: string,
  reserve = 0,
) => {
  if (platform !== 'win32') return path;
  if (path.length + reserve < WINDOWS_MAX_PATH) return path;
  // The prefix turns off Windows' own path parsing, so only backslashes work.
  const backslashed = path.replaceAll('/', '\\');
  if (DRIVE_PATH.test(path)) return `\\\\?\\${backslashed}`;
  if (UNC_PATH.test(path)) return `\\\\?\\UNC\\${backslashed.slice(2)}`;
  // Relative, or already a \\?\ or \\.\ path.
  return path;
};
