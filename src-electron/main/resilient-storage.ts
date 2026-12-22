import { app } from 'electron';
import {
  ensureDir,
  ensureDirSync,
  pathExists,
  pathExistsSync,
  readJson,
  readJsonSync,
  remove,
  writeJson,
  writeJsonSync,
} from 'fs-extra/esm';
import { renameSync, rmSync } from 'node:fs';
import { readdir, rename, rm, stat } from 'node:fs/promises';
import { addElectronBreadcrumb } from 'src-electron/main/utils';
import { join } from 'upath';

/**
 * Writes to a temp file in the same directory, then renames it over the
 * destination (atomic on the same filesystem/volume) instead of writing the
 * destination file directly. Without this, a process kill/crash/power loss
 * mid-write (see BE-5 in full-audit-2026-09-04.md) can leave truncated,
 * unparsable JSON at the destination - readJsonResilient(Sync) then treats
 * that identically to "file doesn't exist", which for crash-count.json
 * silently resets crash-loop detection instead of surfacing the corruption.
 */
const getTempWritePath = (dir: string, fileName: string) =>
  join(
    dir,
    `${fileName}.${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2)}.tmp`, // NOSONAR: only keeps concurrent temp names apart (with pid + time); renamed over the target right away, not a secret
  );

/**
 * The names getTempWritePath gives, `<name>.json.<pid>-<ms>-<random>.tmp`,
 * and nothing else: pruneStaleTempFiles must never touch another program's
 * temp files (Chromium keeps its own in the same folder).
 */
const TEMP_FILE_NAME_PATTERN = /^[\w-]+\.json\.\d+-\d+-[\da-z]+\.tmp$/;

/**
 * Removing a temp file after a failed write or rename. An antivirus or
 * indexer that has just opened the new file to scan it can keep it from
 * being deleted for a moment (EBUSY/EPERM on Windows), so retry briefly
 * instead of leaving it behind. Node only retries with `recursive: true`.
 * The sync variant blocks the main process while it waits, so it waits less.
 */
const TEMP_CLEANUP_OPTIONS = {
  force: true,
  maxRetries: 3,
  recursive: true,
  retryDelay: 100,
};
const TEMP_CLEANUP_SYNC_OPTIONS = {
  force: true,
  maxRetries: 2,
  recursive: true,
  retryDelay: 50,
};

async function writeJsonAtomic(
  dir: string,
  fileName: string,
  data: unknown,
): Promise<void> {
  const tempPath = getTempWritePath(dir, fileName);
  try {
    await writeJson(tempPath, data, { spaces: 2 });
    await rename(tempPath, join(dir, fileName));
  } catch (error) {
    // A plain `.catch()` chain only guards against rm() *rejecting* - if it
    // throws synchronously instead, that exception would replace and
    // discard the original (more diagnostically important) write/rename
    // error entirely, before the .catch() ever runs. A nested try/catch
    // guards both cases, matching writeJsonAtomicSync below.
    try {
      await rm(tempPath, TEMP_CLEANUP_OPTIONS);
    } catch {
      // Still locked: pruneStaleTempFiles removes it at a later start. The
      // write/rename error above is what matters.
    }
    throw error;
  }
}

function writeJsonAtomicSync(
  dir: string,
  fileName: string,
  data: unknown,
): void {
  const tempPath = getTempWritePath(dir, fileName);
  try {
    writeJsonSync(tempPath, data, { spaces: 2 });
    renameSync(tempPath, join(dir, fileName));
  } catch (error) {
    try {
      rmSync(tempPath, TEMP_CLEANUP_SYNC_OPTIONS);
    } catch {
      // Still locked: pruneStaleTempFiles removes it at a later start. The
      // write error above is what matters.
    }
    throw error;
  }
}

/**
 * Fallback directory for small operational/preference files (window bounds,
 * crash counters, GPU diagnostics) when the primary per-install data
 * directory (normally `app.getPath('userData')`) can't be written to or a
 * specific file in it is locked by another process/AV/policy. Mirrors the
 * primary-then-fallback strategy `getAppDataPath` uses for congregation
 * media storage, but reacts to the actual write failure instead of
 * pre-probing, since a directory-level probe can pass while a specific
 * existing file is locked.
 */
