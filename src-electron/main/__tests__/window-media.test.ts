import { beforeEach, describe, expect, it, vi } from 'vitest';

const getDisplayMatching = vi.fn();
const mockLoadWindowPrefs = vi.fn();
const platform = vi.hoisted(() => ({ value: 'linux' }));

vi.mock('electron', () => ({
  app: {
    getPath: vi.fn(() => '/tmp/app-data'),
  },
  screen: {
    getDisplayMatching,
  },
}));

vi.mock('src-electron/constants', () => ({
  FULL_HD_RESOLUTION: [1920, 1080],
  HD_RESOLUTION: [1920, 1080],
  get PLATFORM() {
    return platform.value;
  },
  WINDOW_MOVE_THROTTLE_MS: 100,
}));

vi.mock('src-electron/main/screen', () => ({
  getAllScreens: vi.fn(),
  getWindowScreen: vi.fn(),
}));

const quitStatus = { isAppQuitting: false };
vi.mock('src-electron/main/session', () => ({ quitStatus }));

vi.mock('src-electron/main/utils', () => ({
  captureElectronError: vi.fn(),
  getIconPath: vi.fn(() => '/tmp/icon.png'),
}));

vi.mock('src-electron/main/window/window-base', () => ({
  createWindow: vi.fn(),
  loadWindowPrefs: mockLoadWindowPrefs,
  sendToWindow: vi.fn(),
}));

vi.mock('src-electron/main/window/window-main', () => ({
  mainWindowInfo: { mainWindow: {} },
}));

