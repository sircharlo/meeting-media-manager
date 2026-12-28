import type { KeyPressPermission } from 'src/types';

import { beforeEach, describe, expect, it, vi } from 'vitest';

const { notify } = vi.hoisted(() => ({ notify: vi.fn() }));

vi.mock('boot/i18n', () => ({
  i18n: {
    global: {
      t: (key: string, named?: { page: string }) =>
        named ? `${key}: ${named.page}` : key,
    },
  },
}));
vi.mock('src/helpers/error-catcher', () => ({ errorCatcher: vi.fn() }));
vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: notify,
}));

const setPermission = (permission: KeyPressPermission | null) =>
  vi
    .spyOn(globalThis.electronApi, 'getKeyPressPermission')
    .mockResolvedValue(permission);

describe('warnIfKeyPressesBlocked', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.restoreAllMocks();
    notify.mockReset();
  });

  it.each([
    ['accessibility', 'turn-on: Accessibility'],
    ['device-control', 'turn-on: Device Control and Data Access'],
    ['override', 'add: System & App Protection Override'],
  ] as const)('says where to allow it: %s', async (page, caption) => {
    setPermission({ granted: false, page });
    const { warnIfKeyPressesBlocked } = await import('../key-press-permission');

    await warnIfKeyPressesBlocked();

    expect(notify).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        caption: `macos-key-press-permission-${caption}`,
      }),
    );
  });

  it('opens System Settings from the notice', async () => {
    setPermission({ granted: false, page: 'override' });
    const open = vi.spyOn(
      globalThis.electronApi,
      'openKeyPressPermissionSettings',
    );
    const { warnIfKeyPressesBlocked } = await import('../key-press-permission');
    await warnIfKeyPressesBlocked();

    notify.mock.calls[0]?.[0].actions[0].handler();

    expect(open).toHaveBeenCalledOnce();
  });

  it('says it once, even for shortcuts pressed at the same time', async () => {
    setPermission({ granted: false, page: 'override' });
    const { warnIfKeyPressesBlocked } = await import('../key-press-permission');

    await Promise.all([warnIfKeyPressesBlocked(), warnIfKeyPressesBlocked()]);
    await warnIfKeyPressesBlocked();

    expect(notify).toHaveBeenCalledOnce();
  });

  it.each([null, { granted: true, page: 'override' as const }])(
    'says nothing when nothing is missing: %j',
    async (permission) => {
      setPermission(permission);
      const { warnIfKeyPressesBlocked } =
        await import('../key-press-permission');

      await warnIfKeyPressesBlocked();

      expect(notify).not.toHaveBeenCalled();
    },
  );

  it('still presses the shortcut', async () => {
    setPermission({ granted: false, page: 'override' });
    const tap = vi
      .spyOn(globalThis.electronApi, 'sendKeyTap')
      .mockImplementation(() => undefined);
    const { sendKeyboardShortcut } = await import('../keyboard-shortcuts');

    sendKeyboardShortcut('cmd+shift+s', 'Zoom');

    expect(tap).toHaveBeenCalledWith('s', ['command', 'shift']);
    await vi.waitFor(() => expect(notify).toHaveBeenCalledOnce());
  });
});
