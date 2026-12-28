import type * as Constants from 'src-electron/constants';
import type { DebugPackageRendererData } from 'src/types';

import { beforeEach, describe, expect, it, vi } from 'vitest';

type SendHandler = (
  event: { tags?: Record<string, string> },
  response: { statusCode?: number },
) => void;

const mocks = vi.hoisted(() => ({
  captureEvent: vi.fn(),
  client: undefined as
    undefined | { on: (name: string, handler: SendHandler) => () => void },
  handlers: new Set<SendHandler>(),
  logs: '',
  statusCode: 200 as number | undefined,
}));

vi.mock('@sentry/electron/main', () => ({
  captureEvent: mocks.captureEvent,
  getClient: () => mocks.client,
}));

vi.mock('electron', () => ({
  app: {
    getGPUFeatureStatus: () => ({ gpu_compositing: 'enabled' }),
    getGPUInfo: async () => ({ gpuDevice: [] }),
    getLocale: () => 'en-US',
    getPath: () => '/no/such/folder',
    getPreferredSystemLanguages: () => ['en-US'],
    isPackaged: true,
  },
  BrowserWindow: { getAllWindows: () => [] },
  screen: {
    getAllDisplays: () => [
      {
        bounds: { height: 1080, width: 1920, x: 0, y: 0 },
        id: 1,
        label: "Jane's iPad",
      },
    ],
    getPrimaryDisplay: () => ({ id: 1 }),
  },
}));

vi.mock('src-electron/main/key-press-permission', () => ({
  getKeyPressPermission: () => null,
}));

vi.mock('src-electron/constants', async (importOriginal) => ({
  ...(await importOriginal<typeof Constants>()),
  SENTRY_DSN: 'https://key@example.invalid/1',
}));

vi.mock('src-electron/main/sentry-tags', () => ({
  getSentryTags: () => ({ installMethod: 'installer' }),
}));

vi.mock('src-electron/main/session-log', () => ({
  getMachineValues: () => ['DESKTOP-JANE'],
  readSessionLogs: async () => mocks.logs,
}));

const rendererData = (
  overrides: Partial<DebugPackageRendererData> = {},
): DebugPackageRendererData => ({
  privateValues: ['Smithtown', '123 456 7890'],
  settings: JSON.stringify({
    'congregation-settings': {
      congregations: {
        abc: { lang: 'E', status: 'Smithtown is set up' },
      },
    },
  }),
  state: JSON.stringify({ 'current-state': { meeting: '1234567890' } }),
  system: { online: true },
  ...overrides,
});

const loadDebugPackage = async () => {
  vi.resetModules();
  return import('../debug-package');
};