describe('window-media placement helpers', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getDisplayMatching.mockReturnValue({ id: 2 });
  });

  it('recognizes effectively fullscreen bounds with tolerance', async () => {
    const { __testables } = await import('../window/window-media');

    expect(
      __testables.isWindowEffectivelyFullscreen(
        { height: 1075, width: 1915, x: 0, y: 0 },
        { height: 1080, width: 1920, x: 0, y: 0 },
      ),
    ).toBe(true);
    expect(
      __testables.isWindowEffectivelyFullscreen(
        { height: 900, width: 1600, x: 0, y: 0 },
        { height: 1080, width: 1920, x: 0, y: 0 },
      ),
    ).toBe(false);
  });

  it('rejects invalid bounds before passing them to Electron', async () => {
    const { __testables } = await import('../window/window-media');

    expect(
      __testables.normalizeWindowBounds({
        height: 0,
        width: 1920,
        x: 0,
        y: 0,
      }),
    ).toBeNull();
    expect(
      __testables.normalizeWindowBounds({
        height: 1080,
        width: -1,
        x: 0,
        y: 0,
      }),
    ).toBeNull();
    expect(
      __testables.normalizeWindowBounds({
        height: 50_000,
        width: 50_000,
        x: 0,
        y: 0,
      }),
    ).toBeNull();
    expect(
      __testables.normalizeWindowBounds({
        height: 1080.8,
        width: 1920.2,
        x: 10.9,
        y: 20.4,
      }),
    ).toEqual({
      height: 1080,
      width: 1920,
      x: 10,
      y: 20,
    });
  });

  it('un-maximizes the media window before it goes full screen, so it covers the taskbar', async () => {
    const { __testables } = await import('../window/window-media');
    const unmaximize = vi.fn();

    __testables.unmaximizeBeforeFullscreen({
      isMaximized: () => true,
      unmaximize,
    } as never);
    expect(unmaximize).toHaveBeenCalledTimes(1);

    __testables.unmaximizeBeforeFullscreen({
      isMaximized: () => false,
      unmaximize,
    } as never);
    expect(unmaximize).toHaveBeenCalledTimes(1);
  });

  it.each([
    { expected: false, fullscreen: true, os: 'darwin' },
    { expected: false, fullscreen: false, os: 'darwin' },
    { expected: true, fullscreen: true, os: 'win32' },
    { expected: false, fullscreen: false, os: 'win32' },
    { expected: true, fullscreen: true, os: 'linux' },
  ])(
    'sets on top to $expected on $os when full screen is $fullscreen, so Zoom on macOS can share the media window',
    async ({ expected, fullscreen, os }) => {
      const { __testables } = await import('../window/window-media');
      const bounds = { height: 1080, width: 1920, x: 1920, y: 0 };
      platform.value = os;

      try {
        const state = __testables.getMediaWindowState(
          {
            currentBounds: bounds,
            currentDisplayNr: 1,
            isEffectivelyFullscreen: fullscreen,
            screenBounds: bounds,
          },
          fullscreen,
          [{ bounds, id: 1 }] as never,
        );

        expect(state.alwaysOnTop).toBe(expected);
      } finally {
        platform.value = 'linux';
      }
    },
  );

  it('moves a windowed media window to another display when multiple screens exist', async () => {
    const { __testables } = await import('../window/window-media');

    const result = __testables.shouldMoveWindowedToFullscreen(
      {
        currentBounds: { height: 720, width: 1280, x: 0, y: 0 },
        currentDisplayNr: 0,
        isEffectivelyFullscreen: false,
        screenBounds: { height: 1080, width: 1920, x: 0, y: 0 },
      },
      {
        isDestroyed: () => false,
        isFullScreen: () => false,
        isMaximized: () => false,
      } as never,
      [
        {
          bounds: { height: 1080, width: 1920, x: 0, y: 0 },
          id: 1,
          mainWindow: true,
        },
        {
          bounds: { height: 1080, width: 1920, x: 1920, y: 0 },
          id: 2,
          mainWindow: false,
        },
      ] as never,
    );

    expect(result).toEqual({ shouldMove: true, targetDisplayNr: 1 });
  });

  it('keeps windowed media bounds when no explicit display/mode target is provided', async () => {
    const { __testables } = await import('../window/window-media');

    expect(
      __testables.shouldKeepWindowedWithoutExplicitTarget(
        undefined,
        undefined,
        false,
        true,
        false,
      ),
    ).toBe(true);

    expect(
      __testables.shouldKeepWindowedWithoutExplicitTarget(
        1,
        false,
        false,
        true,
        false,
      ),
    ).toBe(false);

    expect(
      __testables.shouldKeepWindowedWithoutExplicitTarget(
        undefined,
        undefined,
        true,
        true,
        false,
      ),
    ).toBe(false);

    expect(
      __testables.shouldKeepWindowedWithoutExplicitTarget(
        undefined,
        undefined,
        false,
        false,
        false,
      ),
    ).toBe(false);

    expect(
      __testables.shouldKeepWindowedWithoutExplicitTarget(
        undefined,
        undefined,
        false,
        true,
        true,
      ),
    ).toBe(false);
  });

  it('keeps single-screen setups windowed instead of forcing fullscreen', async () => {
    const { __testables } = await import('../window/window-media');

    const result = __testables.getTargetWhenOnMainScreen(
      [
        {
          bounds: { height: 1080, width: 1920, x: 0, y: 0 },
          id: 1,
          mainWindow: true,
        },
      ] as never,
      0,
      0,
    );

    expect(result).toEqual({ targetDisplayNr: 0, targetFullscreen: false });
  });

  it('redirects fullscreen placement away from the main window display', async () => {
    const { __testables } = await import('../window/window-media');

    const result = __testables.validateAndAdjustTarget(
      { targetDisplayNr: 0, targetFullscreen: true },
      [
        {
          bounds: { height: 1080, width: 1920, x: 0, y: 0 },
          id: 1,
          mainWindow: true,
        },
        {
          bounds: { height: 1080, width: 1920, x: 1920, y: 0 },
          id: 2,
          mainWindow: false,
        },
      ] as never,
    );

    expect(result).toEqual({ targetDisplayNr: 1, targetFullscreen: true });
  });

  it('uses saved window preferences to choose the preferred screen when available', async () => {
    mockLoadWindowPrefs.mockResolvedValue({
      height: 1080,
      width: 1920,
      x: 1920,
      y: 0,
    });

    const { __testables } = await import('../window/window-media');

    const result = await __testables.getPreferredScreenFromPrefs([
      {
        bounds: { height: 1080, width: 1920, x: 0, y: 0 },
        id: 1,
        mainWindow: true,
      },
      {
        bounds: { height: 1080, width: 1920, x: 1920, y: 0 },
        id: 2,
        mainWindow: false,
      },
      {
        bounds: { height: 1080, width: 1920, x: 3840, y: 0 },
        id: 3,
        mainWindow: false,
      },
    ] as never);

    expect(getDisplayMatching).toHaveBeenCalled();
    expect(result).toBe(1);
  });

  // MMM-V2-3KG: the media window can be closed while calculateAutoTarget
  // awaits the saved-prefs disk read; touching it afterwards threw "Object
  // has been destroyed".
  it('stops calculating a target when the media window is destroyed during the prefs lookup', async () => {
    let destroyed = false;
    const isFullScreen = vi.fn(() => {
      if (destroyed) throw new TypeError('Object has been destroyed');
      return false;
    });
    const mediaWindow = {
      isDestroyed: () => destroyed,
      isFullScreen,
      isMaximized: isFullScreen,
    };
    mockLoadWindowPrefs.mockImplementation(async () => {
      destroyed = true;
      return undefined;
    });

    const { __testables } = await import('../window/window-media');

    const result = await __testables.calculateAutoTarget(
      {
        currentBounds: { height: 720, width: 1280, x: 0, y: 0 },
        currentDisplayNr: 0,
        isEffectivelyFullscreen: false,
        screenBounds: { height: 1080, width: 1920, x: 0, y: 0 },
      },
      mediaWindow as never,
      [
        {
          bounds: { height: 1080, width: 1920, x: 0, y: 0 },
          id: 1,
          mainWindow: true,
        },
        {
          bounds: { height: 1080, width: 1920, x: 1920, y: 0 },
          id: 2,
          mainWindow: false,
        },
      ] as never,
    );

    expect(result).toBeNull();
    expect(isFullScreen).not.toHaveBeenCalled();
  });

  it('treats a destroyed media window as neither fullscreen nor maximized', async () => {
    const { __testables } = await import('../window/window-media');
    const isFullScreen = vi.fn(() => {
      throw new TypeError('Object has been destroyed');
    });

    expect(
      __testables.isFullscreenOrMaximized(
        {
          currentBounds: { height: 720, width: 1280, x: 0, y: 0 },
          currentDisplayNr: 0,
          isEffectivelyFullscreen: false,
          screenBounds: undefined,
        },
        { isDestroyed: () => true, isFullScreen } as never,
      ),
    ).toBe(false);
    expect(isFullScreen).not.toHaveBeenCalled();
  });

  // BE-16 (full-audit-2026-09-05.md): a bare `screens.length === 1` check
  // also blocked calculateAutoTarget's own recovery for a monitor unplugged
  // mid-presentation while the media window was fullscreen on it.
  describe('shouldSkipSingleScreenReposition', () => {
    const fullscreenBounds = {
      currentBounds: { height: 1080, width: 1920, x: 0, y: 0 },
      currentDisplayNr: 0,
      isEffectivelyFullscreen: true,
      screenBounds: { height: 1080, width: 1920, x: 0, y: 0 },
    };
    const windowedBounds = {
      ...fullscreenBounds,
      isEffectivelyFullscreen: false,
    };
    const fullscreenWindow = {
      isDestroyed: () => false,
      isFullScreen: () => true,
      isMaximized: () => false,
    } as never;
    const windowedWindow = {
      isDestroyed: () => false,
      isFullScreen: () => false,
      isMaximized: () => false,
    } as never;
    const oneScreen = [
      { bounds: { height: 1080, width: 1920, x: 0, y: 0 }, id: 1 },
    ] as never;

    it('allows repositioning when a topology change just left a fullscreen window stranded on one screen', async () => {
      const { __testables } = await import('../window/window-media');

      expect(
        __testables.shouldSkipSingleScreenReposition(
          oneScreen,
          true,
          true, // screenConfigChanged: a monitor was just removed
          fullscreenBounds,
          fullscreenWindow,
        ),
      ).toBe(false);
    });

    it('keeps skipping repositioning for an ordinary single-screen fullscreen user once settled (no topology change)', async () => {
      const { __testables } = await import('../window/window-media');

      expect(
        __testables.shouldSkipSingleScreenReposition(
          oneScreen,
          true,
          false, // screenConfigChanged: nothing changed since last check
          fullscreenBounds,
          fullscreenWindow,
        ),
      ).toBe(true);
    });

    it('keeps skipping repositioning for a windowed single-screen user even right after a topology change', async () => {
      const { __testables } = await import('../window/window-media');

      expect(
        __testables.shouldSkipSingleScreenReposition(
          oneScreen,
          true,
          true,
          windowedBounds,
          windowedWindow,
        ),
      ).toBe(true);
    });

    it('never skips before the initial positioning has happened', async () => {
      const { __testables } = await import('../window/window-media');

      expect(
        __testables.shouldSkipSingleScreenReposition(
          oneScreen,
          false,
          false,
          windowedBounds,
          windowedWindow,
        ),
      ).toBe(false);
    });
  });

  it('skips the preferred-screen lookup when saved prefs have invalid bounds', async () => {
    mockLoadWindowPrefs.mockResolvedValue({
      height: 0,
      width: 0,
      x: 0,
      y: 0,
    });

    const { __testables } = await import('../window/window-media');

    const result = await __testables.getPreferredScreenFromPrefs([
      {
        bounds: { height: 1080, width: 1920, x: 0, y: 0 },
        id: 1,
        mainWindow: true,
      },
      {
        bounds: { height: 1080, width: 1920, x: 1920, y: 0 },
        id: 2,
        mainWindow: false,
      },
    ] as never);

    expect(getDisplayMatching).not.toHaveBeenCalled();
    expect(result).toBe(-1);
  });
});

