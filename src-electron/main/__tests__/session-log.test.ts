import type * as Os from 'node:os';

import { mkdir, mkdtemp, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'upath';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ userData: '' }));

vi.mock('electron', () => ({
  app: { getPath: () => mocks.userData },
}));

vi.mock('node:os', async (importOriginal) => ({
  ...(await importOriginal<typeof Os>()),
  hostname: () => 'DESKTOP-JANE7',
  userInfo: () => ({ username: 'jane.smith' }),
}));

vi.mock('src-electron/main/sentry-tags', () => ({
  getInstallMethod: () => 'installer',
}));

const loadSessionLog = async () => {
  vi.resetModules();
  const sessionLog = await import('../session-log');
  const { log } = await import('src/shared/vanilla');
  return { ...sessionLog, log };
};

describe('session log', () => {
  beforeEach(async () => {
    mocks.userData = await mkdtemp(join(tmpdir(), 'mmm-session-log-'));
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    vi.spyOn(console, 'log').mockImplementation(() => undefined);
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    Object.assign(process, { getSystemVersion: () => '10.0.26100' });
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    await rm(mocks.userData, { force: true, recursive: true });
  });

  it("writes the main process's and the windows' entries, anonymized", async () => {
    const { appendSessionLog, log, readSessionLogs, startSessionLog } =
      await loadSessionLog();
    log('Logged before the folder was known', 'electron');
    startSessionLog();
    log(
      String.raw`Opened C:\Users\Jane\Documents\Smith family.mp4`,
      'electron',
      'warn',
    );
    log('Running on DESKTOP-JANE7 as Jane.Smith', 'electron');
    appendSessionLog('media window', [
      {
        level: 'error',
        message: 'Could not load https://my-nas.example/video?token=abc123',
        prefix: 'mediaPlayback',
        time: Date.UTC(2026, 11, 22),
      },
    ]);

    const text = await readSessionLogs(1_000_000);

    expect(text).toMatch(/^===== Launch \d{4}-/);
    expect(text).toContain('M³ ');
    expect(text).toContain('(installer)');
    expect(text).toContain('Logged before the folder was known');
    expect(text).toContain('WARN  [main] [electron] Opened');
    expect(text).toContain(
      '2026-12-22T00:00:00.000Z ERROR [media window] [mediaPlayback] Could not load',
    );
    expect(text).not.toContain('Jane');
    expect(text).not.toContain('Smith family');
    expect(text).not.toContain('my-nas.example');
    expect(text).not.toContain('abc123');
    expect(text).not.toContain('DESKTOP-JANE7');
    expect(text).not.toMatch(/jane\.smith/i);
  });

  it("drops what isn't a log entry, and an odd prefix", async () => {
    const { appendSessionLog, readSessionLogs, startSessionLog } =
      await loadSessionLog();
    startSessionLog();
    appendSessionLog('main window', 'not a list');
    appendSessionLog('main window', [
      { level: 'shout', message: 'unknown level', time: 1 },
      { level: 'log', message: 42, time: 1 },
      { level: 'log', message: 'kept', prefix: '<script>', time: 1 },
    ]);

    const text = await readSessionLogs(1_000_000);

    expect(text).not.toContain('unknown level');
    expect(text).not.toContain('42');
    expect(text).toContain('[main window] kept');
    expect(text).not.toContain('<script>');
  });

  it('keeps this launch and the 4 before it', async () => {
    const folder = join(mocks.userData, 'logs');
    await mkdir(folder);
    for (let day = 1; day <= 6; day++) {
      const id = `2026-01-0${day}T10-00-00-000Z`;
      await writeFile(join(folder, `${id}.log`), `launch ${day}\n`);
    }
    await writeFile(
      join(folder, '2026-01-01T10-00-00-000Z.old.log'),
      'launch 1 start\n',
    );
    const { startSessionLog } = await loadSessionLog();

    startSessionLog();

    await vi.waitFor(async () => {
      const names = await readdir(folder);
      expect(names.filter((name) => name.startsWith('2026-01-'))).toEqual([
        '2026-01-03T10-00-00-000Z.log',
        '2026-01-04T10-00-00-000Z.log',
        '2026-01-05T10-00-00-000Z.log',
        '2026-01-06T10-00-00-000Z.log',
      ]);
    });
  });

  it('keeps the newest lines when the logs are too long', async () => {
    const { log, readSessionLogs, startSessionLog } = await loadSessionLog();
    startSessionLog();
    for (let index = 0; index < 200; index++) log(`line ${index}`, 'electron');

    const text = await readSessionLogs(2_000);

    expect(text).toMatch(/^\(older lines left out/);
    expect(text).toContain('line 199');
    expect(text).not.toMatch(/line 1$/m);
    expect(text.length).toBeLessThan(2_100);
  });
});
