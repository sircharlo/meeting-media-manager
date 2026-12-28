import { log } from 'src/shared/vanilla';

import { errorCatcher } from './error-catcher';
import { warnIfKeyPressesBlocked } from './key-press-permission';

class UnsupportedKeyboardShortcutError extends Error {
  constructor(shortcut: string) {
    super(`Unsupported keyboard shortcut format: ${shortcut}`);
    this.name = 'UnsupportedKeyboardShortcutError';
  }
}

/**
 * Sends a keyboard shortcut using robotjs
 * @param shortcut - The keyboard shortcut string (e.g., "ctrl+shift+s", "cmd+alt+f4")
 * @param context - Optional context for logging purposes
 */
export const sendKeyboardShortcut = (
  shortcut: null | string | undefined,
  context?: string,
) => {
  if (!shortcut) return;

  try {
    const contextString = context ? `[${context}] ` : '';
    log(
      `${contextString}Sending keyboard shortcut: ${shortcut}`,
      'keyboardShortcuts',
      'log',
    );

    const { sendKeyTap } = globalThis.electronApi;
    void warnIfKeyPressesBlocked();

    // Parse the shortcut string (e.g., "ctrl+shift+s" or "cmd+shift+s")
    const keys = shortcut.toLowerCase().split('+');

    // Map common key names to robotjs key names
    const keyMap: Record<string, string> = {
      cmd: 'command',
      ctrl: 'control',
      meta: 'command',
    };

    // Convert keys to robotjs format
    const robotKeys = keys.map((key: string) =>
      (keyMap[key] ?? key).toString(),
    );

    // Send the key combination
    if (robotKeys.length === 1 && robotKeys[0]) {
      sendKeyTap(robotKeys[0]);
    } else if (robotKeys.length === 2 && robotKeys[0] && robotKeys[1]) {
      sendKeyTap(robotKeys[1], [robotKeys[0]]);
    } else if (
      robotKeys.length === 3 &&
      robotKeys[0] &&
      robotKeys[1] &&
      robotKeys[2]
    ) {
      sendKeyTap(robotKeys[2], [robotKeys[0], robotKeys[1]]);
    } else if (
      robotKeys.length === 4 &&
      robotKeys[0] &&
      robotKeys[1] &&
      robotKeys[2] &&
      robotKeys[3]
    ) {
      sendKeyTap(robotKeys[3], [robotKeys[0], robotKeys[1], robotKeys[2]]);
    } else {
      errorCatcher(new UnsupportedKeyboardShortcutError(shortcut), {
        contexts: {
          fn: {
            context,
            name: 'sendKeyboardShortcut',
            shortcut,
          },
        },
      });
    }
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: { context, name: 'sendKeyboardShortcut', shortcut },
      },
    });
  }
};
