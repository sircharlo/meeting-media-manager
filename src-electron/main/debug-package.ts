import type {
  DebugPackageCategory,
  DebugPackagePart,
  DebugPackagePreview,
  DebugPackageRendererData,
  DebugPackageSendRequest,
  DebugPackageSendResult,
} from 'src/types';

import { captureEvent, type Event, getClient } from '@sentry/electron/main';
import { version } from 'app/package.json';
import { app, BrowserWindow, screen } from 'electron';
import { randomUUID } from 'node:crypto';
import { readdir, readFile, statfs } from 'node:fs/promises';
import { arch, cpus, freemem, totalmem, type, uptime } from 'node:os';
import { SENTRY_DSN, SENTRY_ENVIRONMENT } from 'src-electron/constants';
import { getKeyPressPermission } from 'src-electron/main/key-press-permission';
import { getSentryTags } from 'src-electron/main/sentry-tags';
import {
  getMachineValues,
  readSessionLogs,
} from 'src-electron/main/session-log';
import {
  anonymizeDeep,
  anonymizeText,
  compileKnownValues,
} from 'src/shared/anonymize';
import { truncate } from 'src/shared/log-record';
import { join } from 'upath';

/*
 * A debug package: what M³'s developers need to understand a problem, sent
 * privately to Sentry when the user asks for it, never published. The main
 * window gathers the settings and the stores' state (src/helpers/
 * debug-package.ts), this file adds the system, the data folder's state
 * files and the session log, anonymizes everything (src/shared/
 * anonymize.ts), and keeps the result until the user, who has seen exactly
 * what it holds, sends it or closes the dialog.
 */

const CATEGORIES: DebugPackageCategory[] = [
  'system',
  'logs',
  'settings',
  'state',
];
const LOG_BUDGET_BYTES = 3 * 1024 * 1024;
const MAX_DESCRIPTION_LENGTH = 5_000;
const MAX_PRIVATE_VALUES = 2_000;
const PACKAGE_LIFETIME_MS = 60 * 60_000;
const SEND_TIMEOUT_MS = 30_000;
const BYTES_PER_GB = 1024 ** 3;
// The data folder's small state files that explain a crash, the graphics
// mode, an update, the windows' places or a shared folder.
const STATE_FILES = [
  'crash-count.json',
  'gpu-diagnostics.json',
  'hw-accel-disabled.json',
  'main-window-state.json',
  'media-window-prefs.json',
  'media-window-state.json',
  'pending-update.json',
  'shared-path-health.json',
  'timer-window-prefs.json',
  'timer-window-state.json',
];
// No 0/O or 1/I, which are easy to mix up when typed into a report.
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 6;

interface StoredPackage {
  createdAt: number;
  knownValues: RegExp[];
  parts: DebugPackagePart[];
}

const packages = new Map<string, StoredPackage>();

const toGB = (bytes: number) => Math.round((bytes / BYTES_PER_GB) * 10) / 10;

const getFreeSpaceGB = async (path: string) => {
  try {
    const stats = await statfs(path);
    return toGB(stats.bavail * stats.bsize);
  } catch {
    return null;
  }
};

const getGpuInfo = async () => {
  try {
    return await app.getGPUInfo('basic');
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
};

// Without their labels: a screen shared from a tablet (Sidecar, AirPlay) is
// named after its owner.
const describeDisplays = () => {
  const primaryId = screen.getPrimaryDisplay().id;
  return screen.getAllDisplays().map((display) => ({
    bounds: display.bounds,
    colorDepth: display.colorDepth,
    frequency: display.displayFrequency,
    id: display.id,
    internal: display.internal,
    primary: display.id === primaryId,
    rotation: display.rotation,
    scaleFactor: display.scaleFactor,
    workArea: display.workArea,
  }));
};

// Where each window is and how it shows, without its title.
const describeWindows = () =>
  BrowserWindow.getAllWindows().map((window) => ({
    alwaysOnTop: window.isAlwaysOnTop(),
    bounds: window.getBounds(),
    fullScreen: window.isFullScreen(),
    id: window.id,
    minimized: window.isMinimized(),
    visible: window.isVisible(),
  }));

const getLinuxName = async () => {
  const osRelease = await readFile('/etc/os-release', 'utf8').catch(() => '');
  const name = /^PRETTY_NAME="?([^"\n]+)"?$/m.exec(osRelease)?.[1];
  return name ?? `Linux ${process.getSystemVersion()}`;
};

