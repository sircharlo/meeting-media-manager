import type { FontName } from 'src/types';

/**
 * Generates a random (version 4) UUID, from the platform's CSPRNG - the
 * renderer (a secure context), preload and main process all provide
 * `crypto.randomUUID`.
 * @returns The generated UUID.
 * @example
 * uuid() // '8e8679e3-02b1-410b-9399-2c1e5606a971'
 */
export const uuid = (): string => globalThis.crypto.randomUUID();

/**
 * Throttles a function to run at regular intervals AND at the end
 * @param func The function to throttle
 * @param delay The delay in milliseconds
 * @returns The throttled function with trailing execution
 */
export const throttleWithTrailing = <T>(
  func: (...args: T[]) => void,
  delay: number,
) => {
  let lastExecTime = 0;
  let timeoutId: null | ReturnType<typeof setTimeout> = null;
  let lastArgs: null | T[] = null;

  return (...args: T[]) => {
    const now = Date.now();
    lastArgs = args;

    // Execute immediately if enough time has passed
    if (now - lastExecTime >= delay) {
      lastExecTime = now;
      func(...args);

      // Clear any pending trailing execution
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    } else {
      // Schedule trailing execution if not already scheduled
      timeoutId ??= setTimeout(
        () => {
          if (lastArgs) {
            lastExecTime = Date.now();
            func(...lastArgs);
            timeoutId = null;
            lastArgs = null;
          }
        },
        delay - (now - lastExecTime),
      );
    }
  };
};

/**
 * Debounces a function to run only after it stops being called for a delay period
 * @param func The function to debounce
 * @param delay The delay in milliseconds
 * @returns The debounced function
 */
export const debounce = <T extends unknown[]>(
  func: (...args: T) => void,
  delay: number,
) => {
  let timeoutId: null | ReturnType<typeof setTimeout> = null;

  return (...args: T) => {
    // Clear existing timeout
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    // Schedule new execution
    timeoutId = setTimeout(() => {
      func(...args);
      timeoutId = null;
    }, delay);
  };
};

export const delay = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

