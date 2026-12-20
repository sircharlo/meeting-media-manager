import type { FontName } from 'src/types';

import { Buffer } from 'buffer'; // NOSONAR: this is not nodejs Buffer, it's the browser one
import { create, type Font } from 'fontkit';
import {
  fallbackJwIconsGlyphMap,
  keywordToJwIconMapping,
} from 'src/constants/jw-icons';
import { errorCatcher } from 'src/helpers/error-catcher';
import { getFilesystemErrorCode } from 'src/shared/filesystem-errors';
import { fetchRaw, shouldReportCaughtError } from 'src/utils/api';
import { getFontsPath } from 'src/utils/fs';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { shallowRef } from 'vue';

const { extname, fs, join } = globalThis.electronApi;
const { ensureDir, pathExists, readFile, remove, writeFile } = fs;

let jwIconsGlyphMapPromise: null | Promise<void> = null;
// A shallowRef so callers that read it during render (getJwIconFromKeyword,
// used directly in templates) re-render once it finishes loading.
const jwIconsGlyphMap = shallowRef<null | Record<string, string>>(null);

// Yeartext font configuration per writing script
interface YeartextFontConfig {
  cdnFont?: FontName;
  fontFamily: string;
}

const DEFAULT_YEARTEXT_FONT: YeartextFontConfig = {
  fontFamily: "'Wt-ClearText-Bold', serif",
};

// Maps JwLanguage.script (uppercase) to font config
// Based on the website's jwac.ms-* CSS classes
const YEARTEXT_FONTS: Record<string, YeartextFontConfig> = {
  ARABIC: {
    cdnFont: 'NotoNaskhArabic',
    fontFamily: "'NotoNaskhArabic', 'Noto Serif Variable', serif",
  },
  ARMENIAN: {
    cdnFont: 'NotoSerifArmenian',
    fontFamily: "'NotoSerifArmenian', 'Noto Serif Variable', serif",
  },
  ASSYRIAN: { fontFamily: "'Noto Serif Variable', Georgia, serif" },
  BENGALI: {
    cdnFont: 'NotoSansBengali',
    fontFamily: "'NotoSansBengali', 'Noto Sans Variable', sans-serif",
  },
  CAMBODIAN: {
    cdnFont: 'NotoSerifKhmer',
    fontFamily: "'NotoSerifKhmer', 'Noto Serif Variable', serif",
  },
  CHINESE: {
    cdnFont: 'NotoSansSC',
    fontFamily:
      "'NotoSansSC', 'Microsoft YaHei', 'Heiti SC', 'Arial Unicode MS', sans-serif",
  },
  CYRILLIC: { fontFamily: "'Wt-ClearText-Bold', serif" },
  DEVANAGARI: {
    cdnFont: 'NotoSerifDevanagari',
    fontFamily: "'NotoSerifDevanagari', 'Noto Serif Variable', serif",
  },
  ETHIOPIC: {
    cdnFont: 'AbyssinicaSIL',
    fontFamily: "'AbyssinicaSIL', sans-serif",
  },
  GEORGIAN: {
    cdnFont: 'WTClearTextGeorgian',
    fontFamily: "'WTClearTextGeorgian', 'Noto Serif Variable', serif",
  },
  GREEK: { fontFamily: "'Wt-ClearText-Bold', serif" },
  GUJARATI: {
    cdnFont: 'NotoSerifGujarati',
    fontFamily: "'NotoSerifGujarati', 'Noto Serif Variable', serif",
  },
  GURMUKHI: {
    cdnFont: 'NotoSansGurmukhi',
    fontFamily: "'NotoSansGurmukhi', 'Noto Sans Variable', Raavi",
  },
  HEBREW: {
    cdnFont: 'NotoSerifHebrew',
    fontFamily: "'NotoSerifHebrew', 'Noto Serif Variable', serif",
  },
  JAPANESE: {
    cdnFont: 'WTClearTextJapanese',
    fontFamily: "'WTClearTextJapanese', serif",
  },
  KANNADA: {
    cdnFont: 'NotoSerifKannada',
    fontFamily: "'NotoSerifKannada', 'Noto Serif Variable', serif",
  },
  KOREAN: {
    cdnFont: 'Wt-BaeumMyungjo',
    fontFamily: "'Wt-BaeumMyungjo', serif",
  },
  LAOTIAN: {
    cdnFont: 'WTSetthaSpecial',
    fontFamily: "'WTSetthaSpecial', 'Dok Champa', sans-serif",
  },
  MALAYALAM: {
    cdnFont: 'NotoSansMalayalam',
    fontFamily:
      "'NotoSansMalayalam', 'Noto Sans Variable', Kartika, sans-serif",
  },
  MONGOLIAN: {
    cdnFont: 'WTMannaSansMongolian',
    fontFamily: "'WTMannaSansMongolian', 'NotoSansSC', 'Noto Sans Variable'",
  },
  MYANMAR: {
    cdnFont: 'WTMannaSansMyanmar',
    fontFamily:
      "'WTMannaSansMyanmar', 'Noto Sans Variable', 'Myanmar Sangam MN', sans-serif",
  },
  ORIYA: {
    cdnFont: 'NotoSansOriya',
    fontFamily:
      "'NotoSansOriya', 'Noto Sans Variable', 'Oriya Sangam MN', Kalinga, sans-serif",
  },
  ROMAN: { fontFamily: "'Wt-ClearText-Bold', serif" },
  SINDHI: { fontFamily: "'Noto Serif Variable', Georgia, serif" },
  SINHALESE: {
    cdnFont: 'NotoSerifSinhala',
    fontFamily: "'NotoSerifSinhala', 'Noto Serif Variable', serif",
  },
  TAMIL: {
    cdnFont: 'NotoSansTamil',
    fontFamily: "'NotoSansTamil', 'Noto Sans Variable', Latha, sans-serif",
  },
  TELUGU: {
    cdnFont: 'NotoSansTelugu',
    fontFamily: "'NotoSansTelugu', 'Noto Sans Variable', Gautami, sans-serif",
  },
  THAI: { cdnFont: 'WTTextNew', fontFamily: "'WTTextNew', serif" },
  TIBETAN: {
    cdnFont: 'WTMannaSansTibetan',
    fontFamily: "'WTMannaSansTibetan', 'Noto Sans Variable', sans-serif",
  },
  URDU: {
    cdnFont: 'NotoNastaliqUrdu',
    fontFamily:
      "'NotoNastaliqUrdu', 'Noto Sans Variable', 'Jameel Noori Nastaleeq'",
  },
};

