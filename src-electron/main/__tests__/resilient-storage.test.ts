import { beforeEach, describe, expect, it, vi } from 'vitest';

// BE-5 (full-audit-2026-09-04.md): writes previously went straight to the
// final path, so a crash mid-write could leave truncated/invalid JSON there.
// These tests confirm writes go through a temp-file-then-rename sequence
// (atomic on the same filesystem), that a failed write/rename doesn't leave
// a lingering temp file, and that a file which exists but fails to parse is
// distinguished (via a breadcrumb) from a genuinely absent file.
const mocks = vi.hoisted(() => ({
  addElectronBreadcrumb: vi.fn(),
  ensureDir: vi.fn().mockResolvedValue(undefined),
  ensureDirSync: vi.fn(),
  pathExists: vi.fn(),
  pathExistsSync: vi.fn(),
  readdir: vi.fn(),
  readJson: vi.fn(),
  readJsonSync: vi.fn(),
  remove: vi.fn().mockResolvedValue(undefined),
  rename: vi.fn().mockResolvedValue(undefined),
  renameSync: vi.fn(),
  rm: vi.fn().mockResolvedValue(undefined),
  rmSync: vi.fn(),
  stat: vi.fn(),
  writeJson: vi.fn().mockResolvedValue(undefined),
  writeJsonSync: vi.fn(),
}));

vi.mock('electron', () => ({
  app: {
    getPath: vi.fn((name: string) =>
      name === 'temp' ? '/os-temp' : '/tmp/electron-userdata',
    ),
  },
}));

vi.mock('fs-extra/esm', () => ({
  ensureDir: mocks.ensureDir,
  ensureDirSync: mocks.ensureDirSync,
  pathExists: mocks.pathExists,
  pathExistsSync: mocks.pathExistsSync,
  readJson: mocks.readJson,
  readJsonSync: mocks.readJsonSync,
  remove: mocks.remove,
  writeJson: mocks.writeJson,
  writeJsonSync: mocks.writeJsonSync,
}));

vi.mock('node:fs', () => ({
  renameSync: mocks.renameSync,
  rmSync: mocks.rmSync,
}));

vi.mock('node:fs/promises', () => ({
  readdir: mocks.readdir,
  rename: mocks.rename,
  rm: mocks.rm,
  stat: mocks.stat,
}));

vi.mock('src-electron/main/utils', () => ({
  addElectronBreadcrumb: mocks.addElectronBreadcrumb,
}));

