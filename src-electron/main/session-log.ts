import type { SessionLogEntry } from 'src/types';

import { version } from 'app/package.json';
import { app } from 'electron';
import { appendFileSync, mkdirSync } from 'node:fs';
import { appendFile, readdir, readFile, rename, rm } from 'node:fs/promises';
import { hostname, userInfo } from 'node:os';
import { getInstallMethod } from 'src-electron/main/sentry-tags';
import { anonymizeText, compileKnownValues } from 'src/shared/anonymize';
import {
  MAX_DETAILS_LENGTH,
  serializeLogRecord,
  truncate,
} from 'src/shared/log-record';
import { log, setLogSink } from 'src/shared/vanilla';
import { join } from 'upath';

/*
 * M³'s session log: what the main process and every window logged during
 * the last few launches, for a debug package (debug-package.ts). One file
 * per launch in the data folder's "logs" folder, anonymized as each line is
 * written (src/shared/anonymize.ts), so the files never hold a folder or
 * file name, a web address M³ doesn't use, or the computer's or user's
 * name. A file that grows past MAX_FILE_BYTES moves to "<launch>.old.log",
 * so a launch keeps at most twice that.
 */

export type LogSource =
  | 'main'
  | 'main window'
  | 'media window'
  | 'timer window'
  | 'website window'
  | 'window';

const LOG_FOLDER = 'logs';
const LAUNCHES_KEPT = 5;
const MAX_FILE_BYTES = 2 * 1024 * 1024;
const FLUSH_DELAY_MS = 1_000;
// Lines kept while they can't be written yet (before the folder is known,
// or while writing fails).
const MAX_PENDING_LINES = 5_000;
const MAX_ENTRIES_PER_BATCH = 500;
const LOG_FILE_NAME = /^(\d{4}-\d{2}-\d{2}T[\d-]+Z)(\.old)?\.log$/;
const LEVELS = new Set(['debug', 'error', 'info', 'log', 'trace', 'warn']);

let folder: string | undefined;
let launchId = '';
let currentBytes = 0;
let pending: string[] = [];
let flushTimer: ReturnType<typeof setTimeout> | undefined;
let writing: Promise<void> = Promise.resolve();
let writeFailed = false;
let privatePatterns: RegExp[] = [];

const currentPath = () => join(folder ?? '', `${launchId}.log`);
const oldPath = () => join(folder ?? '', `${launchId}.old.log`);

/** The computer's and the user's names, which no line may contain. */
export const getMachineValues = () => {
  const values = [];
  try {
    values.push(hostname(), userInfo().username);
  } catch {
    // userInfo() throws for a user without a name or home folder.
  }
  return values;
};

const formatLine = (source: LogSource, entry: SessionLogEntry) => {
  const time = new Date(entry.time).toISOString();
  const level = entry.level.toUpperCase().padEnd(5);
  const prefix = entry.prefix ? ` [${entry.prefix}]` : '';
  const details = entry.details ? ` ${entry.details}` : '';
  const line = `${time} ${level} [${source}]${prefix} ${entry.message}${details}`;
  // A stack trace's lines stay readable under their entry.
  return anonymizeText(line, privatePatterns).replaceAll(/\r?\n/g, '\n    ');
};

const queueLine = (line: string) => {
  pending.push(line);
  if (pending.length > MAX_PENDING_LINES) {
    pending = pending.slice(-MAX_PENDING_LINES);
  }
  scheduleFlush();
};

const scheduleFlush = () => {
  if (!folder || flushTimer) return;
  flushTimer = setTimeout(() => {
    flushTimer = undefined;
    void flushSessionLog();
  }, FLUSH_DELAY_MS);
  flushTimer.unref?.();
};

const rotate = async () => {
  // Reset even when the move fails, so the log keeps going in one file
  // rather than retrying the move on every write.
  currentBytes = 0;
  try {
    await rm(oldPath(), { force: true });
    await rename(currentPath(), oldPath());
  } catch {
    return;
  }
  pending.unshift(
    `(continued: the start of this launch is in ${launchId}.old.log)`,
  );
};

const writePending = async () => {
  if (!folder || !pending.length) return;
  if (currentBytes >= MAX_FILE_BYTES) await rotate();
  const text = `${pending.join('\n')}\n`;
  pending = [];
  try {
    await appendFile(currentPath(), text, 'utf8');
    currentBytes += Buffer.byteLength(text);
    writeFailed = false;
  } catch (error) {
    // Kept for the next try (a full disk, a locked file), and said once.
    pending.unshift(...text.trimEnd().split('\n'));
    if (!writeFailed) {
      writeFailed = true;
      log('Could not write the session log', 'electron', 'warn', error);
    }
  }
};

/**
 * Writes what's waiting now, for a debug package.
 * @returns When it's written.
 */
export const flushSessionLog = () => {
  writing = writing.then(writePending).catch(() => undefined);
  return writing;
};