let cachedFallbackDir: null | string = null;
export function getFallbackDir(): string {
  cachedFallbackDir ??= join(app.getPath('temp'), 'Meeting Media Manager');
  return cachedFallbackDir;
}

/**
 * In-memory write-through cache for the small, fixed set of files this
 * module manages (window-state, crash-count, hw-accel-flag — a handful of
 * keys, never per-item/dynamic). Lets readJsonResilientSync avoid a real
 * synchronous disk hit — which blocks the whole main-process event loop —
 * on every repeat read of a file already read or written once this session
 * (e.g. the media/timer window being recreated repeatedly as it's toggled
 * closed and reopened).
 */
const jsonCache = new Map<string, { data: unknown }>();
const cacheKey = (dir: string, fileName: string) => `${dir}::${fileName}`;

export async function readJsonResilient(
  primaryDir: string,
  fileName: string,
): Promise<unknown> {
  const key = cacheKey(primaryDir, fileName);
  const primaryPath = join(primaryDir, fileName);
  if (await pathExists(primaryPath)) {
    const data: unknown = await readJson(primaryPath, { throws: false });
    if (data !== null) {
      jsonCache.set(key, { data });
      return data;
    }
    // The file exists but didn't parse - a real corruption (e.g. a mid-write
    // crash before atomic writes were introduced, or a hand edit), not the
    // same thing as a missing file. Without this, it's silently treated the
    // same as absent, which for crash-count.json quietly resets crash-loop
    // detection instead of surfacing the corruption.
    addElectronBreadcrumb({
      category: 'resilient-storage',
      data: { fileName, path: primaryPath },
      level: 'warning',
      message: 'Existing JSON file failed to parse; falling back',
    });
  }
  const fallbackPath = join(getFallbackDir(), fileName);
  const data = (await pathExists(fallbackPath))
    ? await readJson(fallbackPath, { throws: false })
    : null;
  jsonCache.set(key, { data });
  return data;
}

export function readJsonResilientSync(
  primaryDir: string,
  fileName: string,
): unknown {
  const key = cacheKey(primaryDir, fileName);
  const cached = jsonCache.get(key);
  if (cached) return cached.data;

  const primaryPath = join(primaryDir, fileName);
  if (pathExistsSync(primaryPath)) {
    const data: unknown = readJsonSync(primaryPath, { throws: false });
    if (data !== null) {
      jsonCache.set(key, { data });
      return data;
    }
    // See the comment in readJsonResilient above.
    addElectronBreadcrumb({
      category: 'resilient-storage',
      data: { fileName, path: primaryPath },
      level: 'warning',
      message: 'Existing JSON file failed to parse; falling back',
    });
  }
  const fallbackPath = join(getFallbackDir(), fileName);
  const data = pathExistsSync(fallbackPath)
    ? readJsonSync(fallbackPath, { throws: false })
    : null;
  jsonCache.set(key, { data });
  return data;
}

export async function writeJsonResilient(
  primaryDir: string,
  fileName: string,
  data: unknown,
): Promise<void> {
  const key = cacheKey(primaryDir, fileName);
  try {
    await ensureDir(primaryDir);
    await writeJsonAtomic(primaryDir, fileName, data);
    jsonCache.set(key, { data });
  } catch (primaryError) {
    try {
      const fallbackDir = getFallbackDir();
      await ensureDir(fallbackDir);
      await writeJsonAtomic(fallbackDir, fileName, data);
      jsonCache.set(key, { data });
    } catch {
      throw primaryError;
    }
  }
}

export function writeJsonResilientSync(
  primaryDir: string,
  fileName: string,
  data: unknown,
): void {
  const key = cacheKey(primaryDir, fileName);
  try {
    ensureDirSync(primaryDir);
    writeJsonAtomicSync(primaryDir, fileName, data);
    jsonCache.set(key, { data });
  } catch (primaryError) {
    try {
      const fallbackDir = getFallbackDir();
      ensureDirSync(fallbackDir);
      writeJsonAtomicSync(fallbackDir, fileName, data);
      jsonCache.set(key, { data });
    } catch {
      throw primaryError;
    }
  }
}