describe('writeJsonResilient (atomic writes)', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    mocks.ensureDir.mockResolvedValue(undefined);
    mocks.writeJson.mockResolvedValue(undefined);
    mocks.rename.mockResolvedValue(undefined);
    mocks.rm.mockResolvedValue(undefined);
  });

  it('writes to a temp path and renames it over the destination, not writing the destination directly', async () => {
    const { writeJsonResilient } = await import('../resilient-storage');

    await writeJsonResilient('/data', 'crash-count.json', { count: 1 });

    expect(mocks.writeJson).toHaveBeenCalledTimes(1);
    const writtenPath = mocks.writeJson.mock.calls[0]?.[0] as string;
    expect(writtenPath).not.toBe('/data/crash-count.json');
    expect(writtenPath).toContain('crash-count.json');
    expect(writtenPath).toContain('.tmp');

    expect(mocks.rename).toHaveBeenCalledWith(
      writtenPath,
      '/data/crash-count.json',
    );
    expect(mocks.rm).not.toHaveBeenCalled();
  });

  it('cleans up the temp file when the rename fails, then falls back to the fallback directory', async () => {
    mocks.rename.mockRejectedValueOnce(
      Object.assign(new Error('EPERM: operation not permitted, rename'), {
        code: 'EPERM',
      }),
    );
    const { writeJsonResilient } = await import('../resilient-storage');

    await writeJsonResilient('/data', 'crash-count.json', { count: 1 });

    // First attempt (primary dir): temp file removed after the failed rename,
    // retrying in case an antivirus scan keeps it locked for a moment.
    const primaryTempPath = mocks.writeJson.mock.calls[0]?.[0] as string;
    expect(mocks.rm).toHaveBeenCalledWith(
      primaryTempPath,
      expect.objectContaining({
        force: true,
        maxRetries: expect.any(Number),
        recursive: true,
      }),
    );
    // Fell through to the fallback directory and succeeded there.
    expect(mocks.writeJson).toHaveBeenCalledTimes(2);
    expect(mocks.rename).toHaveBeenCalledTimes(2);
  });

  it('cleans up the temp file when writing it fails part way', async () => {
    mocks.writeJson
      .mockRejectedValueOnce(new Error('ENOSPC: no space left on device'))
      .mockRejectedValueOnce(new Error('ENOSPC: no space left on device'));
    const { writeJsonResilient } = await import('../resilient-storage');

    await expect(
      writeJsonResilient('/data', 'main-window-state.json', { width: 800 }),
    ).rejects.toThrow('ENOSPC');

    const tempPaths = mocks.writeJson.mock.calls.map((call) => call[0]);
    expect(tempPaths).toHaveLength(2);
    expect(mocks.rm.mock.calls.map((call) => call[0])).toEqual(tempPaths);
    expect(mocks.rename).not.toHaveBeenCalled();
  });

  it('keeps the write error, not the cleanup error, when the temp file stays locked', async () => {
    const renameError = new Error('EBUSY: resource busy, rename');
    const rmError = new Error('EBUSY: resource busy, rm');
    mocks.rename
      .mockRejectedValueOnce(renameError)
      .mockRejectedValueOnce(renameError);
    mocks.rm.mockRejectedValueOnce(rmError).mockRejectedValueOnce(rmError);
    const { writeJsonResilient } = await import('../resilient-storage');

    await expect(
      writeJsonResilient('/data', 'main-window-state.json', { width: 800 }),
    ).rejects.toThrow('EBUSY: resource busy, rename');
    expect(mocks.rm).toHaveBeenCalledTimes(2);
  });

  it('throws the original primary-directory error when the fallback also fails', async () => {
    mocks.writeJson
      .mockRejectedValueOnce(new Error('primary disk full'))
      .mockRejectedValueOnce(new Error('fallback disk full too'));
    const { writeJsonResilient } = await import('../resilient-storage');

    await expect(
      writeJsonResilient('/data', 'crash-count.json', { count: 1 }),
    ).rejects.toThrow('primary disk full');
  });
});

describe('writeJsonResilientSync (atomic writes)', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it('writes to a temp path and renames it over the destination', async () => {
    const { writeJsonResilientSync } = await import('../resilient-storage');

    writeJsonResilientSync('/data', 'hw-accel-disabled.json', {
      disabled: true,
    });

    const writtenPath = mocks.writeJsonSync.mock.calls[0]?.[0] as string;
    expect(writtenPath).not.toBe('/data/hw-accel-disabled.json');
    expect(writtenPath).toContain('.tmp');
    expect(mocks.renameSync).toHaveBeenCalledWith(
      writtenPath,
      '/data/hw-accel-disabled.json',
    );
  });

  it('removes the temp file if the sync rename throws', async () => {
    mocks.renameSync.mockImplementationOnce(() => {
      throw new Error('rename failed');
    });
    const { writeJsonResilientSync } = await import('../resilient-storage');

    writeJsonResilientSync('/data', 'hw-accel-disabled.json', {
      disabled: true,
    });

    const primaryTempPath = mocks.writeJsonSync.mock.calls[0]?.[0] as string;
    expect(mocks.rmSync).toHaveBeenCalledWith(
      primaryTempPath,
      expect.objectContaining({ force: true, recursive: true }),
    );
  });

  it('removes the temp file if the sync write throws part way', async () => {
    const throwNoSpace = () => {
      throw new Error('ENOSPC: no space left on device');
    };
    mocks.writeJsonSync
      .mockImplementationOnce(throwNoSpace)
      .mockImplementationOnce(throwNoSpace);
    const { writeJsonResilientSync } = await import('../resilient-storage');

    expect(() =>
      writeJsonResilientSync('/data', 'main-window-state.json', {
        width: 800,
      }),
    ).toThrow('ENOSPC');

    const tempPaths = mocks.writeJsonSync.mock.calls.map((call) => call[0]);
    expect(tempPaths).toHaveLength(2);
    expect(mocks.rmSync.mock.calls.map((call) => call[0])).toEqual(tempPaths);
  });
});

