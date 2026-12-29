import {
  isRedactedKey,
  scrubIdsAndQueries,
  scrubUserPaths,
} from 'src/shared/vanilla';

/*
 * Anonymizes the free text M³ keeps in its session log and sends in a
 * debug package: what could identify a person or a congregation goes, what
 * explains a bug stays. The same promises as the privacy policy
 * (docs/src/en/privacy.md), for text instead of known fields:
 * - a path keeps its drive or top folder, M³'s own folders, the official
 *   website's file names and a file's type; other folder and file names go;
 * - a web address keeps its host only when it's one M³ is known to use (the
 *   official website, GitHub...), and loses secrets in its query, and the
 *   congregation it asks about;
 * - a media item's ID loses the folders and name of its file, as a path does;
 * - email addresses and network addresses go;
 * - any value the caller knows to be private (a congregation's name, a
 *   folder, the computer's name...) goes wherever it appears.
 */

export const REDACTED = '[redacted]';
const ELLIPSIS = '…';

// --- Paths ------------------------------------------------------------------

// Characters that end a path in free text: no file name can contain them.
// A colon ends one too, except right after a drive letter.
const PATH_TERMINATORS = new Set([
  '\n',
  '\r',
  '\t',
  '"',
  '*',
  ':',
  '<',
  '>',
  '?',
  '`',
  '|',
]);

// Top folders that start a path on macOS and Linux.
const POSIX_ROOTS = new Set([
  'Applications',
  'home',
  'Library',
  'media',
  'mnt',
  'opt',
  'private',
  'root',
  'run',
  'snap',
  'tmp',
  'Users',
  'var',
  'Volumes',
]);

// Folders whose names say nothing about the user: the system's, M³'s own,
// and the usual ones in a home folder. Compared in lowercase.
const KEPT_FOLDERS = new Set([
  '.cache',
  '.config',
  'additional media',
  'app.asar',
  'app.asar.unpacked',
  'appdata',
  'applications',
  'application support',
  'caches',
  'containers',
  'desktop',
  'documents',
  'downloads',
  'folders',
  'fonts',
  'home',
  'library',
  'local',
  'localcache',
  'locallow',
  'logs',
  'media',
  'meeting-media-manager',
  'meeting-media-manager-updater',
  'meeting media manager',
  'meeting media manager - temporary files',
  'meeting media manager - user data',
  'mnt',
  'music',
  'node_modules',
  'opt',
  'packages',
  'pending',
  'pictures',
  'private',
  'programdata',
  'program files',
  'program files (x86)',
  'programs',
  'publications',
  'resources',
  'roaming',
  'run',
  'snap',
  'system32',
  'temp',
  'tmp',
  'users',
  'var',
  'videos',
  'volumes',
  'windows',
  'zoom-helper',
]);

// After one of these, a path is M³'s own code (a stack trace's file):
// every name in it stays.
const APP_CODE_FOLDERS = new Set(['app.asar', 'dist', 'node_modules']);

// The folder after one of these is a user name.
const HOME_PARENTS = new Set(['home', 'users']);
const USER_PLACEHOLDER = '<user>';

const DATE_FOLDER = /^(?:\d{8}|\d{4}-\d{2}-\d{2})$/;
const ID_NAME = /^[\da-f-]{8,}$/i;
// The official website's publication folders and files, such as
// "mwb_E_202612" and "mwb_E_202612_03_r720P.mp4": a symbol, a language
// code in capitals, then numbers and short codes.
const PUBLICATION_NAME =
  /^[a-z][a-z\d]{0,15}_[A-Z][A-Z\d-]{0,7}(?:_[A-Za-z\d]{1,10}){0,6}(?:\.[a-z\d]{2,5})?$/;
// Its pictures, such as "1102016351_univ_lsr_xl.jpg".
const PICTURE_NAME = /^\d{6,12}(?:_[a-z\d]{1,8}){1,4}\.[a-z\d]{2,5}$/;
const EXTENSION = /\.([A-Za-z\d]{1,5})(?![A-Za-z\d])/;

const isAlphanumeric = (char: string | undefined) =>
  !!char && /[\p{L}\p{N}_]/u.test(char);

const isSeparator = (char: string | undefined) => char === '/' || char === '\\';

interface PathRoot {
  /** Where the folders start. */
  end: number;
  /** A JSON string doubles every backslash: a single one isn't a separator. */
  jsonEscaped: boolean;
  /** The root as it's written back. */
  text: string;
  /** Network share: its first folder is the server's name. */
  unc: boolean;
}

const separatorRunLength = (text: string, start: number) => {
  let end = start;
  while (isSeparator(text[end])) end++;
  return end - start;
};