describe('debug package', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.handlers.clear();
    mocks.logs =
      '2026-12-22T10:00:00.000Z LOG   [main window] Switched to Smithtown on DESKTOP-JANE';
    mocks.statusCode = 200;
    mocks.client = {
      on: (_name, handler) => {
        mocks.handlers.add(handler);
        return () => mocks.handlers.delete(handler);
      },
    };
    mocks.captureEvent.mockImplementation(
      (event: { tags?: Record<string, string> }) => {
        queueMicrotask(() => {
          for (const handler of mocks.handlers) {
            handler(event, { statusCode: mocks.statusCode });
          }
        });
      },
    );
    Object.assign(process, { getSystemVersion: () => '10.0.26100' });
  });

  it('hides what the main window found private in every part', async () => {
    const { buildDebugPackage } = await loadDebugPackage();

    const { parts } = await buildDebugPackage(rendererData());
    const byName = Object.fromEntries(
      parts.map((part) => [part.filename, part.content]),
    );

    expect(Object.keys(byName)).toEqual([
      'system.json',
      'logs.txt',
      'settings.json',
      'state.json',
    ]);
    expect(byName['logs.txt']).toBe(
      '2026-12-22T10:00:00.000Z LOG   [main window] Switched to [redacted] on [redacted]',
    );
    expect(byName['settings.json']).toContain(
      '"status": "[redacted] is set up"',
    );
    expect(byName['state.json']).toContain('"meeting": "[redacted]"');
    expect(byName['system.json']).toContain('"online": true');
    expect(byName['system.json']).not.toContain('iPad');
  });

  it('sends only the parts the user kept, with a short code', async () => {
    const { buildDebugPackage, sendDebugPackage } = await loadDebugPackage();
    const { id } = await buildDebugPackage(rendererData());

    const result = await sendDebugPackage({
      categories: ['logs', 'system'],
      description: 'It froze at Smithtown',
      id,
    });

    expect(result).toEqual({
      code: expect.stringMatching(/^[A-HJ-NP-Z2-9]{6}$/),
      ok: true,
      status: 'sent',
    });
    const [event, hint] = mocks.captureEvent.mock.calls[0] as [
      Record<string, unknown>,
      { attachments: { filename: string }[] },
    ];
    const code = result.ok ? result.code : '';
    expect(event).toMatchObject({
      contexts: {
        debugPackage: {
          categories: ['system', 'logs'],
          description: 'It froze at [redacted]',
        },
      },
      fingerprint: ['debug-package', code],
      message: `Debug package ${code}`,
      tags: { debug_package: code },
    });
    expect(hint.attachments.map((file) => file.filename)).toEqual([
      'system.json',
      'logs.txt',
    ]);
  });

  it('says when the package waits for the computer to be online', async () => {
    const { buildDebugPackage, sendDebugPackage } = await loadDebugPackage();
    const { id } = await buildDebugPackage(rendererData());
    mocks.statusCode = undefined;

    await expect(
      sendDebugPackage({ categories: ['logs'], description: '', id }),
    ).resolves.toMatchObject({ ok: true, status: 'queued' });
  });

  it('keeps a package Sentry refused, to try again', async () => {
    const { buildDebugPackage, sendDebugPackage } = await loadDebugPackage();
    const { id } = await buildDebugPackage(rendererData());
    mocks.statusCode = 429;

    await expect(
      sendDebugPackage({ categories: ['logs'], description: '', id }),
    ).resolves.toEqual({ error: 'failed', ok: false });

    mocks.statusCode = 200;
    await expect(
      sendDebugPackage({ categories: ['logs'], description: '', id }),
    ).resolves.toMatchObject({ ok: true, status: 'sent' });
  });

  it("refuses a package it doesn't know, or one already sent or discarded", async () => {
    const { buildDebugPackage, discardDebugPackage, sendDebugPackage } =
      await loadDebugPackage();
    const sent = await buildDebugPackage(rendererData());
    const discarded = await buildDebugPackage(rendererData());
    await sendDebugPackage({
      categories: ['logs'],
      description: '',
      id: sent.id,
    });
    discardDebugPackage(discarded.id);

    for (const id of ['unknown', sent.id, discarded.id]) {
      await expect(
        sendDebugPackage({ categories: ['logs'], description: '', id }),
      ).resolves.toEqual({ error: 'expired', ok: false });
    }
    expect(mocks.captureEvent).toHaveBeenCalledTimes(1);
  });

  it("can't send without Sentry", async () => {
    mocks.client = undefined;
    const { buildDebugPackage, sendDebugPackage } = await loadDebugPackage();
    const { id } = await buildDebugPackage(rendererData());

    await expect(
      sendDebugPackage({ categories: ['logs'], description: '', id }),
    ).resolves.toEqual({ error: 'unavailable', ok: false });
    expect(mocks.captureEvent).not.toHaveBeenCalled();
  });

  it("drops the breadcrumbs of a package's own event only", async () => {
    const { stripDebugPackageEvent } = await loadDebugPackage();
    const breadcrumbs = [{ message: 'clicked' }];

    expect(
      stripDebugPackageEvent({
        breadcrumbs,
        tags: { debug_package: 'K7M2QX' },
      }),
    ).not.toHaveProperty('breadcrumbs');
    expect(stripDebugPackageEvent({ breadcrumbs })).toHaveProperty(
      'breadcrumbs',
      breadcrumbs,
    );
  });
});
