import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'upath';

import { CANONICAL_URL } from './constants.ts';
import { MOVED_PAGES } from './moved.ts';

type Link = (locale: string, page: string) => string;

/**
 * The page left at the address of one that no longer exists: it sends its
 * visitor to the new place, the right section included.
 * GitHub Pages can't redirect by itself, and it never sees the anchor.
 * @param name The former page's name, such as "user-guide".
 * @param locale The language's folder, such as "fr".
 * @param link Makes the address of a page in a language, from the root of the
 * domain; the English one's while it isn't translated.
 * @returns The page's HTML.
 */
export const getForwardingPage = (name: string, locale: string, link: Link) => {
  const moved = MOVED_PAGES[name];
  if (!moved) throw new Error(`${name} isn't a page that moved`);

  const address = (place: string) => {
    const [page = '', anchor] = place.split('#');
    return `${link(locale, page)}${anchor ? `#${anchor}` : ''}`;
  };
  const target = address(moved.page);
  // The page alone: a translation may not have the section yet.
  const page = target.replace(/#.*$/, '');
  const sections = Object.fromEntries(
    Object.entries(moved.sections).map(([anchor, place]) => [
      anchor,
      address(place),
    ]),
  );
  return `<!doctype html>
<html lang="${locale}">
  <head>
    <meta charset="utf-8" />
    <title>M³</title>
    <link rel="canonical" href="${new URL(page, CANONICAL_URL).href}" />
    <script>
      const sections = new Map(Object.entries(${JSON.stringify(sections)}));
      location.replace(sections.get(location.hash.slice(1)) ?? ${JSON.stringify(target)});
    </script>
    <noscript><meta http-equiv="refresh" content="0; url=${page}" /></noscript>
  </head>
  <body>
    <a href="${page}">M³</a>
  </body>
</html>
`;
};

/**
 * Writes the forwarding page of every page that moved, in every language.
 * @param outDir The built site's folder.
 * @param locales The languages' folders, English included.
 * @param link Makes the address of a page in a language.
 */
export const writeForwardingPages = async (
  outDir: string,
  locales: readonly string[],
  link: Link,
) => {
  await Promise.all(
    locales.flatMap((locale) =>
      Object.keys(MOVED_PAGES).map(async (name) => {
        const folder = locale === 'en' ? '' : locale;
        const file = join(outDir, folder, `${name}.html`);
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, getForwardingPage(name, locale, link));
      }),
    ),
  );
};
