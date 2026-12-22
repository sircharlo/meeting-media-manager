import type { SessionLogEntry } from 'src/types';

import { afterEach, beforeEach, expect, it, vi } from 'vitest';

const appendSessionLog = vi.fn<(entries: SessionLogEntry[]) => void>();

const boot = async () => {
  vi.resetModules();
  const { default: run } = await import('../session-log');
  (run as unknown as () => void)();
  return import('src/shared/vanilla');
};

const sentMessages = () =>
  appendSessionLog.mock.calls.map(([entries]) =>
    entries.map((entry) => entry.message),
  );

beforeEach(() => {
  vi.useFakeTimers();
  appendSessionLog.mockClear();
  vi.stubGlobal('electronApi', { appendSessionLog });
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
  vi.spyOn(console, 'log').mockImplementation(() => undefined);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("sends the window's entries to the main process a second later, together", async () => {
  const { log } = await boot();
  log('first', 'electron');
  log('second', 'electron');

  expect(appendSessionLog).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1_000);

  expect(sentMessages()).toEqual([['first', 'second']]);
  expect(appendSessionLog.mock.calls[0]?.[0][0]).toMatchObject({
    level: 'log',
    prefix: 'electron',
  });
});

it('sends an error at once, with what came before it', async () => {
  const { log } = await boot();
  log('before', 'electron');
  log('failed', 'electron', 'error');

  expect(sentMessages()).toEqual([['before', 'failed']]);
});

it('keeps the entries until the Electron API is there', async () => {
  vi.stubGlobal('electronApi', undefined);
  const { log } = await boot();
  log('early', 'electron');
  vi.advanceTimersByTime(1_000);

  vi.stubGlobal('electronApi', { appendSessionLog });
  log('later', 'electron', 'error');

  expect(sentMessages()).toEqual([['early', 'later']]);
});

it("records the window's uncaught errors", async () => {
  await boot();
  globalThis.dispatchEvent(
    new ErrorEvent('error', {
      error: new Error('Kaput'),
      filename: 'app.js',
      lineno: 3,
      message: 'Kaput',
    }),
  );

  const [entry] = appendSessionLog.mock.calls.at(-1)?.[0] ?? [];
  expect(entry?.level).toBe('error');
  expect(entry?.message).toContain('Kaput');
  expect(entry?.details).toContain('app.js');
});