/**
 * The operating system as people name it, for the bug report form.
 * @returns For example "Windows 11 (10.0.26100)", "macOS 15.2" or "Ubuntu 24.04.1 LTS".
 */
export const describeOperatingSystem = async () => {
  const release = process.getSystemVersion();
  switch (process.platform) {
    case 'darwin':
      return `macOS ${release}`;
    case 'linux':
      return getLinuxName();
    case 'win32': {
      // Windows 11 still reports 10.0, from build 22000 on.
      const build = Number(release.split('.')[2]);
      return `Windows ${build >= 22_000 ? 11 : 10} (${release})`;
    }
    default:
      return `${process.platform} ${release}`;
  }
};

const getSystemInfo = async () => {
  const [cpu] = cpus();
  return {
    app: {
      environment: SENTRY_ENVIRONMENT,
      // macOS only: whether shortcuts M³ presses reach other programs.
      keyPressPermission: getKeyPressPermission(),
      locale: app.getLocale(),
      packaged: app.isPackaged,
      preferredLanguages: app.getPreferredSystemLanguages(),
      runningForMinutes: Math.round(process.uptime() / 60),
      version,
      ...getSentryTags(),
    },
    displays: describeDisplays(),
    gpu: await getGpuInfo(),
    gpuFeatureStatus: app.getGPUFeatureStatus(),
    os: {
      arch: arch(),
      cpu: cpu?.model,
      cpuCores: cpus().length,
      freeDiskSpaceGB: await getFreeSpaceGB(app.getPath('userData')),
      freeMemoryGB: toGB(freemem()),
      name: await describeOperatingSystem(),
      platform: process.platform,
      release: process.getSystemVersion(),
      runningForHours: Math.round(uptime() / 3600),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      totalMemoryGB: toGB(totalmem()),
      type: type(),
    },
    processArch: process.arch,
    versions: {
      chrome: process.versions.chrome,
      electron: process.versions.electron,
      node: process.versions.node,
    },
    windows: describeWindows(),
  };
};

const readStateFile = async (folder: string, name: string) => {
  try {
    const text = await readFile(join(folder, name), 'utf8');
    try {
      return JSON.parse(text) as unknown;
    } catch {
      return truncate(text, 10_000);
    }
  } catch {
    // Most of these files only exist after what they record happened.
    return undefined;
  }
};

const countPairedDevices = async (folder: string) => {
  const devices = await readStateFile(folder, 'remote-view-devices.json');
  return Array.isArray(devices) ? devices.length : 0;
};

/** The data folder's state files, and how many files it holds. */
const getDataFolderInfo = async () => {
  const folder = app.getPath('userData');
  const files: Record<string, unknown> = {};
  for (const name of STATE_FILES) {
    const content = await readStateFile(folder, name);
    if (content !== undefined) files[name] = content;
  }
  const names = await readdir(folder).catch(() => [] as string[]);
  return {
    // Temporary files left behind by writes that didn't finish.
    leftoverTemporaryFiles: names.filter((name) => name.endsWith('.tmp'))
      .length,
    pairedRemoteViewDevices: await countPairedDevices(folder),
    stateFiles: files,
  };
};

const toPrivateValues = (values: unknown) =>
  Array.isArray(values)
    ? values
        .filter((value): value is string => typeof value === 'string')
        .slice(0, MAX_PRIVATE_VALUES)
    : [];

const parseJson = (text: unknown): unknown => {
  if (typeof text !== 'string') return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return { error: 'not valid JSON' };
  }
};

const pruneExpiredPackages = () => {
  const now = Date.now();
  for (const [id, stored] of packages) {
    if (now - stored.createdAt > PACKAGE_LIFETIME_MS) packages.delete(id);
  }
};

/**
 * Builds a debug package to show the user, and keeps it to send.
 * @param data What the main window adds (see DebugPackageRendererData).
 * @returns The package's parts, exactly as they would be sent.
 */
