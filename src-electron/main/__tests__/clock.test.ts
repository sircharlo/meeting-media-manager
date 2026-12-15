import type { ClockState } from 'src/types/electron';

import { EventEmitter } from 'node:events';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const electron = vi.hoisted(() => ({
  powerMonitor: undefined as unknown as EventEmitter,
}));
vi.mock('electron', () => ({
  get powerMonitor() {
    return electron.powerMonitor;
  },
}));

const windows = vi.hoisted(() => ({ sendToWindow: vi.fn() }));
vi.mock('src-electron/main/window/window-base', () => windows);
vi.mock('src-electron/main/window/window-main', () => ({
  mainWindowInfo: { mainWindow: 'main' },
}));
vi.mock('src-electron/main/window/window-timer', () => ({
  timerWindowInfo: { timerWindow: 'timer' },
}));
vi.mock('src/shared/vanilla', () => ({ log: vi.fn() }));

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;

const CLOUDFLARE = 'cloudflare.com';
const APPLE = 'www.apple.com';

/** How a source answers: its requests fail, or tell the time in some way. */
type Source =
  'blocked' | 'cached' | 'copy' | 'error page' | 'no date' | 'right';

const world = {
  /** How far behind the correct time the computer's clock is (ms). */
  clockSlowBy: 0,
  /** How long the way to the servers and back takes (ms). */
  roundTrip: 60,
  sources: {} as Record<string, Source>,
};

const fetchMock = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(
  async (url) => {
    const source = world.sources[new URL(url).hostname];
    await new Promise((resolve) => {
      setTimeout(resolve, world.roundTrip / 2);
    });
    const correctTime = Date.now() + world.clockSlowBy;
    await new Promise((resolve) => {
      setTimeout(resolve, world.roundTrip / 2);
    });
    if (source === 'blocked') throw new TypeError('fetch failed');
    const headers = new Headers();
    // As servers do: whole seconds, the rest left out.
    if (source === 'cached') {
      headers.set('date', new Date(CACHED_AT).toUTCString());
    } else if (source !== 'no date') {
      headers.set('date', new Date(correctTime).toUTCString());
    }
    if (source === 'copy') headers.set('age', '3');
    return new Response(null, {
      headers,
      status: source === 'error page' ? 503 : 200,
    });
  },
);

const START = new Date(2026, 11, 15, 18, 30, 0, 400).getTime();
const CACHED_AT = START + 4 * MINUTE;

const requestsTo = (host: string) =>
  fetchMock.mock.calls.filter(([url]) => new URL(url).hostname === host).length;

const start = async () => {
  const clock = await import('../clock');
  clock.setClockCorrection(true);
  await vi.advanceTimersByTimeAsync(10 * SECOND);
  return clock;
};

/** Sets the computer's clock to another time. */
const changeClock = (by: number) => {
  vi.setSystemTime(Date.now() + by);
  world.clockSlowBy -= by;
};

const sentStates = (window: string) =>
  windows.sendToWindow.mock.calls
    .filter(([to, channel]) => to === window && channel === 'clockStateChanged')
    .map(([, , state]) => state as ClockState);

beforeEach(() => {
  vi.resetModules();
  vi.clearAllMocks();
  vi.useFakeTimers();
  vi.setSystemTime(START);
  vi.stubGlobal('fetch', fetchMock);
  electron.powerMonitor = new EventEmitter();
  world.clockSlowBy = 0;
  world.roundTrip = 60;
  world.sources = { [APPLE]: 'right', [CLOUDFLARE]: 'right' };
});

afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("the computer's clock", () => {
  it.each([
    ['slow', 4 * MINUTE + 321],
    ['fast', -(4 * MINUTE + 321)],
  ])('is corrected when it is %s by a few minutes', async (_, slowBy) => {
    world.clockSlowBy = slowBy;
    const { getClockState } = await start();

    const { correctionMs, tooFarOff } = getClockState();
    expect(tooFarOff).toBe(false);
    // Servers only tell the second: a few answers narrow it down.
    expect(Math.abs(correctionMs - slowBy)).toBeLessThan(300);
    expect(sentStates('main')).toEqual([getClockState()]);
    expect(sentStates('timer')).toEqual([getClockState()]);
  });

  it('is corrected on a slow connection too', async () => {
    world.clockSlowBy = 3 * MINUTE;
    world.roundTrip = 2 * SECOND;
    const { getClockState, setClockCorrection } = await start();
    await vi.advanceTimersByTimeAsync(20 * SECOND);

    expect(Math.abs(getClockState().correctionMs - 3 * MINUTE)).toBeLessThan(
      1100,
    );
    setClockCorrection(false);
  });

  it.each([0, 900, 29 * SECOND, -29 * SECOND])(
    'is left alone when it is less than 30 seconds off (%i ms)',
    async (slowBy) => {
      world.clockSlowBy = slowBy;
      const { getClockState } = await start();

      expect(requestsTo(CLOUDFLARE)).toBe(5);
      expect(getClockState()).toEqual({ correctionMs: 0, tooFarOff: false });
      expect(windows.sendToWindow).not.toHaveBeenCalled();
    },
  );

  it.each([31 * SECOND, -31 * SECOND])(
    'is corrected from 30 seconds on (%i ms)',
    async (slowBy) => {
      world.clockSlowBy = slowBy;
      const { getClockState } = await start();
      expect(Math.abs(getClockState().correctionMs - slowBy)).toBeLessThan(300);
    },
  );

  it('is not corrected on and off when it is about 30 seconds off', async () => {
    world.clockSlowBy = 30 * SECOND + 200;
    const { getClockState } = await start();
    const corrected = getClockState();
    expect(corrected.correctionMs).toBeGreaterThanOrEqual(30 * SECOND);

    world.clockSlowBy = 30 * SECOND - 200;
    await vi.advanceTimersByTimeAsync(HOUR + 10 * SECOND);
    expect(requestsTo(CLOUDFLARE)).toBe(10);
    expect(getClockState()).toBe(corrected);

    // It drifted back for good.
    world.clockSlowBy = 28 * SECOND;
    await vi.advanceTimersByTimeAsync(HOUR + 10 * SECOND);
    expect(getClockState()).toEqual({ correctionMs: 0, tooFarOff: false });
  });

  it.each([
    ['an hour, as with the wrong time zone', HOUR],
    ['an hour and a few minutes', -(HOUR + 4 * MINUTE)],
    ['16 minutes', 16 * MINUTE],
  ])('is not corrected when it is off by %s', async (_, slowBy) => {
    world.clockSlowBy = slowBy;
    const { getClockState } = await start();

    expect(getClockState()).toEqual({ correctionMs: 0, tooFarOff: true });
  });

  it('is corrected when it is off by 14 minutes', async () => {
    world.clockSlowBy = 14 * MINUTE;
    const { getClockState } = await start();
    expect(getClockState().correctionMs).toBeGreaterThan(13.9 * MINUTE);
  });
});

describe('the sources of the correct time', () => {
  it('asks the second one only when the first is of no use', async () => {
    world.clockSlowBy = 4 * MINUTE;
    await start();
    expect(requestsTo(CLOUDFLARE)).toBe(5);
    expect(requestsTo(APPLE)).toBe(0);
  });

  it.each<Source>(['blocked', 'cached', 'copy', 'error page', 'no date'])(
    'goes by the second one when the first is: %s',
    async (source) => {
      world.clockSlowBy = -2 * MINUTE;
      world.sources[CLOUDFLARE] = source;
      const { getClockState } = await start();

      expect(requestsTo(APPLE)).toBe(5);
      expect(Math.abs(getClockState().correctionMs + 2 * MINUTE)).toBeLessThan(
        300,
      );
    },
  );

  it('never takes a copy of an earlier answer for the correct time', async () => {
    world.sources = { [APPLE]: 'cached', [CLOUDFLARE]: 'cached' };
    const { getClockState } = await start();
    expect(getClockState()).toEqual({ correctionMs: 0, tooFarOff: false });
  });

  it('tries again a little later when offline, then every hour', async () => {
    world.clockSlowBy = 4 * MINUTE;
    world.sources = { [APPLE]: 'blocked', [CLOUDFLARE]: 'blocked' };
    const { getClockState } = await start();
    expect(getClockState().correctionMs).toBe(0);

    world.sources = { [APPLE]: 'right', [CLOUDFLARE]: 'right' };
    await vi.advanceTimersByTimeAsync(2 * MINUTE + 5 * SECOND);
    expect(getClockState().correctionMs).toBeGreaterThan(3.9 * MINUTE);
    expect(requestsTo(CLOUDFLARE)).toBe(6);

    await vi.advanceTimersByTimeAsync(50 * MINUTE);
    expect(requestsTo(CLOUDFLARE)).toBe(6);
    await vi.advanceTimersByTimeAsync(11 * MINUTE);
    expect(requestsTo(CLOUDFLARE)).toBe(11);
  });

  it('keeps the correction while offline, and when a new measure hardly differs', async () => {
    world.clockSlowBy = 4 * MINUTE;
    const { getClockState } = await start();
    const corrected = getClockState();

    world.sources = { [APPLE]: 'blocked', [CLOUDFLARE]: 'blocked' };
    await vi.advanceTimersByTimeAsync(HOUR);
    expect(getClockState()).toBe(corrected);

    world.sources = { [APPLE]: 'right', [CLOUDFLARE]: 'right' };
    world.clockSlowBy += 120;
    await vi.advanceTimersByTimeAsync(3 * MINUTE);
    expect(requestsTo(CLOUDFLARE)).toBeGreaterThan(6);
    expect(getClockState()).toBe(corrected);
    expect(windows.sendToWindow).toHaveBeenCalledTimes(2);
  });
});

