import DOMPurify from 'dompurify';
import { toRaw } from 'vue';

/**
 * Converts a camelCase string to kebab-case.
 * @param str The camelCase string to convert.
 * @returns The kebab-case string.
 * @example
 * camelToKebabCase('camelCase') // 'camel-case'
 */
export const camelToKebabCase = (str: string) =>
  str.replaceAll(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/**
 * Converts a kebab-case string to camelCase.
 * @param str The kebab-case string to convert.
 * @returns The camelCase string.
 * @example
 * kebabToCamelCase('kebab-case') // 'kebabCase'
 */
export const kebabToCamelCase = (str: string) =>
  str.replaceAll(/-./g, (x) => x[1]?.toUpperCase() ?? '');

/**
 * Converts a kebab-case or snake_case string to title case.
 * @param str The string to convert.
 * @returns The title case string.
 * @example
 * toTitleCase('kebab-case') // 'Kebab Case'
 * toTitleCase('snake_case') // 'Snake Case'
 */
export const toTitleCase = (str: string) =>
  str
    .replace(/^[-_]*(.)/, (_, c) => c.toUpperCase())
    .replaceAll(/[-_]+(.)/g, (_, c) => ' ' + c.toUpperCase());

/**
 * Sleeps for a given amount of time.
 * @param ms The time to sleep in milliseconds.
 * @returns The promise that resolves after the sleep.
 */
export const sleep = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

/**
 * Wraps `apply` so that a burst of values costs one call, with the latest:
 * it runs once what's already queued has been handled. For a window that
 * gets values faster than it can act on each, as the media's position while
 * the time bar is dragged: the ones in between are already out of date.
 * @param apply What to do with the latest value.
 * @returns The function to call with each value.
 */
export const latestOnly = <T>(apply: (value: T) => void) => {
  let latest: T;
  let scheduled = false;
  return (value: T) => {
    latest = value;
    if (scheduled) return;
    scheduled = true;
    setTimeout(() => {
      scheduled = false;
      apply(latest);
    });
  };
};

/**
 * Capitalizes the first letter of a string.
 * @param str The string to capitalize.
 * @returns The capitalized string.
 * @example
 * capitalize('hello') // 'Hello'
 */
export const capitalize = (str: string) =>
  str.charAt(0).toUpperCase() + str.slice(1);

/**
 * Rejects if the given promise doesn't settle within the given time, so a
 * stalled IPC call or browser API (e.g. a main-process invoke blocked behind
 * a slow native call, or a device-enumeration API that never resolves)
 * can't leave callers awaiting it forever.
 * @param promise The promise to race against the timeout.
 * @param ms The timeout in milliseconds.
 * @param message The error message to reject with on timeout.
 * @returns The original promise's value, or a rejection if it times out.
 */
export const withTimeout = <T>(
  promise: Promise<T>,
  ms: number,
  message = 'Timed out',
): Promise<T> => {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(message)), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        clearTimeout(timer);
        reject(error as Error);
      },
    );
  });
};

/**
 * Checks if a value is empty.
 * @param val The value to check.
 * @returns Whether the value is empty.
 */
export const isEmpty = (val: unknown) =>
  val === '' || val === null || val === undefined;

/**
 * Santitizes a string to be used as an html id.
 * @param id The id to sanitize.
 * @returns The sanitized id.
 * @example
 * sanitizeId('Figure_: "2-persons!".') // 'Figure_:__2-persons__.'
 */
export const sanitizeId = (id: string) =>
  id.replaceAll(/[^a-zA-Z0-9\-_:.]/g, '_');

/**
 * Parses a version string into an object.
 * @param version The version string to parse.
 * @returns The version object.
 * @example
 * parseVersion('1.2.3') // { major: 1, minor: 2, patch: 3 }
 * parseVersion('1.2.3-beta.0') // { major: 1, minor: 2, patch: 3, prerelease: 'beta', prereleaseVersion: 0 }
 */
export const parseVersion = (version: string) => {
  const [versionPart, prerelease] = version.split('-');
  const [major, minor, patch] = versionPart
    ?.split('.')
    .map((v) => Number.parseInt(v)) ?? [0, 0, 0];
  const [prTag, prVersion] = prerelease?.split('.') ?? [];

  return {
    major: major ?? 0,
    minor: minor ?? 0,
    patch: patch ?? 0,
    prerelease: prTag,
    prereleaseVersion: Number.parseInt(prVersion || '0'), // NOSONAR: '' parses as 0
  };
};

/**
 * Gets the previous version of a version.
 * @param version The version to get the previous version of.
 * @returns The previous version.
 * @example
 * getPreviousVersion('1.2.3') // '1.2.3-rc.999'
 * getPreviousVersion('1.2.3-beta.0') // '1.2.3-alpha.999'
 */
export const getPreviousVersion = (version: string) => {
  const { major, minor, patch, prerelease, prereleaseVersion } =
    parseVersion(version);

  if (prerelease && prereleaseVersion > 0) {
    return `${major}.${minor}.${patch}-${prerelease}.${prereleaseVersion - 1}`;
  } else if (prerelease === 'rc' && prereleaseVersion === 0) {
    return `${major}.${minor}.${patch}-beta.999`;
  } else if (prerelease === 'beta' && prereleaseVersion === 0) {
    return `${major}.${minor}.${patch}-alpha.999`;
  } else if (prerelease === 'alpha' && prereleaseVersion === 0) {
    if (patch > 0) return `${major}.${minor}.${patch - 1}`;
    if (minor > 0) return `${major}.${minor - 1}.999`;
    if (major > 0) return `${major - 1}.999.999`;
  } else if (!prerelease) {
    return `${major}.${minor}.${patch}-rc.999`;
  }
  return version;
};

