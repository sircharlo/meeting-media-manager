import { Window } from 'happy-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { PAGE_CSS, PAGE_HTML, PAGE_JS } from '../remote-view-page';

// The remote view's page script, run as a device runs it: in a page of its
// own, with a video that plays (and seeks, loads, fails) by the fake clock,
// a stream M3 sends to, and M3's /api endpoints.

// M3's clock runs this far ahead of the device's.
const M3_AHEAD_MS = 5000;
const SOURCE = '/media/abcdefghijklmnopqrstuvwxyz012345';

const m3Now = () => Date.now() + M3_AHEAD_MS;

interface VideoOptions {
  /** Whether play() works without a tap (Low Power Mode on an iPhone: no). */
  allowPlay?: boolean;
  duration?: number;
  /** The error code a load ends with, instead of the video. */
  failWith?: number;
  loadMs?: number;
  /** Whether it loads as soon as it's given its address (an iPad: no). */
  preload?: boolean;
  /** How far off a seek lands (seconds). */
  seekError?: number;
  seekMs?: number;
  /** How fast it really plays, for its speed (0.98: 2% slow). */
  speed?: number;
}

/**
 * A video element that plays by the fake clock: it loads, seeks (taking
 * seekMs, its position held meanwhile), plays at its speed, ends, and logs
 * what the page asks of it.
 */
const fakeVideo = (
  video: HTMLVideoElement,
  window: Window,
  options: VideoOptions,
) => {
  const config = {
    allowPlay: true,
    duration: 60,
    loadMs: 50,
    preload: true,
    seekError: 0,
    // As long as a jump takes the page at first: it lands in step.
    seekMs: 150,
    speed: 1,
    ...options,
  };
  const state = {
    base: 0,
    baseAt: Date.now(),
    ended: false,
    error: null as null | { code: number },
    playing: false,
    rate: 1,
    readyState: 0,
    seeking: false,
    src: '',
  };
  const log = {
    loads: 0,
    plays: 0,
    rates: [] as { at: number; rate: number }[],
    seeks: [] as { at: number; to: number }[],
  };
  let loadTimer: ReturnType<typeof setTimeout> | undefined;
  let seekTimer: ReturnType<typeof setTimeout> | undefined;
  const dispatch = (type: string) => {
    video.dispatchEvent(new window.Event(type) as unknown as Event);
  };
  const position = () => {
    if (!state.playing || state.seeking || state.readyState < 3) {
      return state.base;
    }
    const at =
      state.base +
      ((Date.now() - state.baseAt) / 1000) * state.rate * config.speed;
    if (at < config.duration) return at;
    state.base = config.duration;
    state.playing = false;
    state.ended = true;
    return config.duration;
  };
  const rebase = () => {
    state.base = position();
    state.baseAt = Date.now();
  };
  const reset = () => {
    clearTimeout(loadTimer);
    clearTimeout(seekTimer);
    Object.assign(state, {
      base: 0,
      ended: false,
      error: null,
      playing: false,
      readyState: 0,
      seeking: false,
      src: '',
    });
  };
  const load = () => {
    clearTimeout(loadTimer);
    log.loads += 1;
    state.readyState = 0;
    state.error = null;
    loadTimer = setTimeout(() => {
      if (config.failWith) {
        state.error = { code: config.failWith };
        dispatch('error');
        return;
      }
      state.readyState = 1;
      dispatch('loadedmetadata');
      state.readyState = 4;
      state.baseAt = Date.now();
      dispatch('canplay');
    }, config.loadMs);
  };
  const define = (name: string, descriptor: PropertyDescriptor) => {
    Object.defineProperty(video, name, { configurable: true, ...descriptor });
  };
  define('currentTime', {
    get: position,
    set: (value: number) => {
      if (state.readyState < 1) return;
      state.base =
        Math.max(0, Math.min(value, config.duration)) + config.seekError;
      state.baseAt = Date.now();
      state.ended = false;
      state.seeking = true;
      log.seeks.push({ at: Date.now(), to: value });
      clearTimeout(seekTimer);
      seekTimer = setTimeout(() => {
        state.seeking = false;
        state.baseAt = Date.now();
        dispatch('seeked');
      }, config.seekMs);
    },
  });
  define('duration', {
    get: () => (state.readyState >= 1 ? config.duration : Number.NaN),
  });
  define('ended', {
    get: () => {
      position();
      return state.ended;
    },
  });
  define('error', { get: () => state.error });
  define('paused', {
    get: () => {
      position();
      return !state.playing;
    },
  });
  define('playbackRate', {
    get: () => state.rate,
    set: (value: number) => {
      rebase();
      state.rate = value;
      log.rates.push({ at: Date.now(), rate: value });
    },
  });
  define('readyState', { get: () => state.readyState });
  define('seeking', { get: () => state.seeking });
  define('src', {
    get: () => state.src,
    set: (value: string) => {
      reset();
      state.src = value;
      video.setAttribute('src', value);
      if (config.preload) load();
    },
  });
  define('load', {
    value: () => {
      if (video.getAttribute('src')) load();
      else reset();
    },
  });
  define('pause', {
    value: () => {
      rebase();
      state.playing = false;
    },
  });
  define('play', {
    value: () => {
      log.plays += 1;
      if (!config.allowPlay) {
        return Promise.reject(
          Object.assign(new Error('Not allowed'), { name: 'NotAllowedError' }),
        );
      }
      if (!state.src) return Promise.reject(new Error('No source'));
      if (state.ended) {
        // As a browser does: an ended video starts again.
        state.base = 0;
        state.ended = false;
      }
      if (state.readyState < 1 && !config.preload) load();
      rebase();
      state.playing = true;
      return Promise.resolve();
    },
  });
  return {
    /** The video's position. */
    get at() {
      return position();
    },
    config,
    dispatch,
    log,
    /** It stops for more of the video (readyState 2) for a while. */
    stall: (ms: number) => {
      rebase();
      state.readyState = 2;
      setTimeout(() => {
        state.readyState = 4;
        state.baseAt = Date.now();
        dispatch('canplay');
      }, ms);
    },
    state,
  };
};

