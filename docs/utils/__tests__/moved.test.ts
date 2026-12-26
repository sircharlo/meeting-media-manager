import { readFileSync } from 'node:fs';
import { join } from 'upath';
import { beforeAll, describe, expect, it } from 'vitest';

import en from '../../locales/en.json' with { type: 'json' };
import { loadAppSettings } from '../app-settings.ts';
import { getForwardingPage } from '../forwarding-pages.ts';
import { localizeLink, updateLink } from '../localize-links.ts';
import { getNewPlace, MOVED_PAGES, MOVED_SECTIONS } from '../moved.ts';
import { hasPage, SRC_DIR } from '../pages.ts';
import { getSettingsReference } from '../settings-reference.ts';

const getAnchors = (markdown: string) =>
  new Set([...markdown.matchAll(/\{#([\w-]+)\}/g)].map(([, id]) => id));

describe('moved pages and sections', () => {
  const places = [
    ...Object.values(MOVED_PAGES).flatMap((moved) => [
      moved.page,
      ...Object.values(moved.sections),
    ]),
    ...Object.values(MOVED_SECTIONS).flatMap((moved) => Object.values(moved)),
  ];
  let settingsAnchors: Set<string | undefined>;

  beforeAll(async () => {
    settingsAnchors = getAnchors(
      getSettingsReference(await loadAppSettings(), 'en', en),
    );
  });

  const read = (page: string) =>
    readFileSync(join(SRC_DIR, 'en', `${page}.md`), 'utf-8');

  it.each([...new Set(places)])('%s exists', (place) => {
    const [page = '', anchor] = place.split('#');
    expect(hasPage('en', page)).toBe(true);
    if (!anchor) return;
    const anchors =
      page === 'settings-guide' ? settingsAnchors : getAnchors(read(page));
    expect(anchors).toContain(anchor);
  });

  it('only lists pages and sections that are really gone', () => {
    for (const page of Object.keys(MOVED_PAGES)) {
      expect(hasPage('en', page)).toBe(false);
    }
    for (const [page, sections] of Object.entries(MOVED_SECTIONS)) {
      const anchors =
        page === 'settings-guide' ? settingsAnchors : getAnchors(read(page));
      for (const anchor of Object.keys(sections)) {
        expect(anchors).not.toContain(anchor);
      }
    }
  });

  it('says where a page or a section is now', () => {
    expect(getNewPlace('user-guide', 'zoom-part-steps')).toBe(
      'zoom-obs#remote-part',
    );
    expect(getNewPlace('user-guide', 'never-existed')).toBe('set-up');
    expect(getNewPlace('faq', 'faq-update-interrupted')).toBe(
      'fix-a-problem#update',
    );
    expect(getNewPlace('faq', 'terms-of-use')).toBeUndefined();
    expect(getNewPlace('faq')).toBeUndefined();
    expect(getNewPlace('constructor', 'toString')).toBeUndefined();
  });

  it.each([
    ['user-guide', '/set-up'],
    ['./user-guide.md#zoom-pan', '/run-a-meeting#show'],
    ['/faq#zoom-setup', '/zoom-obs'],
    ['/faq#terms-of-use', '/faq#terms-of-use'],
    ['https://example.com/user-guide', 'https://example.com/user-guide'],
    ['#zoom-pan', '#zoom-pan'],
  ])('updates the link %s of a page', (href, expected) => {
    expect(updateLink(href)).toBe(expected);
  });

  it('keeps an updated link in the language of its page', () => {
    expect(
      localizeLink(updateLink('user-guide'), 'fr', new Set(['fr']), () => true),
    ).toBe('/fr/set-up');
  });
});

describe('getForwardingPage', () => {
  const html = getForwardingPage(
    'user-guide',
    'fr',
    (locale, page) => `/base/${locale}/${page}`,
  );

  it('sends each section to its new place, and the rest to the new page', () => {
    expect(html).toContain('"zoom-part-steps":"/base/fr/zoom-obs#remote-part"');
    expect(html).toContain('?? "/base/fr/set-up"');
  });

  it('leads to the new page without scripts too', () => {
    expect(html).toContain('content="0; url=/base/fr/set-up"');
    expect(html).toContain('<a href="/base/fr/set-up">');
  });

  it('refuses a page that did not move', () => {
    expect(() => getForwardingPage('download', 'fr', () => '')).toThrow(
      "download isn't a page that moved",
    );
  });
});