// Matches the OS home-directory segment of a filesystem path or file:// URL
// (Windows `C:\Users\<name>` or `C:/Users/<name>`, macOS `/Users/<name>`,
// Linux `/home/<name>`) so the username can be redacted while the rest of
// the path is preserved. A Windows path inside a JSON string has its
// backslashes doubled (`C:\\Users\\<name>`), and details are sent to Sentry
// as JSON strings so they don't get flattened (MMM-V2-3KM): any run of
// backslashes counts as one separator. The name stops at a double quote too,
// which no user name can contain: a path ending at the user's folder inside a
// JSON string then keeps the rest of the JSON. Windows paths are matched
// whatever their case (`c:\users\...`).
const HOME_DIRECTORY_PATH_PATTERNS: RegExp[] = [
  /([A-Z]:(?:\\+|\/)Users(?:\\+|\/))[^\\/"]+/gi,
  /(\/Users\/)[^/"]+/g,
  /(\/home\/)[^/"]+/g,
];

/**
 * Redacts the username segment of any OS home-directory path found in a
 * string, so error messages don't leak PII and so the same underlying error
 * from different users' machines produces an identical message (letting
 * Sentry group them into a single issue instead of one per user/path).
 * @param value The string to scrub
 * @returns The string with home-directory usernames replaced by `<user>`
 */
export const scrubUserPaths = (value: string): string =>
  HOME_DIRECTORY_PATH_PATTERNS.reduce(
    (result, pattern) => result.replace(pattern, '$1<user>'),
    value,
  );

// A media item's ID made from its file's address (sanitizeId in
// src/utils/general.ts): "20261229-file:___Users_jane_Talks_a_20b.mp4".
// Every separator is an underscore there, so nothing tells where the user's
// name ends or which part is a file's name. An ID already shortened has "…"
// after its underscores, and doesn't match.
const MEDIA_FILE_ID = /(file:_{2,})(?!_)([\w\-:.]+)/g;
// M³'s own publications folder in such an ID.
const PUBLICATIONS_FOLDER_IN_ID = /_Meeting_20Media_20Manager_Publications_/i;
// What the official website's folders and files are named, as in
// src/shared/anonymize.ts: "sjjm_E_0_sjjm_E_119_r720P.mp4".
const PUBLICATION_IN_ID =
  /^[a-z][a-z\d]{0,15}_[A-Z][A-Z\d-]{0,7}(?:_[A-Za-z\d]{1,10}){0,12}(?:\.[a-z\d]{2,5})?$/;

const shortenMediaFileId = (start: string, path: string) => {
  const publication = path.split(PUBLICATIONS_FOLDER_IN_ID).at(1);
  if (publication && PUBLICATION_IN_ID.test(publication)) {
    return `${start}…_${publication}`;
  }
  const extension = /\.[A-Za-z\d]{1,5}$/.exec(path)?.[0] ?? '';
  return `${start}…${extension}`;
};

// What M³ asks the official website to find a congregation and its schedule.
const CONGREGATION_QUERY =
  /((?:^|[?&])(?:congregationName|meetingLocationEventGuid)=)[^&#\s"'<>]+/gi;

/**
 * Hides what identifies the user or the congregation inside a media item's ID
 * (the folders and name of its file, unless it's a publication's) and in the
 * address of a congregation search.
 * @param value The string to scrub.
 * @returns The string, with "file:___Users_jane_a.mp4" as "file:___….mp4".
 */
export const scrubIdsAndQueries = (value: string): string =>
  value
    .replaceAll(MEDIA_FILE_ID, (_id, start: string, path: string) =>
      shortenMediaFileId(start, path),
    )
    .replaceAll(CONGREGATION_QUERY, '$1<redacted>');

// SEC-8 (full-audit-2026-09-04.md): no current call site attaches
// obsPassword (or a full SettingsValues object) to a Sentry error context,
// so this isn't a confirmed leak today - but nothing previously caught one
// if a future PR did, the way it already would for a stray home-directory
// path. Matches by key name (not an exact field list) so it also covers any
// future password/secret/token-shaped field without needing this list kept
// in sync.
const SENSITIVE_KEY_PATTERN = /api[-_]?key|password|secret|token/i;
// What the user writes for themselves only: the notes on media items
// (MediaItem.note), which can quote a talk or name a person. By exact name,
// unlike the pattern above: `footnote` and `excludeFootnotes` aren't notes.
// Also what identifies the congregation in a request's parameters.
const PRIVATE_TEXT_KEYS = new Set([
  'congregationName',
  'meetingLocationEventGuid',
  'note',
]);
const REDACTED_VALUE = '<redacted>';

/**
 * Whether a key's value is a secret or the user's own text, which no report
 * or debug package may carry.
 * @param key An object key.
 * @returns True for a password, secret, token or API key, a note, or
 * what identifies the congregation.
 */
export const isRedactedKey = (key: string) =>
  SENSITIVE_KEY_PATTERN.test(key) || PRIVATE_TEXT_KEYS.has(key);

const scrubText = (value: string) => scrubUserPaths(scrubIdsAndQueries(value));

/**
 * Recursively applies {@link scrubUserPaths} and
 * {@link scrubIdsAndQueries} to every string value (and
 * object key) in an object/array tree, e.g. a Sentry event (exception messages, stack frame
 * paths, breadcrumbs, extra/context data, etc). Any object key matching
 * {@link SENSITIVE_KEY_PATTERN} (e.g. `obsPassword`), or a media item's
 * `note`, has its value replaced outright instead of being recursed into.
 * @param value The value to scrub
 * @returns A deep copy of `value` with home-directory usernames and
 * secret-bearing fields and notes redacted
 */
export const scrubUserPathsDeep = <T>(value: T): T => {
  if (typeof value === 'string') return scrubText(value) as T;
  if (Array.isArray(value)) {
    return value.map((item: unknown) => scrubUserPathsDeep(item)) as T;
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, val]) => [
        // Keys can be paths too, e.g. current-state's downloadProgress map
        // is keyed by url + save directory, which leaked home-directory
        // usernames in the Pinia state attached to events.
        scrubText(key),
        isRedactedKey(key) ? REDACTED_VALUE : scrubUserPathsDeep(val),
      ]),
    ) as T;
  }
  return value;
};

