import { useIntervalFn, useNow } from '@vueuse/core';
import { toCorrectTime } from 'src/utils/correct-time';
import { computed } from 'vue';

/**
 * The correct time (see correctNow), updated at the given interval, and at
 * once when M³ learns how far off the computer's clock is.
 */
export const useCorrectNow = (intervalMs: number) => {
  const clockNow = useNow({
    scheduler: (tick) => useIntervalFn(tick, intervalMs),
  });
  return computed(() => new Date(toCorrectTime(clockNow.value.getTime())));
};