describe('pruneStaleTempFiles', () => {
  const MINUTE = 60 * 1000;
  const userDataDir = '/tmp/electron-userdata';
  const fallbackDir = '/os-temp/Meeting Media Manager';
  let ages: Map<string, number>;
  let listings: Map<string, string[]>;

  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    ages = new Map();
    listings = new Map();
    mocks.readdir.mockImplementation(async (dir: string) => {
      const names = listings.get(dir);
      if (!names) {
        throw Object.assign(new Error('ENOENT: no such file or directory'), {
          code: 'ENOENT',
        });
      }
      return names;
    });
    mocks.stat.mockImplementation(async (path: string) => {
      const age = ages.get(path);
      if (age === undefined) throw new Error(`Unexpected stat: ${path}`);
      return { mtimeMs: Date.now() - age };
    });
    mocks.ensureDir.mockResolvedValue(undefined);
    mocks.rename.mockResolvedValue(undefined);
    mocks.rm.mockResolvedValue(undefined);
    mocks.writeJson.mockResolvedValue(undefined);
  });

  const addFile = (dir: string, name: string, ageMs = 60 * MINUTE) => {
    listings.set(dir, [...(listings.get(dir) ?? []), name]);
    ages.set(`${dir}/${name}`, ageMs);
  };

  const removedPaths = () => mocks.rm.mock.calls.map((call) => call[0]);

  it('removes leftover temp files beside the state files, in the data and fallback folders', async () => {
    addFile(
      userDataDir,
      'main-window-state.json.39644-1788870871483-mf1zfa76nl9.tmp',
    );
    addFile(
      userDataDir,
      'media-window-state.json.39644-1788870871484-ru7lbfjuuzs.tmp',
    );
    addFile(userDataDir, 'timer-window-state.json.5376-1788885185105-a.tmp');
    addFile(fallbackDir, 'gpu-diagnostics.json.8652-1790880604542-azzj.tmp');
    const { pruneStaleTempFiles } = await import('../resilient-storage');

    await pruneStaleTempFiles();

    expect(removedPaths().sort()).toEqual(
      [
        `${fallbackDir}/gpu-diagnostics.json.8652-1790880604542-azzj.tmp`,
        `${userDataDir}/main-window-state.json.39644-1788870871483-mf1zfa76nl9.tmp`,
        `${userDataDir}/media-window-state.json.39644-1788870871484-ru7lbfjuuzs.tmp`,
        `${userDataDir}/timer-window-state.json.5376-1788885185105-a.tmp`,
      ].sort(),
    );
    expect(mocks.addElectronBreadcrumb).toHaveBeenCalledWith(
      expect.objectContaining({
        data: { dir: userDataDir, found: 3, removed: 3 },
        message: 'Removed leftover temp files',
      }),
    );
  });

  it('removes the temp files this module names, as written', async () => {
    mocks.rename.mockRejectedValueOnce(new Error('rename failed'));
    mocks.rm.mockRejectedValueOnce(new Error('EBUSY: resource busy'));
    const { pruneStaleTempFiles, writeJsonResilient } =
      await import('../resilient-storage');
    await writeJsonResilient(userDataDir, 'crash-count.json', { count: 1 });
    const leftover = mocks.writeJson.mock.calls[0]?.[0] as string;
    addFile(userDataDir, leftover.slice(userDataDir.length + 1));
    mocks.rm.mockClear();

    await pruneStaleTempFiles();

    expect(removedPaths()).toEqual([leftover]);
  });

  it('keeps temp files young enough that a write may still be using them', async () => {
    addFile(
      userDataDir,
      'main-window-state.json.111-1796000000000-abc.tmp',
      1 * MINUTE,
    );
    addFile(
      userDataDir,
      'main-window-state.json.222-1796000000000-def.tmp',
      10 * MINUTE,
    );
    const { pruneStaleTempFiles } = await import('../resilient-storage');

    await pruneStaleTempFiles();

    expect(removedPaths()).toEqual([
      `${userDataDir}/main-window-state.json.222-1796000000000-def.tmp`,
    ]);
  });

  it("never touches files that don't match the exact temp file name", async () => {
    for (const name of [
      'main-window-state.json',
      'main-window-state.json.tmp',
      'main-window-state.json.123-456.tmp',
      'main-window-state.json.123-456-abc.tmp.bak',
      'main-window-state.json.abc-456-def.tmp',
      'main-window-state.json.123-456-ABC.tmp',
      'Preferences.123-456-abc.tmp',
      'fe0dd76d-1982-4727-abe5-b79f6fe1047d.tmp',
      'notes.txt.123-456-abc.tmp',
    ]) {
      addFile(userDataDir, name);
    }
    const { pruneStaleTempFiles } = await import('../resilient-storage');

    await pruneStaleTempFiles();

    expect(mocks.stat).not.toHaveBeenCalled();
    expect(mocks.rm).not.toHaveBeenCalled();
    expect(mocks.addElectronBreadcrumb).not.toHaveBeenCalled();
  });

  it('carries on past a temp file that vanished or is still locked', async () => {
    addFile(userDataDir, 'main-window-state.json.1-2-gone.tmp');
    addFile(userDataDir, 'main-window-state.json.1-3-locked.tmp');
    addFile(userDataDir, 'media-window-state.json.1-4-fine.tmp');
    ages.delete(`${userDataDir}/main-window-state.json.1-2-gone.tmp`);
    mocks.rm.mockImplementation(async (path: string) => {
      if (path.endsWith('locked.tmp')) throw new Error('EBUSY: resource busy');
    });
    const { pruneStaleTempFiles } = await import('../resilient-storage');

    await expect(pruneStaleTempFiles()).resolves.toBeUndefined();

    expect(removedPaths()).toContain(
      `${userDataDir}/media-window-state.json.1-4-fine.tmp`,
    );
    expect(mocks.addElectronBreadcrumb).toHaveBeenCalledWith(
      expect.objectContaining({
        data: { dir: userDataDir, found: 3, removed: 1 },
      }),
    );
  });

  it('does nothing when neither folder exists yet', async () => {
    const { pruneStaleTempFiles } = await import('../resilient-storage');

    await expect(pruneStaleTempFiles()).resolves.toBeUndefined();

    expect(mocks.rm).not.toHaveBeenCalled();
  });
});

