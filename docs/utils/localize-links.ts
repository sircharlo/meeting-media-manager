import type { MarkdownRenderer } from 'vitepress';

import { getNewPlace } from './moved.ts';

type HasPage = (locale: string, page: string) => boolean;

/**
 * Points a root-relative page link at the same page in another language.
 * The English source links to "/user-guide#zoom", and translators keep that
 * link as it is: without this, a French page would send its readers to the
 * English user guide.
 * @param href The link, as written in the page.
 * @param localeIndex The page's language folder, or "root" for English.
 * @param localeIndexes Every language folder of the site.
 * @param hasPage Whether a language has a page, such as "user-guide": a new
 * one is in English only until it's translated, and that link stays.
 * @returns The link to use on the page.
 */
export const localizeLink = (
  href: string,
  localeIndex: string,
  localeIndexes: ReadonlySet<string>,
  hasPage: HasPage,
) => {
  if (localeIndex === 'root' || !href.startsWith('/')) return href;

  const end = href.search(/[?#]/);
  const path = end === -1 ? href : href.slice(0, end);
  const suffix = end === -1 ? '' : href.slice(end);
  const [first = '', ...rest] = path.slice(1).split('/');

  // Already in a language, perhaps another one on purpose.
  if (localeIndexes.has(first)) return href;
  if (path === '/') return `/${localeIndex}/${suffix}`;
  // Also not a page: a file such as "/logo.svg", the same in every language.
  if (
    rest.length ||
    !hasPage(localeIndex, first.replace(/\.(?:html|md)$/, ''))
  ) {
    return href;
  }
  return `/${localeIndex}${path}${suffix}`;
};

/**
 * Points a link to a page or a section that moved at its new place. A
 * translated page keeps its former links until its next translation arrives.
 * @param href The link, as written in the page.
 * @returns The link to use on the page.
 */
export const updateLink = (href: string) => {
  const match = /^(?:\/|\.\/)?([a-z-]+)(?:\.md|\.html)?(?:#(.*))?$/.exec(href);
  const place = match?.[1] && getNewPlace(match[1], match[2]);
  return place ? `/${place}` : href;
};

/**
 * Applies {@link updateLink} and {@link localizeLink} to every Markdown link of the site.
 * @param md VitePress's Markdown renderer.
 * @param localeIndexes Every language folder of the site.
 * @param hasPage Whether a language has a page.
 */
export const localizeMarkdownLinks = (
  md: MarkdownRenderer,
  localeIndexes: ReadonlySet<string>,
  hasPage: HasPage,
) => {
  md.core.ruler.push('localize-links', (state) => {
    const localeIndex: string = state.env.localeIndex ?? 'root';
    for (const token of state.tokens.flatMap((t) => t.children ?? [])) {
      const href = token.type === 'link_open' && token.attrGet('href');
      if (href) {
        token.attrSet(
          'href',
          localizeLink(updateLink(href), localeIndex, localeIndexes, hasPage),
        );
      }
    }
  });
};
