import type { KeyPressPermission } from 'src/types';

import { shell, systemPreferences } from 'electron';
import { PLATFORM } from 'src-electron/constants';
import { captureElectronError } from 'src-electron/main/utils';

// macOS moved this permission twice, and the old name is still there in 27.3,
// for assistive technology only: sending people to the wrong page would leave
// them with an empty list.
const getPermissionPage = (
  systemVersion: string,
): KeyPressPermission['page'] => {
  const [major = 0, minor = 0] = systemVersion.split('.').map(Number);
  if (major > 27 || (major === 27 && minor >= 3)) return 'override';
  return major === 27 ? 'device-control' : 'accessibility';
};

/**
 * Whether macOS lets M³ press keys in other programs, such as Zoom's sharing
 * shortcut: without it, macOS drops them without an error. Null on other
 * systems, which ask nothing.
 *
 * It answers for the permission as a whole. Since macOS 27.3, people can also
 * allow M³ to control only some apps, and Apple doesn't say what this answers
 * then: a refusal is a likely cause, not a certainty.
 */
export const getKeyPressPermission = (): KeyPressPermission | null =>
  PLATFORM === 'darwin'
    ? {
        granted: systemPreferences.isTrustedAccessibilityClient(false),
        page: getPermissionPage(process.getSystemVersion()),
      }
    : null;

/**
 * Asks macOS for the permission, which puts M³ in the page's list (up to
 * macOS 27.2) or among its recent requests (since 27.3), then opens that page,
 * or the Privacy & Security page on a macOS that no longer knows its address.
 */
export const openKeyPressPermissionSettings = () => {
  if (PLATFORM !== 'darwin') return;
  systemPreferences.isTrustedAccessibilityClient(true);
  shell
    .openExternal(
      'x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility',
    )
    .catch((error: unknown) => {
      captureElectronError(error, {
        contexts: { fn: { name: 'openKeyPressPermissionSettings' } },
      });
    });
};
