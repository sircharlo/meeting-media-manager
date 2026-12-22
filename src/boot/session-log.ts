import type { SessionLogEntry } from 'src/types';

import { serializeLogRecord } from 'src/shared/log-record';
import { type LogRecord, recordLog, setLogSink } from 'src/shared/vanilla';

import { defineBoot } from '#q-app';

/*
 * Sends what this window logs to the main process's session log
 * (src-electron/main/session-log.ts), a second at a time, at once for an
 * error, and before the window goes away.
 */

const FLUSH_DELAY_MS = 1_000;
// Kept while the Electron API isn't there yet, or can't be reached.
const MAX_QUEUED_ENTRIES = 1_000;

let queue: SessionLogEntry[] = [];
let flushTimer: ReturnType<typeof setTimeout> | undefined;

const flush = () => {
  clearTimeout(flushTimer);
  flushTimer = undefined;
  const api = globalThis.electronApi;
  if (!queue.length || !api?.appendSessionLog) return;
  const entries = queue;
  queue = [];
  try {
    api.appendSessionLog(entries);
  } catch {
    // The window is closing: nothing more can be sent.
  }
};

/**
 * Queues an entry for the main process.
 * @param record A log() or recordLog() call.
 */
export const queueSessionLogEntry = (record: LogRecord) => {
  queue.push(serializeLogRecord(record));
  if (queue.length > MAX_QUEUED_ENTRIES) {
    queue = queue.slice(-MAX_QUEUED_ENTRIES);
  }
  if (record.level === 'error') flush();
  else flushTimer ??= setTimeout(flush, FLUSH_DELAY_MS);
};

export default defineBoot(() => {
  setLogSink(queueSessionLogEntry);

  // What Sentry catches by itself, which no log() call sees.
  globalThis.addEventListener('error', (event) => {
    recordLog(event.error ?? event.message, undefined, 'error', {
      column: event.colno,
      line: event.lineno,
      source: event.filename,
    });
  });
  globalThis.addEventListener('unhandledrejection', (event) => {
    recordLog(event.reason, undefined, 'error', 'Unhandled rejection');
  });
  globalThis.addEventListener('pagehide', flush);
});
