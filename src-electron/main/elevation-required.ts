import { app, dialog } from 'electron';
import { PLATFORM } from 'src-electron/constants';
import { markCleanExit } from 'src-electron/main/crash-loop';
import { mainWindowInfo } from 'src-electron/main/window/window-main';
import { log } from 'src/shared/vanilla';

// Windows' "Run this program as an administrator" compatibility setting also
// applies to the processes M³ starts from its own .exe: its pages, GPU,
// network and sound. Windows refuses to start those with
// ERROR_ELEVATION_REQUIRED, since none of them runs as administrator
// (MMM-V2-3Q9: turned on while M³ was open, its next song had no sound, and
// the next launch relaunched itself over and over).
const ERROR_ELEVATION_REQUIRED = 740;

// Windows' own compatibility layer for "start it anyway, without elevating".
// The processes M³ starts inherit it, except its pages: Chromium doesn't pass
// them this variable, so a page can't be started this way.
const RUN_AS_INVOKER = 'RunAsInvoker';

// The failures keep coming in while M³ quits: only explain it once.
let isQuitting = false;

const getCompatLayers = () =>
  (process.env.__COMPAT_LAYER ?? '').split(' ').filter(Boolean);

/**
 * Drops the compatibility layer a previous M³ set to keep going (see
 * handleElevationRequired) and passed on when it relaunched. With it, only the
 * pages would fail to start, without the error code that says why: an empty
 * window instead of an explanation.
 */
export function clearInheritedElevationBypass() {
  if (PLATFORM !== 'win32') return;
  const layers = getCompatLayers();
  if (!layers.includes(RUN_AS_INVOKER)) return;

  const otherLayers = layers.filter((layer) => layer !== RUN_AS_INVOKER);
  if (otherLayers.length) {
    process.env.__COMPAT_LAYER = otherLayers.join(' ');
  } else {
    delete process.env.__COMPAT_LAYER;
  }
}

/**
 * Handles a process Windows wouldn't start without elevation. With M³ already
 * open, lets its next tries through, so sound and graphics come back during
 * the meeting. While M³ is starting, its page can't be started either, so this
 * says which setting to turn off, and quits.
 * @param details What Electron reported about the process
 * @returns Whether it was such a failure and has been dealt with
 */
export function handleElevationRequired(details: Electron.Details): boolean {
  if (
    PLATFORM !== 'win32' ||
    details.reason !== 'launch-failed' ||
    details.systemErrorCode !== ERROR_ELEVATION_REQUIRED
  ) {
    return false;
  }
  if (isQuitting) return true;

  if (!isMainPageRunning()) {
    quitWithExplanation(details);
    return true;
  }

  const layers = getCompatLayers();
  // Already let through, and it still failed: nothing more to do here.
  if (layers.includes(RUN_AS_INVOKER)) return false;

  process.env.__COMPAT_LAYER = [...layers, RUN_AS_INVOKER].join(' ');
  log(
    `Windows wants M³ to run as administrator, and didn't start its ${describeProcess(details)} process. Starting the next ones without elevation.`,
    'electron',
    'warn',
    details,
  );
  return true;
}

function describeProcess(details: Electron.Details) {
  return details.name || details.type; // NOSONAR: '' means not set
}

function isMainPageRunning() {
  const { mainWindow } = mainWindowInfo;
  if (!mainWindow || mainWindow.isDestroyed()) return false;
  // 0 while the window has no process for its page.
  return mainWindow.webContents.getOSProcessId() > 0;
}

function quitWithExplanation(details: Electron.Details) {
  isQuitting = true;
  log(
    `Windows wants M³ to run as administrator, and didn't start its ${describeProcess(details)} process. Quitting.`,
    'electron',
    'error',
    details,
  );
  // In English: the translations belong to the page, which can't start.
  dialog.showErrorBox(
    "M³ can't start",
    [
      "Windows is set to run M³ as administrator, and M³ can't work that way.",
      'To fix it:',
      [
        '1. Right-click the M³ shortcut, and choose Properties.',
        '2. On the Compatibility tab, clear "Run this program as an administrator". If it\'s grayed out, click "Change settings for all users" and clear it there.',
        '3. Click OK, and open M³ again.',
      ].join('\n'),
      `Program: ${process.execPath}\nWindows error ${details.systemErrorCode} (${describeProcess(details)})`,
    ].join('\n\n'),
  );
  // M³ chose to quit: not a crash for the next launch to count.
  markCleanExit();
  app.exit(1);
}
