import type { LocaleMessageDictionary, VueMessageType } from 'vue-i18n';

import type docsEnglish from '../../locales/en.json';

import { i18n } from './i18n';

// The demos speak the page's language, with Crowdin's translations: the
// app's own strings (src/i18n, precompiled like the app's), and, for what the
// app doesn't have (the sample program's media titles), the docs' strings
// (docs/locales). Only the page's language and English are downloaded.

export type DocsKey = keyof typeof docsEnglish;
type DocsMessages = Partial<Record<DocsKey, string>>;

const APP_CATALOGS = '../../../src/i18n';
const DOCS_CATALOGS = '../../locales';

const appCatalogs = import.meta.glob<{
  default: LocaleMessageDictionary<VueMessageType>;
}>('../../../src/i18n/*.json');
const docsCatalogs = import.meta.glob<{ default: DocsMessages }>(
  '../../locales/*.json',
);

/** A language as the docs name it (pt-pt, cmn-hans), as the app does. */
export const toAppLocale = (lang: string) =>
  lang.replaceAll(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());

/** Whether the app speaks this language (as the docs name it). */
export const isAppLanguage = (lang: string) =>
  `${APP_CATALOGS}/${lang}.json` in appCatalogs;

const loadAppCatalog = async (lang: string) =>
  (await appCatalogs[`${APP_CATALOGS}/${lang}.json`]?.())?.default;

const loadDocsCatalog = async (lang: string) =>
  (await docsCatalogs[`${DOCS_CATALOGS}/${lang}.json`]?.())?.default ?? {};

let docsMessages: DocsMessages = {};

/**
 * Loads the page's language (as the docs name it), English filling in what
 * isn't translated yet, and makes it the app's language.
 */
export const loadMessages = async (lang: string) => {
  const [appEnglish, appLocal, docsEnglishMessages, docsLocal] =
    await Promise.all([
      loadAppCatalog('en'),
      lang === 'en' ? undefined : loadAppCatalog(lang),
      loadDocsCatalog('en'),
      lang === 'en' ? {} : loadDocsCatalog(lang),
    ]);
  if (appEnglish) i18n.global.setLocaleMessage('en', appEnglish);
  if (appLocal) {
    i18n.global.setLocaleMessage(toAppLocale(lang), appLocal);
    i18n.global.locale.value = toAppLocale(lang);
  }
  docsMessages = { ...docsEnglishMessages, ...docsLocal };
};

/** A docs string, with its {placeholders} filled in. */
export const docsText = (
  key: DocsKey,
  values: Record<string, number | string> = {},
) =>
  Object.entries(values).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    docsMessages[key] ?? key,
  );