describe("a change of the computer's clock", () => {
  it('is noticed within seconds, so the clock set right is not corrected twice', async () => {
    world.clockSlowBy = 4 * MINUTE;
    // Offline from then on: M³ works it out by itself.
    const { getClockState } = await start();
    world.sources = { [APPLE]: 'blocked', [CLOUDFLARE]: 'blocked' };

    changeClock(4 * MINUTE);
    await vi.advanceTimersByTimeAsync(5 * SECOND);
    expect(getClockState()).toEqual({ correctionMs: 0, tooFarOff: false });
  });

  it('takes what it changed off the correction', async () => {
    world.clockSlowBy = 6 * MINUTE;
    const { getClockState } = await start();
    const before = getClockState().correctionMs;
    world.sources = { [APPLE]: 'blocked', [CLOUDFLARE]: 'blocked' };

    changeClock(2 * MINUTE);
    await vi.advanceTimersByTimeAsync(5 * SECOND);
    expect(getClockState().correctionMs).toBeCloseTo(before - 2 * MINUTE, -2);
  });

  it('has a right clock measured again at once', async () => {
    const { getClockState } = await start();
    expect(getClockState().correctionMs).toBe(0);

    changeClock(-5 * MINUTE);
    await vi.advanceTimersByTimeAsync(10 * SECOND);
    expect(getClockState().correctionMs).toBeGreaterThan(4.9 * MINUTE);
  });

  it('drops the measure under way', async () => {
    const { setClockCorrection } = await import('../clock');
    world.clockSlowBy = 5 * MINUTE;
    world.roundTrip = 3 * SECOND;
    setClockCorrection(true);
    // Two answers in, the clock is set right: the first two don't count.
    await vi.advanceTimersByTimeAsync(7 * SECOND);
    changeClock(5 * MINUTE);
    await vi.advanceTimersByTimeAsync(40 * SECOND);

    expect(sentStates('main')).toEqual([]);
  });

  it('is not what waking up looks like', async () => {
    world.clockSlowBy = 4 * MINUTE;
    const { getClockState } = await start();
    const corrected = getClockState();
    world.sources = { [APPLE]: 'blocked', [CLOUDFLARE]: 'blocked' };

    // Asleep, only the clock goes on (as on macOS and Linux).
    electron.powerMonitor.emit('suspend');
    vi.setSystemTime(Date.now() + 8 * HOUR);
    const requests = requestsTo(CLOUDFLARE);
    await vi.advanceTimersByTimeAsync(5 * SECOND);
    electron.powerMonitor.emit('resume');
    await vi.advanceTimersByTimeAsync(20 * SECOND);

    expect(getClockState()).toBe(corrected);
    // Measured again, as the clock may have been set right meanwhile.
    expect(requestsTo(CLOUDFLARE)).toBe(requests + 1);
  });
});

describe('turning the correction off', () => {
  it('asks nothing until it is turned on', async () => {
    const { getClockState } = await import('../clock');
    await vi.advanceTimersByTimeAsync(2 * HOUR);
    expect(fetchMock).not.toHaveBeenCalled();
    expect(getClockState()).toEqual({ correctionMs: 0, tooFarOff: false });
  });

  it('goes back to the computer clock and asks nothing more', async () => {
    world.clockSlowBy = 4 * MINUTE;
    const { getClockState, setClockCorrection } = await start();
    fetchMock.mockClear();

    setClockCorrection(false);
    expect(getClockState()).toEqual({ correctionMs: 0, tooFarOff: false });
    expect(sentStates('main').at(-1)).toEqual(getClockState());

    electron.powerMonitor.emit('resume');
    changeClock(MINUTE);
    await vi.advanceTimersByTimeAsync(2 * HOUR);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('drops the measure under way', async () => {
    world.clockSlowBy = 4 * MINUTE;
    const { getClockState, setClockCorrection } = await import('../clock');
    setClockCorrection(true);
    await vi.advanceTimersByTimeAsync(500);
    setClockCorrection(false);
    await vi.advanceTimersByTimeAsync(10 * SECOND);
    expect(getClockState().correctionMs).toBe(0);
  });

  it('measures once when it is turned on twice', async () => {
    const { setClockCorrection } = await start();
    setClockCorrection(true);
    await vi.advanceTimersByTimeAsync(10 * SECOND);
    expect(requestsTo(CLOUDFLARE)).toBe(5);
  });
});
