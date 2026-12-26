import { afterEach, describe, expect, it, vi } from 'vitest';

import { detectSystem, getDaysSince } from '../downloads.ts';

const CHROME = 'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0';

describe('detectSystem', () => {
  it.each([
    ['win64', `Mozilla/5.0 (Windows NT 10.0; Win64; x64) ${CHROME}`],
    ['win64', `Mozilla/5.0 (Windows NT 10.0; WOW64) ${CHROME}`],
    ['win32', `Mozilla/5.0 (Windows NT 10.0) ${CHROME}`],
    ['mac', `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) ${CHROME}`],
    ['linux', `Mozilla/5.0 (X11; Linux x86_64) ${CHROME}`],
    ['linuxArm64', 'Mozilla/5.0 (X11; Linux aarch64; rv:145.0) Firefox/145.0'],
    ['phone', `Mozilla/5.0 (Linux; Android 15; Pixel 9) ${CHROME} Mobile`],
    ['phone', 'Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X)'],
    [undefined, 'Mozilla/5.0 (PlayStation 5)'],
  ])('finds %s in %s', async (system, userAgent) => {
    expect(await detectSystem({ userAgent })).toBe(system);
  });

  it('knows an iPad from a Mac by its touchscreen', async () => {
    const userAgent = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)';
    expect(await detectSystem({ maxTouchPoints: 5, userAgent })).toBe('phone');
  });

  it('asks a Chromium browser on Linux for its processor', async () => {
    const userAgent = `Mozilla/5.0 (X11; Linux x86_64) ${CHROME}`;
    const withHints = (getHighEntropyValues: () => Promise<object>) =>
      detectSystem({ userAgent, userAgentData: { getHighEntropyValues } });

    expect(
      await withHints(async () => ({ architecture: 'arm', bitness: '64' })),
    ).toBe('linuxArm64');
    expect(await withHints(() => Promise.reject(new Error('no')))).toBe(
      'linux',
    );
  });
});

describe('getDaysSince', () => {
  afterEach(() => vi.useRealTimers());

  it.each([
    ['2026-01-10T08:00:00Z', 0],
    ['2026-01-08T09:00:00Z', 2],
    ['2026-01-11T09:00:00Z', undefined],
    ['', undefined],
  ])('counts the days since "%s"', (date, days) => {
    vi.useFakeTimers({ now: new Date('2026-01-10T12:00:00Z') });
    expect(getDaysSince(date)).toBe(days);
  });
});