const findFileUrlRoot = (text: string, index: number): PathRoot | undefined => {
  if (text.slice(index, index + 7).toLowerCase() !== 'file://') return;
  if (isAlphanumeric(text[index - 1])) return;
  const afterSlashes = index + 7 + separatorRunLength(text, index + 7);
  const drive = /^[A-Za-z]:/.exec(text.slice(afterSlashes, afterSlashes + 2));
  if (drive) {
    return {
      end: afterSlashes + 2,
      jsonEscaped: false,
      text: text.slice(index, afterSlashes + 2),
      unc: false,
    };
  }
  return { end: index + 7, jsonEscaped: false, text: 'file://', unc: false };
};

const findDriveRoot = (text: string, index: number): PathRoot | undefined => {
  if (!/[A-Za-z]/.test(text[index] ?? '') || text[index + 1] !== ':') return;
  if (!isSeparator(text[index + 2]) || isAlphanumeric(text[index - 1])) return;
  return {
    end: index + 2,
    jsonEscaped: text.slice(index + 2, index + 4) === '\\\\',
    text: text.slice(index, index + 2),
    unc: false,
  };
};

const findUncRoot = (text: string, index: number): PathRoot | undefined => {
  if (text[index] !== '\\' || text[index + 1] !== '\\') return;
  if (text[index - 1] === '\\' || isAlphanumeric(text[index - 1])) return;
  const run = separatorRunLength(text, index);
  if (!isAlphanumeric(text[index + run])) return;
  return { end: index, jsonEscaped: run >= 4, text: '', unc: true };
};

const findPosixRoot = (text: string, index: number): PathRoot | undefined => {
  if (text[index] !== '/') return;
  const before = text[index - 1];
  if (isAlphanumeric(before) || before === ':' || before === '/') return;
  const nextSlash = text.indexOf('/', index + 1);
  if (nextSlash < 0) return;
  if (!POSIX_ROOTS.has(text.slice(index + 1, nextSlash))) return;
  return { end: index, jsonEscaped: false, text: '', unc: false };
};

// Each check only where its root could start: this runs for every
// character of every log line.
const findPathRoot = (text: string, index: number) => {
  const char = text[index];
  if (char === '/') return findPosixRoot(text, index);
  if (char === '\\') return findUncRoot(text, index);
  if (text[index + 1] === ':') return findDriveRoot(text, index);
  if (text[index + 4] === ':') return findFileUrlRoot(text, index);
  return undefined;
};

interface PathSegment {
  name: string;
  separator: string;
}

/**
 * Reads a path's folders and file from where its root ends. A name can hold
 * spaces; the last one ends at its extension (or swallows the rest of the
 * text up to a terminator, rather than risk leaving half a name behind).
 */
const readSegments = (text: string, root: PathRoot) => {
  const segments: PathSegment[] = [];
  let index = root.end;
  for (;;) {
    const separatorEnd = index + separatorRunLength(text, index);
    const separator = text.slice(index, separatorEnd);
    const isSingleEscapedBackslash = root.jsonEscaped && separator === '\\';
    if (!separator || isSingleEscapedBackslash) break;
    let end = separatorEnd;
    if (text.startsWith(USER_PLACEHOLDER, end)) {
      end += USER_PLACEHOLDER.length;
    } else {
      while (
        end < text.length &&
        !isSeparator(text[end]) &&
        !PATH_TERMINATORS.has(text[end] ?? '')
      ) {
        end++;
      }
    }
    if (end === separatorEnd) break;
    segments.push({ name: text.slice(separatorEnd, end), separator });
    index = end;
  }
  return { end: trimLastSegment(text, segments, index), segments };
};

/** Cuts a last name with spaces after its extension: "a b.mp4 failed". */
const trimLastSegment = (
  text: string,
  segments: PathSegment[],
  end: number,
) => {
  const last = segments.at(-1);
  if (!last?.name.includes(' ')) return end;
  const extension = EXTENSION.exec(last.name);
  if (!extension) return end;
  const kept = last.name.slice(0, extension.index + extension[0].length);
  const cut = last.name.length - kept.length;
  last.name = kept;
  return end - cut;
};

const isKeptName = (name: string) =>
  KEPT_FOLDERS.has(name.toLowerCase()) ||
  name === USER_PLACEHOLDER ||
  DATE_FOLDER.test(name) ||
  ID_NAME.test(name) ||
  PUBLICATION_NAME.test(name) ||
  PICTURE_NAME.test(name) ||
  /meeting-?media-?manager/i.test(name.replaceAll(' ', '-'));