// Language-specific overrides (script.langCode → font config)
// From the website's CSS: .jwac.ms-SCRIPT.ml-LANG rules
const YEARTEXT_LANG_OVERRIDES: Record<string, YeartextFontConfig> = {
  'ARABIC.AJA': {
    cdnFont: 'WTXBZSpecial',
    fontFamily: "'WTXBZSpecial', 'Geeza Pro', 'Simplified Arabic'",
  },
  'ARABIC.AZA': {
    cdnFont: 'WTXBZSpecial',
    fontFamily: "'WTXBZSpecial', sans-serif",
  },
  'ARABIC.DAR': {
    cdnFont: 'WTXBZSpecial',
    fontFamily: "'WTXBZSpecial', 'Geeza Pro', 'Simplified Arabic'",
  },
  'ARABIC.PH': {
    cdnFont: 'WTXBZSpecial',
    fontFamily: "'WTXBZSpecial', 'Geeza Pro', 'Simplified Arabic'",
  },
  'ARABIC.PR': {
    cdnFont: 'WTXBZSpecial',
    fontFamily: "'WTXBZSpecial', 'Geeza Pro', 'Simplified Arabic'",
  },
  'ARABIC.RDA': {
    cdnFont: 'WTXBZSpecial',
    fontFamily: "'WTXBZSpecial', 'Geeza Pro', 'Simplified Arabic'",
  },
  'CHINESE.CH': {
    cdnFont: 'NotoSansTC',
    fontFamily:
      "'NotoSansTC', 'Microsoft YaHei', 'Heiti SC', 'Arial Unicode MS', sans-serif",
  },
  'CHINESE.CHC': {
    cdnFont: 'NotoSansTC',
    fontFamily:
      "'NotoSansTC', 'Microsoft YaHei', 'Heiti SC', 'Arial Unicode MS', sans-serif",
  },
  'CHINESE.CHH': {
    cdnFont: 'NotoSansTC',
    fontFamily:
      "'NotoSansTC', 'Microsoft YaHei', 'Heiti SC', 'Arial Unicode MS', sans-serif",
  },
  'CHINESE.CHW': {
    cdnFont: 'NotoSansTC',
    fontFamily:
      "'NotoSansTC', 'Microsoft YaHei', 'Heiti SC', 'Arial Unicode MS', sans-serif",
  },
  'CHINESE.HSL': {
    cdnFont: 'NotoSansTC',
    fontFamily:
      "'NotoSansTC', 'Microsoft YaHei', 'Heiti SC', 'Arial Unicode MS', sans-serif",
  },
  'CHINESE.TSL': {
    cdnFont: 'NotoSansTC',
    fontFamily:
      "'NotoSansTC', 'Microsoft YaHei', 'Heiti SC', 'Arial Unicode MS', sans-serif",
  },
  'MYANMAR.KR': {
    cdnFont: 'WTMannaSansKaren',
    fontFamily: "'WTMannaSansKaren', Padauk, Zawgyi, sans-serif",
  },
  'MYANMAR.PK': {
    cdnFont: 'WTMannaSansKaren',
    fontFamily: "'WTMannaSansKaren', Padauk, Zawgyi, sans-serif",
  },
};

