import type { GraphicsMode, GraphicsStatus } from 'src/types';

import { GRAPHICS_MODE_LABEL_KEYS } from 'src/constants/graphics';
import { errorCatcher } from 'src/helpers/error-catcher';
import { useAppSettingsStore } from 'stores/app-settings';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

// Shared so the settings card and the status dialog cannot drift apart.
const status = ref<GraphicsStatus>();

const loadStatus = async () => {
  try {
    status.value = await globalThis.electronApi.getGraphicsStatus();
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'loadGraphicsStatus' } },
    });
  }
};

/** Reload after a crash or safe-mode launch changed the active mode. */
export const refreshGraphicsStatus = () => {
  void loadStatus();
};

/**
 * A mode picked from a crash notice. A different mode goes through the store,
 * whose watcher in MainLayout writes it and offers the restart. Picking the
 * mode the store already holds (a migrated profile is already on software
 * UI, for instance) triggers no watcher, so nothing would happen: write it
 * to the main process directly, which also clears a queued crash fallback,
 * and offer the restart here if the running mode differs.
 * @param mode The mode the user picked.
 * @param runningMode The mode this launch is running.
 * @param offerRestart Shows the restart prompt.
 */
export const chooseGraphicsMode = (
  mode: GraphicsMode,
  runningMode: GraphicsMode,
  offerRestart: () => void,
) => {
  const appSettings = useAppSettingsStore();
  if (appSettings.graphicsMode !== mode) {
    appSettings.graphicsMode = mode;
    return;
  }

  appSettings.graphicsModeUserChosen = true;
  globalThis.electronApi.setGraphicsMode(mode);
  refreshGraphicsStatus();
  if (runningMode !== mode) offerRestart();
};

export const useGraphicsStatus = () => {
  const { t } = useI18n({ useScope: 'global' });

  const modeLabel = (mode: GraphicsStatus['applied']) =>
    t(GRAPHICS_MODE_LABEL_KEYS[mode]);

  return { loadStatus, modeLabel, status };
};