const describeName = (name: string, isLast: boolean) => {
  if (!isLast) return ELLIPSIS;
  const extension = EXTENSION.exec(name);
  return extension && extension.index > 0 ? `*${extension[0]}` : ELLIPSIS;
};

const reduceSegments = (segments: PathSegment[], unc: boolean) => {
  const reduced: PathSegment[] = [];
  let inAppCode = false;
  let previous = '';
  segments.forEach((segment, index) => {
    const isLast = index === segments.length - 1;
    let name: string;
    if (unc && index === 0) name = ELLIPSIS;
    else if (HOME_PARENTS.has(previous.toLowerCase())) name = USER_PLACEHOLDER;
    else if (inAppCode || isKeptName(segment.name)) name = segment.name;
    else name = describeName(segment.name, isLast);
    if (APP_CODE_FOLDERS.has(segment.name.toLowerCase())) inAppCode = true;
    previous = segment.name;
    // "…" after "…" says nothing more.
    if (name === ELLIPSIS && reduced.at(-1)?.name === ELLIPSIS) return;
    reduced.push({ name, separator: segment.separator });
  });
  return reduced.map(({ name, separator }) => separator + name).join('');
};

/**
 * Shortens every path in a text to what says nothing about the user.
 * @param text Any text.
 * @returns The text, with "D:\Talks\Smith\outline.pdf" as "D:\…\*.pdf".
 * @example
 * reducePaths('C:\\Users\\ann\\AppData\\Roaming\\x\\a b.mp4 failed')
 * // 'C:\\Users\\<user>\\AppData\\Roaming\\…\\*.mp4 failed'
 */
export const reducePaths = (text: string): string => {
  let result = '';
  let copiedUpTo = 0;
  let index = 0;
  while (index < text.length) {
    const root = findPathRoot(text, index);
    const path = root && readSegments(text, root);
    if (!root || !path?.segments.length) {
      index++;
      continue;
    }
    result +=
      text.slice(copiedUpTo, index) +
      root.text +
      reduceSegments(path.segments, root.unc);
    index = path.end;
    copiedUpTo = index;
  }
  return result + text.slice(copiedUpTo);
};

// --- Web addresses ----------------------------------------------------------

// Hosts M³ connects to (see the privacy policy), and their subdomains.
const KNOWN_HOSTS = [
  'akamaihd.net',
  'apple.com',
  'cloudflare.com',
  'cloudfront.net',
  'crowdin.com',
  'github.com',
  'githubusercontent.com',
  'icanhazip.com',
  'ipify.org',
  'jsdelivr.net',
  'jw-cdn.org',
  'jw.org',
  'jwevent.org',
  'sentry.io',
];
const LOCAL_HOSTS = new Set(['127.0.0.1', '[::1]', 'localhost']);
const SECRET_QUERY_KEY =
  /^(?:auth|confno|email|key|passcode|password|pwd|secret|sig|signature|tk|token|uname|zak)$/i;
const URL_START = /\b([a-z][a-z\d+.-]{1,15}):\/\//gi;
const URL_END_CHARS = new Set([' ', '\n', '\r', '\t', '"', "'", '<', '>', '`']);

const isKnownHost = (host: string) =>
  LOCAL_HOSTS.has(host) ||
  KNOWN_HOSTS.some((known) => host === known || host.endsWith(`.${known}`));