describe('readJsonResilient / readJsonResilientSync (corruption detection)', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
  });

  it('breadcrumbs and falls back when the primary file exists but fails to parse', async () => {
    mocks.pathExists.mockResolvedValueOnce(true); // primary exists
    mocks.readJson.mockResolvedValueOnce(null); // ...but fails to parse
    mocks.pathExists.mockResolvedValueOnce(false); // no fallback file either
    const { readJsonResilient } = await import('../resilient-storage');

    const result = await readJsonResilient('/data', 'crash-count.json');

    expect(result).toBeNull();
    expect(mocks.addElectronBreadcrumb).toHaveBeenCalledWith(
      expect.objectContaining({
        category: 'resilient-storage',
        level: 'warning',
      }),
    );
  });

  it('does not breadcrumb when the primary file simply does not exist', async () => {
    mocks.pathExists.mockResolvedValueOnce(false);
    mocks.pathExists.mockResolvedValueOnce(false);
    const { readJsonResilient } = await import('../resilient-storage');

    await readJsonResilient('/data', 'crash-count.json');

    expect(mocks.addElectronBreadcrumb).not.toHaveBeenCalled();
  });

  it('sync variant also breadcrumbs on a parse failure, not on a missing file', () => {
    mocks.pathExistsSync.mockReturnValueOnce(true);
    mocks.readJsonSync.mockReturnValueOnce(null);
    mocks.pathExistsSync.mockReturnValueOnce(false);

    // resilient-storage caches by (dir, fileName) at module scope - use a
    // fresh module instance so this doesn't hit the previous test's cache.
    return import('../resilient-storage').then(({ readJsonResilientSync }) => {
      const result = readJsonResilientSync('/data', 'crash-count.json');

      expect(result).toBeNull();
      expect(mocks.addElectronBreadcrumb).toHaveBeenCalledWith(
        expect.objectContaining({ category: 'resilient-storage' }),
      );
    });
  });
});
