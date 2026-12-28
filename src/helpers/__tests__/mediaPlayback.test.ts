import { createTestingPinia } from '@pinia/testing';
import { setActivePinia } from 'pinia';
import { useAppSettingsStore } from 'stores/app-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const toggleMediaWindow = vi.hoisted(() => {
  const mock = vi.fn();
  globalThis.electronApi.toggleMediaWindow = mock;
  return mock;
});

import { toggleMediaWindowVisibility } from '../mediaPlayback';

describe('toggleMediaWindowVisibility', () => {
  beforeEach(() => {
    toggleMediaWindow.mockClear();
    setActivePinia(createTestingPinia({ createSpy: vi.fn }));
  });

  it.each([true, false])(
    'tells the main process whether Windowed was chosen (%s)',
    (preferWindowed) => {
      useAppSettingsStore().screenPreferences.preferWindowed = preferWindowed;

      toggleMediaWindowVisibility(true);

      expect(useCurrentStateStore().mediaWindowVisible).toBe(true);
      expect(toggleMediaWindow).toHaveBeenCalledExactlyOnceWith(
        true,
        undefined,
        preferWindowed,
      );
    },
  );
});
