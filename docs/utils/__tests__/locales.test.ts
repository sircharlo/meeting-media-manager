import { readdir, readFile } from 'fs-extra';
import { resolve } from 'upath';
import { describe, expect, it } from 'vitest';

import { locales as localeOptions } from '../../../src/constants/locales.ts';
import docsMessages from '../../locales/index.ts';
import { camelToKebabCase } from '../general.ts';

describe('Locales', () => {
  it('should be defined and equal', async () => {
    const locales = localeOptions
      .map((l) => l.value)
      .sort((a, b) => a.localeCompare(b));
    const localesKebab = locales
      .map((element) => camelToKebabCase(element))
      .sort((a, b) => a.localeCompare(b));

    const messages = Object.keys(docsMessages).sort((a, b) =>
      a.localeCompare(b),
    );

    expect(locales).toEqual(messages);

    const allLocaleFiles = (await readdir(resolve(__dirname, '../../locales')))
      .filter((f) => f.endsWith('.json'))
      .map((f) => f.replace('.json', ''))
      .sort((a, b) => a.localeCompare(b));

    const inactiveLocaleFiles = allLocaleFiles.filter(
      (f) => !localesKebab.includes(f),
    );

    if (inactiveLocaleFiles.length) {
      console.warn('Unused locales:', inactiveLocaleFiles);
    }

    const allSrcFolders = (await readdir(resolve(__dirname, '../../src')))
      .filter((f) => f !== 'assets' && f !== 'public')
      .sort((a, b) => a.localeCompare(b));

    const inactiveSrcFolders = allSrcFolders.filter(
      (f) => !localesKebab.includes(f),
    );

    if (inactiveSrcFolders.length) {
      console.warn('Unused locale folders:', inactiveSrcFolders);
    }

    const localeFiles = allLocaleFiles.filter((f) => localesKebab.includes(f));

    expect(localesKebab).toEqual(localeFiles);

    const srcFolders = (await readdir(resolve(__dirname, '../../src')))
      .filter((f) => f !== 'assets' && f !== 'public')
      .filter((f) => localesKebab.includes(f))
      .sort((a, b) => a.localeCompare(b));

    expect(localesKebab).toEqual(srcFolders);
  });

  it('should have correct links', async () => {
    const localeUrls = await Promise.all(
      localeOptions.map(async (l) => {
        const locale = camelToKebabCase(l.value);
        const page = await readFile(
          resolve(__dirname, `../../src/${locale}/index.md`),
          'utf-8',
        );

        const links = [...page.matchAll(/link: (.+)/g)].map((m) => m[1]);

        return links.map((link) => {
          const slug =
            link?.replace(/^\/+/, '').split('/').findLast(Boolean) ?? link;
          return {
            link,
            linkPage: slug,
            locale,
          };
        });
      }),
    );

    localeUrls.flat().forEach((localeUrl) => {
      const { link, linkPage, locale } = localeUrl;
      if (link?.startsWith('https://')) return;
      const expectedLink = (locale: string, linkPage: string) => {
        if (locale === 'en') {
          return `/${linkPage}`;
        }
        return `/${locale}/${linkPage}`;
      };
      expect(link).toBe(expectedLink(locale, linkPage));
    });
  });

  it('should not have unused keys', async () => {
    const files = await Promise.all([
      readFile(resolve(__dirname, '../locales.ts'), 'utf-8'),
      readFile(resolve(__dirname, '../settings-reference.ts'), 'utf-8'),
      readFile(resolve(__dirname, '../../.vitepress/config.mts'), 'utf-8'),
      readFile(
        resolve(
          __dirname,
          '../../.vitepress/theme/components/DownloadPicker.vue',
        ),
        'utf-8',
      ),
      readFile(
        resolve(__dirname, '../../.vitepress/theme/components/AppPicture.vue'),
        'utf-8',
      ),
      readFile(
        resolve(__dirname, '../../.vitepress/theme/components/HomePage.vue'),
        'utf-8',
      ),
      readFile(
        resolve(
          __dirname,
          '../../.vitepress/theme/components/ZoomFilesGuide.vue',
        ),
        'utf-8',
      ),
      // The interactive demos (docs/demos) and the theme's component for them.
      readFile(
        resolve(
          __dirname,
          '../../.vitepress/theme/components/ZoomSetupDemo.vue',
        ),
        'utf-8',
      ),
      readFile(
        resolve(__dirname, '../../demos/zoom-display-setup/program.ts'),
        'utf-8',
      ),
      readFile(resolve(__dirname, '../../demos/_harness/protocol.ts'), 'utf-8'),
    ]);

    if (!docsMessages.en) {
      console.warn('English messages not found');
      return;
    }

    const keys = Object.keys(docsMessages.en);
    keys.forEach((key) => {
      const match = files.join(' ').includes(key);
      expect(match, `${key} not found`).toBe(true);
    });
  });
});