const logPrefixes = {
  api: '🌐 API',
  backgroundMusic: '🎵 Background Music',
  cacheAutoClear: '🧹 Cache Auto-Clear',
  cleanup: '🧽 Cleanup',
  congregation: '⛪ Congregation',
  congregationLookup: '🏛️ Congregation Lookup',
  congregationSchedule: '🗓️ Congregation Schedule',
  coWeek: '📅 Co-Week',
  customSections: '🧩 Custom Sections',
  dateHelpers: '📆 Date Helpers',
  dateUtils: '📆 Date Utils',
  dialog: '🪟 Dialog',
  display: '🖥️ Display',
  dividers: '🔤 Dividers',
  electron: '⚡ Electron',
  electronDependencies: '🧪 Electron Dependencies',
  electronDownloads: '⬇️ Electron Downloads',
  electronFilesystem: '📁 Electron Filesystem',
  electronIpc: '🔌 Electron IPC',
  electronScreen: '🖥️ Electron Screen',
  electronShortcuts: '⌨️ Electron Shortcuts',
  electronUpdater: '🆕 Electron Updater',
  electronWindow: '🪟 Electron Window',
  errorHandling: '🚨 Error Handling',
  fileImport: '📥 File Import',
  filesystem: '📁 Filesystem',
  jw: '📚 JW',
  jwPlaylist: '📋 JW Playlist',
  jwpub: '📦 JWPub',
  keyboardShortcuts: '⌨️ Keyboard Shortcuts',
  mainLayout: '🏠 Main Layout',
  mediaCalendar: '🗓️ Media Calendar',
  mediaFetching: '🔍 Media Fetching',
  mediaList: '🧾 Media List',
  mediaPlayback: '▶️ Media Playback',
  mediaPlayer: '🎬 Media Player',
  mediaPreview: '🎬 Media Preview',
  mediaProcessing: '🔄 Media Processing',
  mediaSectionRepeat: '🔁 Media Section Repeat',
  mediaSections: '🗂️ Media Sections',
  migrations: '🧱 Migrations',
  mwMedia: '🌅 Midweek Meeting Media',
  notifications: '🔔 Notifications',
  obs: '📡 OBS',
  publicationMedia: '📰 Publication Media',
  recording: '🔴 Recording',
  remoteView: '📱 Remote View',
  sentry: '🐛 Sentry',
  shortcutInput: '🎹 Shortcut Input',
  sqlite: '🗄️ SQLite',
  stores: '🧠 Stores',
  timer: '⏱️ Timer',
  watchedFolder: '📁 Watched Folder',
  weMedia: '🌅 Weekend Meeting Media',
  zoom: '🔎 Zoom',
} as const;

export type LogPrefix = keyof typeof logPrefixes;
export type LogType = 'debug' | 'error' | 'info' | 'log' | 'trace' | 'warn';

type ConsoleMethod = (...args: unknown[]) => void;

const getConsoleMethod = (type: LogType): ConsoleMethod => {
  const consoleObject = Reflect.get(globalThis, 'console') as
    Partial<Record<LogType, ConsoleMethod>> | undefined;

  return consoleObject?.[type] ?? consoleObject?.log ?? (() => undefined);
};

/** One entry of M³'s session log: a log() or recordLog() call. */
export interface LogRecord {
  details: unknown[];
  level: LogType;
  message: unknown;
  prefix?: LogPrefix;
  time: number;
}

let logSink: ((record: LogRecord) => void) | undefined;
let inLogSink = false;

/**
 * Where log() and recordLog() send their entries, besides the console: the
 * main process writes them to the session log files, a window forwards
 * them to the main process (see src/boot/session-log.ts).
 * @param sink The receiver, or undefined to stop sending.
 */