/**
 * Load the yeartext font for a given writing script and optional language code.
 * Downloads the font from CDN (jsDelivr or JW CDN) and caches locally.
 */
export const loadYeartextFont = async (
  script?: string,
  langCode?: string,
): Promise<string> => {
  const scriptKey = script?.toUpperCase() ?? '';

  // Check language-specific override first, then fall back to script
  const langKey = langCode
    ? `${scriptKey}.${langCode.toUpperCase()}`
    : undefined;
  const config =
    (langKey ? YEARTEXT_LANG_OVERRIDES[langKey] : undefined) ||
    YEARTEXT_FONTS[scriptKey] ||
    DEFAULT_YEARTEXT_FONT;

  if (config.cdnFont) {
    // For WT/JW/Manna fonts, ensure URLs are discovered first
    const store = useJwStore();
    const isWtFont =
      config.cdnFont.startsWith('WT') ||
      config.cdnFont.startsWith('Wt-') ||
      config.cdnFont === 'AbyssinicaSIL';
    if (isWtFont && !store.fontUrls[config.cdnFont]) {
      await store.updateYeartextFontUrls();
    }
    await setElementFont(config.cdnFont);
  }

  return config.fontFamily;
};

const fontFacePromises: Partial<Record<FontName, Promise<boolean>>> = {};
const localFontPathPromises: Partial<Record<FontName, Promise<string>>> = {};
const legacyFontFileNames: Partial<Record<FontName, string[]>> = {
  'jw-icons-all': ['JW-Icons'],
};
const fontExtensions = ['woff2', 'woff'] as const;

const getFontExtensionFromUrl = (url = '') => {
  if (!url) return 'woff2';
  const extension = extname(new URL(url).pathname).replace('.', '');
  return fontExtensions.includes(extension as (typeof fontExtensions)[number])
    ? (extension as (typeof fontExtensions)[number])
    : 'woff2';
};

const getFontPath = (
  fontsDir: string,
  fontName: string,
  extension: (typeof fontExtensions)[number],
) => join(fontsDir, `${fontName}.${extension}`);

const getFontPathCandidates = (fontsDir: string, fontName: FontName) => {
  const fontNames = [fontName, ...(legacyFontFileNames[fontName] || [])];
  return fontNames.flatMap((name) =>
    fontExtensions.map((extension) => getFontPath(fontsDir, name, extension)),
  );
};

const getExistingLocalFontPath = async (
  fontsDir: string,
  fontName: FontName,
) => {
  for (const fontPath of getFontPathCandidates(fontsDir, fontName)) {
    if (await pathExists(fontPath)) return fontPath; // NOSONAR: sequential - stops at first match
  }

  return null;
};

