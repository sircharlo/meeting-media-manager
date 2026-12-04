import type { SettingsValues } from 'src/types';

import { errorCatcher } from 'src/helpers/error-catcher';
import { useCongregationSettingsStore } from 'stores/congregation-settings';

import type { MigrationFunction } from './types';

type LegacySettings = Partial<SettingsValues> & {
  disableHardwareAcceleration?: boolean;
};

/**
 * Before graphicsMode existed, the only graphics setting was the per-profile
 * boolean "disable hardware acceleration", which switched everything
 * (including video decoding) to software. It is now one machine-wide mode:
 * a profile that had it on moves this computer to "Software UI, hardware
 * video", which keeps video decoding on the GPU. A one-time notice tells the
 * user to restart and to pick "All software" if the problem comes back.
 */
export const graphicsModeFromHardwareAcceleration: MigrationFunction = (
  appSettings,
) => {
  try {
    const congregationStore = useCongregationSettingsStore();
    let movedToSoftwareUi = false;

    for (const congregation of Object.values(congregationStore.congregations)) {
      if (!congregation) continue;

      const legacy = congregation as LegacySettings;
      if (legacy.disableHardwareAcceleration === undefined) continue;

      if (legacy.disableHardwareAcceleration) movedToSoftwareUi = true;
      delete legacy.disableHardwareAcceleration;
    }

    // Respect a machine-wide mode the user already picked before this
    // migration ran; only the untouched default needs migrating.
    if (
      movedToSoftwareUi &&
      !appSettings.graphicsModeUserChosen &&
      appSettings.graphicsMode === 'full'
    ) {
      appSettings.graphicsMode = 'software-ui';
      appSettings.graphicsModeMigrationNotice = true;
    }

    return true;
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'graphicsModeFromHardwareAcceleration' } },
    });
    return false;
  }
};
