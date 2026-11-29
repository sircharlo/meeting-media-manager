import type {
  RemoteViewData,
  RemoteViewDevice,
  RemoteViewEvent,
  RemoteViewStatus,
} from 'src/types';

import {
  createServer,
  type IncomingMessage,
  type Server,
  type ServerResponse,
} from 'node:http';
import { networkInterfaces } from 'node:os';
import {
  addRemoteViewDevice,
  findRemoteViewDevice,
  forgetRemoteViewDevice,
  listRemoteViewDevices,
  loadRemoteViewDevices,
  renameRemoteViewDevice,
} from 'src-electron/main/remote-view-devices';
import {
  serveMediaFile,
  shareMediaFile,
  stopSharingMedia,
} from 'src-electron/main/remote-view-media';
import {
  AWAKE_VIDEO,
  PAGE_CSS,
  PAGE_HTML,
  PAGE_JS,
} from 'src-electron/main/remote-view-page';
import {
  closePairing,
  getPairingState,
  isPairingOpen,
  openPairing,
  setPairingListeners,
  tryPairing,
} from 'src-electron/main/remote-view-pairing';
import { captureElectronError } from 'src-electron/main/utils';
import { log } from 'src/shared/vanilla';

// The remote view: a small read-only web page, served on the local network,
// that shows the meeting timer, the countdown to the meeting and Zoom's
// raised hands in real time. Meant for a tablet or phone at the lectern; all
// the controls stay in M3.
//
// Only paired devices get the meeting's data (see remote-view-pairing.ts):
// any other device gets the page, which asks for the code M3 shows, and
// nothing else. A paired device keeps a token in a cookie.
//
// The renderer pushes every update here (updateRemoteView); paired pages hold
// a server-sent events stream open and redraw on each one. They compute the
// clock and the countdown themselves, so an idle view costs no traffic.

const MIN_PORT = 1024;
const MAX_PORT = 65_535;
const KEEPALIVE_MS = 20_000;
const MAX_BODY_BYTES = 2048;
const COOKIE_NAME = 'm3_remote_view';
// Browsers cap cookie lifetimes at 400 days; M3 forgets a device unseen for
// 90 days anyway.
const COOKIE_MAX_AGE_S = 400 * 24 * 60 * 60;
const DEVICES_NOTIFY_DELAY_MS = 300;

let server: null | Server = null;
let serverPort = 0;
let latestData: null | RemoteViewData = null;
let latestDataAt = 0;

// The latest data for a page connecting now: a playing video's position is
// only sent now and then (the page carries it on), so it's carried on to now.
const carriedOn = (data: RemoteViewData): RemoteViewData => {
  const media = data.media;
  if (!media || media.paused || media.kind === 'image') return data;
  const position =
    media.position + ((Date.now() - latestDataAt) / 1000) * (media.rate || 1);
  return {
    ...data,
    media: {
      ...media,
      position: media.duration ? Math.min(position, media.duration) : position,
    },
  };
};
/** The open event streams, by the device they belong to. */
const clients = new Map<ServerResponse, string>();
let keepaliveTimer: ReturnType<typeof setInterval> | undefined;
let devicesNotifyTimer: ReturnType<typeof setTimeout> | undefined;
let emit: ((event: RemoteViewEvent) => void) | undefined;

export const isValidRemoteViewPort = (port: unknown): port is number =>
  typeof port === 'number' &&
  Number.isInteger(port) &&
  port >= MIN_PORT &&
  port <= MAX_PORT;

// Adapters other devices can't reach the page through: WSL, Hyper-V, virtual
// machines, VPNs, Docker. Their addresses go last.
const VIRTUAL_ADAPTER =
  /vethernet|wsl|hyper-v|virtualbox|vmware|vmnet|docker|tailscale|zerotier|wireguard|vpn|tap-|tun|utun|bridge|loopback/i;

const addressRank = (name: string, address: string) => {
  let rank = 0;
  if (VIRTUAL_ADAPTER.test(name)) rank += 10;
  // Link-local: the adapter got no address from the network.
  if (address.startsWith('169.254.')) rank += 20;
  return rank;
};

/** The addresses the page can be opened at from other devices, best first. */
export const getRemoteViewUrls = (port: number): string[] => {
  const found: { rank: number; url: string }[] = [];
  for (const [name, addresses] of Object.entries(networkInterfaces())) {
    for (const address of addresses ?? []) {
      if (address.internal || address.family !== 'IPv4') continue;
      found.push({
        rank: addressRank(name, address.address),
        url: `http://${address.address}:${port}/`,
      });
    }
  }
  return found.toSorted((a, b) => a.rank - b.rank).map((entry) => entry.url);
};