describe('the choice between Windowed and Full Screen', () => {
  const mainScreen = { height: 1080, width: 1920, x: 0, y: 0 };
  const tvScreen = { height: 1080, width: 1920, x: 1920, y: 0 };
  const windowedBounds = { height: 720, width: 1280, x: 2000, y: 100 };

  const setUp = async ({ fullScreen = false, screenCount = 2 } = {}) => {
    vi.resetModules();
    const { getAllScreens, getWindowScreen } =
      await import('src-electron/main/screen');
    const setScreenCount = (count: number) =>
      vi.mocked(getAllScreens).mockReturnValue(
        [
          { bounds: mainScreen, id: 1, mainWindow: true },
          { bounds: tvScreen, id: 2, mainWindow: false },
          { bounds: { ...tvScreen, x: 3840 }, id: 3, mainWindow: false },
        ].slice(0, count) as never,
      );
    setScreenCount(screenCount);
    vi.mocked(getWindowScreen).mockReturnValue(1);

    const listeners: Record<string, () => void> = {};
    let isFullScreen = fullScreen;
    const window = {
      getBounds: () => (isFullScreen ? tvScreen : windowedBounds),
      isDestroyed: () => false,
      isFullScreen: () => isFullScreen,
      isMaximized: () => false,
      off: vi.fn(),
      once: vi.fn((event: string, listener: () => void) => {
        listeners[event] = listener;
      }),
      removeListener: vi.fn(),
      setAlwaysOnTop: vi.fn(),
      setBounds: vi.fn(),
      setFullScreen: vi.fn((value: boolean) => {
        isFullScreen = value;
        listeners[value ? 'enter-full-screen' : 'leave-full-screen']?.();
      }),
      setMaximizable: vi.fn(),
    };

    const media = await import('../window/window-media');
    media.mediaWindowInfo.mediaWindow = window as never;
    return { ...media, setScreenCount, window };
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mockLoadWindowPrefs.mockResolvedValue(null);
  });

  it('stays windowed at startup when Windowed was chosen', async () => {
    const { moveMediaWindow, setMediaWindowPrefersWindowed, window } =
      await setUp();
    setMediaWindowPrefersWindowed(true);

    await moveMediaWindow();

    expect(window.setFullScreen).not.toHaveBeenCalled();
    expect(window.setBounds).not.toHaveBeenCalled();
  });

  it('stays windowed when a screen is connected', async () => {
    const {
      moveMediaWindow,
      setMediaWindowPrefersWindowed,
      setScreenCount,
      window,
    } = await setUp();
    setMediaWindowPrefersWindowed(true);
    await moveMediaWindow();

    setScreenCount(3);
    await moveMediaWindow();

    expect(window.setFullScreen).not.toHaveBeenCalled();
  });

  it('goes back to windowed when full screen was restored against the choice', async () => {
    const { moveMediaWindow, setMediaWindowPrefersWindowed, window } =
      await setUp({ fullScreen: true });
    setMediaWindowPrefersWindowed(true);

    await moveMediaWindow();

    expect(window.setFullScreen).toHaveBeenCalledExactlyOnceWith(false);
  });

  it('goes full screen at startup when Full Screen was chosen', async () => {
    const { moveMediaWindow, setMediaWindowPrefersWindowed, window } =
      await setUp();
    setMediaWindowPrefersWindowed(false);

    await moveMediaWindow();

    expect(window.setFullScreen).toHaveBeenLastCalledWith(true);
  });

  it('waits for the choice before placing the window, then still goes full screen', async () => {
    const { moveMediaWindow, setMediaWindowPrefersWindowed, window } =
      await setUp();

    await moveMediaWindow();
    expect(window.setFullScreen).not.toHaveBeenCalled();

    setMediaWindowPrefersWindowed(false);
    await moveMediaWindow();
    expect(window.setFullScreen).toHaveBeenLastCalledWith(true);
  });

  it('follows a choice made in the media display popup', async () => {
    const {
      moveMediaWindow,
      setMediaWindowPrefersWindowed,
      setScreenCount,
      window,
    } = await setUp({ fullScreen: true });
    setMediaWindowPrefersWindowed(false);

    await moveMediaWindow(1, false);
    window.setFullScreen.mockClear();
    setScreenCount(3);
    await moveMediaWindow();

    expect(window.setFullScreen).not.toHaveBeenCalled();
  });
});