const parseJwIconsGlyphMap = (buffer: Buffer) => {
  const font = create(buffer) as Font;
  const characterSet = font.characterSet; // id: dec code point
  const map: Record<string, string> = {};
  let unusedGlyphs = 0;
  for (let i = 0; i < font.numGlyphs; i++) {
    const glyph = font.getGlyph(i);
    if (
      glyph.name &&
      ['.notdef', '.null', 'nonmarkingreturn'].includes(glyph.name)
    ) {
      unusedGlyphs++;
      continue;
    }
    const codePoint = characterSet[glyph.id - unusedGlyphs];
    if (glyph.name && codePoint) {
      map[glyph.name] = String.fromCodePoint(codePoint);
    }
  }
  return map;
};

const buildJwIconsMap = async (fontPath: string) => {
  if (jwIconsGlyphMap.value) return;
  if (jwIconsGlyphMapPromise) return jwIconsGlyphMapPromise;

  jwIconsGlyphMapPromise = (async () => {
    try {
      jwIconsGlyphMap.value = parseJwIconsGlyphMap(await readFile(fontPath));
    } catch (error) {
      // The local font file can be unusable in two ways worth one retry
      // each: it can vanish between setElementFont() confirming/downloading
      // it and this read (ENOENT, seen in Sentry as MMM-V2-3EH, likely AV
      // quarantine on Windows), or it can exist but have unparseable
      // content (a truncated/corrupted download written to disk without
      // validation, seen as fontkit's "Unknown font format"). Both are
      // recoverable the same way: redownload once to get an accurate,
      // up-to-date glyph map instead of dropping straight to the static
      // fallback.
      let recovered = false;
      let reportedError = error;
      const isRecoverable =
        getFilesystemErrorCode(error) === 'ENOENT' ||
        (error instanceof Error && error.message === 'Unknown font format');
      if (isRecoverable) {
        try {
          // getLocalFontPath() reuses an existing file at this path without
          // re-downloading, so a corrupted-but-present file (as opposed to
          // one that's already vanished) has to be cleared out first or the
          // "retry" would just re-parse the same bad bytes.
          await remove(fontPath).catch(() => undefined);
          delete localFontPathPromises['jw-icons-all'];
          const freshFontPath = await getLocalFontPath('jw-icons-all');
          jwIconsGlyphMap.value = parseJwIconsGlyphMap(
            await readFile(freshFontPath),
          );
          recovered = true;
        } catch (retryError) {
          reportedError = retryError;
        }
      }

      if (!recovered) {
        errorCatcher(reportedError, {
          contexts: { fn: { fontPath, name: 'buildJwIconsMap' } },
        });
        jwIconsGlyphMap.value = fallbackJwIconsGlyphMap;
      }
    }
  })();
  return jwIconsGlyphMapPromise;
};

export const getJwIconFromKeyword = (keyword: number | string | undefined) => {
  // Reading jwIconsGlyphMap.value establishes a reactive dependency so callers
  // (used directly in templates) re-render once the glyph map finishes
  // loading asynchronously.
  const glyphMap = jwIconsGlyphMap.value;
  if (!keyword) return '';
  const icon = keywordToJwIconMapping[keyword.toString()];
  if (!icon) return '';
  if (jwIconsGlyphMapPromise && !glyphMap) return '';
  return glyphMap?.[icon] ?? fallbackJwIconsGlyphMap[icon] ?? '';
};

export const setElementFont = async (fontName: FontName) => {
  if (!fontName) return false;

  if (fontFacePromises[fontName]) return fontFacePromises[fontName];

  fontFacePromises[fontName] = (async () => {
    try {
      const fontPath = await getLocalFontPath(fontName);
      const fontFace = new FontFace(fontName, 'url("' + fontPath + '")');
      await fontFace.load();
      document.fonts.add(fontFace);

      if (fontName === 'jw-icons-all') {
        await buildJwIconsMap(fontPath);
      }
      return true;
    } catch {
      // The local font file can be transiently unavailable (still
      // downloading, briefly locked by a sync agent, etc.) - fall back to
      // loading directly from the CDN URL. setFallbackFont() already
      // reports its own failure with full context, so this first attempt
      // isn't reported separately: it's noise when the fallback recovers,
      // and double reporting when it doesn't.
      const url = useJwStore().fontUrls[fontName];
      const fallbackLoaded = await setFallbackFont(fontName, url);

      if (!fallbackLoaded) {
        fontFacePromises[fontName] = undefined;
      }

      return fallbackLoaded;
    }
  })();

  return fontFacePromises[fontName];
};

