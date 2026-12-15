import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  exit: vi.fn(),
  log: vi.fn(),
  markCleanExit: vi.fn(),
  pagePid: { value: 0 },
  platform: { value: 'win32' as NodeJS.Platform },
  showErrorBox: vi.fn(),
  window: {
    mainWindow: null as null | {
      isDestroyed: () => boolean;
      webContents: { getOSProcessId: () => number };
    },
  },
}));

vi.mock('electron', () => ({
  app: { exit: mocks.exit },
  dialog: { showErrorBox: mocks.showErrorBox },
}));
vi.mock('src-electron/constants', () => ({
  get PLATFORM() {
    return mocks.platform.value;
  },
}));
vi.mock('src-electron/main/crash-loop', () => ({
  markCleanExit: mocks.markCleanExit,
}));
vi.mock('src-electron/main/window/window-main', () => ({
  mainWindowInfo: mocks.window,
}));
vi.mock('src/shared/vanilla', () => ({ log: mocks.log }));

// As Electron 45 reports it on Windows.
const audioServiceFailure = (
  overrides: Partial<Electron.Details> = {},
): Electron.Details => ({
  exitCode: 18,
  name: 'Audio Service',
  reason: 'launch-failed',
  serviceName: 'audio.mojom.AudioService',
  systemErrorCode: 740,
  type: 'Utility',
  ...overrides,
});

const load = () => import('../elevation-required');

describe('elevation-required', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    mocks.platform.value = 'win32';
    mocks.pagePid.value = 1234;
    mocks.window.mainWindow = {
      isDestroyed: () => false,
      webContents: { getOSProcessId: () => mocks.pagePid.value },
    };
    vi.stubEnv('__COMPAT_LAYER', undefined);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe('handleElevationRequired', () => {
    it.each<[string, Partial<Electron.Details>]>([
      ['another Windows error', { systemErrorCode: 5 }],
      ['no Windows error', { systemErrorCode: undefined }],
      ['a process that crashed', { reason: 'crashed' }],
    ])('leaves %s alone', async (_, overrides) => {
      const { handleElevationRequired } = await load();

      expect(handleElevationRequired(audioServiceFailure(overrides))).toBe(
        false,
      );

      expect(process.env.__COMPAT_LAYER).toBeUndefined();
      expect(mocks.showErrorBox).not.toHaveBeenCalled();
    });

    it('only applies to Windows', async () => {
      mocks.platform.value = 'linux';
      const { handleElevationRequired } = await load();

      expect(handleElevationRequired(audioServiceFailure())).toBe(false);
      expect(process.env.__COMPAT_LAYER).toBeUndefined();
    });

    it('lets the next processes start without elevation while M³ is open', async () => {
      const { handleElevationRequired } = await load();

      expect(handleElevationRequired(audioServiceFailure())).toBe(true);

      expect(process.env.__COMPAT_LAYER).toBe('RunAsInvoker');
      expect(mocks.log).toHaveBeenCalledWith(
        expect.stringContaining('Audio Service'),
        'electron',
        'warn',
        audioServiceFailure(),
      );
      expect(mocks.showErrorBox).not.toHaveBeenCalled();
      expect(mocks.exit).not.toHaveBeenCalled();
    });

    it("keeps Windows' other compatibility layers", async () => {
      vi.stubEnv('__COMPAT_LAYER', 'HighDpiAware');
      const { handleElevationRequired } = await load();

      handleElevationRequired(audioServiceFailure());

      expect(process.env.__COMPAT_LAYER).toBe('HighDpiAware RunAsInvoker');
    });

    it("doesn't claim a failure that starting without elevation didn't fix", async () => {
      const { handleElevationRequired } = await load();
      handleElevationRequired(audioServiceFailure());

      expect(handleElevationRequired(audioServiceFailure())).toBe(false);
    });

    it.each<[string, () => void]>([
      [
        'there is no window yet',
        () => {
          mocks.window.mainWindow = null;
        },
      ],
      [
        "the window's page has no process",
        () => {
          mocks.pagePid.value = 0;
        },
      ],
    ])('explains it once and quits when %s', async (_, arrange) => {
      arrange();
      const { handleElevationRequired } = await load();

      expect(
        handleElevationRequired(
          audioServiceFailure({ name: 'Network Service' }),
        ),
      ).toBe(true);
      // More failures keep coming in while M³ quits.
      expect(
        handleElevationRequired(audioServiceFailure({ name: '', type: 'GPU' })),
      ).toBe(true);

      expect(mocks.showErrorBox).toHaveBeenCalledOnce();
      const [title, content] = mocks.showErrorBox.mock.calls[0] ?? [];
      expect(title).toBe("M³ can't start");
      expect(content).toContain('Run this program as an administrator');
      expect(content).toContain(process.execPath);
      expect(content).toContain('Windows error 740 (Network Service)');
      expect(mocks.markCleanExit).toHaveBeenCalledOnce();
      expect(mocks.exit).toHaveBeenCalledExactlyOnceWith(1);
      expect(process.env.__COMPAT_LAYER).toBeUndefined();
    });
  });

  describe('clearInheritedElevationBypass', () => {
    it.each([
      ['RunAsInvoker', undefined],
      ['HighDpiAware RunAsInvoker', 'HighDpiAware'],
      ['HighDpiAware', 'HighDpiAware'],
      [undefined, undefined],
    ])('turns %s into %s', async (inherited, expected) => {
      vi.stubEnv('__COMPAT_LAYER', inherited);
      const { clearInheritedElevationBypass } = await load();

      clearInheritedElevationBypass();

      expect(process.env.__COMPAT_LAYER).toBe(expected);
    });
  });
});