describe('media window renderer recovery', () => {
  const makeMediaWindow = () =>
    ({
      isDestroyed: () => false,
      webContents: { reload: vi.fn() },
    }) as unknown as Electron.BrowserWindow & {
      webContents: { reload: ReturnType<typeof vi.fn> };
    };

  const loadModule = async () => {
    // The reload counter is module state: start every test from zero.
    vi.resetModules();
    const { __testables } = await import('../window/window-media');
    const { sendToWindow } =
      await import('src-electron/main/window/window-base');
    const { captureElectronError } = await import('src-electron/main/utils');
    return { __testables, captureElectronError, sendToWindow };
  };

  beforeEach(() => {
    vi.clearAllMocks();
    quitStatus.isAppQuitting = false;
  });

  it('stops playback in the main window, then reloads a media window whose renderer died, and reports why', async () => {
    const { __testables, captureElectronError, sendToWindow } =
      await loadModule();
    const mediaWindow = makeMediaWindow();

    __testables.handleMediaWindowRendererGone(mediaWindow, {
      exitCode: 1,
      reason: 'oom',
    });

    expect(sendToWindow).toHaveBeenCalledWith(
      expect.anything(),
      'media-window-renderer-gone',
      { reloading: true },
    );
    expect(mediaWindow.webContents.reload).toHaveBeenCalledTimes(1);
    // Main window first, so the reloaded page isn't handed the dead item.
    expect(vi.mocked(sendToWindow).mock.invocationCallOrder[0]).toBeLessThan(
      mediaWindow.webContents.reload.mock.invocationCallOrder[0] ?? 0,
    );
    expect(captureElectronError).toHaveBeenCalledWith(
      expect.objectContaining({
        message: 'Media window renderer process gone: oom',
      }),
      expect.anything(),
    );
  });

  it('leaves reporting a plain crash to the app-wide handler, but still recovers', async () => {
    const { __testables, captureElectronError } = await loadModule();
    const mediaWindow = makeMediaWindow();

    __testables.handleMediaWindowRendererGone(mediaWindow, {
      exitCode: 1,
      reason: 'crashed',
    });

    expect(captureElectronError).not.toHaveBeenCalled();
    expect(mediaWindow.webContents.reload).toHaveBeenCalledTimes(1);
  });

  it('ignores a clean exit and anything that happens while quitting', async () => {
    const { __testables, sendToWindow } = await loadModule();
    const mediaWindow = makeMediaWindow();

    __testables.handleMediaWindowRendererGone(mediaWindow, {
      exitCode: 0,
      reason: 'clean-exit',
    });
    quitStatus.isAppQuitting = true;
    __testables.handleMediaWindowRendererGone(mediaWindow, {
      exitCode: 1,
      reason: 'killed',
    });

    expect(sendToWindow).not.toHaveBeenCalled();
    expect(mediaWindow.webContents.reload).not.toHaveBeenCalled();
  });

  it('stops reloading a renderer that keeps dying, and says so', async () => {
    const { __testables, sendToWindow } = await loadModule();
    const mediaWindow = makeMediaWindow();

    for (let i = 0; i < 4; i++) {
      __testables.handleMediaWindowRendererGone(mediaWindow, {
        exitCode: 1,
        reason: 'abnormal-exit',
      });
    }

    expect(mediaWindow.webContents.reload).toHaveBeenCalledTimes(3);
    expect(sendToWindow).toHaveBeenLastCalledWith(
      expect.anything(),
      'media-window-renderer-gone',
      { reloading: false },
    );
  });
});