const connectedDeviceIds = () => new Set(clients.values());

export const getRemoteViewDevices = (): RemoteViewDevice[] =>
  listRemoteViewDevices(connectedDeviceIds());

const notifyDevices = () => {
  clearTimeout(devicesNotifyTimer);
  devicesNotifyTimer = setTimeout(() => {
    emit?.({ devices: getRemoteViewDevices(), type: 'devices' });
  }, DEVICES_NOTIFY_DELAY_MS);
};

/** Where M3 sends what the remote view does (paired devices, codes...). */
export const setRemoteViewEvents = (
  listener: ((event: RemoteViewEvent) => void) | undefined,
) => {
  emit = listener;
  setPairingListeners({
    onChange: (state) => {
      emit?.({ state, type: 'pairing' });
    },
    onGuessing: (alert) => {
      log('[remoteView] Many wrong codes', 'remoteView', 'warn', alert);
      emit?.({ ...alert, type: 'guessing' });
    },
  });
};

const sendJsonEvent = (client: ServerResponse, data: RemoteViewData) => {
  client.write(`data: ${JSON.stringify(data)}\n\n`);
};

const escapeAttribute = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

let pageText: Record<string, string> = {};

const htmlWithText = (text: Record<string, string>) =>
  PAGE_HTML.replace(
    '<html lang="en">',
    `<html lang="${escapeAttribute(text.lang ?? 'en')}" data-text="${escapeAttribute(JSON.stringify(text))}">`,
  );

/** The page's few words, in M3's language (sent by the renderer). */
export const setRemoteViewText = (text: unknown) => {
  if (!text || typeof text !== 'object') return;
  const safe: Record<string, string> = {};
  for (const [key, value] of Object.entries(text)) {
    if (typeof value === 'string' && value.length <= 300) safe[key] = value;
  }
  pageText = safe;
};

// The media's file URL, from the renderer, is swapped for the one-time
// address the file is served at (or dropped, if it can't be): no path from
// this computer reaches a device.
const withServedMedia = (data: RemoteViewData): RemoteViewData => {
  if (!data.media) {
    stopSharingMedia();
    return data;
  }
  const source = shareMediaFile(data.media.source) ?? undefined;
  if (!source) stopSharingMedia();
  return { ...data, media: { ...data.media, source } };
};

export const updateRemoteView = (data: unknown) => {
  if (!data || typeof data !== 'object') return;
  latestData = withServedMedia(data as RemoteViewData);
  latestDataAt = Date.now();
  for (const client of clients.keys()) {
    try {
      sendJsonEvent(client, latestData);
    } catch {
      clients.delete(client);
    }
  }
};

const closeClients = (deviceId?: string) => {
  for (const [client, id] of clients) {
    if (deviceId && id !== deviceId) continue;
    try {
      client.end();
    } catch {
      // The client is already gone.
    }
    clients.delete(client);
  }
};

export const openRemoteViewPairing = () => {
  const state = openPairing();
  return {
    ...state,
    urls: serverPort ? getRemoteViewUrls(serverPort) : [],
  };
};

export const closeRemoteViewPairing = () => {
  closePairing();
};

export const renameRemoteViewDeviceById = async (
  id: unknown,
  name: unknown,
) => {
  if (typeof id !== 'string' || typeof name !== 'string') return false;
  const renamed = await renameRemoteViewDevice(id, name);
  if (renamed) notifyDevices();
  return renamed;
};

export const forgetRemoteViewDeviceById = async (id: unknown) => {
  if (typeof id !== 'string') return false;
  const forgotten = await forgetRemoteViewDevice(id);
  // Its open streams stop now: the page then finds it isn't paired anymore.
  closeClients(id);
  if (forgotten) notifyDevices();
  return forgotten;
};

// Only requests addressed to an IP address (or localhost): a web page that
// gets a tablet's browser to fetch this server through a domain name of its
// own (DNS rebinding) is turned away.
const isAllowedHost = (host: string | undefined) => {
  if (!host) return false;
  const hostname = host.replace(/:\d+$/, '');
  if (hostname === 'localhost') return true;
  const parts = hostname.split('.');
  return (
    parts.length === 4 &&
    parts.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 255)
  );
};

const readCookie = (req: IncomingMessage, name: string) => {
  for (const part of (req.headers.cookie ?? '').split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return rest.join('=');
  }
  return undefined;
};