type Listener = (event: { data?: string }) => void;

class FakeEventSource {
  static instances: FakeEventSource[] = [];
  closed = false;
  listeners: Record<string, Listener[]> = {};
  onerror: Listener | null = null;
  onmessage: Listener | null = null;
  onopen: Listener | null = null;
  constructor(public url: string) {
    FakeEventSource.instances.push(this);
  }
  addEventListener(type: string, listener: Listener) {
    (this.listeners[type] ??= []).push(listener);
  }
  close() {
    this.closed = true;
  }
  fail() {
    this.onerror?.({});
  }
  open() {
    this.onopen?.({});
  }
  ping() {
    for (const listener of this.listeners.ping ?? []) listener({ data: '{}' });
  }
  send(data: unknown) {
    this.onmessage?.({ data: JSON.stringify(data) });
  }
}

const json = (body: unknown) =>
  Promise.resolve({ json: () => Promise.resolve(body), ok: true });

interface PageOptions {
  /** Each /api/clock round trip's way there and back (ms), in turn. */
  clockTrips?: { back: number; there: number }[];
  /** Whether M3 answers (false: out of reach). */
  reachable?: () => boolean;
  video?: VideoOptions;
}

const pages: Window[] = [];

/** Opens the page, paired, and connects it (M3's clock measured first). */
const openPage = async (options: PageOptions = {}) => {
  const window = new Window({ url: 'http://192.168.1.10:8080/' });
  pages.push(window);
  const document = window.document;
  const body = /<body>([\s\S]*)<script/.exec(PAGE_HTML)?.[1] ?? '';
  document.body.innerHTML = body;
  document.documentElement.setAttribute(
    'data-text',
    JSON.stringify({ tapToPlay: 'Tap to play' }),
  );
  const element = document.getElementById('mediaVideo');
  const video = fakeVideo(
    element as unknown as HTMLVideoElement,
    window,
    options.video ?? {},
  );
  const trips = [...(options.clockTrips ?? [])];
  const reachable = options.reachable ?? (() => true);
  const fetchMock = vi.fn((path: string) => {
    if (!reachable()) return Promise.reject(new TypeError('Failed to fetch'));
    if (path === '/api/clock') {
      const { back, there } = trips.shift() ?? { back: 4, there: 4 };
      return new Promise((resolve) => {
        setTimeout(() => {
          const now = m3Now();
          setTimeout(() => {
            resolve(json({ now }));
          }, back);
        }, there);
      });
    }
    return json({ build: '', paired: true, pairing: false });
  });
  // The page's own script, as a browser runs it.
  const run = new Function(
    'window',
    'document',
    'navigator',
    'location',
    'history',
    'sessionStorage',
    'fetch',
    'EventSource',
    PAGE_JS,
  ) as (...args: unknown[]) => void;
  run(
    window,
    document,
    window.navigator,
    window.location,
    window.history,
    window.sessionStorage,
    fetchMock,
    FakeEventSource,
  );
  const byId = (id: string) =>
    document.getElementById(id) as unknown as HTMLElement;
  const page = {
    byId,
    clockFetches: () =>
      fetchMock.mock.calls.filter(([path]) => path === '/api/clock').length,
    document,
    get stream() {
      return FakeEventSource.instances.at(-1);
    },
    video,
    window,
  };
  await vi.advanceTimersByTimeAsync(2000);
  page.stream?.open();
  return page;
};

