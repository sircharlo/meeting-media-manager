import type { OldAppConfig } from 'src/types';

import { errorCatcher } from 'src/helpers/error-catcher';
import { log, uuid } from 'src/shared/vanilla';
import {
  buildNewPrefsObject,
  getOldPrefsPaths,
  parsePrefsFile,
} from 'src/utils/migrations';
import { useCongregationSettingsStore } from 'stores/congregation-settings';

import type { MigrationFunction } from './types';

const { fs, getAppDataPath, join } = globalThis.electronApi;
const { pathExists } = fs;

export const firstRun: MigrationFunction = async (appSettings) => {
  try {
    let successfulMigration = true;
    const congregationStore = useCongregationSettingsStore();

    // Validate that congregationStore.congregations exists and is properly initialized
    if (
      !congregationStore.congregations ||
      typeof congregationStore.congregations !== 'object' ||
      Array.isArray(congregationStore.congregations)
    ) {
      errorCatcher(
        new Error(
          'Invalid congregationStore.congregations structure in firstRun',
        ),
        {
          contexts: {
            fn: {
              name: 'firstRun',
            },
          },
        },
      );
      congregationStore.congregations = {};
    }

    const oldVersionPath = join(
      await getAppDataPath(),
      'meeting-media-manager',
    );
    if (await pathExists(oldVersionPath)) {
      let oldPrefsPaths: string[];
      try {
        oldPrefsPaths = await getOldPrefsPaths(oldVersionPath);
      } catch (error) {
        errorCatcher(error, {
          contexts: {
            fn: {
              name: 'firstRun getOldPrefsPaths',
            },
          },
        });
        oldPrefsPaths = [];
      }

      if (oldPrefsPaths.length === 0) {
        log(
          '🔍 [migration] No old prefs paths found in:',
          'migrations',
          'warn',
          oldVersionPath,
        );
      }

      await Promise.allSettled(
        oldPrefsPaths.map(async (oldPrefsPath) => {
          try {
            let oldPrefs: OldAppConfig;
            try {
              oldPrefs = await parsePrefsFile(oldPrefsPath);
            } catch (parseError) {
              errorCatcher(parseError, {
                contexts: {
                  fn: {
                    name: 'firstRun parsePrefsFile',
                  },
                },
              });
              return;
            }

            let newPrefsObject;
            try {
              newPrefsObject = buildNewPrefsObject(oldPrefs);
              // The old app's acceleration toggle was per profile, but the
              // graphics mode is machine-wide now.
              if (
                oldPrefs.app?.disableHardwareAcceleration === true &&
                !appSettings.graphicsModeUserChosen &&
                appSettings.graphicsMode === 'full'
              ) {
                appSettings.graphicsMode = 'software-ui';
                appSettings.graphicsModeMigrationNotice = true;
              }
            } catch (buildError) {
              errorCatcher(buildError, {
                contexts: {
                  fn: {
                    name: 'firstRun buildNewPrefsObject',
                  },
                },
              });
              return;
            }

            let newCongId: string;
            try {
              newCongId = uuid();
            } catch (uuidError) {
              errorCatcher(uuidError, {
                contexts: {
                  fn: {
                    name: 'firstRun uuid',
                  },
                },
              });
              return;
            }

            congregationStore.congregations[newCongId] = newPrefsObject;
          } catch (error) {
            errorCatcher(error);
          }
        }),
      );
    } else {
      successfulMigration = false;
    }
    return successfulMigration;
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'firstRun' } } });
    return false;
  }
};