/** Writes what's waiting before M³ quits, which can't wait for a timer. */
export const flushSessionLogSync = () => {
  if (!folder || !pending.length) return;
  try {
    appendFileSync(currentPath(), `${pending.join('\n')}\n`, 'utf8');
    pending = [];
  } catch {
    // Nothing more can be done while quitting.
  }
};

const isLogEntry = (value: unknown): value is SessionLogEntry => {
  if (!value || typeof value !== 'object') return false;
  const entry = value as Record<string, unknown>;
  return (
    typeof entry.message === 'string' &&
    typeof entry.time === 'number' &&
    typeof entry.level === 'string' &&
    LEVELS.has(entry.level)
  );
};

/** A window's entry, checked: only what an entry has, at its usual size. */
const cleanEntry = (entry: SessionLogEntry): SessionLogEntry => ({
  ...(typeof entry.details === 'string' && {
    details: truncate(entry.details, MAX_DETAILS_LENGTH),
  }),
  level: entry.level,
  // An error's message is its JSON, as long as details.
  message: truncate(entry.message, MAX_DETAILS_LENGTH),
  ...(typeof entry.prefix === 'string' &&
    /^\w{1,40}$/.test(entry.prefix) && { prefix: entry.prefix }),
  time: entry.time,
});

/**
 * Adds what a window logged (src/boot/session-log.ts) to the session log.
 * @param source The window it came from.
 * @param entries Its entries, as the window sent them.
 */
export const appendSessionLog = (source: LogSource, entries: unknown) => {
  if (!Array.isArray(entries)) return;
  for (const entry of entries.slice(0, MAX_ENTRIES_PER_BATCH)) {
    if (isLogEntry(entry)) queueLine(formatLine(source, cleanEntry(entry)));
  }
};

const listLaunches = async () => {
  if (!folder) return [];
  const launches = new Map<string, string[]>();
  for (const name of await readdir(folder)) {
    const match = LOG_FILE_NAME.exec(name);
    if (!match?.[1]) continue;
    const files = launches.get(match[1]) ?? [];
    // The .old file holds the start of its launch.
    if (match[2]) files.unshift(name);
    else files.push(name);
    launches.set(match[1], files);
  }
  return [...launches.entries()].sort(([a], [b]) => a.localeCompare(b));
};

// Keeps the launches before this one that, with it, make LAUNCHES_KEPT.
const pruneOldLaunches = async () => {
  const earlier = (await listLaunches()).filter(([id]) => id !== launchId);
  const old = earlier.slice(0, Math.max(0, earlier.length - LAUNCHES_KEPT + 1));
  await Promise.all(
    old.flatMap(([, files]) =>
      files.map((file) => rm(join(folder ?? '', file), { force: true })),
    ),
  );
};

/**
 * The session log of the last launches, oldest first, for a debug package.
 * @param maxBytes The most to return: the oldest lines go first.
 * @returns The text, each launch under a heading.
 */
export const readSessionLogs = async (maxBytes: number) => {
  await flushSessionLog();
  const logFolder = folder ?? '';
  const parts: string[] = [];
  for (const [id, files] of await listLaunches()) {
    const texts = await Promise.all(
      files.map((file) =>
        readFile(join(logFolder, file), 'utf8').catch(() => ''),
      ),
    );
    parts.push(`===== Launch ${id} =====\n${texts.join('')}`);
  }
  const text = parts.join('\n');
  if (Buffer.byteLength(text) <= maxBytes) return text;
  // Characters, not bytes, but close enough for a limit.
  const kept = text.slice(-maxBytes);
  const start = kept.indexOf('\n') + 1;
  return `(older lines left out to keep the package small)\n${kept.slice(start)}`;
};

/**
 * Starts this launch's log file, once the data folder is known (see
 * configureAppDataPaths), and sends the main process's log() calls there.
 * What was logged before is written too.
 */
export const startSessionLog = () => {
  try {
    folder = join(app.getPath('userData'), LOG_FOLDER);
    mkdirSync(folder, { recursive: true });
  } catch (error) {
    folder = undefined;
    log('Could not create the session log folder', 'electron', 'warn', error);
    return;
  }
  launchId = new Date().toISOString().replaceAll(/[:.]/g, '-');
  privatePatterns = compileKnownValues(getMachineValues());
  // Earlier lines were formatted before the machine's names were known.
  pending = pending.map((line) => anonymizeText(line, privatePatterns));
  pending.unshift(
    `M³ ${version} on ${process.platform} ${process.getSystemVersion()} ${process.arch} (${getInstallMethod()}), started ${new Date().toISOString()}`,
  );
  scheduleFlush();
  pruneOldLaunches().catch((error: unknown) => {
    log('Could not remove old session logs', 'electron', 'warn', error);
  });
};

// From the first log() call on, even before the folder is known.
setLogSink((record) => {
  queueLine(formatLine('main', serializeLogRecord(record)));
});