export const buildDebugPackage = async (
  data: DebugPackageRendererData,
): Promise<DebugPackagePreview> => {
  const knownValues = compileKnownValues([
    ...toPrivateValues(data?.privateValues),
    ...getMachineValues(),
  ]);
  const toJson = (value: unknown) =>
    JSON.stringify(anonymizeDeep(value, knownValues), null, 2);

  const system = {
    ...(await getSystemInfo()),
    dataFolder: await getDataFolderInfo(),
    mainWindow: data?.system,
  };
  const logs = await readSessionLogs(LOG_BUDGET_BYTES);

  const parts: DebugPackagePart[] = [
    { category: 'system', content: toJson(system), filename: 'system.json' },
    {
      category: 'logs',
      content: anonymizeText(logs, knownValues),
      filename: 'logs.txt',
    },
    {
      category: 'settings',
      content: toJson(parseJson(data?.settings)),
      filename: 'settings.json',
    },
    {
      category: 'state',
      content: toJson(parseJson(data?.state)),
      filename: 'state.json',
    },
  ];

  pruneExpiredPackages();
  const id = randomUUID();
  packages.set(id, { createdAt: Date.now(), knownValues, parts });
  return { id, parts };
};

/** Forgets a package the user closed without sending. */
export const discardDebugPackage = (id: unknown) => {
  if (typeof id === 'string') packages.delete(id);
};

const createCode = () => {
  const bytes = new Uint8Array(CODE_LENGTH);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(
    bytes,
    (byte) => CODE_ALPHABET[byte % CODE_ALPHABET.length],
  ).join('');
};

const parseRequest = (request: unknown) => {
  if (!request || typeof request !== 'object') return undefined;
  const { categories, description, id } = request as DebugPackageSendRequest;
  if (typeof id !== 'string' || !Array.isArray(categories)) return undefined;
  return {
    categories: CATEGORIES.filter((category) => categories.includes(category)),
    description: typeof description === 'string' ? description.trim() : '',
    id,
  };
};

/**
 * Waits for Sentry's answer about one event: sent, kept to send once the
 * computer is online (the offline transport answers without a status), or
 * refused (too big, too many).
 */
const waitForDelivery = (code: string) =>
  new Promise<'failed' | 'queued' | 'sent'>((resolve) => {
    const client = getClient();
    if (!client) {
      resolve('failed');
      return;
    }
    const stop = {
      timer: undefined as ReturnType<typeof setTimeout> | undefined,
    };
    const unsubscribe = client.on('afterSendEvent', (event, response) => {
      if (event.tags?.debug_package !== code) return;
      clearTimeout(stop.timer);
      unsubscribe();
      const status = response.statusCode;
      if (status === undefined) resolve('queued');
      else resolve(status >= 200 && status < 300 ? 'sent' : 'failed');
    });
    stop.timer = setTimeout(() => {
      unsubscribe();
      resolve('queued');
    }, SEND_TIMEOUT_MS);
  });

const contentTypeOf = (filename: string) =>
  filename.endsWith('.json') ? 'application/json' : 'text/plain';

/**
 * Sends the parts of a package the user chose to Sentry, as one event of
 * its own, with a short code for the user to give in their report.
 * @param request The package, the parts the user kept and their description.
 * @returns The code, or why it couldn't be sent.
 */
export const sendDebugPackage = async (
  request: unknown,
): Promise<DebugPackageSendResult> => {
  if (!SENTRY_DSN || !getClient()) return { error: 'unavailable', ok: false };
  const parsed = parseRequest(request);
  const stored = parsed && packages.get(parsed.id);
  if (!parsed || !stored) return { error: 'expired', ok: false };

  const code = createCode();
  const description = anonymizeText(
    truncate(parsed.description, MAX_DESCRIPTION_LENGTH),
    stored.knownValues,
  );
  const delivery = waitForDelivery(code);
  captureEvent(
    {
      contexts: {
        debugPackage: {
          categories: parsed.categories,
          ...(description && { description }),
        },
      },
      // One Sentry issue per package, found by its code.
      fingerprint: ['debug-package', code],
      level: 'info',
      message: `Debug package ${code}`,
      tags: { debug_package: code },
    },
    {
      attachments: stored.parts
        .filter((part) => parsed.categories.includes(part.category))
        .map((part) => ({
          contentType: contentTypeOf(part.filename),
          data: part.content,
          filename: part.filename,
        })),
    },
  );
  const status = await delivery;
  if (status === 'failed') return { error: 'failed', ok: false };
  packages.delete(parsed.id);
  return { code, ok: true, status };
};

/**
 * A debug package's own event carries nothing but what the user saw: not the
 * breadcrumbs every other event gets, which the package's logs replace.
 * @param event An event about to be sent (Sentry's beforeSend).
 * @returns The event, without breadcrumbs if it's a debug package.
 */
export const stripDebugPackageEvent = <T extends Event>(event: T): T => {
  if (event.tags?.debug_package) delete event.breadcrumbs;
  return event;
};
