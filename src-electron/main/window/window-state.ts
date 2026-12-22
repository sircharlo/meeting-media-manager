import { PLATFORM } from 'app/src-electron/constants';
import {
  app,
  BrowserWindow,
  type BrowserWindowConstructorOptions,
  type Rectangle,
  screen,
} from 'electron';
import {
  readJsonResilientSync,
  writeJsonResilient,
  writeJsonResilientSync,
} from 'src-electron/main/resilient-storage';
import { getDisplayMatchingSafe } from 'src-electron/main/screen-utils';
import { captureElectronError } from 'src-electron/main/utils';
import { debounce, log } from 'src/shared/vanilla';
import { join } from 'upath';

export interface WindowState {
  displayBounds?: Rectangle;
  displayScaleFactor?: number;
  /** The saved height of loaded state. `defaultHeight` if the state has not been saved yet. */
  height: number;
  /** `true` if the window state was saved while the window was fullscreen. `undefined` if the state has not been saved yet. */
  isFullScreen?: boolean;
  /** `true` if the window state was saved while the window was maximized. `undefined` if the state has not been saved yet. */
  isMaximized?: boolean;
  /** The saved width of loaded state. `defaultWidth` if the state has not been saved yet. */
  width: number;
  /** The saved x coordinate of the loaded state. `undefined` if the state has not been saved yet. */
  x?: number;
  /** The saved y coordinate of the loaded state. `undefined` if the state has not been saved yet. */
  y?: number;
}

interface ExtraOptions {
  /** The name of file. Defaults to `window-state.json`. */
  configFileName?: string;
  /** The path where the state file should be written to. Defaults to `app.getPath('userData')`. */
  configFilePath?: string;
}

export class StatefulBrowserWindow {
  public win: BrowserWindow;

  private readonly configFileName: string;
  private readonly configFilePath: string;
  private readonly saveState = async () => {
    try {
      await writeJsonResilient(
        this.configFilePath,
        this.configFileName,
        this.state,
      );
    } catch (e) {
      this.captureSaveError(e);
    }
  };

  private readonly updateState = () => {
    try {
      const winBounds = this.win?.isDestroyed?.()
        ? undefined
        : this.win?.getBounds?.();

      if (!winBounds) {
        return;
      }

      // Save the window bounds if the window is not minimized
      if (!this.win.isMinimized()) {
        this.state.x = winBounds.x;
        this.state.y = winBounds.y;
        this.state.width = winBounds.width;
        this.state.height = winBounds.height;
      }

      // Save the maximized state if the window is maximized or in full screen
      this.state.isMaximized = this.win.isMaximized();

      // Resolve the display once; skip the (synchronous, native) screen lookup
      // when the window is mid-transition and reporting invalid bounds.
      const display = getDisplayMatchingSafe(winBounds);
      if (!display) return;

      this.state.isFullScreen = this.isEffectivelyFullScreen(
        this.win.isFullScreen(),
        winBounds,
        display.bounds,
      );
      this.state.displayBounds = display.bounds;
      this.state.displayScaleFactor = display.scaleFactor;
    } catch (e) {
      captureElectronError(e, {
        contexts: { fn: { name: 'StatefulBrowserWindow.updateState' } },
      });
    }
  };

  // Save state after a period of 500ms of no changes
  private readonly saveStateDebounced = debounce(() => {
    // closedHandler has already saved the closed window's final state; an
    // async write now could be cut off by M³ quitting.
    if (this.win?.isDestroyed?.()) return;
    this.updateState();
    void this.saveState();
  }, 500);

  private readonly state: WindowState;

  constructor(options: BrowserWindowConstructorOptions & ExtraOptions) {
    const {
      configFileName = 'window-state.json',
      configFilePath = app.getPath('userData'),
    } = options;

    const newOptions = refineOptionsAndState(options);

    this.win = new BrowserWindow(newOptions);

    const {
      height = 600,
      isFullScreen,
      isMaximized,
      width = 800,
      x,
      y,
    } = newOptions;

    try {
      this.win.setBounds({ height, width, x, y });
    } catch {
      // This fails when opening the website window for some reason
    }

    this.state = { height, isFullScreen, isMaximized, width, x, y };

    this.configFilePath = configFilePath;
    this.configFileName = configFileName;

    this.manage();
  }

  isEffectivelyFullScreen = (
    windowIsFullScreen: boolean,
    windowBounds: Rectangle,
    screenBounds: Rectangle,
  ) => {
    const isEffectivelyFullscreen =
      screenBounds &&
      windowBounds.width >= screenBounds.width - 10 &&
      windowBounds.height >= screenBounds.height - 10;
    return windowIsFullScreen || isEffectivelyFullscreen;
  };

  private readonly captureSaveError = (e: unknown) => {
    captureElectronError(e, {
      contexts: {
        fn: {
          name: 'StatefulBrowserWindow.saveState',
          path: join(this.configFilePath, this.configFileName),
        },
      },
    });
  };

  // Unregister listeners and save state (synchronously: see saveStateSync)
  private readonly closedHandler = () => {
    this.unmanage();
    this.saveStateSync();
  };

  private readonly closeHandler = () => {
    this.updateState();
  };