export const setLogSink = (sink?: (record: LogRecord) => void) => {
  logSink = sink;
};

/**
 * Adds an entry to the session log without printing it: for what a
 * release reports to Sentry instead of logging, such as errors.
 * @param message What happened.
 * @param prefix The part of M³ it happened in.
 * @param type The entry's level.
 * @param details Anything that explains it.
 */
export const recordLog = (
  message: unknown,
  prefix?: LogPrefix,
  type: LogType = 'log',
  ...details: unknown[]
) => {
  // A sink that logs while handling an entry would otherwise loop.
  if (!logSink || inLogSink) return;
  inLogSink = true;
  try {
    logSink({ details, level: type, message, prefix, time: Date.now() });
  } catch {
    // The session log must never break the code that logs.
  } finally {
    inLogSink = false;
  }
};

export const log = (
  message: unknown,
  prefix?: LogPrefix,
  type: LogType = 'log',
  ...details: unknown[]
) => {
  try {
    const prefixLabel = prefix ? `[${logPrefixes[prefix]}]` : '';
    const logger = getConsoleMethod(type);

    if (typeof message === 'string') {
      const logMessage = prefixLabel ? `${prefixLabel} ${message}` : message;
      logger(logMessage, ...details);
    } else {
      logger(prefixLabel || '[log]', message, ...details);
    }
  } catch (error) {
    const fallbackLogger = getConsoleMethod('error');
    fallbackLogger(error, { details, message, prefix, type });
  }
  recordLog(message, prefix, type, ...details);
};

