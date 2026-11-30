import type { RemoteViewPairingState } from 'src/types';

import { randomBytes, randomInt, timingSafeEqual } from 'node:crypto';

// Pairing a device with the remote view (see remote-view.ts). A device that
// isn't paired gets the code page and nothing else; it pairs by sending the
// code M3 shows, or the one-time key in the QR code's link.
//
// - Codes only work while M3 shows them (the pairing window is open), and
//   the window closes by itself if M3 forgets to.
// - The code has 6 digits and changes every minute. The previous one keeps
//   working, so a code read at the A/V desk still works at the lectern.
// - The QR code's key works once: a photo of it is no use afterwards.
// - A device (by address) gets 5 tries a minute, then waits a minute. Many
//   wrong codes from anywhere are reported to M3, which warns the operator.

export const CODE_PERIOD_MS = 60_000;
const MAX_OPEN_MS = 30 * 60_000;
const FAILURE_WINDOW_MS = 60_000;
const MAX_FAILURES = 5;
const LOCK_MS = 60_000;
/** Wrong codes from all devices in a minute that make M3 warn the operator. */
export const GUESSING_ALERT_FAILURES = 10;
const CODE_DIGITS = 6;

/** A burst of wrong codes, for M3 to warn about. */
export interface GuessingAlert {
  /** The address that sent the most of them. */
  address: string;
  failures: number;
}

export type PairingAttempt =
  null | undefined | { code?: unknown; key?: unknown };

export type PairingResult =
  | { error: 'closed' }
  | { error: 'locked'; retryAfterMs: number }
  | { error: 'wrong'; triesLeft: number }
  | { ok: true };

interface CodeEntry {
  code: string;
  expiresAt: number;
  key: string;
}

interface FailureRecord {
  lockedUntil: number;
  times: number[];
}

let current: CodeEntry | null = null;
let previous: CodeEntry | null = null;
let rotateTimer: ReturnType<typeof setTimeout> | undefined;
let closeTimer: ReturnType<typeof setTimeout> | undefined;
const failures = new Map<string, FailureRecord>();
let allFailures: { address: string; at: number }[] = [];
let lastAlertAt = 0;

let onChange: ((state: RemoteViewPairingState) => void) | undefined;
let onGuessing: ((alert: GuessingAlert) => void) | undefined;

const newCode = (now: number): CodeEntry => ({
  code: String(randomInt(0, 10 ** CODE_DIGITS)).padStart(CODE_DIGITS, '0'),
  expiresAt: now + CODE_PERIOD_MS,
  key: randomBytes(16).toString('base64url'),
});

export const getPairingState = (): RemoteViewPairingState => {
  if (!current) return { open: false };
  return {
    code: current.code,
    expiresAt: current.expiresAt,
    key: current.key,
    open: true,
  };
};

const notify = () => {
  onChange?.(getPairingState());
};

const scheduleRotation = () => {
  clearTimeout(rotateTimer);
  if (!current) return;
  rotateTimer = setTimeout(
    () => {
      rotate();
    },
    Math.max(0, current.expiresAt - Date.now()),
  );
};

const rotate = () => {
  if (!current) return;
  previous = current;
  current = newCode(Date.now());
  scheduleRotation();
  notify();
};

export const isPairingOpen = () => current !== null;

/** Starts showing codes (M3's pairing screen opened). */
export const openPairing = (): RemoteViewPairingState => {
  if (!current) {
    current = newCode(Date.now());
    previous = null;
    scheduleRotation();
  }
  clearTimeout(closeTimer);
  closeTimer = setTimeout(() => {
    closePairing();
  }, MAX_OPEN_MS);
  const state = getPairingState();
  onChange?.(state);
  return state;
};

/** Stops accepting codes (M3's pairing screen closed). */
export const closePairing = () => {
  const wasOpen = current !== null;
  clearTimeout(rotateTimer);
  clearTimeout(closeTimer);
  rotateTimer = undefined;
  closeTimer = undefined;
  current = null;
  previous = null;
  if (wasOpen) notify();
};

const sameSecret = (given: string, expected: string) => {
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
};

const liveEntries = (now: number) =>
  [current, previous].filter(
    (entry): entry is CodeEntry =>
      !!entry && entry.expiresAt + CODE_PERIOD_MS > now,
  );

const matches = (attempt: { code?: unknown; key?: unknown }, now: number) => {
  const entries = liveEntries(now);
  if (typeof attempt.key === 'string' && attempt.key) {
    const key = attempt.key;
    const used = entries.find((entry) => sameSecret(key, entry.key));
    if (!used) return false;
    // Once only: whoever photographed the QR code is too late.
    used.key = randomBytes(16).toString('base64url');
    notify();
    return true;
  }
  if (typeof attempt.code !== 'string') return false;
  const code = attempt.code.replaceAll(/\s/g, '');
  if (!/^\d{6}$/.test(code)) return false;
  return entries.some((entry) => sameSecret(code, entry.code));
};

// Every failed try counts toward warning M3, those from a device that's
// already waiting too: it's still trying codes.
const noteForAlert = (address: string, now: number) => {
  allFailures = allFailures.filter((f) => now - f.at < FAILURE_WINDOW_MS);
  allFailures.push({ address, at: now });
  if (
    allFailures.length < GUESSING_ALERT_FAILURES ||
    now - lastAlertAt < FAILURE_WINDOW_MS
  ) {
    return;
  }
  lastAlertAt = now;
  const counts = new Map<string, number>();
  for (const failure of allFailures) {
    counts.set(failure.address, (counts.get(failure.address) ?? 0) + 1);
  }
  const [top] = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  onGuessing?.({ address: top?.[0] ?? address, failures: allFailures.length });
};

const recordFailure = (address: string, now: number) => {
  const record = failures.get(address) ?? { lockedUntil: 0, times: [] };
  record.times = record.times.filter((at) => now - at < FAILURE_WINDOW_MS);
  record.times.push(now);
  if (record.times.length >= MAX_FAILURES) {
    record.lockedUntil = now + LOCK_MS;
    record.times = [];
  }
  failures.set(address, record);
  noteForAlert(address, now);
  return record;
};

/** Checks a device's code or QR key. */
export const tryPairing = (
  address: string,
  attempt: PairingAttempt,
): PairingResult => {
  const now = Date.now();
  if (!current) return { error: 'closed' };
  const record = failures.get(address);
  if (record && record.lockedUntil > now) {
    noteForAlert(address, now);
    return { error: 'locked', retryAfterMs: record.lockedUntil - now };
  }
  if (attempt && matches(attempt, now)) {
    failures.delete(address);
    return { ok: true };
  }
  const updated = recordFailure(address, now);
  if (updated.lockedUntil > now) {
    return { error: 'locked', retryAfterMs: updated.lockedUntil - now };
  }
  return { error: 'wrong', triesLeft: MAX_FAILURES - updated.times.length };
};

export const setPairingListeners = (listeners: {
  onChange?: (state: RemoteViewPairingState) => void;
  onGuessing?: (alert: GuessingAlert) => void;
}) => {
  onChange = listeners.onChange;
  onGuessing = listeners.onGuessing;
};

export const __testables = {
  reset: () => {
    closePairing();
    failures.clear();
    allFailures = [];
    lastAlertAt = 0;
    onChange = undefined;
    onGuessing = undefined;
  },
};
