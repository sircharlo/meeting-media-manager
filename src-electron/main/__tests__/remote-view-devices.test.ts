import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const storage = vi.hoisted(() => ({
  saved: null as unknown,
  stored: null as unknown,
}));

vi.mock('electron', () => ({ app: { getPath: () => 'user-data' } }));
vi.mock('src-electron/main/utils', () => ({ captureElectronError: vi.fn() }));
vi.mock('src-electron/main/resilient-storage', () => ({
  readJsonResilient: vi.fn(async () => storage.stored),
  writeJsonResilient: vi.fn(
    async (_dir: string, _file: string, data: unknown) => {
      storage.saved = data;
    },
  ),
}));

import {
  __testables,
  addRemoteViewDevice,
  findRemoteViewDevice,
  forgetRemoteViewDevice,
  listRemoteViewDevices,
  loadRemoteViewDevices,
  renameRemoteViewDevice,
} from '../remote-view-devices';

const DAY = 24 * 60 * 60 * 1000;

beforeEach(() => {
  storage.saved = null;
  storage.stored = null;
});

afterEach(() => {
  __testables.reset();
  vi.useRealTimers();
});

describe('remote view devices', () => {
  it('keeps only the token hash, and finds the device by its token', async () => {
    const { id, token } = await addRemoteViewDevice('iPad · Safari', 'UA');
    expect(findRemoteViewDevice(token)).toBe(id);
    expect(findRemoteViewDevice('not-a-token')).toBeUndefined();
    expect(findRemoteViewDevice(undefined)).toBeUndefined();

    const saved = JSON.stringify(storage.saved);
    expect(saved).not.toContain(token);
    expect(saved).toContain('tokenHash');
  });

  it('renames and forgets devices, and says which are connected', async () => {
    const { id } = await addRemoteViewDevice('iPad · Safari', 'UA');
    expect(await renameRemoteViewDevice(id, '  Lectern   iPad ')).toBe(true);
    expect(await renameRemoteViewDevice(id, '   ')).toBe(false);
    expect(listRemoteViewDevices(new Set([id]))).toMatchObject([
      { connected: true, id, name: 'Lectern iPad' },
    ]);

    expect(await forgetRemoteViewDevice(id)).toBe(true);
    expect(await forgetRemoteViewDevice(id)).toBe(false);
    expect(listRemoteViewDevices()).toEqual([]);
  });

  it('forgets devices not seen for 90 days when it loads them', async () => {
    const now = Date.now();
    storage.stored = [
      {
        agent: 'UA',
        id: 'recent',
        lastSeenAt: now - 10 * DAY,
        name: 'Recent',
        pairedAt: now - 20 * DAY,
        tokenHash: 'a',
      },
      {
        agent: 'UA',
        id: 'stale',
        lastSeenAt: now - 91 * DAY,
        name: 'Stale',
        pairedAt: now - 200 * DAY,
        tokenHash: 'b',
      },
      { id: 'broken' },
    ];
    await loadRemoteViewDevices();
    expect(listRemoteViewDevices().map((device) => device.id)).toEqual([
      'recent',
    ]);
  });
});