const illegalFilenameChars = () => /[/?<>\\:*|"]/g;
const reservedDots = () => /^\.+$/g;
const windowsReservedFilename = () =>
  /^(con|prn|aux|nul|com\d|lpt\d)(\..*)?$/gi;
const MAX_FILENAME_BYTES = 255;

const replaceTrailingDotsAndSpaces = (value: string, replacement: string) => {
  let end = value.length;
  while (end > 0 && (value[end - 1] === '.' || value[end - 1] === ' ')) end--;
  return end < value.length ? value.slice(0, end) + replacement : value;
};

const truncateUtf8Bytes = (value: string, maxBytes: number) => {
  const encoder = new TextEncoder();
  if (encoder.encode(value).length <= maxBytes) return value;

  let result = '';
  for (const char of value) {
    const next = result + char;
    if (encoder.encode(next).length > maxBytes) break;
    result = next;
  }
  return result;
};

const sanitizeFilenameInternal = (input: string, replacement: string) => {
  const withoutControlChars = Array.from(input, (char) => {
    const code = char.codePointAt(0);
    if (!code) return replacement;
    return code <= 31 || (code >= 128 && code <= 159) ? replacement : char;
  }).join('');

  const sanitized = replaceTrailingDotsAndSpaces(
    withoutControlChars
      .replaceAll(illegalFilenameChars(), replacement)
      .replaceAll(reservedDots(), replacement)
      .replaceAll(windowsReservedFilename(), replacement),
    replacement,
  );
  return truncateUtf8Bytes(sanitized, MAX_FILENAME_BYTES);
};

export const sanitizeFilename = (input: string, replacement = ''): string => {
  if (typeof input !== 'string') throw new Error('Input must be string');

  const output = sanitizeFilenameInternal(input, replacement);
  if (!replacement) return output;

  return sanitizeFilenameInternal(output, '');
};

/**
 * Extracts .css stylesheet URLs referenced via `<link href="...">` tags in
 * HTML, resolving any relative ones against the page they were found on.
 * Framework-agnostic so it can also run outside the app (e.g. the
 * scripts/refresh-jw-icons-fallbacks.mjs CI script).
 * @param html The HTML to scan
 * @param pageUrl The URL `html` was fetched from
 * @returns The list of discovered, fully-qualified CSS URLs
 */
export const extractCssUrls = (html: string, pageUrl: string): string[] => {
  const cssRegex = /href=["']([^"']+\.css)["']/g;
  const cssUrls: string[] = [];
  let match;
  while ((match = cssRegex.exec(html)) !== null) {
    const url = match[1];
    if (!url) continue;
    cssUrls.push(new URL(url, pageUrl).href);
  }
  return cssUrls;
};

/**
 * Finds the jw-icons font URL within CSS text by locating its @font-face
 * block and extracting the url() it declares.
 * @param cssText The CSS to scan
 * @param cssUrl The URL `cssText` was fetched from, used to resolve
 * relative url()s
 * @returns The absolute font URL, or null if no jw-icons @font-face was found
 */
export const findIconUrlInCss = (
  cssText: string,
  cssUrl: string,
): null | string => {
  const fontFaceBlocks = cssText.match(/@font-face\s*\{[^}]*\}/gi);
  if (!fontFaceBlocks) return null;

  for (const block of fontFaceBlocks) {
    if (block.includes('jw-icons')) {
      const fontMatch = new RegExp(
        /url\(["']?([^"']+\.(woff2?|ttf|otf)[^"']*)["']?\)/i,
      ).exec(block);
      if (fontMatch?.[1]) {
        return new URL(fontMatch[1], cssUrl).href;
      }
    }
  }
  return null;
};

// Maps the CSS font-family name WOL's stylesheets use for each yeartext font to
// this app's FontName identifier. The Noto ones say which file they are: some
// were cached under their plain name in another weight, or without all of the
// script's characters.
const yeartextFontCssNames: Record<string, FontName> = {
  AbyssinicaSIL: 'AbyssinicaSIL-Regular',
  NotoNaskhArabic: 'NotoNaskhArabic-Bold',
  NotoNastaliqUrdu: 'NotoNastaliqUrdu-Bold',
  NotoSansGurmukhi: 'NotoSansGurmukhi-Bold',
  NotoSansMalayalamSemiCondensed: 'NotoSansMalayalamSemiCondensed-Bold',
  NotoSansOriya: 'NotoSansOriya-Bold',
  NotoSansSC: 'NotoSansSC-Bold',
  NotoSansTamil: 'NotoSansTamil-Bold',
  NotoSansTC: 'NotoSansTC-Bold',
  NotoSansTelugu: 'NotoSansTelugu-Bold',
  NotoSerifArmenian: 'NotoSerifArmenian-Bold',
  NotoSerifBengali: 'NotoSerifBengali-Bold',
  NotoSerifDevanagari: 'NotoSerifDevanagari-Bold',
  NotoSerifGujarati: 'NotoSerifGujarati-Bold',
  NotoSerifHebrew: 'NotoSerifHebrew-Bold',
  NotoSerifKannada: 'NotoSerifKannada-Bold',
  NotoSerifKhmer: 'NotoSerifKhmer-Bold',
  NotoSerifSinhala: 'NotoSerifSinhala-Bold',
  WTBaeumMyungjo: 'Wt-BaeumMyungjo',
  WTClearText: 'Wt-ClearText-Bold',
  WTClearTextGeorgian: 'WTClearTextGeorgian',
  WTClearTextJapanese: 'WTClearTextJapanese',
  WTMannaSansKaren: 'WTMannaSansKaren',
  WTMannaSansMongolian: 'WTMannaSansMongolian',
  WTMannaSansMyammar: 'WTMannaSansMyanmar',
  WTMannaSansMyanmar: 'WTMannaSansMyanmar',
  WTMannaSansTibetan: 'WTMannaSansTibetan',
  WTSetthaSpecial: 'WTSetthaSpecial',
  WTTextNew: 'WTTextNew',
  WTUKIJSpecial: 'WTUKIJSpecial',
  WTXBZSpecial: 'WTXBZSpecial',
};

/** The fonts only the yeartext uses, found in the website's stylesheets. */
export const yeartextFontNames: ReadonlySet<FontName> = new Set(
  Object.values(yeartextFontCssNames),
);

const fontFileExtensions = ['woff2', 'woff', 'ttf', 'otf'];

const getFontFileUrl = (fontFaceBlock: string): string | undefined => {
  const urls = Array.from(
    fontFaceBlock.matchAll(/url\(["']?(https?:\/\/[^"')]+)["']?\)/g),
    (match) => match[1] ?? '',
  );
  for (const extension of fontFileExtensions) {
    const url = urls.find((candidate) => candidate.endsWith(`.${extension}`));
    if (url) return url;
  }
  return undefined;
};

/** A missing weight is a regular one, as in CSS. */
const getFontWeight = (fontFaceBlock: string) => {
  const weight = /font-weight:\s*(\w+)/i.exec(fontFaceBlock)?.[1];
  if (weight === 'bold') return 700;
  return Number(weight) || 400;
};

/**
 * Extracts each yeartext font's URL from WOL's CSS by matching its
 * @font-face block's font-family name against {@link yeartextFontCssNames}.
 * The yeartext is bold, so it's the URL of the boldest file each has.
 * @param cssText The CSS to scan
 * @returns A map of discovered font URLs, keyed by FontName
 */
export const getYeartextFontUrlsFromCss = (
  cssText: string,
): Partial<Record<FontName, string>> => {
  const fontUrls: Partial<Record<FontName, string>> = {};
  const weights: Partial<Record<FontName, number>> = {};

  // Use [\s\S] instead of [^}]* to handle newlines, and [\s\S]*? to avoid
  // crossing block boundaries while staying SonarQube-safe
  const fontFaceRegex = /@font-face\s*\{([\s\S]*?)\}/g;
  const fontFamilyRegex = /font-family:\s*['"]?([\w-]+)['"]?/;
  const fontStyleRegex = /font-style:\s*italic/i;

  let match;
  while ((match = fontFaceRegex.exec(cssText)) !== null) {
    const blockContent = match[1];
    if (!blockContent) continue;

    const familyMatch = fontFamilyRegex.exec(blockContent);
    const cssName = familyMatch?.[1];
    if (!cssName) continue;

    // Some families (e.g. WTClearText, WTBaeumMyungjo) declare an italic
    // @font-face under the same font-family name - skip it so it doesn't
    // win over the upright weight when both share a FontName below.
    if (fontStyleRegex.test(blockContent)) continue;

    const fontName = yeartextFontCssNames[cssName];
    const url = getFontFileUrl(blockContent);
    if (!fontName || !url) continue;

    const weight = getFontWeight(blockContent);
    if (weight >= (weights[fontName] ?? 0)) {
      fontUrls[fontName] = url;
      weights[fontName] = weight;
    }
  }

  return fontUrls;
};

// A character that shows as nothing, or as no width of its own: format
// characters (zero-width space, bidi controls, soft hyphen, the BOM), the
// separators JSON leaves as they are (line and paragraph separators, the
// spaces other than U+0020), and controls (which JSON already escapes, kept
// for anything that reaches this without it). A plain space is deliberately
// left alone: it's how most names separate their words.
const INVISIBLE_REPORT_CHARS = /(?!\u0020)[\p{Cc}\p{Cf}\p{Zl}\p{Zp}\p{Zs}]/gu;

/**
 * A string for a report: quoted, with every character that doesn't show
 * escaped, so two strings that look alike can be told apart (MMM-V2-3PN,
 * MMM-V2-3PQ). By Unicode category rather than a list, so a character added
 * to one of those categories is covered too.
 * @param value The string to describe, or a non-string
 * @returns It quoted and escaped, or "null"
 */
export const describeForReport = (value: unknown) =>
  typeof value === 'string'
    ? JSON.stringify(value).replace(INVISIBLE_REPORT_CHARS, (char) => {
        const code = char.codePointAt(0) ?? 0;
        // Past the basic plane a \uXXXX escape can't hold the code point, so
        // the braced form is used rather than a truncated (ambiguous) one.
        return code > 0xff_ff
          ? String.raw`\u{${code.toString(16)}}`
          : String.raw`\u${code.toString(16).padStart(4, '0')}`;
      })
    : 'null';