/** What M3 plays: a video at a position, by M3's clock. */
const tv = (more: Record<string, unknown> = {}) => {
  const model = {
    duration: 60,
    paused: false,
    position: 10,
    rate: 1,
    since: m3Now(),
    ...more,
  };
  return {
    /** The data M3 sends: its last report, read `late` ms ago. */
    data: (late = 0, extra: Record<string, unknown> = {}) => ({
      media: {
        duration: model.duration,
        kind: 'video',
        paused: model.paused,
        position: model.paused
          ? model.position
          : model.position +
            ((m3Now() - late - model.since) / 1000) * model.rate,
        positionAt: m3Now() - late,
        rate: model.rate,
        source: SOURCE,
        title: 'Clip',
        ...extra,
      },
    }),
    model,
    /** Where M3's video is now. */
    get position() {
      if (model.paused) return model.position;
      return Math.min(
        model.duration,
        model.position + ((m3Now() - model.since) / 1000) * model.rate,
      );
    },
    /** M3 moves it, pauses or resumes it, or plays it at another speed. */
    set: (change: Record<string, unknown>) => {
      const position = model.paused
        ? model.position
        : model.position + ((m3Now() - model.since) / 1000) * model.rate;
      Object.assign(model, { position, since: m3Now() }, change);
    },
  };
};

type Page = Awaited<ReturnType<typeof openPage>>;

/** Steps the clock, `stepMs` at a time, calling `each` after each step. */
const run = async (ms: number, each?: () => void, stepMs = 50) => {
  for (let done = 0; done < ms; done += stepMs) {
    await vi.advanceTimersByTimeAsync(stepMs);
    each?.();
  }
};

/** Plays M3's video on the page and lets it settle in step. */
const playInStep = async (page: Page, m3 = tv()) => {
  page.stream?.send(m3.data(200));
  await run(3000);
  return m3;
};

beforeEach(() => {
  vi.useFakeTimers({ now: new Date('2026-12-06T10:00:00Z') });
  FakeEventSource.instances = [];
});

afterEach(async () => {
  vi.useRealTimers();
  await Promise.all(pages.splice(0).map((window) => window.happyDOM.close()));
});

