import type { IAudioMetadata } from 'music-metadata';
import type { Stats } from 'node:fs';
import type { Display, ElectronApi, ElectronFsApi } from 'src/types';
import type { ParsedPath } from 'upath';

// The demos run the app's renderer code in a plain browser page: no Electron
// behind it, no files, no network. App modules read globalThis.electronApi
// as they load, so this module comes first (see each demo's main.ts).
//
// - The members that answer at once with a value (paths, flags) are
//   implemented below, typed against ElectronApi: a member added to it, or
//   one whose type changes, fails the demos' type check until it's
//   implemented here too.
// - Every other call resolves to nothing, and listeners ("on…") are never
//   called. A demo that needs an answer from one gets it below (fsAnswers,
//   otherAnswers).

/** What an ElectronApi member gives back when called (itself, for a value). */
type Answer<T> = T extends (...args: never[]) => infer R ? R : T;

type AnswersAtOnce<K extends keyof ElectronApi> = K extends 'fs' | `on${string}`
  ? never
  : [Answer<ElectronApi[K]>] extends [Nothing]
    ? never
    : Answer<ElectronApi[K]> extends Promise<unknown>
      ? never
      : K;

/** The members that answer at once with a value: listeners and fs aside. */
type ImmediateMember = {
  [K in keyof ElectronApi]-?: AnswersAtOnce<K>;
}[keyof ElectronApi];

/** What a function that gives nothing back gives back. */
type Nothing = ReturnType<() => void>;

// Paths, the way upath writes them (forward slashes), for the few the app
// builds in the renderer: the demos have no files.
const toUnix = (path: string) => path.replaceAll('\\', '/');

const trimTrailingSlashes = (path: string) => {
  let end = path.length;
  while (end > 1 && path[end - 1] === '/') end--;
  return path.slice(0, end);
};

const normalize = (path: string) => {
  const unix = toUnix(path);
  const absolute = unix.startsWith('/');
  const parts: string[] = [];
  for (const part of unix.split('/')) {
    if (!part || part === '.') continue;
    if (part === '..' && parts.length && parts.at(-1) !== '..') {
      parts.pop();
    } else if (part !== '..' || !absolute) {
      parts.push(part);
    }
  }
  const joined = parts.join('/');
  if (absolute) return `/${joined}`;
  return joined || '.';
};

const join = (...paths: string[]) => normalize(paths.filter(Boolean).join('/'));

const resolve = (...paths: string[]) =>
  normalize(
    paths.reduce(
      (resolved, path) =>
        toUnix(path).startsWith('/') ? path : `${resolved}/${path}`,
      '/',
    ),
  );

const basename = (path: string, suffix?: string) => {
  const name = trimTrailingSlashes(toUnix(path)).split('/').pop() ?? '';
  if (suffix && name !== suffix && name.endsWith(suffix)) {
    return name.slice(0, -suffix.length);
  }
  return name;
};

const dirname = (path: string) => {
  const unix = trimTrailingSlashes(toUnix(path));
  const index = unix.lastIndexOf('/');
  if (index === -1) return '.';
  return index === 0 ? '/' : unix.slice(0, index);
};

const extname = (path: string) => {
  const name = basename(path);
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(dot) : '';
};

const parse = (path: string): ParsedPath => {
  const base = basename(path);
  const ext = extname(path);
  const dir = path.includes('/') || path.includes('\\') ? dirname(path) : '';
  return {
    base,
    dir,
    ext,
    name: ext ? base.slice(0, -ext.length) : base,
    root: toUnix(path).startsWith('/') ? '/' : '',
  };
};

// upath's changeExt: the old extension goes, unless it's one to ignore or
// longer than maxSize, then the new one is added.
const changeExt = (
  filename: string,
  ext: string,
  ignoreExts: string[] = [],
  maxSize = 7,
) => {
  const oldExt = extname(filename);
  const keep =
    !oldExt || ignoreExts.includes(oldExt) || oldExt.length > maxSize;
  const stem = keep ? filename : filename.slice(0, -oldExt.length);
  if (!ext) return stem;
  const dot = ext.startsWith('.') ? '' : '.';
  return `${stem}${dot}${ext}`;
};