/**
 * Checks if a version is within bounds.
 * @param version The version to check.
 * @param minVersion The minimum version.
 * @param maxVersion The maximum version.
 * @returns Whether the version is within bounds.
 * @example
 * isVersionWithinBounds('1.2.3', '1.0.0', '2.0.0') // true
 * isVersionWithinBounds('1.2.3', '1.3.0', '2.0.0') // false
 */
export const isVersionWithinBounds = (
  version: string,
  minVersion?: string,
  maxVersion?: string,
) => {
  if (!version || (!minVersion && !maxVersion)) return true;

  if (minVersion && sortByVersion(version, minVersion) < 0) return false;
  if (maxVersion && sortByVersion(version, maxVersion) > 0) return false;

  return true;
};

/**
 * Sorts versions in ascending order.
 * @param a The first version.
 * @param b The second version.
 * @returns The sort order.
 */
export const sortByVersion = (a: string, b: string) => {
  const {
    major: aMajor,
    minor: aMinor,
    patch: aPatch,
    prerelease: aPrTag,
    prereleaseVersion: aPrVersion,
  } = parseVersion(a);
  const {
    major: bMajor,
    minor: bMinor,
    patch: bPatch,
    prerelease: bPrTag,
    prereleaseVersion: bPrVersion,
  } = parseVersion(b);

  if (aMajor !== bMajor) return aMajor - bMajor;
  if (aMinor !== bMinor) return aMinor - bMinor;
  if (aPatch !== bPatch) return aPatch - bPatch;
  if (!aPrTag && !bPrTag) return 0;
  if (!!aPrTag && aPrTag === bPrTag) return aPrVersion - bPrVersion;

  // Beta before non-beta
  if (!!aPrTag && !bPrTag) return -1;
  if (!aPrTag && !!bPrTag) return 1;

  // Alpha -> Beta -> RC
  if (aPrTag && bPrTag) return aPrTag.localeCompare(bPrTag);

  return 0;
};

export const isUUID = (str: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(str);

/**
 * Adds padding to a string or number.
 * @param v The value to pad.
 * @param length The length of the padding.
 * @param char The character to pad with.
 * @returns The padded value.
 */
export const pad = (v: number | string, length = 2, char = '0') =>
  v.toString().padStart(length, char);

/**
 * Parses a JSON string.
 * @param json The JSON string to parse.
 * @param fallback The fallback value to return if parsing fails.
 * @returns The parsed JSON or the fallback value.
 */
export const parseJsonSafe = <T>(json: null | string | T, fallback: T): T => {
  if (!json) return fallback;
  try {
    return typeof json === 'string' ? (JSON.parse(json) as T) : json;
  } catch {
    return fallback;
  }
};

/**
 * Decodes HTML entities and removes all HTML tags.
 * @param input The string possibly containing HTML entities and tags.
 * @returns The decoded string with all HTML tags removed.
 */
export const decodeEntities = (input?: string) => {
  try {
    if (!input) return input ?? '';

    // Strip <script>/<style> tags along with their text content first:
    // DOMPurify's ALLOWED_TAGS allowlist unwraps disallowed tags but keeps
    // their inner text, which would otherwise leak raw script/style source.
    const stripTemplate = document.createElement('template');
    stripTemplate.innerHTML = input;
    stripTemplate.content
      .querySelectorAll('script, style')
      .forEach((el) => el.remove());

    const cleanHtml = DOMPurify.sanitize(stripTemplate.innerHTML, {
      ALLOWED_TAGS: [],
    });
    const template = document.createElement('template');
    template.innerHTML = cleanHtml;
    return template.content.textContent ?? '';
  } catch {
    return input ?? '';
  }
};

/**
 * Formats a document's page number(s) for display (e.g. in a document
 * listing), handling documents with no page info, a single page, or a
 * page range.
 * @param t The i18n translate function.
 * @param firstPageNumber The document's first page number, if any.
 * @param lastPageNumber The document's last page number, if any.
 * @returns The formatted page label, or an empty string if no page info is available.
 * @example
 * formatPageLabel(t, 32, 32) // 'Page 32'
 * formatPageLabel(t, 2, 7) // 'Pages 2-7'
 * formatPageLabel(t, 0, 0) // ''
 */
export const formatPageLabel = (
  t: (key: string, params: Record<string, unknown>) => string,
  firstPageNumber?: null | number,
  lastPageNumber?: null | number,
) => {
  if (!firstPageNumber) return '';
  if (!lastPageNumber || lastPageNumber === firstPageNumber) {
    return t('page-number', { page: firstPageNumber });
  }
  return t('page-range', { first: firstPageNumber, last: lastPageNumber });
};

/**
 * Recursively converts an observed object to its raw form.
 * @param observed The observed object to convert.
 * @returns The raw object.
 */
export function toRawDeep<T>(observed: T): T {
  const val = toRaw(observed);

  if (Array.isArray(val)) {
    return val.map((element) => toRawDeep(element)) as T;
  }

  if (val === null) return null as T;

  // Date (and other built-ins like RegExp) have no enumerable own
  // properties, so the generic Object.entries/fromEntries path below would
  // silently flatten them to {} instead of preserving their value.
  if (val instanceof Date) return new Date(val) as T;

  if (typeof val === 'object') {
    const entries = Object.entries(val).map(([key, val]) => [
      key,
      toRawDeep(val),
    ]);

    return Object.fromEntries(entries);
  }

  return val;
}
