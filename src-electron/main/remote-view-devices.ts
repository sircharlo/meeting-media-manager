import type { RemoteViewDevice } from 'src/types';

import { app } from 'electron';
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import {
  readJsonResilient,
  writeJsonResilient,
} from 'src-electron/main/resilient-storage';
import { captureElectronError } from 'src-electron/main/utils';

// The devices paired with the remote view, kept per computer (not per
// profile: they pair with this M3). Each holds a random token in a cookie;
// only the token's hash is kept here. A device not seen for 90 days is
// forgotten.

const FILE_NAME = 'remote-view-devices.json';
const FORGET_AFTER_MS = 90 * 24 * 60 * 60 * 1000;
// Seeing a device again only needs saving now and then.
const SEEN_SAVE_INTERVAL_MS = 10 * 60 * 1000;
const MAX_NAME_LENGTH = 60;
const MAX_DEVICES = 50;

interface DeviceRecord {
  agent: string;
  id: string;
  lastSeenAt: number;
  name: string;
  pairedAt: number;
  savedSeenAt: number;
  tokenHash: string;
}

let devices: DeviceRecord[] = [];
let loaded: null | Promise<void> = null;

const hashToken = (token: string) =>
  createHash('sha256').update(token).digest('hex');

const isRecord = (value: unknown): value is DeviceRecord => {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === 'string' &&
    typeof record.name === 'string' &&
    typeof record.tokenHash === 'string' &&
    typeof record.pairedAt === 'number' &&
    typeof record.lastSeenAt === 'number'
  );
};

const forgetStale = (now = Date.now()) => {
  devices = devices.filter((d) => now - d.lastSeenAt < FORGET_AFTER_MS);
};

// What's written to the file: everything but when it was last saved.
const toStored = (record: DeviceRecord) => ({
  agent: record.agent,
  id: record.id,
  lastSeenAt: record.lastSeenAt,
  name: record.name,
  pairedAt: record.pairedAt,
  tokenHash: record.tokenHash,
});

const save = async () => {
  try {
    await writeJsonResilient(
      app.getPath('userData'),
      FILE_NAME,
      devices.map(toStored),
    );
  } catch (error) {
    captureElectronError(error, {
      contexts: { fn: { name: 'saveRemoteViewDevices' } },
    });
  }
};

/** Reads the paired devices once; later calls wait for that read. */
export const loadRemoteViewDevices = () => {
  loaded ??= (async () => {
    try {
      const data = await readJsonResilient(app.getPath('userData'), FILE_NAME);
      devices = (Array.isArray(data) ? data : [])
        .filter(isRecord)
        .map((record) => ({
          ...record,
          agent: typeof record.agent === 'string' ? record.agent : '',
          savedSeenAt: record.lastSeenAt,
        }));
      forgetStale();
    } catch (error) {
      devices = [];
      captureElectronError(error, {
        contexts: { fn: { name: 'loadRemoteViewDevices' } },
      });
    }
  })();
  return loaded;
};

const toPublic = (
  record: DeviceRecord,
  connectedIds: ReadonlySet<string>,
): RemoteViewDevice => ({
  agent: record.agent,
  connected: connectedIds.has(record.id),
  id: record.id,
  lastSeenAt: record.lastSeenAt,
  name: record.name,
  pairedAt: record.pairedAt,
});

export const listRemoteViewDevices = (
  connectedIds: ReadonlySet<string> = new Set(),
): RemoteViewDevice[] =>
  devices
    .toSorted((a, b) => b.lastSeenAt - a.lastSeenAt)
    .map((record) => toPublic(record, connectedIds));

const cleanName = (name: string) =>
  name.replaceAll(/\s+/g, ' ').trim().slice(0, MAX_NAME_LENGTH);

/** Pairs a new device: returns its token, to give it in a cookie. */
export const addRemoteViewDevice = async (name: string, agent: string) => {
  await loadRemoteViewDevices();
  const now = Date.now();
  const token = randomBytes(32).toString('base64url');
  const record: DeviceRecord = {
    agent: agent.slice(0, 300),
    id: randomUUID(),
    lastSeenAt: now,
    name: cleanName(name) || 'Device',
    pairedAt: now,
    savedSeenAt: now,
    tokenHash: hashToken(token),
  };
  forgetStale(now);
  devices.push(record);
  // Keep the list bounded: the oldest unused devices go first.
  if (devices.length > MAX_DEVICES) {
    devices = devices
      .toSorted((a, b) => b.lastSeenAt - a.lastSeenAt)
      .slice(0, MAX_DEVICES);
  }
  await save();
  return { id: record.id, token };
};

/** The paired device holding this token, if any (and notes it was seen). */
export const findRemoteViewDevice = (token: string | undefined) => {
  if (!token) return undefined;
  const hash = hashToken(token);
  const record = devices.find((d) => d.tokenHash === hash);
  if (!record) return undefined;
  const now = Date.now();
  record.lastSeenAt = now;
  if (now - record.savedSeenAt >= SEEN_SAVE_INTERVAL_MS) {
    record.savedSeenAt = now;
    void save();
  }
  return record.id;
};

export const renameRemoteViewDevice = async (id: string, name: string) => {
  await loadRemoteViewDevices();
  const record = devices.find((d) => d.id === id);
  const cleaned = cleanName(name);
  if (!record || !cleaned) return false;
  record.name = cleaned;
  await save();
  return true;
};

export const forgetRemoteViewDevice = async (id: string) => {
  await loadRemoteViewDevices();
  const before = devices.length;
  devices = devices.filter((d) => d.id !== id);
  if (devices.length === before) return false;
  await save();
  return true;
};

export const __testables = {
  reset: () => {
    devices = [];
    loaded = null;
  },
};