describe('remote view page: a video in step with M3', () => {
  it("measures M3's clock before connecting, from the quickest of uneven round trips", async () => {
    const page = await openPage({
      clockTrips: [
        { back: 10, there: 150 },
        { back: 4, there: 4 },
        { back: 200, there: 10 },
        { back: 60, there: 20 },
        { back: 30, there: 90 },
      ],
    });
    expect(page.clockFetches()).toBe(5);
    expect(FakeEventSource.instances).toHaveLength(1);

    const m3 = tv();
    page.stream?.send(m3.data());
    await run(1000);
    // Where M3 is, by its clock, plus the time the jump takes: off by the
    // quickest trip's unevenness at most (none here), not by 70 or 95 ms.
    const [first] = page.video.log.seeks;
    expect(first?.to).toBeCloseTo(10 + 0.05 + 0.15, 2);
    expect(Math.abs(page.video.at - m3.position)).toBeLessThan(0.01);
  });

  it('measures the clock again sooner after a slow round trip, and when shown again', async () => {
    const slow = Array.from({ length: 5 }, () => ({ back: 80, there: 80 }));
    const page = await openPage({ clockTrips: slow });
    // The stream stays alive throughout.
    const live = () => {
      if (Date.now() % 20_000 < 1000) page.stream?.ping();
    };
    expect(page.clockFetches()).toBe(5);
    await run(31_000, live, 1000);
    expect(page.clockFetches()).toBe(10);
    // Quick ones now: next in 5 minutes, not 30 seconds.
    await run(60_000, live, 1000);
    expect(page.clockFetches()).toBe(10);
    expect(FakeEventSource.instances).toHaveLength(1);

    page.document.dispatchEvent(new page.window.Event('visibilitychange'));
    await run(1000);
    expect(page.clockFetches()).toBe(15);
  });

  it('starts in step, wherever the network and the clocks put it', async () => {
    const page = await openPage();
    const m3 = tv();
    // The last report came 300 ms late.
    page.stream?.send(m3.data(300));
    await run(2000);
    expect(page.video.state.playing).toBe(true);
    expect(Math.abs(page.video.at - m3.position)).toBeLessThan(0.05);
  });

  it("doesn't change its speed for small differences", async () => {
    const page = await openPage();
    const m3 = await playInStep(page);
    const rates = page.video.log.rates.length;
    // M3's reports, 70 ms off each way.
    for (const off of [0.07, -0.07, 0.07]) {
      page.stream?.send(
        m3.data(0, { position: m3.position + off, positionAt: m3Now() }),
      );
      await run(5000);
    }
    expect(page.video.log.rates).toHaveLength(rates);
    expect(page.video.log.seeks).toHaveLength(1);
  });

  it('changes its speed once a second at most, in steps, and stays within a tenth of a second', async () => {
    // A device that plays 2% slow.
    const page = await openPage({ video: { speed: 0.98 } });
    const m3 = await playInStep(page);
    const from = page.video.log.rates.length;
    let worst = 0;
    await run(60_000, () => {
      worst = Math.max(worst, Math.abs(page.video.at - m3.position));
    });
    const changes = page.video.log.rates.slice(from);
    expect(worst).toBeLessThan(0.15);
    expect(page.video.log.seeks).toHaveLength(1);
    // Faster by a step, then back to M3's speed: a few times a minute.
    expect(changes.length).toBeGreaterThan(0);
    expect(changes.length).toBeLessThanOrEqual(16);
    for (const { rate } of changes) {
      expect([1, 1.03, 1.06, 1.1]).toContain(Math.round(rate * 100) / 100);
    }
    const starts = changes.filter(({ rate }) => rate !== 1).map(({ at }) => at);
    const apart = starts.slice(1).map((at, i) => at - (starts[i] ?? 0));
    expect(Math.min(...apart)).toBeGreaterThanOrEqual(1000);
  });

  it('catches up 0.1-0.5 s by speed, and jumps from half a second off within a second', async () => {
    const page = await openPage();
    const m3 = await playInStep(page);
    const seeks = page.video.log.seeks.length;

    // Held up a quarter of a second: a little faster, no jump.
    page.video.stall(250);
    await run(600);
    expect(page.video.state.rate).toBeGreaterThan(1);
    await run(8000);
    expect(page.video.log.seeks).toHaveLength(seeks);
    expect(page.video.state.rate).toBe(1);
    expect(Math.abs(page.video.at - m3.position)).toBeLessThan(0.06);

    // Held up 0.8 s: a jump, as soon as it plays on.
    page.video.stall(800);
    await run(800);
    const stalledAt = Date.now();
    await run(1500);
    const jumpedAt = page.video.log.seeks[seeks]?.at ?? Infinity;
    expect(jumpedAt - stalledAt).toBeLessThanOrEqual(1000);
    expect(Math.abs(page.video.at - m3.position)).toBeLessThan(0.1);
  });

  it('jumps at once when M3 resumes or moves the video, and holds a paused frame', async () => {
    const page = await openPage();
    const m3 = await playInStep(page);

    // Paused on M3: there.
    m3.set({ paused: true });
    page.stream?.send(m3.data());
    await run(1000);
    expect(page.video.state.playing).toBe(false);
    expect(page.byId('mediaPause').hidden).toBe(false);
    expect(Math.abs(page.video.at - m3.position)).toBeLessThan(0.04);

    // Moved while paused: there too, seeking once, even when the seek lands
    // a bit off.
    page.video.config.seekError = 0.06;
    m3.set({ position: 15 });
    page.stream?.send(m3.data());
    await run(1000);
    const pausedSeeks = page.video.log.seeks.length;
    expect(page.video.log.seeks.at(-1)?.to).toBe(15);
    await run(5000);
    expect(page.video.log.seeks).toHaveLength(pausedSeeks);
    page.video.config.seekError = 0;

    // Resumed: M3 knows it plays 0.4 s later. The device jumps there at
    // once (rather than catching up by speed for seconds).
    m3.set({ paused: false });
    await run(400);
    page.stream?.send(m3.data());
    await run(200);
    expect(page.video.log.seeks).toHaveLength(pausedSeeks + 1);
    await run(500);
    expect(Math.abs(page.video.at - m3.position)).toBeLessThan(0.06);

    // Moved on M3 (a seek): followed at once.
    m3.set({ position: 30 });
    page.stream?.send(m3.data());
    await run(200);
    expect(page.video.log.seeks).toHaveLength(pausedSeeks + 2);
    await run(500);
    expect(Math.abs(page.video.at - m3.position)).toBeLessThan(0.06);
  });

  it("doesn't show a video about to start as paused", async () => {
    const page = await openPage();
    page.stream?.send(
      tv({ paused: true, position: 0 }).data(0, { starting: true }),
    );
    await run(500);
    expect(page.byId('mediaPause').hidden).toBe(true);
    expect(page.byId('mediaLive').hidden).toBe(true);
    expect(page.video.state.playing).toBe(false);
  });

  it("plays at M3's speed", async () => {
    const page = await openPage();
    const m3 = await playInStep(page);
    m3.set({ rate: 1.5 });
    page.stream?.send(m3.data());
    await run(3000);
    expect(page.video.state.rate).toBeCloseTo(1.5, 5);
    expect(Math.abs(page.video.at - m3.position)).toBeLessThan(0.06);
  });

  it('aims its jumps by how long they take it, up to 3 seconds, and jumps less often when they miss', async () => {
    const page = await openPage({ video: { seekMs: 400 } });
    const m3 = await playInStep(page);
    for (const position of [20, 30, 40, 50]) {
      m3.set({ position });
      page.stream?.send(m3.data());
      await run(1500);
    }
    // Learned: the last jump lands where M3 is.
    expect(Math.abs(page.video.at - m3.position)).toBeLessThan(0.06);

    // A device whose jumps take 6 seconds can't land one: it tries less and
    // less often, aiming 3 seconds ahead at most.
    const slow = await openPage({ video: { seekMs: 6000 } });
    const slowM3 = tv({ duration: 600 });
    slow.stream?.send(slowM3.data());
    await run(90_000, undefined, 100);
    const times = slow.video.log.seeks.map(({ at }) => at);
    expect(times.length).toBeGreaterThan(2);
    expect(times.length).toBeLessThanOrEqual(8);
    const gaps = times.slice(1).map((at, i) => at - (times[i] ?? 0));
    expect(gaps).toEqual([...gaps].sort((a, b) => a - b));
    const last = slow.video.log.seeks.at(-1) ?? { at: 0, to: 0 };
    const expectedThen =
      slowM3.model.position +
      (last.at + M3_AHEAD_MS - slowM3.model.since) / 1000;
    expect(last.to - expectedThen).toBeLessThanOrEqual(3.001);
  });
});

