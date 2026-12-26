import type { MarkdownRenderer } from 'vitepress';

/**
 * Points a root-relative page link at the same page in another language.
 * The English source links to "/user-guide#zoom", and translators keep that
 * link as it is: without this, a French page would send its readers to the
 * English user guide.
 * @param href The link, as written in the page.
 * @param localeIndex The page's language folder, or "root" for English.
 * @param localeIndexes Every language folder of the site.
 * @param pages The names of the site's pages, such as "user-guide".
 * @returns The link to use on the page.
 */
export const localizeLink = (
  href: string,
  localeIndex: string,
  localeIndexes: ReadonlySet<string>,
  pages: ReadonlySet<string>,
) => {
  if (localeIndex === 'root' || !href.startsWith('/')) return href;

  const end = href.search(/[?#]/);
  const path = end === -1 ? href : href.slice(0, end);
  const suffix = end === -1 ? '' : href.slice(end);
  const [first = '', ...rest] = path.slice(1).split('/');

  // Already in a language, perhaps another one on purpose.
  if (localeIndexes.has(first)) return href;
  if (path === '/') return `/${localeIndex}/${suffix}`;
  // Not a page: a file such as "/logo.svg" is the same in every language.
  if (rest.length || !pages.has(first.replace(/\.(?:html|md)$/, ''))) {
    return href;
  }
  return `/${localeIndex}${path}${suffix}`;
};

/**
 * Applies {@link localizeLink} to every Markdown link of the site.
 * @param md VitePress's Markdown renderer.
 * @param localeIndexes Every language folder of the site.
 * @param pages The names of the site's pages.
 */
export const localizeMarkdownLinks = (
  md: MarkdownRenderer,
  localeIndexes: ReadonlySet<string>,
  pages: ReadonlySet<string>,
) => {
  md.core.ruler.push('localize-links', (state) => {
    const localeIndex: string = state.env.localeIndex ?? 'root';
    for (const token of state.tokens.flatMap((t) => t.children ?? [])) {
      const href = token.type === 'link_open' && token.attrGet('href');
      if (href) {
        token.attrSet(
          'href',
          localizeLink(href, localeIndex, localeIndexes, pages),
        );
      }
    }
  });
};
