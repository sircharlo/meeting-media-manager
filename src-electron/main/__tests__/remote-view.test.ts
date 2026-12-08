import type { RemoteViewEvent } from 'src/types';

import { getHttpServer } from 'app/test/vitest/mocks/http';
import { http, passthrough } from 'msw';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { createServer, request as httpRequest } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Each Windows account's M3 has a data folder of its own.
const userData = vi.hoisted(() => ({ path: 'user-data' }));

vi.mock('src-electron/main/utils', () => ({ captureElectronError: vi.fn() }));
vi.mock('electron', () => ({ app: { getPath: () => userData.path } }));
// The paired devices stay in memory here.
vi.mock('src-electron/main/resilient-storage', () => ({
  readJsonResilient: vi.fn(async () => null),
  writeJsonResilient: vi.fn(async () => undefined),
}));

const freePort = () =>
  new Promise<number>((resolve, reject) => {
    const probe = createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const address = probe.address();
      const port = typeof address === 'object' && address ? address.port : 0;
      probe.close(() => resolve(port));
    });
  });

const get = async (port: number, path: string, cookie = '') => {
  const response = await fetch(`http://127.0.0.1:${port}${path}`, {
    headers: cookie ? { Cookie: cookie } : {},
  });
  return { body: await response.text(), response };
};

const pair = async (port: number, body: Record<string, unknown>) => {
  const response = await fetch(`http://127.0.0.1:${port}/api/pair`, {
    body: JSON.stringify(body),
    headers: { 'Content-Type': 'application/json' },
    method: 'POST',
  });
  return {
    body: (await response.json()) as Record<string, unknown>,
    cookie: (response.headers.get('set-cookie') ?? '').split(';')[0] ?? '',
    status: response.status,
  };
};

/** A raw request, for the headers fetch won't let a test set. */
const rawRequest = (
  port: number,
  path: string,
  headers: Record<string, string>,
  method = 'GET',
) =>
  new Promise<number>((resolve, reject) => {
    const req = httpRequest(
      { headers, host: '127.0.0.1', method, path, port },
      (res) => {
        res.resume();
        resolve(res.statusCode ?? 0);
      },
    );
    req.on('error', reject);
    req.end(method === 'POST' ? '{}' : undefined);
  });

/** Reads server-sent events until one carries JSON data. */
const readFirstEvent = async (
  port: number,
  cookie: string,
  timeoutMs = 5000,
) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`http://127.0.0.1:${port}/events`, {
      headers: { Cookie: cookie },
      signal: controller.signal,
    });
    const reader = response.body?.getReader();
    if (!reader) throw new Error('No body');
    let buffer = '';
    const decoder = new TextDecoder();
    while (!buffer.includes('data: ')) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
    }
    const line = buffer.split('\n').find((l) => l.startsWith('data: '));
    return line ? (JSON.parse(line.slice(6)) as Record<string, unknown>) : null;
  } finally {
    clearTimeout(timeout);
    controller.abort();
  }
};

/** A browser's cookies for one computer: one of each name, whatever the port. */
const cookieJar = () => {
  const cookies = new Map<string, string>();
  return {
    header: () =>
      [...cookies].map(([name, value]) => `${name}=${value}`).join('; '),
    keep: (cookie: string) => {
      const [name = '', ...value] = cookie.split('=');
      cookies.set(name, value.join('='));
    },
  };
};

const isPaired = async (port: number, cookie: string) =>
  JSON.parse((await get(port, '/api/session', cookie)).body).paired;

const waitFor = async (check: () => boolean, timeoutMs = 3000) => {
  const start = Date.now();
  while (!check()) {
    if (Date.now() - start > timeoutMs) throw new Error('Timed out');
    await new Promise((resolve) => {
      setTimeout(resolve, 20);
    });
  }
};

/** Starts the remote view on a free port, with M3's pairing screen open. */
const startPairing = async () => {
  const remoteView = await import('../remote-view');
  const events: RemoteViewEvent[] = [];
  remoteView.setRemoteViewEvents((event) => events.push(event));
  const port = await freePort();
  await remoteView.startRemoteView(port);
  const state = remoteView.openRemoteViewPairing();
  if (!state.open) throw new Error('Pairing did not open');
  return { events, port, remoteView, state };
};

