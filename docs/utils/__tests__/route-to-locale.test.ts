import type { DefaultTheme } from 'vitepress';

import { describe, expect, it, vi } from 'vitest';

import { routeToLocale } from '../locales.ts';

vi.mock('../api.ts', () => ({ fetchLatestVersion: async () => 'v1.2.3' }));

type RoutingArguments = Parameters<DefaultTheme.I18nRouting>;

const data = {
  site: {
    value: {
      locales: {
        fr: { themeConfig: { untranslatedPages: ['timer'] } },
        root: { themeConfig: { untranslatedPages: [] } },
      },
    },
  },
} as unknown as RoutingArguments[0];

const routeOf = (relativePath: string, hash = '') =>
  ({ data: { relativePath }, hash }) as RoutingArguments[1];

describe('routeToLocale', () => {
  it('leads to the same page in the other language', () => {
    expect(routeToLocale(data, routeOf('download.md', '#install'), 'fr')).toBe(
      '/fr/download#install',
    );
    expect(routeToLocale(data, routeOf('fr/download.md'), 'root')).toBe(
      '/download',
    );
  });

  it("leads to the language's home page from another home page", () => {
    expect(routeToLocale(data, routeOf('index.md'), 'fr')).toBe('/fr/');
    expect(routeToLocale(data, routeOf('fr/index.md'), 'root')).toBe('/');
  });

  it('leads to the home page while a page is not translated', () => {
    expect(routeToLocale(data, routeOf('timer.md', '#hand'), 'fr')).toBe(
      '/fr/',
    );
  });
});
