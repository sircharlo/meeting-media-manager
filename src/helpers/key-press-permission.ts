import type { KeyPressPermission } from 'src/types';

import { i18n } from 'boot/i18n';
import { errorCatcher } from 'src/helpers/error-catcher';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { log } from 'src/shared/vanilla';

// The pages' names in System Settings, as Apple writes them.
const PAGE_NAMES: Record<KeyPressPermission['page'], string> = {
  accessibility: 'Accessibility',
  'device-control': 'Device Control and Data Access',
  override: 'System & App Protection Override',
};

let warned = false;

/**
 * Tells the user, once each time M³ runs, that macOS seems to keep M³ from
 * pressing keys in other programs, and where to allow it. The keys are still
 * pressed: they may get through all the same (see getKeyPressPermission).
 */
export const warnIfKeyPressesBlocked = async () => {
  if (warned) return;
  try {
    const { getKeyPressPermission, openKeyPressPermissionSettings } =
      globalThis.electronApi;
    const permission = await getKeyPressPermission();
    if (warned || !permission || permission.granted) return;
    warned = true;

    log(
      'macOS does not let M³ press keys in other programs',
      'keyboardShortcuts',
      'warn',
      permission,
    );
    const caption =
      permission.page === 'override'
        ? 'macos-key-press-permission-add'
        : 'macos-key-press-permission-turn-on';
    createTemporaryNotification({
      actions: [
        {
          color: 'white',
          handler: () => openKeyPressPermissionSettings(),
          label: i18n.global.t('open-system-settings'),
        },
      ],
      caption: i18n.global.t(caption, { page: PAGE_NAMES[permission.page] }),
      message: i18n.global.t('macos-key-press-permission-message'),
      timeout: 60_000,
      type: 'warning',
    });
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'warnIfKeyPressesBlocked' } },
    });
  }
};