const redactQuery = (query: string) =>
  query.replaceAll(/([?&;])([^=&;#]{1,64})=([^&;#]*)/g, (all, sep, key) =>
    SECRET_QUERY_KEY.test(String(key)) ? `${sep}${key}=${REDACTED}` : all,
  );

const rewriteUrl = (scheme: string, rest: string) => {
  const hostEnd = rest.search(/[/?#\\]/);
  const authority = hostEnd < 0 ? rest : rest.slice(0, hostEnd);
  const path = hostEnd < 0 ? '' : rest.slice(hostEnd);
  // user:password@host - never kept.
  const hostAndPort = authority.slice(authority.lastIndexOf('@') + 1);
  const host = hostAndPort.replace(/:\d+$/, '').toLowerCase();
  if (isKnownHost(host))
    return `${scheme}://${hostAndPort}${redactQuery(path)}`;
  const hiddenPath = path ? `/${ELLIPSIS}` : '';
  return `${scheme}://[host]${hiddenPath}`;
};

/**
 * Keeps the hosts M³ is known to use and hides the others, with their paths
 * and queries; hides secrets (passcodes, tokens) in every query.
 * @param text Any text.
 * @returns The text, with "https://example.com/a?b" as "https://[host]/…".
 */
export const reduceUrls = (text: string): string => {
  let result = '';
  let last = 0;
  for (const match of text.matchAll(URL_START)) {
    const scheme = match[1] ?? '';
    const start = match.index;
    // file:// addresses are paths, reduced by reducePaths.
    if (scheme.toLowerCase() === 'file' || start < last) continue;
    let end = start + match[0].length;
    while (end < text.length && !URL_END_CHARS.has(text[end] ?? '')) end++;
    result +=
      text.slice(last, start) +
      rewriteUrl(scheme, text.slice(start + match[0].length, end));
    last = end;
  }
  return result + text.slice(last);
};

// --- Addresses --------------------------------------------------------------

// A domain ends with letters: "meeting-media-manager@26.12.6" is a version.
const EMAIL =
  /[\w.+-]{1,64}@[\w-]{1,63}(?:\.[\w-]{1,63}){0,7}\.[A-Za-z][\w-]{1,62}/g;
const IPV4 = /\b(?:\d{1,3}\.){3}\d{1,3}\b/g;
// IPv6 and hardware (MAC) addresses: 5+ groups of hex digits.
const IPV6_OR_MAC = /\b(?:[\dA-Fa-f]{1,4}[:-]){4,7}[\dA-Fa-f]{1,4}\b/g;
const IPV6_SHORT =
  /\b[\dA-Fa-f]{1,4}::(?:[\dA-Fa-f]{1,4}:){0,6}[\dA-Fa-f]{1,4}\b/g;
const KEPT_IPS = new Set(['0.0.0.0', '127.0.0.1', '255.255.255.255']);

const isIpv4 = (candidate: string) =>
  candidate.split('.').every((part) => Number(part) <= 255);

const reduceAddresses = (text: string) =>
  text
    .replaceAll(EMAIL, '[email]')
    .replaceAll(IPV4, (ip) => (isIpv4(ip) && !KEPT_IPS.has(ip) ? '[ip]' : ip))
    .replaceAll(IPV6_OR_MAC, (value) =>
      // Not a time of day or a date: those have only digits.
      /[A-Fa-f]/.test(value) ? '[ip]' : value,
    )
    .replaceAll(IPV6_SHORT, '[ip]');

// --- Known values -----------------------------------------------------------

const MIN_KNOWN_VALUE_LENGTH = 3;

const escapeRegExp = (value: string) =>
  value.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);

// Scripts written with spaces between words, where a value only counts as a
// whole word: "Bible" (a divider's title) mustn't cut "jwBibleFiles" apart.
// In other scripts, such as Chinese, a name can sit inside any text.
const SPACED_SCRIPT_CHAR =
  /[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}\p{N}]/u;
const NOT_BEFORE = String.raw`(?<![\p{L}\p{N}_])`;
const NOT_AFTER = String.raw`(?![\p{L}\p{N}_])`;

/**
 * A pattern for a value that is private wherever it appears. A number (a
 * meeting ID) matches with or without its usual spaces or dashes.
 */
const knownValuePattern = (value: string) => {
  const digits = value.replaceAll(/[\s-]/g, '');
  if (/^\d{6,}$/.test(digits)) {
    return new RegExp(
      NOT_BEFORE + digits.split('').join(String.raw`[\s-]?`) + NOT_AFTER,
      'gu',
    );
  }
  const before = SPACED_SCRIPT_CHAR.test(value.at(0) ?? '') ? NOT_BEFORE : '';
  const after = SPACED_SCRIPT_CHAR.test(value.at(-1) ?? '') ? NOT_AFTER : '';
  return new RegExp(before + escapeRegExp(value) + after, 'giu');
};

/**
 * Prepares the values that must not appear in a text: longest first, so a
 * name inside a longer one doesn't leave the rest behind.
 * @param values Private values, such as congregation names.
 * @returns Their patterns.
 */
export const compileKnownValues = (values: Iterable<unknown>): RegExp[] => {
  const unique = new Set<string>();
  for (const value of values) {
    if (typeof value !== 'string') continue;
    const trimmed = value.trim();
    if (trimmed.length >= MIN_KNOWN_VALUE_LENGTH) unique.add(trimmed);
  }
  return [...unique]
    .sort((a, b) => b.length - a.length)
    .map((value) => knownValuePattern(value));
};

const replaceKnownValues = (text: string, patterns: RegExp[]) =>
  patterns.reduce(
    (result, pattern) => result.replaceAll(pattern, REDACTED),
    text,
  );

// --- Text and values --------------------------------------------------------

/**
 * Anonymizes free text: see the top of this file.
 * @param text Any text, such as a log line.
 * @param knownValues Values private wherever they appear (compileKnownValues).
 * @returns The text without what could identify someone.
 */
export const anonymizeText = (text: string, knownValues: RegExp[] = []) =>
  reduceAddresses(
    reduceUrls(
      reducePaths(
        // IDs first: a known value hidden inside one would cut it in two.
        scrubUserPaths(
          replaceKnownValues(scrubIdsAndQueries(text), knownValues),
        ),
      ),
    ),
  );

// Keys whose value is a person's or a congregation's own text in a log
// entry's details or a store, besides passwords, secrets and notes.
const PRIVATE_KEYS = new Set([
  'congregationName',
  'displayName',
  'label',
  'participants',
  'raisedHands',
  'settingsPin',
  'title',
  'zoomMeetingManagerMeetingId',
]);

// A title can be a file's name, which the user chose: the official
// website's own titles are lost with them, which few bugs need.
const isPrivateKey = (key: string) =>
  isRedactedKey(key) || PRIVATE_KEYS.has(key);

const redactPrivateValue = (value: unknown) => {
  if (value === null || value === undefined || value === '') return value;
  if (Array.isArray(value)) return `${REDACTED} (${value.length})`;
  return REDACTED;
};

const mapDeep = (
  value: unknown,
  mapString: (text: string) => string,
): unknown => {
  if (typeof value === 'string') return mapString(value);
  if (Array.isArray(value)) {
    return value.map((item: unknown) => mapDeep(item, mapString));
  }
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).map(([key, val]) => [
      mapString(key),
      isPrivateKey(key) ? redactPrivateValue(val) : mapDeep(val, mapString),
    ]),
  );
};