const immediateMembers = {
  appStore: null,
  basename,
  changeExt,
  decryptSecretSync: (cipherText: string) => cipherText,
  dirname,
  encryptSecretSync: (plainText: string) => plainText,
  extname,
  // The demos' media are data: URLs, never files.
  fileUrlToPath: (url?: string) => url ?? '',
  getLocalPathFromFileObject: () => '',
  getSentryTags: () => ({}),
  // The app's demo mode: no network, its placeholder media treated as there.
  isDemoMode: true,
  isDev: false,
  isSecretEncryptionAvailableSync: () => false,
  join,
  normalize,
  parse,
  pathToFileURL: (path: string) => path,
  PLATFORM: 'win32',
  resolve,
} satisfies Pick<ElectronApi, ImmediateMember>;

// The few asynchronous answers the demos need.

/** No such file: the demos have no files but their media. */
const noSuchFile = (path: string) =>
  Object.assign(new Error(`ENOENT: no such file, stat '${path}'`), {
    code: 'ENOENT',
  });

const fsAnswers = {
  // The demos' media are data: URLs, always there.
  pathExists: () => Promise.resolve(true),
  // Downloaded, as far as the media list can tell (it reads their size, and
  // their time to tell a changed file): played from the computer, then.
  stat: (path: string) =>
    path.startsWith('data:')
      ? Promise.resolve({ mtimeMs: 0, size: path.length } as Stats)
      : Promise.reject(noSuchFile(path)),
} satisfies Partial<ElectronFsApi>;

/** A screen of the demos' computer, side by side with the others. */
const screen = (id: number, use: Partial<Display>) =>
  ({
    bounds: { height: 1080, width: 1920, x: (id - 1) * 1920, y: 0 },
    id,
    ...use,
  }) as Display;

const otherAnswers = {
  // As in most halls: the operator's screen, and the TV.
  getAllScreens: () =>
    Promise.resolve([
      screen(1, { mainWindow: true }),
      screen(2, { mediaWindow: true }),
    ]),
  // Without it, the download button warns that the computer is offline.
  isOnline: () => Promise.resolve(true),
  // Checked as the media list shows them, for tracks this computer can't
  // play (see checkMediaPlayback): the demos' videos have none to read.
  parseMediaFile: () =>
    Promise.resolve<IAudioMetadata>({
      common: {
        getArtist: () => undefined,
        getArtists: () => undefined,
      },
      format: { tagTypes: [], trackInfo: [] },
      native: {},
      nativeTyped: {},
      quality: { warnings: [] },
      tracks: [],
    }),
} satisfies Partial<ElectronApi>;

const answers: Record<string, unknown> = {
  ...immediateMembers,
  ...otherAnswers,
  fs: fsAnswers,
};

const isListener = (name: string) => /^on[A-Z]/.test(name);

const stub = (path: string, given: unknown): unknown =>
  new Proxy(() => undefined, {
    apply: () =>
      isListener(path.split('.').at(-1) ?? '')
        ? () => undefined
        : Promise.resolve(undefined),
    get: (_, property) => {
      // Not a promise itself: `await electronApi.fs` stays the object.
      if (typeof property !== 'string' || property === 'then') return;
      const answer = (given as Record<string, unknown> | undefined)?.[property];
      if (typeof answer === 'function') return answer;
      return stub(`${path}.${property}`, answer);
    },
  });

const electronApi = new Proxy(answers, {
  get: (target, property) => {
    if (typeof property !== 'string') return;
    const answer = target[property];
    const isPlainValue =
      property in target && (typeof answer !== 'object' || answer === null);
    return isPlainValue ? answer : stub(property, answer);
  },
});

Object.defineProperty(globalThis, 'electronApi', {
  configurable: true,
  value: electronApi,
});
