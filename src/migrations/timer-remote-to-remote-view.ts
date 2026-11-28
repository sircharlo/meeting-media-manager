import type { SettingsValues } from 'src/types';

import { errorCatcher } from 'src/helpers/error-catcher';
import { toRawDeep } from 'src/utils/general';
import { moveTimerRemoteSettings } from 'src/utils/remote-view-settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';

import type { MigrationFunction } from './types';

// Every profile's timer remote settings move to the remote view's (see
// moveTimerRemoteSettings). A tablet that used the timer remote pairs once:
// the remote view only serves paired devices, and its pairing screen shows
// by itself before the next meeting.
export const timerRemoteToRemoteView: MigrationFunction = () => {
  try {
    const congregationStore = useCongregationSettingsStore();
    const congregations = structuredClone(
      toRawDeep(congregationStore.congregations ?? {}),
    ) as Partial<Record<string, SettingsValues>>;
    let changed = false;
    for (const profile of Object.values(congregations)) {
      if (!profile || typeof profile !== 'object') continue;
      if (
        moveTimerRemoteSettings(profile as unknown as Record<string, unknown>)
      ) {
        changed = true;
      }
    }
    if (changed) congregationStore.congregations = congregations;
    return true;
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'timerRemoteToRemoteView' } },
    });
    return false;
  }
};
