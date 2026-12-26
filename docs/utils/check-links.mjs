// Checks the built site (docs/.vitepress/dist): every internal link must
// lead to a page, a file and an anchor that exist, and a page's own text must
// not send its reader to another language. VitePress's own dead link check
// knows nothing of anchors, nor of languages.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative } from 'upath';

import pkg from '../../package.json' with { type: 'json' };

const BASE = new URL(pkg.homepage).pathname;

/**
 * Finds the broken links of a set of pages.
 * @param {Map<string, string>} pages Each page's HTML, by its path in the
 * site without ".html", such as "fr/user-guide".
 * @param {(path: string) => boolean} fileExists Whether the site has a file.
 * @param {string} base The site's base path.
 * @returns {string[]} A line per problem.
 */
export const findBrokenLinks = (pages, fileExists, base = BASE) => {
  const ids = new Map(
    [...pages].map(([path, html]) => [
      path,
      new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])),
    ]),
  );
  const locales = new Set(
    [...pages.keys()]
      .filter((p) => p.includes('/'))
      .map((p) => p.split('/')[0]),
  );
  const localeOf = (path) => {
    const first = path.split('/')[0];
    return locales.has(first) ? first : 'en';
  };

  const checkLink = (page, rawHref, inText) => {
    const url = new URL(
      rawHref.replaceAll('&amp;', '&'),
      `https://docs.invalid${base}${page}`,
    );
    if (url.hostname !== 'docs.invalid') return undefined;
    if (!url.pathname.startsWith(base)) return 'leads outside the site';

    let path = decodeURIComponent(url.pathname.slice(base.length));
    if (path === '' || path.endsWith('/')) path += 'index';
    // A file, such as a picture or an interactive demo.
    if (!pages.has(path) && fileExists(path)) return undefined;
    path = path.replace(/\.html$/, '');
    if (!pages.has(path)) return 'no such page';

    const anchor = decodeURIComponent(url.hash.slice(1));
    if (anchor && !ids.get(path).has(anchor)) return 'no such anchor';
    const locale = localeOf(page);
    if (!inText || localeOf(path) === locale) return undefined;
    // Fine for a page that isn't translated yet.
    const name = path.split('/').at(-1);
    const own = locale === 'en' ? name : `${locale}/${name}`;
    return pages.has(own) ? 'leads to another language' : undefined;
  };

  const problems = new Set();
  for (const [page, html] of pages) {
    const text = /<main[\s\S]*<\/main>/.exec(html)?.[0] ?? '';
    for (const [source, inText] of [
      [html, false],
      [text, true],
    ]) {
      for (const [, href] of source.matchAll(/<a\s[^>]*?href="([^"]*)"/g)) {
        const problem = checkLink(page, href, inText);
        if (problem) problems.add(`${page}: ${href} (${problem})`);
      }
    }
  }
  return [...problems];
};

const run = () => {
  const dist = fileURLToPath(new URL('../.vitepress/dist', import.meta.url));
  if (!existsSync(dist)) {
    throw new Error('Build the docs first: yarn docs:build');
  }
  const pages = new Map(
    readdirSync(dist, { recursive: true, withFileTypes: true })
      .filter((f) => f.isFile() && f.name.endsWith('.html'))
      .map((f) => relative(dist, join(f.parentPath, f.name)))
      .filter((path) => !path.startsWith('demos/') && path !== '404.html')
      .map((path) => [
        path.replace(/\.html$/, ''),
        readFileSync(join(dist, path), 'utf-8'),
      ]),
  );
  const problems = findBrokenLinks(pages, (path) =>
    existsSync(join(dist, path)),
  );
  if (problems.length) {
    process.stderr.write(
      `${problems.length} broken links:\n${problems.join('\n')}\n`,
    );
    process.exitCode = 1;
    return;
  }
  process.stdout.write(`The links of ${pages.size} pages are all fine.\n`);
};

// Only when run as a script, not when a test imports it.
if (process.argv[1]?.replaceAll('\\', '/').endsWith('/check-links.mjs')) run();
