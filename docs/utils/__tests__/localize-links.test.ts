import { describe, expect, it } from 'vitest';

import { localizeLink } from '../localize-links.ts';

const locales = new Set(['fr', 'pt-pt']);
const hasPage = (locale: string, page: string) =>
  page === 'user-guide' || (page === 'faq' && locale === 'pt-pt');
const localize = (href: string, locale: string) =>
  localizeLink(href, locale, locales, hasPage);

describe('localizeLink', () => {
  it.each([
    ['/user-guide', 'fr', '/fr/user-guide'],
    ['/user-guide#zoom', 'fr', '/fr/user-guide#zoom'],
    ['/faq.html?a=1#b', 'pt-pt', '/pt-pt/faq.html?a=1#b'],
    ['/', 'fr', '/fr/'],
  ])('localizes %s on a page in %s', (href, locale, expected) => {
    expect(localize(href, locale)).toBe(expected);
  });

  it.each([
    ['an English page', '/user-guide', 'root'],
    ['a link already in the language', '/fr/user-guide', 'fr'],
    ['a link to another language', '/pt-pt/faq', 'fr'],
    ['a page not translated yet', '/faq', 'fr'],
    ['a file', '/logo.svg', 'fr'],
    ['a file in a folder', '/demos/index.html', 'fr'],
    ['an anchor on the page', '#zoom', 'fr'],
    ['another site', 'https://zoom.us/user-guide', 'fr'],
  ])('leaves %s alone', (_, href, locale) => {
    expect(localize(href, locale)).toBe(href);
  });
});