const pairedDeviceOf = (req: IncomingMessage) =>
  findRemoteViewDevice(readCookie(req, COOKIE_NAME));

const BROWSERS: [RegExp, string][] = [
  [/Edg(A|iOS)?\//, 'Edge'],
  [/Firefox\/|FxiOS\//, 'Firefox'],
  [/OPR\/|Opera/, 'Opera'],
  [/SamsungBrowser\//, 'Samsung Internet'],
  [/Chrome\/|CriOS\//, 'Chrome'],
  [/Safari\//, 'Safari'],
];
const PLATFORMS: [RegExp, string][] = [
  [/iPad/, 'iPad'],
  [/iPhone/, 'iPhone'],
  [/Android.*Mobile/, 'Android phone'],
  [/Android/, 'Android tablet'],
  [/CrOS/, 'Chromebook'],
  [/Windows/, 'Windows'],
  [/Macintosh/, 'Mac'],
  [/Linux/, 'Linux'],
];
const DEVICE_HINTS = new Set([
  'Android phone',
  'Android tablet',
  'iPad',
  'iPhone',
]);

/** A name for a new device, like "iPad · Safari". Renamed in M3 if wanted. */
export const describeDevice = (userAgent: string, hint: unknown) => {
  const platform =
    typeof hint === 'string' && DEVICE_HINTS.has(hint)
      ? hint
      : PLATFORMS.find(([pattern]) => pattern.test(userAgent))?.[1];
  const browser = BROWSERS.find(([pattern]) => pattern.test(userAgent))?.[1];
  return [platform, browser].filter(Boolean).join(' · ') || 'Device';
};

const readBody = (req: IncomingMessage) =>
  new Promise<null | string>((resolve) => {
    let size = 0;
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        resolve(null);
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', () => resolve(null));
  });

const parseJson = (body: null | string): null | Record<string, unknown> => {
  if (!body) return null;
  try {
    const value: unknown = JSON.parse(body);
    return value && typeof value === 'object'
      ? (value as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
};

const BASE_HEADERS = {
  'Cache-Control': 'no-store',
  'Content-Security-Policy':
    "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self'; media-src 'self'; form-action 'none'; frame-ancestors 'none'",
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
};

const sendJson = (
  res: ServerResponse,
  status: number,
  body: unknown,
  extraHeaders: Record<string, string> = {},
) => {
  res
    .writeHead(status, {
      ...BASE_HEADERS,
      ...extraHeaders,
      'Content-Type': 'application/json; charset=utf-8',
    })
    .end(JSON.stringify(body));
};

const handlePair = async (req: IncomingMessage, res: ServerResponse) => {
  // Same-origin only: the page itself, never another site in the browser.
  const origin = req.headers.origin;
  if (origin && origin !== `http://${req.headers.host ?? ''}`) {
    sendJson(res, 403, { error: 'origin' });
    return;
  }
  const body = parseJson(await readBody(req));
  const address = req.socket.remoteAddress ?? 'unknown';
  const result = tryPairing(address, body);
  if ('error' in result) {
    const status = { closed: 403, locked: 429, wrong: 401 }[result.error];
    sendJson(res, status, result);
    return;
  }
  const userAgent = req.headers['user-agent'] ?? '';
  const name = describeDevice(userAgent, body?.device);
  const { id, token } = await addRemoteViewDevice(name, userAgent);
  log('[remoteView] Device paired', 'remoteView', 'log', { name });
  const device = getRemoteViewDevices().find((d) => d.id === id);
  if (device) emit?.({ device, type: 'paired' });
  notifyDevices();
  sendJson(
    res,
    200,
    { paired: true },
    {
      'Set-Cookie': `${COOKIE_NAME}=${token}; Path=/; Max-Age=${COOKIE_MAX_AGE_S}; HttpOnly; SameSite=Strict`,
    },
  );
};

// The media a paired device plays itself, at the one-time address the
// page got (see remote-view-media.ts).
const handleMedia = async (
  req: IncomingMessage,
  res: ServerResponse,
  token: string,
) => {
  if (!pairedDeviceOf(req)) {
    sendJson(res, 401, { error: 'not-paired' });
    return;
  }
  const served = await serveMediaFile(token, req.headers.range, res, {
    ...BASE_HEADERS,
  });
  if (!served) res.writeHead(404, BASE_HEADERS).end();
};

const handleEvents = (req: IncomingMessage, res: ServerResponse) => {
  const deviceId = pairedDeviceOf(req);
  if (!deviceId) {
    sendJson(res, 401, { error: 'not-paired' });
    return;
  }
  res.writeHead(200, {
    ...BASE_HEADERS,
    Connection: 'keep-alive',
    'Content-Type': 'text/event-stream',
  });
  res.write(': connected\n\n');
  clients.set(res, deviceId);
  notifyDevices();
  if (latestData) sendJsonEvent(res, carriedOn(latestData));
  res.on('close', () => {
    clients.delete(res);
    notifyDevices();
  });
};

// The page's own files, by path. A switch rather than a lookup table: the
// path comes from the request, and nothing it names gets called.
const staticFile = (
  path: string,
): null | { body: Buffer | string; type: string } => {
  switch (path) {
    case '/':
    case '/index.html':
      return { body: htmlWithText(pageText), type: 'text/html; charset=utf-8' };
    case '/app.css':
      return { body: PAGE_CSS, type: 'text/css; charset=utf-8' };
    case '/app.js':
      return { body: PAGE_JS, type: 'text/javascript; charset=utf-8' };
    case '/awake.mp4':
      return { body: AWAKE_VIDEO, type: 'video/mp4' };
    default:
      return null;
  }
};

const handleRequest = async (
  req: IncomingMessage,
  res: ServerResponse,
): Promise<void> => {
  const method = req.method ?? 'GET';
  const path = (req.url ?? '/').split('?')[0] ?? '/';
  if (!isAllowedHost(req.headers.host)) {
    res.writeHead(421, BASE_HEADERS).end();
    return;
  }
  if (path === '/api/pair') {
    if (method === 'POST') await handlePair(req, res);
    else res.writeHead(405, BASE_HEADERS).end();
    return;
  }
  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405, BASE_HEADERS).end();
    return;
  }
  const file = staticFile(path);
  if (file) {
    const { body, type } = file;
    res
      .writeHead(200, {
        ...BASE_HEADERS,
        'Content-Length': Buffer.byteLength(body),
        'Content-Type': type,
      })
      .end(body);
    return;
  }
  if (path === '/api/session') {
    sendJson(res, 200, {
      paired: !!pairedDeviceOf(req),
      pairing: isPairingOpen(),
    });
    return;
  }
  if (path === '/events') {
    handleEvents(req, res);
    return;
  }
  if (path.startsWith('/media/')) {
    await handleMedia(req, res, path.slice('/media/'.length));
    return;
  }
  res.writeHead(404, BASE_HEADERS).end();
};

export const startRemoteView = async (
  port: unknown,
): Promise<RemoteViewStatus> => {
  if (!isValidRemoteViewPort(port)) {
    return { error: 'invalid-port', running: false, urls: [] };
  }
  if (server && serverPort === port) {
    return { running: true, urls: getRemoteViewUrls(port) };
  }
  stopRemoteView();
  await loadRemoteViewDevices();

  return new Promise((resolve) => {
    const httpServer = createServer((req, res) => {
      handleRequest(req, res).catch((error: unknown) => {
        captureElectronError(error, {
          contexts: { fn: { name: 'remoteViewRequest' } },
        });
        if (!res.headersSent) res.writeHead(500);
        res.end();
      });
    });
    httpServer.once('error', (error: NodeJS.ErrnoException) => {
      log('[remoteView] Could not start', 'remoteView', 'error', error);
      if (server === httpServer) server = null;
      resolve({
        error: error.code === 'EADDRINUSE' ? 'port-in-use' : 'start-failed',
        running: false,
        urls: [],
      });
    });
    httpServer.listen(port, () => {
      server = httpServer;
      serverPort = port;
      keepaliveTimer = setInterval(() => {
        for (const client of clients.keys()) {
          try {
            client.write(': keepalive\n\n');
          } catch {
            clients.delete(client);
          }
        }
      }, KEEPALIVE_MS);
      log('[remoteView] Listening', 'remoteView', 'log', { port });
      resolve({ running: true, urls: getRemoteViewUrls(port) });
    });
  });
};

export const stopRemoteView = () => {
  if (keepaliveTimer) clearInterval(keepaliveTimer);
  keepaliveTimer = undefined;
  clearTimeout(devicesNotifyTimer);
  closeClients();
  closePairing();
  if (server) {
    server.close();
    log('[remoteView] Stopped', 'remoteView', 'log');
  }
  server = null;
  serverPort = 0;
  latestData = null;
  stopSharingMedia();
};

export const __testables = {
  getClientCount: () => clients.size,
  getPairingState,
  getServerPort: () => serverPort,
  isAllowedHost,
};