  private readonly manage = () => {
    if (this.state.isMaximized) {
      this.win.maximize();
    }

    if (this.state.isFullScreen) {
      this.win.setFullScreen(true);
    }

    this.win.on('resize', this.saveStateDebounced);
    this.win.on('move', this.saveStateDebounced);
    if (PLATFORM !== 'darwin') this.win.on('moved', this.saveStateDebounced); // On macOS, the 'moved' event is just an alias for 'move'

    this.win.on('close', this.closeHandler);
    this.win.on('closed', this.closedHandler);
  };

  /**
   * Saves the state before returning. For the save when the window closes:
   * when it's the last window, M³ quits right after, and the process exits
   * without waiting for an async write. That cut writeJsonResilient off
   * between writing its temp file and renaming it, leaving the temp file
   * behind (and the final state unsaved) each time M³ was closed.
   */
  private readonly saveStateSync = () => {
    try {
      writeJsonResilientSync(
        this.configFilePath,
        this.configFileName,
        this.state,
      );
    } catch (e) {
      this.captureSaveError(e);
    }
  };

  private readonly unmanage = () => {
    this.win.removeListener('close', this.closeHandler);
    this.win.removeListener('closed', this.closedHandler);
  };
}

function ensureWindowVisibleOnSomeDisplay(
  state: WindowState,
): null | WindowState {
  try {
    if (
      state?.x === undefined ||
      state?.y === undefined ||
      state?.width === undefined ||
      state?.height === undefined
    ) {
      captureElectronError(new Error('Invalid window state'), {
        contexts: { fn: { name: 'ensureWindowVisibleOnSomeDisplay', state } },
      });
      return null;
    }

    const visible = screen.getAllDisplays().some((display) => {
      if (
        !display.bounds ||
        state.x === undefined ||
        state.y === undefined ||
        state.width === undefined ||
        state.height === undefined
      ) {
        return false;
      }

      const { bounds } = display;

      const notFullyRightOfBounds = state.x < bounds.x + bounds.width;
      const notFullyLeftOfBounds = state.x + state.width > bounds.x;
      const notFullyBelowBounds = state.y < bounds.y + bounds.height;
      const notFullyAboveBounds = state.y + state.height > bounds.y;

      const isVisible =
        notFullyRightOfBounds &&
        notFullyLeftOfBounds &&
        notFullyBelowBounds &&
        notFullyAboveBounds;

      log(
        `Window is ${isVisible ? '' : 'not '}visible on display ${display.id}`,
        'electronWindow',
        'log',
      );

      return isVisible;
    });

    return visible ? state : null;
  } catch (err) {
    captureElectronError(err, {
      contexts: { fn: { name: 'ensureWindowVisibleOnSomeDisplay', state } },
    });
    return null;
  }
}

function getMaxBounds(bounds: WindowState, boundsToCheck: Rectangle) {
  bounds.x ??= 0;
  bounds.y ??= 0;

  // If x or y are out of bounds because of window snapping, move them back
  const x = Math.max(bounds.x, boundsToCheck.x);
  const y = Math.max(bounds.y, boundsToCheck.y);

  // If the window overflows to the right or bottom, resize it
  const right = Math.min(
    bounds.x + bounds.width,
    boundsToCheck.x + boundsToCheck.width,
  );
  const bottom = Math.min(
    bounds.y + bounds.height,
    boundsToCheck.y + boundsToCheck.height,
  );

  return {
    height: Math.max(0, bottom - y),
    width: Math.max(0, right - x),
    x,
    y,
  };
}

function hasBounds(state: WindowState) {
  return (
    state &&
    Number.isInteger(state.x) &&
    Number.isInteger(state.y) &&
    Number.isInteger(state.width) &&
    state.width > 0 &&
    Number.isInteger(state.height) &&
    state.height > 0
  );
}

function refineOptionsAndState(
  options: BrowserWindowConstructorOptions & ExtraOptions,
): BrowserWindowConstructorOptions & {
  isFullScreen?: boolean;
  isMaximized?: boolean;
} {
  const {
    configFileName = 'window-state.json',
    configFilePath = app.getPath('userData'),
    ...restOriginalOptions
  } = options;

  const savedState = validateState(
    readJsonResilientSync(configFilePath, configFileName) as null | WindowState,
  );

  if (!savedState) return restOriginalOptions;

  const { height, isFullScreen, isMaximized, width, x, y } = savedState;

  return {
    ...restOriginalOptions,
    height,
    isFullScreen,
    isMaximized,
    width,
    x,
    y,
  };
}

function validateState(state: null | WindowState) {
  const isValid =
    state && (hasBounds(state) || state.isMaximized || state.isFullScreen); // NOSONAR: false checks the next condition
  if (!isValid) return null;

  if (hasBounds(state) && state.displayBounds) {
    // for multi monitor support and scaling (devicePixelRatio)
    const display = getDisplayMatchingSafe({
      height: state.displayBounds?.height || 0,
      width: state.displayBounds?.width || 0,
      x: state.x ?? 0,
      y: state.y ?? 0,
    });

    if (!display) return state;

    const scaleFactorRatio = state.displayScaleFactor
      ? state.displayScaleFactor / display.scaleFactor
      : 1;

    const maxBounds = getMaxBounds(state, display.bounds);

    state.width = Math.trunc(maxBounds.width * scaleFactorRatio);
    state.height = Math.trunc(maxBounds.height * scaleFactorRatio);
    state.x = Math.trunc(maxBounds.x * scaleFactorRatio);
    state.y = Math.trunc(maxBounds.y * scaleFactorRatio);

    return ensureWindowVisibleOnSomeDisplay(state);
  }

  return state;
}