const FALLBACK_ENTRY_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

/**
 * Removes per-download/per-publication fallback folders (under the OS temp
 * directory) that haven't been written to in over a month. Data only ever
 * lands here because a user's configured folder was temporarily unusable,
 * so once it's stopped being touched for a while it's safe to assume the
 * folder was fixed (or is no longer relevant) and reclaim the disk space.
 */
export async function pruneStaleFallbackEntries(): Promise<void> {
  const root = getFallbackDir();
  let namespaces: { isDirectory: () => boolean; name: string }[];
  try {
    namespaces = await readdir(root, { withFileTypes: true });
  } catch {
    return;
  }

  for (const namespace of namespaces) {
    if (!namespace.isDirectory()) continue;
    const namespaceDir = join(root, namespace.name);

    let entries: { isDirectory: () => boolean; name: string }[];
    try {
      entries = await readdir(namespaceDir, { withFileTypes: true }); // NOSONAR: sequential - low-priority cleanup, unbounded entry count
    } catch {
      continue;
    }

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const entryDir = join(namespaceDir, entry.name);
      const newestMtimeMs = await getNewestMtimeMs(entryDir); // NOSONAR: sequential - low-priority cleanup, unbounded entry count
      const isStale =
        !newestMtimeMs ||
        Date.now() - newestMtimeMs >= FALLBACK_ENTRY_MAX_AGE_MS;
      if (!isStale) continue;

      await remove(entryDir).catch(() => undefined); // NOSONAR: sequential - low-priority cleanup, unbounded entry count
    }
  }
}

// Far longer than any write takes, so a temp file this old has been
// abandoned rather than being about to be renamed.
const STALE_TEMP_FILE_MIN_AGE_MS = 5 * 60 * 1000; // 5 minutes

/**
 * Removes the temp files writeJsonAtomic(Sync) left beside the files this
 * module manages, in the data folder and the fallback folder: when M³ quit,
 * crashed or lost power between writing one and renaming it over its
 * target, or when it couldn't delete one after a failed rename. Only names
 * getTempWritePath gives, and only once they're old enough that no write
 * can still be using them.
 */
export async function pruneStaleTempFiles(): Promise<void> {
  const dirs = [app.getPath('userData'), getFallbackDir()];
  await Promise.all(dirs.map((dir) => pruneStaleTempFilesIn(dir)));
}

async function getNewestMtimeMs(dir: string): Promise<number> {
  let newest = 0;
  let entries: { isDirectory: () => boolean; name: string }[];
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return newest;
  }

  for (const entry of entries) {
    const entryPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      newest = Math.max(newest, await getNewestMtimeMs(entryPath)); // NOSONAR: sequential - unbounded recursive directory walk
      continue;
    }
    try {
      const stats = await stat(entryPath); // NOSONAR: sequential - unbounded recursive directory walk
      newest = Math.max(newest, stats.mtimeMs);
    } catch {
      // Ignore files that disappear mid-scan
    }
  }

  return newest;
}

async function pruneStaleTempFilesIn(dir: string): Promise<void> {
  let names: string[];
  try {
    names = await readdir(dir);
  } catch {
    return; // No such folder (yet): nothing to prune
  }

  const tempNames = names.filter((name) => TEMP_FILE_NAME_PATTERN.test(name));
  const wasRemoved = await Promise.all(
    tempNames.map((name) => removeIfStale(join(dir, name))),
  );
  const removedCount = wasRemoved.filter(Boolean).length;
  if (!removedCount) return;

  addElectronBreadcrumb({
    category: 'resilient-storage',
    data: { dir, found: tempNames.length, removed: removedCount },
    level: 'info',
    message: 'Removed leftover temp files',
  });
}

async function removeIfStale(path: string): Promise<boolean> {
  try {
    const { mtimeMs } = await stat(path);
    if (Date.now() - mtimeMs < STALE_TEMP_FILE_MIN_AGE_MS) return false;
    await rm(path, { force: true });
    return true;
  } catch {
    return false; // Gone already, or locked: the next start tries again
  }
}
