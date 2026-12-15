import { watchImmediate } from '@vueuse/core';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { clockState } from 'src/utils/correct-time';
import { useAppSettingsStore } from 'stores/app-settings';
import { useDemoModeStore } from 'stores/demo-mode';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const SECOND_MS = 1000;
const MINUTE_MS = 60 * SECOND_MS;

/**
 * What to tell the user about the computer's clock, or null: M³ goes by the
 * correct time and shows another one than the computer, or the clock is too
 * far off for that.
 */
export const useClockWarning = () => {
  const { t } = useI18n();
  return computed(() => {
    const { correctionMs, tooFarOff } = clockState.value;
    if (tooFarOff) {
      return {
        explain: t('clock-too-far-off-explain'),
        message: t('clock-too-far-off'),
        type: 'warning' as const,
      };
    }
    if (!correctionMs) return null;
    const offBy = Math.abs(correctionMs);
    return {
      explain: t('clock-off-explain'),
      message:
        offBy < 2 * MINUTE_MS
          ? t('clock-off-seconds', { seconds: Math.round(offBy / SECOND_MS) })
          : t('clock-off-minutes', { minutes: Math.round(offBy / MINUTE_MS) }),
      // There's nothing to do about it.
      type: 'info' as const,
    };
  });
};

/**
 * Has the main process measure how far off the computer's clock is, unless
 * the user turned that off (or in demo mode, whose clock is made up), and
 * tells the user when it's off. For the main window only.
 */
export const useClockCorrection = () => {
  const appSettings = useAppSettingsStore();
  const demoMode = useDemoModeStore();
  const warning = useClockWarning();
  let dismissWarning: ReturnType<typeof createTemporaryNotification>;

  watchImmediate(
    () => appSettings.correctClock && !demoMode.enabled,
    (on) => {
      globalThis.electronApi.setClockCorrection(on);
    },
  );

  // Not again each time the clock is a little more or less off.
  watchImmediate(
    () => warning.value?.type,
    () => {
      dismissWarning?.();
      dismissWarning = undefined;
      if (!warning.value) return;
      const { explain, message, type } = warning.value;
      dismissWarning = createTemporaryNotification({
        caption: explain,
        deferWhileDialogOpen: true,
        message,
        protect: true,
        timeout: 20_000,
        type,
      });
    },
  );
};
