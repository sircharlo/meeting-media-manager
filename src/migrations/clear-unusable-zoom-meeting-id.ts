import type { SettingsValues } from 'src/types';

import { errorCatcher } from 'src/helpers/error-catcher';
import { log } from 'src/shared/vanilla';
import { toRawDeep } from 'src/utils/general';
import { clearUnusableZoomMeetingId } from 'src/utils/zoom';
import { useCongregationSettingsStore } from 'stores/congregation-settings';

import type { MigrationFunction } from './types';

// Every profile's Zoom meeting ID with no meeting ID in it is cleared (see
// clearUnusableZoomMeetingId): typed in Settings before Settings checked it,
// it never opened the meeting (MMM-V2-3MW). Settings then asks for one, as
// for a profile with none.
export const clearUnusableZoomMeetingIds: MigrationFunction = () => {
  try {
    const congregationStore = useCongregationSettingsStore();
    const congregations = structuredClone(
      toRawDeep(congregationStore.congregations ?? {}),
    ) as Partial<Record<string, SettingsValues>>;
    let cleared = 0;
    for (const profile of Object.values(congregations)) {
      if (!profile || typeof profile !== 'object') continue;
      if (clearUnusableZoomMeetingId(profile)) cleared++;
    }
    if (cleared) {
      congregationStore.congregations = congregations;
      log(
        'Cleared Zoom meeting IDs with no meeting ID in them',
        'zoom',
        'info',
        {
          cleared,
        },
      );
    }
    return true;
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'clearUnusableZoomMeetingIds' } },
    });
    return false;
  }
};
