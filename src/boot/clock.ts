import { errorCatcher } from 'src/helpers/error-catcher';
import { clockState } from 'src/utils/correct-time';

import { defineBoot } from '#q-app';

// In every window: the timer window shows the time of day too, and can open
// long after the main process measured how far off the clock is.
export default defineBoot(() => {
  if (!globalThis.electronApi) return;
  const { getClockState, onClockStateChanged } = globalThis.electronApi;

  onClockStateChanged((state) => {
    clockState.value = state;
  });
  getClockState()
    .then((state) => {
      clockState.value = state;
    })
    .catch((error: unknown) => {
      errorCatcher(error, { contexts: { fn: { name: 'getClockState' } } });
    });
});
