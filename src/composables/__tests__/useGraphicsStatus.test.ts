import { installPinia } from 'app/test/vitest/mocks/pinia';
import { chooseGraphicsMode } from 'src/composables/useGraphicsStatus';
import { useAppSettingsStore } from 'stores/app-settings';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

installPinia({ stubActions: false });

describe('chooseGraphicsMode', () => {
  beforeEach(() => {
    const appSettings = useAppSettingsStore();
    appSettings.graphicsMode = 'full';
    appSettings.graphicsModeUserChosen = false;

    vi.spyOn(globalThis.electronApi, 'setGraphicsMode').mockImplementation(
      () => undefined,
    );
    vi.spyOn(globalThis.electronApi, 'getGraphicsStatus').mockResolvedValue({
      applied: 'all-software',
      featureStatus: {},
      forcedThisLaunch: true,
      hardwareAccelerationEnabled: false,
      legacyAccelerationDisabled: false,
      nextLaunch: 'software-ui',
      requested: 'software-ui',
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('leaves a new mode to the store, whose watcher writes it and offers the restart', () => {
    const appSettings = useAppSettingsStore();
    const offerRestart = vi.fn();

    chooseGraphicsMode('software-ui', 'all-software', offerRestart);

    expect(appSettings.graphicsMode).toBe('software-ui');
    expect(globalThis.electronApi.setGraphicsMode).not.toHaveBeenCalled();
    expect(offerRestart).not.toHaveBeenCalled();
  });

  it('still writes the mode and offers the restart when the store already holds it', () => {
    // A migrated profile on software UI, after a crash forced all software.
    const appSettings = useAppSettingsStore();
    appSettings.graphicsMode = 'software-ui';
    const offerRestart = vi.fn();

    chooseGraphicsMode('software-ui', 'all-software', offerRestart);

    expect(globalThis.electronApi.setGraphicsMode).toHaveBeenCalledWith(
      'software-ui',
    );
    expect(appSettings.graphicsModeUserChosen).toBe(true);
    expect(offerRestart).toHaveBeenCalledTimes(1);
  });

  it('writes the mode without a restart prompt when it is already running', () => {
    const appSettings = useAppSettingsStore();
    appSettings.graphicsMode = 'all-software';
    const offerRestart = vi.fn();

    chooseGraphicsMode('all-software', 'all-software', offerRestart);

    expect(globalThis.electronApi.setGraphicsMode).toHaveBeenCalledWith(
      'all-software',
    );
    expect(offerRestart).not.toHaveBeenCalled();
  });
});