// UI languages whose script Noto Sans doesn't cover. Their fonts are too big
// to bundle for everyone (0.5-1 MB each), so like the yeartext fonts they're
// downloaded on first use and cached; until then, or if they can't be
// fetched, the system's font for that script is used.
const UI_LOCALE_FONTS: Partial<Record<string, FontName>> = {
  cmnHans: 'NotoSansSC',
  cmnHant: 'NotoSansTC',
  ko: 'NotoSansKR',
};
const UI_LOCALE_FONT_PROPERTY = '--ui-locale-font';

/**
 * Loads the font a UI language needs on top of the bundled Noto Sans, and
 * puts it in the UI's font stack (the --ui-locale-font slot of
 * $typography-font-family).
 * @param locale The UI language
 * @returns Whether the language's font is available - true if it needs none.
 */
export const loadUiLocaleFont = async (locale: string) => {
  const fontName = UI_LOCALE_FONTS[locale];
  const rootStyle = document.documentElement.style;

  if (!fontName) {
    rootStyle.removeProperty(UI_LOCALE_FONT_PROPERTY);
    return true;
  }

  // Set before the font loads, so this call can't overwrite a quicker,
  // later language switch. Until the font is added, the stack skips it.
  rootStyle.setProperty(UI_LOCALE_FONT_PROPERTY, `'${fontName}'`);
  return setElementFont(fontName);
};

/**
 * What answers at the URL of a font that wouldn't load from it: FontFace
 * says only "NetworkError", both when its server can't be reached and when
 * it answers with an error (a 404). Not worth reporting if it can't be
 * reached for want of a network: a CDN that the user's network blocks or
 * can't get to (MMM-V2-3PR).
 */
const checkFontUrl = async (url: string) => {
  try {
    const response = await withTimeout(5000, (signal) =>
      fetchRaw(url, { method: 'HEAD', signal }),
    );
    return { report: true, status: response.status, statusError: null };
  } catch (error) {
    return {
      report: await shouldReportCaughtError(error, true),
      status: null,
      statusError: error instanceof Error ? error.message : String(error),
    };
  }
};

const setFallbackFont = async (
  fontName: FontName,
  url: string,
): Promise<boolean> => {
  // 'jw-icons-all' has no baked-in CDN URL: it's discovered dynamically via
  // updateJwIconsUrl(), so fontUrls['jw-icons-all'] is legitimately '' until
  // discovery succeeds (offline, first run, or a failed discovery fetch).
  // Loading a FontFace from a blank URL always rejects with a misleading
  // NetworkError; the underlying download failure is already reported by
  // getLocalFontPath(), so give up quietly instead of double-reporting.
  if (!url) return false;

  try {
    const fontFace = new FontFace(fontName, 'url("' + url + '")');
    await fontFace.load();
    document.fonts.add(fontFace);
    return true;
  } catch (e) {
    // Offline, the CDN can't be reached either: nothing to report, the font
    // is downloaded and cached once back online (as in getLocalFontPath()).
    if (!useCurrentStateStore().online) return false;
    const { report, status, statusError } = await checkFontUrl(url);
    if (report) {
      errorCatcher(e, {
        contexts: {
          fn: { fontName, name: 'setFallbackFont', status, statusError, url },
        },
      });
    }
    return false;
  }
};

const withTimeout = async <T>(
  ms: number,
  fn: (signal: AbortSignal) => Promise<T>,
): Promise<T> => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), ms);
  try {
    return await fn(controller.signal);
  } finally {
    clearTimeout(id);
  }
};

