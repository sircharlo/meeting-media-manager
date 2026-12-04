import type { SettingsValues } from 'src/types';

import { errorCatcher } from 'src/helpers/error-catcher';
import { useCongregationSettingsStore } from 'stores/congregation-settings';

import type { MigrationFunction } from './types';

type LegacySettings = Partial<SettingsValues> & {
  disableHardwareAcceleration?: boolean;
};

/**
 * The old "disable hardware acceleration" toggle switched video decoding to
 * software as well. Users who needed it now move to "Software UI, hardware
 * video", which keeps video decoding on the GPU; a one-time notice tells them
 * to pick "All software" if their original problem comes back.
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

      if (legacy.disableHardwareAcceleration) {
        legacy.graphicsMode = 'software-ui';
        movedToSoftwareUi = true;
      } else {
        legacy.graphicsMode = 'full';
      }

      delete legacy.disableHardwareAcceleration;
    }

    if (movedToSoftwareUi) appSettings.graphicsModeMigrationNotice = true;

    return true;
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'graphicsModeFromHardwareAcceleration' } },
    });
    return false;
  }
};
