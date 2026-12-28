import type {
  ZoomCommand,
  ZoomCommandResult,
  ZoomHelperStartResult,
} from 'src/types';

import { app } from 'electron';
import { existsSync } from 'node:fs';
import { IS_DEV, PLATFORM } from 'src-electron/constants';
import { logToWindow } from 'src-electron/main/window/window-base';
import { mainWindowInfo } from 'src-electron/main/window/window-main';
import { ZoomHelperProcess } from 'src-electron/main/zoom-helper-process';
import upath from 'upath';

const { dirname, join } = upath;

let devRepoRoot: null | string = null;

/**
 * The repository, found by going up from the app's folder: `yarn dev` runs
 * the app from a folder inside .quasar/, whose depth depends on the Quasar
 * version (currently .quasar/dev-electron/electron).
 */
const findDevRepoRoot = () => {
  let dir = app.getAppPath();
  for (let depth = 0; depth < 8; depth++) {
    if (existsSync(join(dir, 'src-electron'))) return dir;
    const parent = dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  // Quasar starts the app from the repository's root.
  return process.cwd();
};

/**
 * A path inside the repository, in development builds. (Packaged builds
 * only ship the Zoom helper, under resources/zoom-helper.)
 */
export function getDevRepoPath(relativePath: string): string {
  devRepoRoot ??= findDevRepoRoot();
  return join(devRepoRoot, relativePath);
}

/** The systems M³ has a Zoom helper for. */
const IS_SUPPORTED = PLATFORM === 'win32' || PLATFORM === 'darwin';
const IS_MAC = PLATFORM === 'darwin';

// macOS's is a compiled program (scripts/build-zoom-helper-mac.mjs).
const getMacHelperPath = () =>
  IS_DEV
    ? getDevRepoPath('build/zoom-helper-mac/zoom-helper')
    : join(process.resourcesPath, 'zoom-helper', 'zoom-helper');

const getWindowsHelperPath = () =>
  IS_DEV
    ? getDevRepoPath('src-electron/zoom-helper/zoom-helper.ps1')
    : join(process.resourcesPath, 'zoom-helper', 'zoom-helper.ps1');

const getZoomHelperPath = () =>
  IS_MAC ? getMacHelperPath() : getWindowsHelperPath();

// The helper caches a file about 70 characters deeper than its cache folder,
// and Windows PowerShell can't write a path past 260 characters: from a
// folder longer than this (a portable M³ deep in folders, say), it fails to
// start (helper-not-compiled).
const MAX_CACHE_DIR_LENGTH = 180;

/**
 * Where the helper caches what it generates: in M³'s own folder, or, when
 * that's too deep for it, its default folder (%LOCALAPPDATA%\M3\zoom-helper).
 */
const getCacheDir = () => {
  const dir = join(app.getPath('userData'), 'zoom-helper');
  return dir.length <= MAX_CACHE_DIR_LENGTH ? dir : undefined;
};

let helper: null | ZoomHelperProcess = null;

const getHelper = () => {
  helper ??= new ZoomHelperProcess({
    cacheDir: IS_MAC ? undefined : getCacheDir(),
    kind: IS_MAC ? 'program' : 'powershell',
    onExit: (code) => {
      logToWindow(
        mainWindowInfo.mainWindow,
        `[Zoom Helper] Process exited with code ${code}`,
        {},
        'warn',
      );
    },
    onLog: (line) => {
      logToWindow(
        mainWindowInfo.mainWindow,
        `[Zoom Helper] ${line}`,
        {},
        'info',
      );
    },
    onReady: () => {
      logToWindow(
        mainWindowInfo.mainWindow,
        '[Zoom Helper] Process started',
        {},
        'info',
      );
    },
    scriptPath: getZoomHelperPath(),
  });
  return helper;
};

const NOT_SUPPORTED = { error: 'windows-only', ok: false } as const;
// The helper's files didn't ship with this build (or were removed, e.g. by
// an antivirus), which PowerShell would only report as a failed start.
const HELPER_MISSING = { error: 'helper-missing', ok: false } as const;

const isHelperMissing = () => !existsSync(getZoomHelperPath());

export async function restartZoomHelper(): Promise<ZoomHelperStartResult> {
  stopZoomHelper();
  return startZoomHelper();
}

/** Runs one Zoom action, starting the helper first if needed. */
export function runZoomHelperCommand(
  command: ZoomCommand,
): Promise<ZoomCommandResult> {
  if (!IS_SUPPORTED) return Promise.resolve(NOT_SUPPORTED);
  if (isHelperMissing()) return Promise.resolve(HELPER_MISSING);
  return getHelper().request(command);
}

export async function startZoomHelper(): Promise<ZoomHelperStartResult> {
  if (!IS_SUPPORTED) return NOT_SUPPORTED;
  const result: ZoomHelperStartResult = isHelperMissing()
    ? HELPER_MISSING
    : await getHelper().start();
  if (!result.ok) {
    logToWindow(
      mainWindowInfo.mainWindow,
      `[Zoom Helper Error] Could not start: ${result.error}`,
      { detail: result.detail },
      'error',
    );
  }
  return result;
}

export function stopZoomHelper() {
  helper?.stop();
}