describe('remote view page: the end of a video, and its trim', () => {
  it('stays on its last frame at the end, instead of starting again', async () => {
    // A device a bit fast: it gets to the end first.
    const page = await openPage({ video: { duration: 12, speed: 1.01 } });
    const m3 = tv({ duration: 12, position: 6 });
    await playInStep(page, m3);
    const plays = page.video.log.plays;
    await run(5000);
    expect(page.video.state.ended).toBe(true);
    expect(page.video.at).toBe(12);
    expect(page.video.log.plays).toBe(plays);
    expect(page.byId('mediaLeft').textContent).toBe('-00:00');
  });

  it('stops at its trimmed end, and counts its time left from there', async () => {
    const page = await openPage();
    // Drawn twice a second: 5.1 to 5.6 s into it when checked.
    const m3 = tv({ position: 4.6 });
    const trim = { end: 8, start: 2 };
    page.stream?.send(m3.data(0, trim));
    await run(1000);
    expect(page.byId('mediaLeft').textContent).toBe('-00:02');
    expect(page.byId('mediaDur').textContent).toBe('00:06');
    expect(page.byId('mediaPos').textContent).toBe('00:03');
    let furthest = 0;
    await run(
      6000,
      () => {
        furthest = Math.max(furthest, page.video.at);
      },
      10,
    );
    expect(furthest).toBeLessThanOrEqual(8.03);
    expect(page.video.state.playing).toBe(false);
    expect(page.video.at).toBeGreaterThan(7.9);
  });

  it("plays a video whose length M3 doesn't know, rather than taking it for ended", async () => {
    // An iPhone: nothing loads until the page asks it to play. M3 sends a
    // length of 0 until the media window has read the file's (and for a
    // file whose length it can't read).
    const page = await openPage({ video: { preload: false } });
    const m3 = tv({ duration: 0 });
    page.stream?.send(m3.data(200));
    await run(3000);
    expect(page.video.log.plays).toBeGreaterThan(0);
    expect(page.video.state.playing).toBe(true);
    // In step with M3, which is 3 seconds further on.
    expect(Math.abs(page.video.at - 13)).toBeLessThan(0.1);
    expect(page.byId('mediaBar').hidden).toBe(true);
  });

  it('plays again from its trimmed start on repeat', async () => {
    const page = await openPage();
    const m3 = tv({ position: 6 });
    page.stream?.send(m3.data(0, { end: 8, loop: true, start: 2 }));
    await run(1000);
    let furthest = 0;
    await run(
      2000,
      () => {
        furthest = Math.max(furthest, page.video.at);
      },
      10,
    );
    expect(furthest).toBeLessThanOrEqual(8.03);
    expect(page.video.state.playing).toBe(true);
    expect(page.video.at).toBeGreaterThan(2);
    expect(page.video.at).toBeLessThan(3);
  });
});

