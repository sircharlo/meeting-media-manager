import type { TestContext } from 'vitest';

import { type ChildProcess, spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { request } from 'node:http';
import { join } from 'node:path';
import { ZoomHelperProcess } from 'src-electron/main/zoom-helper-process';

declare module 'vitest' {
  interface TaskMeta {
    /** Set by skipTurnedAway: see there. */
    zoomTurnedAway?: boolean;
  }
}

// Shared setup for the live Zoom tests (see README.md).

// Vitest runs from the repo root (`yarn test:zoom-live`).
export const ROOT = process.cwd();

const MEETING_LAUNCH_TIMEOUT_MS = 90_000;
const OTHERS_LEAVE_TIMEOUT_MS = 90_000;

const readEnv = (): Record<string, string> => {
  try {
    return Object.fromEntries(
      readFileSync(join(ROOT, '.env.zoom-test'), 'utf8')
        .split(/\r?\n/)
        .filter((line) => line.includes('=') && !line.startsWith('#'))
        .map((line) => {
          const index = line.indexOf('=');
          return [line.slice(0, index).trim(), line.slice(index + 1).trim()];
        }),
    );
  } catch {
    return {};
  }
};

export const env = { ...readEnv(), ...process.env } as Record<string, string>;
export const meetingId = (env.ZOOM_TEST_MEETING_ID ?? '').replaceAll(/\D/g, '');
export const canRunLive = !!meetingId && process.platform === 'win32';

/**
 * Skips a test whose test participants Zoom's web client all turned away:
 * that says nothing about M³ or the Zoom app, so what the host side checked
 * must still have passed before. The mark survives in Vitest's JSON report,
 * where the daily CI check (.github/workflows/zoom-compat.yml) looks for it
 * to try again on another runner.
 */
export const skipTurnedAway = (context: TestContext) => {
  context.task.meta.zoomTurnedAway = true;
  context.skip('Zoom turned every test participant away');
};

/** Where each test participant got to, for a failure message. */
export const describePhases = (list: { name: string; phase: string }[]) =>
  list.map((p) => `${p.name}: ${p.phase}`).join(', ') || 'none started';

export const titles = {
  micOffTitle: env.ZOOM_TEST_MIC_OFF_TITLE || null,
  micOnTitle: env.ZOOM_TEST_MIC_ON_TITLE || null,
  shareButtonTitle: env.ZOOM_TEST_SHARE_BUTTON_TITLE || null,
  videoOffTitle: env.ZOOM_TEST_VIDEO_OFF_TITLE || null,
  videoOnTitle: env.ZOOM_TEST_VIDEO_ON_TITLE || null,
};

export const sleep = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

// Written straight to stdout: Vitest only shows the console output it
// captures for failing tests, and these reports matter when all pass too.
export const print = (line: string) => process.stdout.write(`${line}\n`);

/**
 * A helper process. Its log lines are printed, and also handed to `onLog`
 * for the tests that read them (the helper reports how long a share took).
 */
export const createHelper = ({
  onLog,
}: { onLog?: (line: string) => void } = {}) =>
  new ZoomHelperProcess({
    onLog: (line) => {
      print(`    [helper] ${line}`);
      onLog?.(line);
    },
    scriptPath: join(ROOT, 'src-electron/zoom-helper/zoom-helper.ps1'),
  });

/** Starts the test meeting in Zoom unless a meeting is already open. */
export const ensureMeeting = async (helper: ZoomHelperProcess) => {
  const isOpen = async () =>
    !!(await helper.request({ type: 'meeting' })).meeting?.found;
  if (await isOpen()) return;
  print(`  Starting Zoom meeting ${meetingId}…`);
  const query = new URLSearchParams({ confno: meetingId });
  if (env.ZOOM_TEST_PASSCODE) query.set('pwd', env.ZOOM_TEST_PASSCODE);
  spawn('rundll32', [
    'url.dll,FileProtocolHandler',
    `zoommtg://zoom.us/join?${query.toString()}`,
  ]);
  const deadline = Date.now() + MEETING_LAUNCH_TIMEOUT_MS;
  while (!(await isOpen())) {
    if (Date.now() > deadline) throw new Error('The Zoom meeting did not open');
    await sleep(2000);
  }
};

/**
 * Waits until Zoom's participants list shows the host alone. Test
 * participants take a while to leave, and Zoom keeps listing one whose
 * browser closed before it could leave. False if others are still in at
 * the timeout. With no meeting open, or a list that can't be read, there's
 * nobody to wait for.
 */
export const waitUntilHostAlone = async (helper: ZoomHelperProcess) => {
  const othersIn = async () => {
    const { participants } = await helper.request({ type: 'participants' });
    if (!participants) return false;
    return participants.filter((row) => row.section === 'meeting').length > 1;
  };
  const deadline = Date.now() + OTHERS_LEAVE_TIMEOUT_MS;
  while (await othersIn()) {
    if (Date.now() > deadline) return false;
    await sleep(3000);
  }
  return true;
};

/**
 * Calls the participants script's control server. Through node:http, not
 * fetch: the tests run in happy-dom, whose fetch adds the Origin header the
 * server turns away (so that no web page can drive the participants).
 */
export const callParticipants = <T>(
  port: number,
  path: string,
  body?: unknown,
): Promise<T> =>
  new Promise((resolve, reject) => {
    const payload = body === undefined ? undefined : JSON.stringify(body);
    const req = request(
      {
        headers: payload ? { 'Content-Type': 'application/json' } : {},
        host: '127.0.0.1',
        method: payload ? 'POST' : 'GET',
        path,
        port,
      },
      (res) => {
        let data = '';
        res.setEncoding('utf8');
        res.on('data', (chunk: string) => (data += chunk));
        res.on('end', () => {
          if ((res.statusCode ?? 500) >= 400) {
            reject(new Error(`${path}: HTTP ${res.statusCode} ${data}`));
            return;
          }
          try {
            resolve(JSON.parse(data) as T);
          } catch (error) {
            reject(error as Error);
          }
        });
      },
    );
    req.on('error', reject);
    req.end(payload);
  });

/**
 * Opens the stand-in "Media Player - M³" window for the share steps, or,
 * with a title, a decoy window to crowd Zoom's share picker (or, always on
 * top, to cover it).
 */
export const openFakeMediaWindow = (decoy?: {
  title: string;
  topMost?: boolean;
  x: number;
  y: number;
}): ChildProcess => {
  const decoyArgs = decoy
    ? ['-Title', decoy.title, '-X', String(decoy.x), '-Y', String(decoy.y)]
    : [];
  if (decoy?.topMost) decoyArgs.push('-TopMost');
  return spawn(
    'powershell.exe',
    [
      '-NoProfile',
      '-ExecutionPolicy',
      'Bypass',
      '-File',
      'scripts/zoom-live/fake-media-window.ps1',
      ...decoyArgs,
    ],
    { cwd: ROOT },
  );
};

/** Turns the host's video on or off, using the titles from .env.zoom-test. */
export const videoCommand = (on: boolean) => ({
  offTitle: titles.videoOffTitle,
  on,
  onTitle: titles.videoOnTitle,
  type: 'set-video' as const,
});