// The tests talk to the real local server: let MSW pass those requests on.
beforeEach(() => {
  getHttpServer()?.use(
    http.all(/^http:\/\/127\.0\.0\.1:/, () => passthrough()),
  );
});

afterEach(async () => {
  const { setRemoteViewEvents, stopRemoteView } =
    await import('../remote-view');
  stopRemoteView();
  setRemoteViewEvents(undefined);
  const devices = await import('../remote-view-devices');
  devices.__testables.reset();
  const pairing = await import('../remote-view-pairing');
  pairing.__testables.reset();
});

describe('remote view', () => {
  it('refuses ports outside the unprivileged range', async () => {
    const { isValidRemoteViewPort, startRemoteView } =
      await import('../remote-view');
    expect(isValidRemoteViewPort(80)).toBe(false);
    expect(isValidRemoteViewPort(8787)).toBe(true);
    expect(isValidRemoteViewPort('8787')).toBe(false);
    expect(isValidRemoteViewPort(70_000)).toBe(false);
    expect(await startRemoteView(80)).toEqual({
      error: 'invalid-port',
      running: false,
      urls: [],
    });
  });

  it('serves the page and its assets to any device', async () => {
    const { setRemoteViewText, startRemoteView } =
      await import('../remote-view');
    const port = await freePort();
    setRemoteViewText({
      lang: 'fr',
      meetingStartsIn: 'La réunion commence dans',
    });

    const status = await startRemoteView(port);
    expect(status.running).toBe(true);

    const page = await get(port, '/');
    expect(page.response.status).toBe(200);
    expect(page.response.headers.get('content-type')).toContain('text/html');
    expect(page.response.headers.get('content-security-policy')).toContain(
      "script-src 'self'",
    );
    expect(page.body).toContain('lang="fr"');
    expect(page.body).toContain('La réunion commence dans');
    expect(page.body).toContain('/app.js');
    expect(page.body).toContain('id="awake"');
    // The pairing screen, and the display hidden until paired.
    expect(page.body).toContain('id="pairCode"');
    expect(page.body).toMatch(/<main id="display" class="display" hidden>/);

    expect((await get(port, '/app.js')).response.status).toBe(200);
    const css = await get(port, '/app.css');
    expect(css.response.status).toBe(200);
    // Heights in what's shown (dvh), where the browser has it.
    const [units, ...rules] = css.body.split('\n');
    expect(units).toBe(
      ':root { --vw: 1vw; --vh: 1vh; --vmin: 1vmin; } @supports (height: 1dvh) { :root { --vh: 1dvh; --vmin: 1dvmin; } }',
    );
    const measured = rules.join('\n');
    expect(measured).toContain('calc(var(--vh) * ');
    expect(measured).not.toMatch(/\d(?:vh|vw|vmin)\b/);
    expect((await get(port, '/nope')).response.status).toBe(404);
    // Only the page's own files: no built-in object member answers (CodeQL
    // js/unvalidated-dynamic-method-call).
    for (const path of ['/constructor', '/__proto__', '/toString']) {
      expect((await get(port, path)).response.status).toBe(404);
    }

    // The silent clip the page plays when Wake Lock isn't available.
    const clip = await fetch(`http://127.0.0.1:${port}/awake.mp4`);
    expect(clip.status).toBe(200);
    expect(clip.headers.get('content-type')).toBe('video/mp4');
    const clipBytes = new Uint8Array(await clip.arrayBuffer());
    // A real MP4 starts with a 4-byte box size, then "ftyp".
    expect(new TextDecoder().decode(clipBytes.slice(4, 8))).toBe('ftyp');
  });

  it('tells a page kept open when M3 serves another', async () => {
    const { setRemoteViewText, startRemoteView } =
      await import('../remote-view');
    const port = await freePort();
    await startRemoteView(port);
    setRemoteViewText({ lang: 'en' });
    const buildOf = async () => {
      const page = (await get(port, '/')).body;
      const session = JSON.parse((await get(port, '/api/session')).body) as {
        build: string;
      };
      expect(page).toContain(`data-build="${session.build}"`);
      return session.build;
    };
    const english = await buildOf();
    // Another language: another page, which a page left open reloads to.
    setRemoteViewText({ lang: 'fr' });
    expect(await buildOf()).not.toBe(english);
    setRemoteViewText({ lang: 'en' });
    expect(await buildOf()).toBe(english);
  });

  it("gives a device that isn't paired nothing of the meeting", async () => {
    const { startRemoteView, updateRemoteView } =
      await import('../remote-view');
    const port = await freePort();
    await startRemoteView(port);
    updateRemoteView({ handAlertNames: ['Sophie R.'], running: true });

    const events = await get(port, '/events');
    expect(events.response.status).toBe(401);
    expect(events.body).not.toContain('Sophie');

    const session = await get(port, '/api/session');
    expect(JSON.parse(session.body)).toEqual({
      build: expect.stringMatching(/^[\da-f]{16}$/),
      paired: false,
      pairing: false,
    });
    // No code works while M3 doesn't show one.
    expect(await pair(port, { code: '000000' })).toMatchObject({
      body: { error: 'closed' },
      status: 403,
    });
  });

  it('pairs a device with the code M3 shows, then streams to it', async () => {
    const { events, port, remoteView, state } = await startPairing();
    remoteView.updateRemoteView({
      mode: 'countdown',
      paused: false,
      running: true,
      time: '04:59',
    });

    const session = JSON.parse((await get(port, '/api/session')).body);
    expect(session).toMatchObject({ paired: false, pairing: true });

    const paired = await pair(port, { code: state.code, device: 'iPad' });
    expect(paired.status).toBe(200);
    expect(paired.cookie).toMatch(/^m3_remote_view_[\da-f]{12}=[\w-]{20,}$/);

    expect(
      JSON.parse((await get(port, '/api/session', paired.cookie)).body),
    ).toMatchObject({ paired: true });
    // A page connecting later still gets the latest state straight away.
    expect(await readFirstEvent(port, paired.cookie)).toMatchObject({
      running: true,
      time: '04:59',
    });

    const pairedEvent = events.find((event) => event.type === 'paired');
    expect(pairedEvent).toMatchObject({ device: { name: 'iPad' } });
    expect(remoteView.getRemoteViewDevices()).toHaveLength(1);
  });

  // A comment (what it was) never reaches the page: it couldn't tell a live
  // stream from one that died without a word.
  it("tells each open stream it's alive with an event the page sees", async () => {
    const { port, remoteView, state } = await startPairing();
    const { cookie } = await pair(port, { code: state.code });
    const controller = new AbortController();
    try {
      const response = await fetch(`http://127.0.0.1:${port}/events`, {
        headers: { Cookie: cookie },
        signal: controller.signal,
      });
      const reader = response.body?.getReader();
      if (!reader) throw new Error('No body');
      await waitFor(() => remoteView.__testables.getClientCount() === 1);
      remoteView.__testables.pingClients();
      let buffer = '';
      const decoder = new TextDecoder();
      while (!buffer.includes('event: ping')) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
      }
      expect(buffer).toContain('event: ping\ndata: {}\n\n');
    } finally {
      controller.abort();
    }
  });

  it('counts wrong codes, and takes the QR key only once', async () => {
    const { port, state } = await startPairing();
    const wrongCode = state.code === '111111' ? '222222' : '111111';

    expect(await pair(port, { code: wrongCode })).toMatchObject({
      body: { error: 'wrong', triesLeft: 4 },
      status: 401,
    });

    expect((await pair(port, { key: state.key })).status).toBe(200);
    // Whoever photographed the QR code is too late.
    expect((await pair(port, { key: state.key })).status).toBe(401);
  });

  // A computer shared by congregations, one Windows account each: every
  // account's M3 pairs the same device, and none forgets it (#11287).
  it("keeps a device paired with every account's M3 on the computer", async () => {
    const browser = cookieJar();
    const first = await startPairing();
    browser.keep((await pair(first.port, { code: first.state.code })).cookie);
    userData.path = 'other-account';
    vi.resetModules();
    try {
      const second = await startPairing();
      browser.keep(
        (await pair(second.port, { code: second.state.code })).cookie,
      );

      expect(await isPaired(first.port, browser.header())).toBe(true);
      expect(await isPaired(second.port, browser.header())).toBe(true);
    } finally {
      first.remoteView.stopRemoteView();
      userData.path = 'user-data';
    }
  });

  it('still knows a device paired when all M3s shared one cookie name', async () => {
    const { port, state } = await startPairing();
    const { cookie } = await pair(port, { code: state.code });
    const token = cookie.split('=')[1];

    expect(await isPaired(port, `m3_remote_view=${token}`)).toBe(true);
    // Another M3's cookie comes first: this M3's token still counts.
    expect(
      await isPaired(
        port,
        `m3_remote_view_0123456789ab=other-token; m3_remote_view=${token}`,
      ),
    ).toBe(true);
    expect(await isPaired(port, 'm3_remote_view=other-token')).toBe(false);
  });

  it('cuts off a forgotten device at once', async () => {
    const { port, remoteView, state } = await startPairing();
    const { cookie } = await pair(port, { code: state.code });
    const [device] = remoteView.getRemoteViewDevices();
    if (!device) throw new Error('Not paired');

    const controller = new AbortController();
    const stream = await fetch(`http://127.0.0.1:${port}/events`, {
      headers: { Cookie: cookie },
      signal: controller.signal,
    });
    expect(stream.status).toBe(200);
    await waitFor(() => remoteView.__testables.getClientCount() === 1);

    expect(await remoteView.forgetRemoteViewDeviceById(device.id)).toBe(true);
    expect(remoteView.__testables.getClientCount()).toBe(0);
    expect(
      JSON.parse((await get(port, '/api/session', cookie)).body),
    ).toMatchObject({ paired: false });
    expect((await get(port, '/events', cookie)).response.status).toBe(401);
    controller.abort();
  });

  it('turns away requests through a domain name, and pairing from another site', async () => {
    const { port } = await startPairing();
    // DNS rebinding: a page on some domain that resolves to this computer.
    expect(
      await rawRequest(port, '/api/session', { Host: 'evil.example' }),
    ).toBe(421);
    expect(
      await rawRequest(
        port,
        '/api/pair',
        {
          'Content-Type': 'application/json',
          Host: `127.0.0.1:${port}`,
          Origin: 'http://evil.example',
        },
        'POST',
      ),
    ).toBe(403);
  });

  it('serves the shown picture or video to paired devices only, at a one-time address', async () => {
    const { port, remoteView, state } = await startPairing();
    const { cookie } = await pair(port, { code: state.code });
    const dir = await mkdtemp(join(tmpdir(), 'm3-remote-view-'));
    const clip = join(dir, 'clip.mp4');
    const picture = join(dir, 'picture.png');
    const clipBytes = Uint8Array.from({ length: 100 }, (_, i) => i);
    await writeFile(clip, clipBytes);
    await writeFile(picture, new Uint8Array([0x89, 0x50, 0x4e, 0x47]));
    const showing = (source: string, kind = 'video') =>
      remoteView.updateRemoteView({
        media: {
          duration: 10,
          kind,
          paused: false,
          position: 0,
          rate: 1,
          source,
        },
      });

    try {
      showing(pathToFileURL(clip).href);
      const data = await readFirstEvent(port, cookie);
      const source = (data?.media as Record<string, unknown>)?.source;
      expect(source).toMatch(/^\/media\/[\w-]{32}$/);
      // No path from this computer reaches a device.
      expect(JSON.stringify(data)).not.toContain('file:');
      expect(JSON.stringify(data)).not.toContain('m3-remote-view-');
      const address = String(source);

      // A device that isn't paired gets nothing.
      expect((await get(port, address)).response.status).toBe(401);

      const whole = await fetch(`http://127.0.0.1:${port}${address}`, {
        headers: { Cookie: cookie },
      });
      expect(whole.status).toBe(200);
      expect(whole.headers.get('content-type')).toBe('video/mp4');
      expect(whole.headers.get('accept-ranges')).toBe('bytes');
      expect(new Uint8Array(await whole.arrayBuffer())).toEqual(clipBytes);

      // Byte ranges, for seeking (and Safari, which plays nothing without).
      const part = await fetch(`http://127.0.0.1:${port}${address}`, {
        headers: { Cookie: cookie, Range: 'bytes=10-19' },
      });
      expect(part.status).toBe(206);
      expect(part.headers.get('content-range')).toBe('bytes 10-19/100');
      expect(new Uint8Array(await part.arrayBuffer())).toEqual(
        clipBytes.slice(10, 20),
      );
      const tail = await fetch(`http://127.0.0.1:${port}${address}`, {
        headers: { Cookie: cookie, Range: 'bytes=-5' },
      });
      expect(tail.status).toBe(206);
      expect(new Uint8Array(await tail.arrayBuffer())).toEqual(
        clipBytes.slice(95),
      );
      for (const range of [
        'bytes=200-',
        'bytes=-0',
        'bytes=5-1',
        'lines=1-2',
      ]) {
        const refused = await fetch(`http://127.0.0.1:${port}${address}`, {
          headers: { Cookie: cookie, Range: range },
        });
        expect(refused.status).toBe(416);
        expect(refused.headers.get('content-range')).toBe('bytes */100');
      }

      // Nothing else is served: no other address, no path.
      for (const path of [
        `/media/${'a'.repeat(32)}`,
        '/media/clip.mp4',
        '/media/..%2Fclip.mp4',
        '/media/',
      ]) {
        expect((await get(port, path, cookie)).response.status).toBe(404);
      }

      // Another file gets another address; the last one stops working.
      showing(pathToFileURL(picture).href, 'image');
      const next = await readFirstEvent(port, cookie);
      const pictureAddress = String(
        (next?.media as Record<string, unknown>)?.source,
      );
      expect(pictureAddress).not.toBe(address);
      expect((await get(port, address, cookie)).response.status).toBe(404);
      const shown = await fetch(`http://127.0.0.1:${port}${pictureAddress}`, {
        headers: { Cookie: cookie },
      });
      expect(shown.headers.get('content-type')).toBe('image/png');

      // Once nothing is shown, nothing is served.
      remoteView.updateRemoteView({ media: null });
      expect((await get(port, pictureAddress, cookie)).response.status).toBe(
        404,
      );
    } finally {
      await rm(dir, { force: true, recursive: true });
    }
  });

  it("gives a paired page this computer's clock, to follow M3's time", async () => {
    const { port, remoteView, state } = await startPairing();
    expect((await get(port, '/api/clock')).response.status).toBe(401);

    const { cookie } = await pair(port, { code: state.code });
    const before = Date.now();
    const clock = await get(port, '/api/clock', cookie);
    expect(clock.response.status).toBe(200);
    expect(clock.response.headers.get('cache-control')).toBe('no-store');
    const { now } = JSON.parse(clock.body) as { now: number };
    expect(now).toBeGreaterThanOrEqual(before);
    expect(now).toBeLessThanOrEqual(Date.now());

    // A video's position goes out with when it was the media window's,
    // which the page carries it on from.
    remoteView.updateRemoteView({
      media: {
        duration: 60,
        kind: 'video',
        paused: false,
        position: 10,
        positionAt: before - 3000,
        rate: 2,
      },
    });
    expect((await readFirstEvent(port, cookie))?.media).toMatchObject({
      position: 10,
      positionAt: before - 3000,
    });
  });

  it("doesn't serve what isn't a picture or video file", async () => {
    const { port, remoteView, state } = await startPairing();
    const { cookie } = await pair(port, { code: state.code });
    for (const source of [
      // An SVG opened on its own could run script.
      pathToFileURL(join(tmpdir(), 'drawing.svg')).href,
      pathToFileURL(join(tmpdir(), 'notes.txt')).href,
      'https://example.com/clip.mp4',
      'data:image/png;base64,AAAA',
      42,
    ]) {
      remoteView.updateRemoteView({
        media: {
          duration: 0,
          kind: 'image',
          paused: true,
          position: 0,
          rate: 1,
          source,
        },
      });
      const data = await readFirstEvent(port, cookie);
      expect(data?.media).toMatchObject({ kind: 'image' });
      expect((data?.media as Record<string, unknown>).source).toBeUndefined();
    }
  });

  it("answers 404 for a shown file that's gone", async () => {
    const { port, remoteView, state } = await startPairing();
    const { cookie } = await pair(port, { code: state.code });
    remoteView.updateRemoteView({
      media: {
        duration: 0,
        kind: 'image',
        paused: true,
        position: 0,
        rate: 1,
        source: pathToFileURL(join(tmpdir(), 'm3-gone', 'picture.jpg')).href,
      },
    });
    const data = await readFirstEvent(port, cookie);
    const address = String((data?.media as Record<string, unknown>)?.source);
    expect(address).toMatch(/^\/media\//);
    expect((await get(port, address, cookie)).response.status).toBe(404);
  });

  it('names a new device from its browser', async () => {
    const { describeDevice } = await import('../remote-view');
    const ipadSafari =
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15';
    // iPads say they're Macs: the page tells which.
    expect(describeDevice(ipadSafari, 'iPad')).toBe('iPad · Safari');
    expect(describeDevice(ipadSafari, 'Toaster')).toBe('Mac · Safari');
    expect(
      describeDevice(
        'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36',
        '',
      ),
    ).toBe('Android phone · Chrome');
    expect(describeDevice('', undefined)).toBe('Device');
  });

  it('keeps hidden elements hidden, the hand alert included', async () => {
    const { startRemoteView } = await import('../remote-view');
    const port = await freePort();
    await startRemoteView(port);

    const page = await get(port, '/');
    expect(page.body).toMatch(/<div id="hand" class="hand" hidden>/);
    expect(page.body).toMatch(/<aside id="hands" class="hands" hidden>/);
    // .hand and .hands set display: flex, which beats the browser's own [hidden] rule.
    const css = (await get(port, '/app.css')).body;
    expect(css).toMatch(/\.hand \{[^}]*display: flex/);
    expect(css).toMatch(/\.hands \{[^}]*display: flex/);
    expect(css).toMatch(/\[hidden\] \{ display: none !important; \}/);
  });

  it('serves the focus layout: a progress ring, and the raised hands beside it', async () => {
    const { startRemoteView } = await import('../remote-view');
    const port = await freePort();
    await startRemoteView(port);

    const page = (await get(port, '/')).body;
    expect(page).toContain('id="ringProgress"');
    expect(page).toContain('id="handBanner"');
    expect(page).toContain('id="handList"');

    const css = (await get(port, '/app.css')).body;
    expect(css).toMatch(/\.display\.focus\.has-hands \{ padding-right:/);
    expect(css).toMatch(/\.hand-banner\.flash \{ animation:/);
  });

  // The clock before the meeting (with seconds, and AM/PM) is twice as long
  // as a countdown, and ran off both sides of the screen at a countdown's
  // size.
  it('sizes the time to its length, so the clock fits the width', async () => {
    const { startRemoteView } = await import('../remote-view');
    const port = await freePort();
    await startRemoteView(port);

    const css = (await get(port, '/app.css')).body;
    expect(css).toContain(
      '.time { font-size: max(1rem, min(calc(var(--vw) * 26), calc(var(--vh) * 40), calc(calc(var(--vw) * 94) / (var(--chars, 5) * .62))));',
    );
    const js = (await get(port, '/app.js')).body;
    expect(js).toContain("el.time.style.setProperty('--chars'");
  });

  it("stays black whatever the timer window's colors", async () => {
    const { startRemoteView } = await import('../remote-view');
    const port = await freePort();
    await startRemoteView(port);

    const css = (await get(port, '/app.css')).body;
    expect(css).toMatch(/body \{ background: #000; color: #fff;/);
    const js = (await get(port, '/app.js')).body;
    expect(js).not.toMatch(
      /timer(Overtime)?(Background|Text)Color|timerOvertimeIndicator/,
    );
    expect(js).not.toContain('style.backgroundColor');
  });

  it('reports a port already in use', async () => {
    const { startRemoteView } = await import('../remote-view');
    const port = await freePort();
    const blocker = createServer();
    await new Promise<void>((resolve) => {
      blocker.listen(port, resolve);
    });
    try {
      expect(await startRemoteView(port)).toEqual({
        error: 'port-in-use',
        running: false,
        urls: [],
      });
    } finally {
      await new Promise<void>((resolve) => {
        blocker.close(() => resolve());
      });
    }
  });

  it('stops serving, stops pairing and forgets the last state', async () => {
    const { port, remoteView } = await startPairing();
    remoteView.stopRemoteView();
    expect(remoteView.__testables.getPairingState()).toEqual({ open: false });
    await expect(fetch(`http://127.0.0.1:${port}/`)).rejects.toThrow();
  });
});
