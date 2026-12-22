import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  utimes,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'upath';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type * as ResilientStorage from '../resilient-storage';

// On the real filesystem: the temp files an atomic write leaves in M³'s data
// folder, and which ones pruneStaleTempFiles removes at startup. M³ once
// left two of them there each time it was closed.
const mocks = vi.hoisted(() => ({ temp: '', userData: '' }));

vi.mock('electron', () => ({
  app: {
    getPath: (name: string) => (name === 'temp' ? mocks.temp : mocks.userData),
  },
}));

vi.mock('src-electron/main/utils', () => ({ addElectronBreadcrumb: vi.fn() }));

const HOUR_S = 60 * 60;

describe('resilient storage temp files', () => {
  let root: string;
  let fallbackDir: string;
  let storage: typeof ResilientStorage;

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'mmm-resilient-storage-'));
    mocks.userData = join(root, 'userData');
    mocks.temp = join(root, 'temp');
    fallbackDir = join(mocks.temp, 'Meeting Media Manager');
    await mkdir(mocks.userData, { recursive: true });
    // A fresh module: it caches its fallback folder and what it reads.
    vi.resetModules();
    storage = await import('../resilient-storage');
  });

  afterEach(async () => {
    await rm(root, { force: true, recursive: true });
  });

  const listDir = async (dir: string) => (await readdir(dir)).sort();

  const createFile = async (dir: string, name: string, ageS = 0) => {
    const path = join(dir, name);
    await writeFile(path, '{}');
    if (ageS) {
      const time = Date.now() / 1000 - ageS;
      await utimes(path, time, time);
    }
  };

  it('leaves only the state file after a save', async () => {
    await storage.writeJsonResilient(mocks.userData, 'main-window-state.json', {
      width: 800,
    });
    storage.writeJsonResilientSync(mocks.userData, 'media-window-state.json', {
      width: 1920,
    });

    expect(await listDir(mocks.userData)).toEqual([
      'main-window-state.json',
      'media-window-state.json',
    ]);
  });

  it.each([
    ['async', false],
    ['sync', true],
  ])(
    'removes its temp file when the %s rename fails, and saves to the fallback folder',
    async (_, sync) => {
      // A folder where the state file should be: the rename over it fails
      // (EPERM on Windows, EISDIR elsewhere), as a locked file would.
      const blocked = join(mocks.userData, 'main-window-state.json');
      await mkdir(blocked);
      await createFile(blocked, 'keep.txt');

      const state = { width: 800 };
      if (sync) {
        storage.writeJsonResilientSync(
          mocks.userData,
          'main-window-state.json',
          state,
        );
      } else {
        await storage.writeJsonResilient(
          mocks.userData,
          'main-window-state.json',
          state,
        );
      }

      expect(await listDir(mocks.userData)).toEqual(['main-window-state.json']);
      expect(await listDir(blocked)).toEqual(['keep.txt']);
      expect(await listDir(fallbackDir)).toEqual(['main-window-state.json']);
      expect(
        JSON.parse(
          await readFile(join(fallbackDir, 'main-window-state.json'), 'utf8'),
        ),
      ).toEqual(state);
    },
  );

  it('prunes leftover temp files in both folders at startup, and keeps everything else', async () => {
    await mkdir(fallbackDir, { recursive: true });
    const keptInUserData: [name: string, ageS: number][] = [
      // Another program's temp file
      ['fe0dd76d-1982-4727-abe5-b79f6fe1047d.tmp', HOUR_S],
      ['main-window-state.json', HOUR_S],
      // Too young: a save may still be about to rename it
      ['main-window-state.json.32172-1797771774462-08pacr491jc5.tmp', 60],
      ['Preferences', HOUR_S],
    ];
    const leftovers = [
      'main-window-state.json.39644-1788870871483-mf1zfa76nl9.tmp',
      'media-window-state.json.39644-1788870871484-ru7lbfjuuzs.tmp',
      'timer-window-state.json.8652-1790880604542-azzjwv7ff0o.tmp',
    ];
    for (const [name, ageS] of keptInUserData) {
      await createFile(mocks.userData, name, ageS);
    }
    for (const name of leftovers) {
      await createFile(mocks.userData, name, 24 * HOUR_S);
    }
    await createFile(fallbackDir, 'gpu-diagnostics.json', HOUR_S);
    await createFile(
      fallbackDir,
      'gpu-diagnostics.json.5376-1788885185105-nbf363qpprs.tmp',
      HOUR_S,
    );

    await storage.pruneStaleTempFiles();

    expect(await listDir(mocks.userData)).toEqual(
      keptInUserData.map(([name]) => name).sort(),
    );
    expect(await listDir(fallbackDir)).toEqual(['gpu-diagnostics.json']);
  });

  it('does nothing when the fallback folder was never created', async () => {
    await createFile(
      mocks.userData,
      'crash-count.json.1-1788885185105-abc.tmp',
      HOUR_S,
    );

    await expect(storage.pruneStaleTempFiles()).resolves.toBeUndefined();

    expect(await listDir(mocks.userData)).toEqual([]);
  });
});
