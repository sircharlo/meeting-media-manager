import type { SettingsValues } from 'src/types';

import { errorCatcher } from 'src/helpers/error-catcher';
import { useCongregationSettingsStore } from 'stores/congregation-settings';

import type { MigrationFunction } from './types';

type LegacySettings = Partial<SettingsValues> & {
  disableHardwareAcceleration?: boolean;
};

/**
 * Whether this launch started from the file an older build wrote with
 * acceleration turned off. Older builds wrote the open profile's switch to
 * that file and applied it at launch, so it can say "off" when no profile
 * does any more (the profile that had it on was deleted, for instance).
 */
const legacyFileHadAccelerationOff = async () => {
  try {
    const status = await globalThis.electronApi.getGraphicsStatus();
    return status?.legacyAccelerationDisabled === true;
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'legacyFileHadAccelerationOff' } },
    });
    return false;
  }
};

/**
 * Before graphicsMode existed, the only graphics setting was the per-profile
 * boolean "disable hardware acceleration", which switched everything
 * (including video decoding) to software. It is now one machine-wide mode:
 * a machine that had it on (in any profile, or in the file the old build
 * applied at launch) moves to "Software UI, hardware video", which keeps
 * video decoding on the GPU. A one-time notice tells the user to restart and
 * to pick "All software" if the problem comes back.
 */
export const graphicsModeFromHardwareAcceleration: MigrationFunction = async (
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
      appSettings.graphicsModeUserChosen ||
      appSettings.graphicsMode !== 'full'
    ) {
      return true;
    }

    if (movedToSoftwareUi || (await legacyFileHadAccelerationOff())) {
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
