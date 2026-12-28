import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { constants, isTrusted, openExternal } = vi.hoisted(() => ({
  constants: { PLATFORM: 'darwin' as string },
  isTrusted: vi.fn(() => false),
  openExternal: vi.fn(async () => undefined),
}));

vi.mock('electron', () => ({
  shell: { openExternal },
  systemPreferences: { isTrustedAccessibilityClient: isTrusted },
}));
vi.mock('src-electron/constants', () => constants);
vi.mock('src-electron/main/utils', () => ({ captureElectronError: vi.fn() }));

import {
  getKeyPressPermission,
  openKeyPressPermissionSettings,
} from '../key-press-permission';

describe('key press permission', () => {
  const systemProcess = process as unknown as {
    getSystemVersion?: () => string;
  };

  beforeEach(() => {
    vi.clearAllMocks();
    constants.PLATFORM = 'darwin';
    systemProcess.getSystemVersion = () => '27.3.1';
  });

  afterEach(() => {
    delete systemProcess.getSystemVersion;
  });

  it.each([
    ['15.7.2', 'accessibility'],
    ['26.4', 'accessibility'],
    ['27.0', 'device-control'],
    ['27.2.1', 'device-control'],
    ['27.3', 'override'],
    ['27.10', 'override'],
    ['28.0', 'override'],
  ])('knows where macOS %s has it', (version, page) => {
    systemProcess.getSystemVersion = () => version;

    expect(getKeyPressPermission()).toEqual({ granted: false, page });
    // Looking never brings up macOS's own question.
    expect(isTrusted).toHaveBeenCalledExactlyOnceWith(false);
  });

  it('asks for it before opening its page', () => {
    openKeyPressPermissionSettings();

    expect(isTrusted).toHaveBeenCalledExactlyOnceWith(true);
    expect(openExternal).toHaveBeenCalledOnce();
  });

  it('does nothing on other systems', () => {
    constants.PLATFORM = 'win32';

    expect(getKeyPressPermission()).toBeNull();
    openKeyPressPermissionSettings();
    expect(isTrusted).not.toHaveBeenCalled();
    expect(openExternal).not.toHaveBeenCalled();
  });
});