/**
 * Anonymizes every key and string in a value: private keys lose their
 * value, other strings go through anonymizeText.
 * @param value Any JSON-like value.
 * @param knownValues Values private wherever they appear (compileKnownValues).
 * @returns An anonymized copy.
 */
export const anonymizeDeep = <T>(value: T, knownValues: RegExp[] = []): T =>
  mapDeep(value, (text) => anonymizeText(text, knownValues)) as T;

interface Breadcrumb {
  data?: Record<string, unknown>;
  message?: string;
}

/**
 * Anonymizes a Sentry event's breadcrumbs: most are M³'s log lines (console
 * breadcrumbs), which can name a file or, from Zoom, a participant. Done in
 * beforeSend rather than beforeBreadcrumb, so only events that are sent pay
 * for it, not every console call.
 * @param event An event about to be sent.
 * @returns The event, with its breadcrumbs anonymized.
 */
export const anonymizeBreadcrumbs = <T extends { breadcrumbs?: Breadcrumb[] }>(
  event: T,
): T => {
  if (!event.breadcrumbs?.length) return event;
  return {
    ...event,
    breadcrumbs: event.breadcrumbs.map((crumb) => ({
      ...crumb,
      ...(crumb.message && { message: anonymizeText(crumb.message) }),
      ...(crumb.data && { data: anonymizeDeep(crumb.data) }),
    })),
  };
};

// A span's attributes that hold a host alone, without "https://".
const HOST_ATTRIBUTES = [
  'http.host',
  'net.peer.name',
  'server.address',
  'url.domain',
];

const hideUnknownHosts = (attributes: Record<string, unknown>) => {
  const result = { ...attributes };
  for (const name of HOST_ATTRIBUTES) {
    const host = result[name];
    if (typeof host !== 'string') continue;
    if (!isKnownHost(host.replace(/:\d+$/, '').toLowerCase())) {
      result[name] = '[host]';
    }
  }
  return result;
};

/**
 * Anonymizes one of the timings sent to Sentry (a page opening, a request).
 * They're sent apart from errors, without going through beforeSend, and a
 * request's address can name the congregation or the user's own website.
 * @param span A span about to be sent, in either of the SDK's formats.
 * @returns The span, anonymized.
 */
export const anonymizeSpan = <
  T extends {
    attributes?: Record<string, unknown>;
    data?: Record<string, unknown>;
  },
>(
  span: T,
): T => {
  const { attributes, data } = span;
  return anonymizeDeep({
    ...span,
    ...(attributes && { attributes: hideUnknownHosts(attributes) }),
    ...(data && { data: hideUnknownHosts(data) }),
  });
};

/**
 * Redacts the values of private keys only (names, titles, notes, secrets),
 * leaving the text to anonymizeText later: cheap enough for every log entry.
 * @param value Any JSON-like value.
 * @returns A copy without private values.
 */
export const redactPrivateKeys = <T>(value: T): T =>
  mapDeep(value, (text) => text) as T;
