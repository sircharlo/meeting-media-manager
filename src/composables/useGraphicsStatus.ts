import type { GraphicsStatus } from 'src/types';

import { GRAPHICS_MODE_LABEL_KEYS } from 'src/constants/graphics';
import { errorCatcher } from 'src/helpers/error-catcher';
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

export const useGraphicsStatus = () => {
  const { t } = useI18n({ useScope: 'global' });

  const modeLabel = (mode: GraphicsStatus['applied']) =>
    t(GRAPHICS_MODE_LABEL_KEYS[mode]);

  return { loadStatus, modeLabel, status };
};