describe('remote view page: the connection', () => {
  it('keeps the video through a dropped connection, and loads it again once M3 is back', async () => {
    let reachable = true;
    const page = await openPage({ reachable: () => reachable });
    const m3 = await playInStep(page);
    const first = page.stream;
    const loads = page.video.log.loads;

    reachable = false;
    first?.fail();
    await run(500);
    expect(page.byId('status').hidden).toBe(false);
    expect(page.video.state.src).toBe(SOURCE);
    expect(page.video.state.playing).toBe(true);
    // Lost on the way while M3 is out of reach: not loaded again yet, and
    // not given up on.
    page.video.state.error = { code: 2 };
    page.video.dispatch('error');
    await run(10_000, undefined, 500);
    expect(page.video.log.loads).toBe(loads);
    expect(page.byId('mediaTile').hidden).toBe(false);

    // Back: connected again (M3's clock first), and the video loaded again.
    reachable = true;
    await run(4000, undefined, 500);
    expect(page.stream).not.toBe(first);
    page.stream?.open();
    page.stream?.send(m3.data());
    await run(2000);
    expect(page.video.log.loads).toBe(loads + 1);
    expect(page.byId('mediaTile').hidden).toBe(false);
    expect(Math.abs(page.video.at - m3.position)).toBeLessThan(0.06);
  });

  it("shows only the title of a video the device can't play, and tries it again after a reconnection", async () => {
    const page = await openPage({ video: { failWith: 4 } });
    page.stream?.send(tv().data());
    await run(500);
    expect(page.byId('mediaTile').hidden).toBe(true);
    expect(page.byId('mediaTitle').textContent).toBe('Clip');

    page.video.config.failWith = undefined;
    page.stream?.fail();
    await run(3000);
    page.stream?.open();
    page.stream?.send(tv().data());
    await run(500);
    expect(page.byId('mediaTile').hidden).toBe(false);
  });

  it('notices a stream gone silent, and connects again', async () => {
    const page = await openPage();
    const first = page.stream;
    // Pings every 20 seconds: it stays.
    for (let i = 0; i < 3; i++) {
      await run(20_000, undefined, 1000);
      first?.ping();
    }
    expect(FakeEventSource.instances).toHaveLength(1);
    // None for 45 seconds: gone.
    await run(60_000, undefined, 1000);
    expect(first?.closed).toBe(true);
    expect(FakeEventSource.instances).toHaveLength(2);
  });

  it('asks M3 again until it answers', async () => {
    let reachable = true;
    const page = await openPage({ reachable: () => reachable });
    reachable = false;
    page.stream?.fail();
    await run(20_000, undefined, 1000);
    expect(FakeEventSource.instances).toHaveLength(1);
    reachable = true;
    await run(4000, undefined, 500);
    expect(FakeEventSource.instances).toHaveLength(2);
  });
});

describe('remote view page: starting a video on a phone or tablet', () => {
  it("asks for a tap when the browser won't start the video by itself", async () => {
    const page = await openPage({ video: { allowPlay: false } });
    page.stream?.send(tv().data());
    await run(1000);
    expect(page.byId('mediaTap').hidden).toBe(false);
    expect(page.byId('mediaTap').textContent).toBe('Tap to play');

    page.video.config.allowPlay = true;
    page.document.dispatchEvent(new page.window.Event('click'));
    await run(1000);
    expect(page.video.state.playing).toBe(true);
    expect(page.byId('mediaTap').hidden).toBe(true);
  });

  it('starts a video that only loads once asked to play', async () => {
    const page = await openPage({ video: { preload: false } });
    const m3 = tv();
    page.stream?.send(m3.data());
    await run(2000);
    expect(page.video.state.playing).toBe(true);
    expect(Math.abs(page.video.at - m3.position)).toBeLessThan(0.06);
  });
});