// The font's URL has to be discovered from WOL's CSS, and WOL couldn't be
// reached (offline, flaky connection, blocked) - an environmental failure,
// not a bug (MMM-V2-3H3).
class FontSourceUnreachableError extends Error {
  constructor(fontName: FontName, cause: unknown) {
    super(`Could not reach the source of font ${fontName}`, { cause });
    this.name = 'FontSourceUnreachableError';
  }
}

const resolveFontRequest = async (
  fontName: FontName,
  method: 'GET' | 'HEAD',
) => {
  const store = useJwStore();
  const originalUrl = store.fontUrls[fontName];

  const fetchFont = async (url: string) =>
    withTimeout(method === 'HEAD' ? 5000 : 30_000, (signal) =>
      fetchRaw(url, { method, signal }, method === 'HEAD'),
    );

  let resolvedUrl = originalUrl;
  // originalUrl can be empty for jw-icons-all and the two WT yeartext fonts
  // below (no static fallback — see jw.ts fontUrls getter), so skip
  // straight to discovering it below instead of issuing a fetch with an
  // empty URL.
  let response = resolvedUrl ? await fetchFont(resolvedUrl) : undefined;

  const isJwIcons = fontName === 'jw-icons-all';
  const isDynamicYeartextFont =
    fontName === 'Wt-BaeumMyungjo' || fontName === 'Wt-ClearText-Bold';

  let discoveryError: unknown;
  if (!response?.ok && (isJwIcons || isDynamicYeartextFont)) {
    discoveryError = isJwIcons
      ? await store.updateJwIconsUrl()
      : await store.updateYeartextFontUrls();
    const fallbackUrl = store.fontUrls[fontName];
    if (fallbackUrl && fallbackUrl !== originalUrl) {
      resolvedUrl = fallbackUrl;
      response = await fetchFont(resolvedUrl);
    }
  }

  if (!response && discoveryError !== undefined) {
    throw new FontSourceUnreachableError(fontName, discoveryError);
  }
  if (!response?.ok) {
    throw new Error(
      response
        ? `Failed to download font: ${response.statusText || response.status}`
        : `Could not resolve font URL for ${fontName}`,
    );
  }

  return { resolvedUrl, response };
};

const downloadFont = async (fontsDir: string, fontName: FontName) => {
  const { resolvedUrl, response } = await resolveFontRequest(fontName, 'GET');
  const buffer = Buffer.from(await (await response.blob()).arrayBuffer());
  const fontPath = getFontPath(
    fontsDir,
    fontName,
    getFontExtensionFromUrl(resolvedUrl),
  );
  await writeFile(fontPath, buffer);
  return fontPath;
};

export const getLocalFontPath = async (fontName: FontName) => {
  if (localFontPathPromises[fontName]) return localFontPathPromises[fontName];

  localFontPathPromises[fontName] = (async () => {
    const fontsDir = await getFontsPath();
    const existingFontPath = await getExistingLocalFontPath(fontsDir, fontName);

    if (existingFontPath) {
      return existingFontPath;
    }

    try {
      await ensureDir(fontsDir);
      return await downloadFont(fontsDir, fontName);
    } catch (error) {
      const fallbackPath = await getExistingLocalFontPath(fontsDir, fontName);
      const online = useCurrentStateStore().online;
      if (
        !(error instanceof FontSourceUnreachableError) &&
        (await shouldReportCaughtError(error, online))
      ) {
        errorCatcher(error, {
          contexts: {
            fn: {
              fontName,
              fontPath: fallbackPath,
              fontsDir,
              name: 'getLocalFontPath',
              url: useJwStore().fontUrls[fontName],
            },
          },
        });
      }

      if (!fallbackPath) {
        // Don't leave a rejected promise cached forever - a transient
        // failure (network blip during startup) would otherwise permanently
        // break this font for the rest of the session, since every later
        // call would keep returning this same rejection even after
        // connectivity is restored. Mirrors fontFacePromises's reset above.
        localFontPathPromises[fontName] = undefined;
        throw new Error(
          `Failed to download font ${fontName} and no local copy exists`,
          { cause: error },
        );
      }

      return fallbackPath;
    }
  })();

  return localFontPathPromises[fontName];
};
