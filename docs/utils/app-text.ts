import type { MarkdownRenderer } from 'vitepress';

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'upath';

import { SRC_DIR } from './pages.ts';

const APP_I18N_DIR = fileURLToPath(new URL('../../src/i18n', import.meta.url));

type Messages = Partial<Record<string, string>>;

const catalogs = new Map<string, Messages>();

const getMessages = (locale: string) => {
  let messages = catalogs.get(locale);
  if (!messages) {
    const path = join(APP_I18N_DIR, `${locale}.json`);
    messages = existsSync(path)
      ? (JSON.parse(readFileSync(path, 'utf-8')) as Messages)
      : {};
    catalogs.set(locale, messages);
  }
  return messages;
};

// Vue I18n's links to another text (@:key or @:{'key'}) and its literals ({'@'}).
const LINK = /@:(?:\{'([^']+)'\}|([\w-]+(?:\.[\w-]+)*))/g;
const LITERAL = /\{'([^']*)'\}/g;

/**
 * A text of the app, such as a button's label, as M³ shows it.
 * @param locale The language's folder, such as "fr".
 * @param key The text's key in src/i18n.
 * @returns The text, in English when it isn't translated.
 * @throws When the app has no such text: a page names a button that's gone.
 */
export const getAppText = (locale: string, key: string): string => {
  // Crowdin exports a text that isn't translated yet as an empty one.
  const text = getMessages(locale)[key] || getMessages('en')[key];
  if (!text) throw new Error(`M³ has no text "${key}" (src/i18n/en.json)`);
  return text
    .replaceAll(LINK, (_link, quoted?: string, bare?: string) =>
      getAppText(locale, quoted ?? bare ?? ''),
    )
    .replaceAll(LITERAL, '$1');
};

const pageLocales = new Set(
  readdirSync(SRC_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name),
);

/**
 * The language of a page that's being rendered.
 * @param env The renderer's environment, for a page or the search index.
 * @returns The language's folder, "en" for the pages at the site's root.
 */
export const getPageLocale = (env: { relativePath?: string }) => {
  const folder = env.relativePath?.split('/')[0] ?? '';
  return pageLocales.has(folder) ? folder : 'en';
};

const APP_TEXT = /^app:([\w.-]+)$/;

/**
 * Shows M³'s own texts in the pages: `app:refresh` in a page becomes the
 * label of that button, in bold, in the reader's language. Written as code,
 * which Crowdin keeps as it is, so that translators never have to look up nor
 * translate a label, and a label that changes in M³ changes here too.
 * @param md VitePress's Markdown renderer.
 */
export const showAppTexts = (md: MarkdownRenderer) => {
  md.core.ruler.push('app-texts', (state) => {
    const locale = getPageLocale(state.env);
    for (const token of state.tokens.flatMap((t) => t.children ?? [])) {
      const key =
        token.type === 'code_inline' && APP_TEXT.exec(token.content)?.[1];
      if (key) {
        token.type = 'html_inline';
        token.content = `<strong class="app-text">${md.utils.escapeHtml(getAppText(locale, key))}</strong>`;
      }
    }
  });
};