describe('remote view page: raised hands', () => {
  const hands = { handAlertActive: true, handAlertNames: ['Ann', 'Bob'] };
  const picture = {
    kind: 'image',
    source: SOURCE,
    title: 'Picture',
    view: { x: 0, y: 0, zoom: 1 },
  };
  const listedNames = (page: Page) =>
    [...page.document.querySelectorAll('.hands__name')].map(
      (name) => name.textContent,
    );

  it('shows the big hand over the classic layout', async () => {
    const page = await openPage();
    page.stream?.send({ focusLayout: false, ...hands });
    await run(500);
    expect(page.byId('hand').hidden).toBe(false);
    expect(page.byId('handNames').textContent).toBe('Ann · Bob');
    expect(page.byId('hands').hidden).toBe(true);
  });

  it('lists the hands beside a picture, not over it, in the classic layout too', async () => {
    const page = await openPage();
    page.stream?.send({ focusLayout: false, media: picture, ...hands });
    await run(500);
    expect(page.byId('display').className).toContain('has-hands');
    expect(page.byId('hand').hidden).toBe(true);
    expect(page.byId('hands').hidden).toBe(false);
    expect(listedNames(page)).toEqual(['Ann', 'Bob']);
  });

  it('goes back to the big hand once the picture is gone', async () => {
    const page = await openPage();
    page.stream?.send({ focusLayout: false, media: picture, ...hands });
    await run(500);
    page.stream?.send({ focusLayout: false, ...hands });
    await run(500);
    expect(page.byId('hand').hidden).toBe(false);
    expect(page.byId('hands').hidden).toBe(true);
  });

  it('lists the hands in the classic layout when the list setting is on, keeping the plain timer', async () => {
    const page = await openPage();
    page.stream?.send({
      focusLayout: false,
      handsAsList: true,
      ...hands,
    });
    await run(500);
    expect(page.byId('display').className).not.toContain('focus');
    expect(page.byId('display').className).toContain('has-hands');
    expect(page.byId('hand').hidden).toBe(true);
    expect(page.byId('hands').hidden).toBe(false);
    expect(listedNames(page)).toEqual(['Ann', 'Bob']);

    // Turned back off: the big hand returns in the classic layout.
    page.stream?.send({ focusLayout: false, handsAsList: false, ...hands });
    await run(500);
    expect(page.byId('display').className).not.toContain('has-hands');
    expect(page.byId('hand').hidden).toBe(false);
    expect(page.byId('hands').hidden).toBe(true);
  });

  // Held upright, the list is under the time, not beside it: the time has the
  // whole width, in either layout. (The focus layout's ring sizes its own.)
  it.each([
    { data: { focusLayout: true }, name: 'the clock, focus layout' },
    {
      data: { focusLayout: false, handsAsList: true },
      name: 'the clock, classic layout with the list',
    },
    {
      data: {
        focusLayout: false,
        handsAsList: true,
        running: true,
        time: '06:40',
      },
      name: 'the timer, classic layout with the list',
    },
  ])('sizes the time to the room the list leaves: $name', async ({ data }) => {
    const stylesOn = async (width: number, height: number) => {
      const page = await openPage();
      page.window.happyDOM.setViewport({ height, width });
      // happy-dom can't work out a font size made of max() and min(), but as
      // a custom property it gives the one of the rule that applies.
      const style = page.document.createElement('style');
      style.textContent = PAGE_CSS.replaceAll('font-size:', '--size:');
      page.document.head.append(style);
      page.stream?.send({ ...data, ...hands });
      await run(500);
      const styleOf = (selector: string) => {
        const element = page.document.querySelector(selector);
        if (!element) throw new Error(`No ${selector} on the page`);
        return page.window.getComputedStyle(element);
      };
      return {
        paddingRight: styleOf('#display').paddingRight,
        timeSize: styleOf('#time').getPropertyValue('--size'),
      };
    };

    const landscape = await stylesOn(1180, 820);
    expect(landscape.paddingRight).toBe('36%');
    expect(landscape.timeSize).toMatch(/\* 5[68]\)/);

    const portrait = await stylesOn(820, 1180);
    expect(portrait.paddingRight).not.toBe('36%');
    expect(portrait.timeSize).toContain('* 88)');
  });
});

