import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'upath';

/** The folder of the site's pages, one subfolder per language. */
export const SRC_DIR = fileURLToPath(new URL('../src', import.meta.url));

const pagePath = (locale: string, page: string) =>
  join(SRC_DIR, locale, `${page}.md`);

/**
 * Whether a page exists in a language.
 * @param locale The language's folder, such as "fr".
 * @param page The page's name, such as "user-guide".
 * @returns True when it does.
 */
export const hasPage = (locale: string, page: string) =>
  existsSync(pagePath(locale, page));

/**
 * A page's title in a language: its first heading, so that the menus always
 * name a page as the page itself does. In English until it's translated.
 * @param locale The language's folder, such as "fr".
 * @param page The page's name, such as "user-guide".
 * @returns The title.
 */
export const getPageTitle = (locale: string, page: string) => {
  const path = pagePath(hasPage(locale, page) ? locale : 'en', page);
  const heading = /^# (.+)$/m.exec(readFileSync(path, 'utf-8'))?.[1] ?? page;
  return heading.replace(/\{#[^{}]*\}/, '').trim();
};
