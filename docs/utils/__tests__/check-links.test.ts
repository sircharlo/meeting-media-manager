import { describe, expect, it } from 'vitest';

import { findBrokenLinks } from '../check-links.mjs';

const check = (pages: Record<string, string>) =>
  findBrokenLinks(
    new Map(Object.entries(pages)),
    (path) => ['demos/a/index.html', 'logo.svg'].includes(path),
    '/m3/',
  );
const link = (href: string) => `<main><a class="x" href="${href}">a</a></main>`;

describe('findBrokenLinks', () => {
  it('accepts pages, anchors, files and other sites', () => {
    expect(
      check({
        'fr/faq': '<h2 id="été">a</h2>',
        'fr/index': [
          '/m3/fr/faq#%C3%A9t%C3%A9',
          '/m3/fr/',
          './faq.html',
          '/m3/logo.svg',
          '/m3/demos/a/index.html?lang=fr&amp;dark=0',
          'https://zoom.us/a',
        ]
          .map(link)
          .join(''),
      }),
    ).toEqual([]);
  });

  it.each([
    ['/m3/missing', 'no such page'],
    ['/m3/faq#missing', 'no such anchor'],
    ['/elsewhere', 'leads outside the site'],
    ['/m3/fr/index', 'leads to another language'],
  ])('reports %s', (href, problem) => {
    expect(check({ faq: '', 'fr/index': '', index: link(href) })).toEqual([
      `index: ${href} (${problem})`,
    ]);
  });

  it("accepts a link to a page that isn't translated yet", () => {
    expect(check({ 'fr/index': link('/m3/new'), new: '' })).toEqual([]);
  });

  it("lets a page's menus lead to other languages", () => {
    expect(
      check({ 'fr/index': '', index: '<nav><a href="/m3/fr/">Fr</a></nav>' }),
    ).toEqual([]);
  });
});