describe('remote view page: the clock', () => {
  const clock = { locale: 'en-US', running: false, timerHourFormat: '12h' };

  it("shows the correct time when the computer's clock is off", async () => {
    vi.setSystemTime(new Date(2026, 11, 15, 18, 50, 0));
    const page = await openPage();
    // M3 shows no AM/PM or seconds here, to compare the time alone.
    const shown = {
      ...clock,
      timerClockShowAmPm: false,
      timerClockShowSeconds: false,
    };
    page.stream?.send(shown);
    await run(1000);
    expect(page.byId('timeValue').textContent).toBe('6:50');

    page.stream?.send({ ...shown, clockCorrectionMs: 4 * 60_000 });
    await run(1000);
    expect(page.byId('timeValue').textContent).toBe('6:54');
  });

  it('counts down to the meeting by the correct time', async () => {
    // Tuesday's meeting is at 19:00.
    vi.setSystemTime(new Date(2026, 11, 15, 18, 50, 0));
    const page = await openPage();
    const countdown = {
      ...clock,
      countdownMinutes: 15,
      mwDay: '1',
      mwStartTime: '19:00',
    };
    const left = () => {
      const [minutes, seconds] = (page.byId('timeValue').textContent ?? '')
        .split(':')
        .map(Number);
      return (minutes ?? 0) * 60 + (seconds ?? 0);
    };
    page.stream?.send(countdown);
    await run(1000);
    const uncorrected = left();
    page.stream?.send({ ...countdown, clockCorrectionMs: 4 * 60_000 });
    await run(1000);

    expect(uncorrected).toBeGreaterThan(9 * 60);
    expect(uncorrected - left()).toBeGreaterThanOrEqual(4 * 60);
    expect(uncorrected - left()).toBeLessThanOrEqual(4 * 60 + 3);
  });

  it('shows AM/PM and the seconds unless they are turned off', async () => {
    const page = await openPage();
    page.stream?.send(clock);
    await run(1000);
    expect(page.byId('timeValue').textContent).toMatch(
      /^\d{1,2}:\d{2}:\d{2}\s[AP]M$/u,
    );
  });

  it('leaves out AM/PM and the seconds when they are turned off', async () => {
    const page = await openPage();
    page.stream?.send({ ...clock, timerClockShowAmPm: false });
    await run(1000);
    expect(page.byId('timeValue').textContent).toMatch(/^\d{1,2}:\d{2}:\d{2}$/);

    page.stream?.send({
      ...clock,
      timerClockShowAmPm: false,
      timerClockShowSeconds: false,
    });
    await run(1000);
    expect(page.byId('timeValue').textContent).toMatch(/^\d{1,2}:\d{2}$/);
  });

  it('keeps the 0 before the hour on a 24-hour clock', async () => {
    vi.setSystemTime(new Date(2026, 11, 15, 7, 5, 0));
    const page = await openPage();
    // Spanish would leave it out by itself.
    page.stream?.send({
      ...clock,
      locale: 'es',
      timerClockShowSeconds: false,
      timerHourFormat: '24h',
    });
    await run(1000);
    expect(page.byId('timeValue').textContent).toBe('07:05');
  });

  it('sets smaller seconds apart, and gives them half the room', async () => {
    vi.setSystemTime(new Date(2026, 11, 15, 19, 5, 0));
    const page = await openPage();
    const characters = () =>
      Number(page.byId('time').style.getPropertyValue('--chars'));
    page.stream?.send(clock);
    await run(1000);
    expect(page.byId('timeSeconds').textContent).toBe('');
    expect(characters()).toBe('7:05:01 PM'.length);

    page.stream?.send({ ...clock, timerClockSmallSeconds: true });
    await run(1000);
    expect(page.byId('timeValue').textContent).toBe('7:05');
    expect(page.byId('timeSeconds').textContent).toMatch(/^\d{2}$/);
    expect(page.byId('timeEnd').textContent).toMatch(/^\sPM$/u);
    expect(characters()).toBe('7:05 PM'.length + 1);
  });

  it('has no smaller seconds left over when a part starts', async () => {
    const page = await openPage();
    const small = { ...clock, timerClockSmallSeconds: true };
    page.stream?.send(small);
    await run(1000);
    expect(page.byId('timeSeconds').textContent).not.toBe('');

    page.stream?.send({ ...small, running: true, time: '04:30' });
    await run(1000);
    expect(page.byId('time').textContent).toBe('04:30');
  });
});
