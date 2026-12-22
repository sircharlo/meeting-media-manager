import type { LogRecord } from 'src/shared/vanilla';
import type { SessionLogEntry } from 'src/types';

import { redactPrivateKeys } from 'src/shared/anonymize';

/*
 * Turns a log() call into a session log entry: plain text that survives IPC
 * and a file, with a size limit, and without private keys' values (names,
 * titles, notes, secrets). The main process anonymizes the text itself as it
 * writes it (src-electron/main/session-log.ts).
 */

// A text message; an error or another value, written with its stack or
// its fields, gets as much as details.
export const MAX_MESSAGE_LENGTH = 2_000;
export const MAX_DETAILS_LENGTH = 8_000;
const MAX_DEPTH = 5;
const MAX_ENTRIES = 50;

export const truncate = (text: string, maxLength: number) =>
  text.length <= maxLength
    ? text
    : `${text.slice(0, maxLength)}… [${text.length - maxLength} more characters]`;

const describePrimitive = (value: unknown): unknown => {
  switch (typeof value) {
    case 'bigint':
      return `${value}n`;
    case 'function':
      return `[function ${value.name || 'anonymous'}]`;
    case 'symbol':
      return value.toString();
    default:
      return value;
  }
};

const moreNotice = (count: number) => `[${count - MAX_ENTRIES} more]`;

const limitItems = (items: unknown[], describe: (item: unknown) => unknown) => {
  const shown = items.slice(0, MAX_ENTRIES).map(describe);
  if (items.length > MAX_ENTRIES) shown.push(moreNotice(items.length));
  return shown;
};

const limitFields = (
  fields: [string, unknown][],
  describe: (item: unknown) => unknown,
) => {
  const shown: Record<string, unknown> = Object.fromEntries(
    fields.slice(0, MAX_ENTRIES).map(([key, item]) => [key, describe(item)]),
  );
  if (fields.length > MAX_ENTRIES) shown['…'] = moreNotice(fields.length);
  return shown;
};

const toPlain = (value: unknown, depth: number, seen: WeakSet<object>) => {
  if (value === null || typeof value !== 'object') {
    return describePrimitive(value);
  }
  if (seen.has(value)) return '[circular]';
  if (depth >= MAX_DEPTH) return '[…]';
  // Only the objects it's inside of: the same object twice isn't a cycle.
  seen.add(value);
  try {
    return describeObject(value, depth, seen);
  } finally {
    seen.delete(value);
  }
};

const describeError = (error: Error, depth: number, seen: WeakSet<object>) => {
  const { cause, code, syscall } = error as Error & {
    code?: unknown;
    syscall?: unknown;
  };
  return {
    message: error.message,
    name: error.name,
    ...(code !== undefined && { code }),
    ...(syscall !== undefined && { syscall }),
    ...(error.stack && { stack: error.stack }),
    ...(cause !== undefined && { cause: toPlain(cause, depth + 1, seen) }),
  };
};

const describeObject = (
  value: object,
  depth: number,
  seen: WeakSet<object>,
): unknown => {
  const child = (item: unknown) => toPlain(item, depth + 1, seen);
  if (value instanceof Error) return describeError(value, depth, seen);
  if (typeof Event !== 'undefined' && value instanceof Event) {
    return `[${value.type} event]`;
  }
  if (ArrayBuffer.isView(value)) {
    return `[${value.constructor.name}, ${value.byteLength} bytes]`;
  }
  if (value instanceof Map) {
    return limitFields(
      [...value.entries()].map(([key, item]) => [String(key), item]),
      child,
    );
  }
  if (value instanceof Set) return limitItems([...value], child);
  if (Array.isArray(value)) return limitItems(value, child);
  return limitFields(Object.entries(value), child);
};

/**
 * Any value as JSON text: errors with their stack, no cycles, no private
 * keys' values.
 * @param value Anything passed to log().
 * @returns Its JSON, or its string form if it has none.
 */
export const stringifyLogValue = (value: unknown): string => {
  try {
    const plain = redactPrivateKeys(toPlain(value, 0, new WeakSet()));
    return typeof plain === 'string' ? plain : (JSON.stringify(plain) ?? '');
  } catch {
    return '[a value that could not be written]';
  }
};

/**
 * A log() call as a session log entry.
 * @param record The call (see setLogSink).
 * @returns The entry, ready to send to the main process or to write.
 */
export const serializeLogRecord = (record: LogRecord): SessionLogEntry => {
  const isText = typeof record.message === 'string';
  const message = isText
    ? (record.message as string)
    : stringifyLogValue(record.message);
  const [firstDetail] = record.details;
  const details =
    record.details.length > 1
      ? stringifyLogValue(record.details)
      : firstDetail !== undefined && stringifyLogValue(firstDetail);
  return {
    ...(details && { details: truncate(details, MAX_DETAILS_LENGTH) }),
    level: record.level,
    message: truncate(
      message,
      isText ? MAX_MESSAGE_LENGTH : MAX_DETAILS_LENGTH,
    ),
    ...(record.prefix && { prefix: record.prefix }),
    time: record.time,
  };
};
