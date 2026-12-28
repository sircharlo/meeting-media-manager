import { exec } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { promisify } from 'node:util';
import { basename, join } from 'upath';
import { defineConfig } from 'vitepress';

const execPromise = promisify(exec);

import type { LanguageValue } from '../../src/constants/locales.ts';

import en from './../locales/en.json' with { type: 'json' };
import messages, { enabled, localeOptions } from './../locales/index.ts';
import { loadAppSettings } from './../utils/app-settings.ts';
import { showAppTexts } from './../utils/app-text.ts';
import { CANONICAL_URL, GH_REPO, GH_REPO_URL } from './../utils/constants.ts';
import { writeForwardingPages } from './../utils/forwarding-pages.ts';
import { camelToKebabCase, kebabToCamelCase } from './../utils/general.ts';
import { link, mapLocales, mapSearch } from './../utils/locales.ts';
import { localizeMarkdownLinks } from './../utils/localize-links.ts';
import { describePages } from './../utils/page-description.ts';
import { hasPage, SRC_DIR } from './../utils/pages.ts';
import { showSettingsReference } from './../utils/settings-reference.ts';

const appSettings = await loadAppSettings();

const base = `/${GH_REPO}/`;
// Pages that hold an interactive demo (docs/demos), in every language.
const DEMO_PAGES = new Set(['zoom-display-setup-demo.md']);
// Pages that keep the site's own description: their first paragraph doesn't
// say what they're about (the FAQ's is its first answer, the privacy policy's its date).
const PAGES_WITHOUT_DESCRIPTION = new Set(['faq.md', 'index.md', 'privacy.md']);
const localeIndexes = new Set(
  localeOptions
    .filter((l) => enabled.includes(l.value))
    .map((l) => camelToKebabCase(l.value)),
);
// Every language folder that isn't published, also one of a language M³ no
// longer offers: Crowdin's past exports of it stay in the repo.
const srcExclude = readdirSync(SRC_DIR, { withFileTypes: true })
  .filter((dir) => dir.isDirectory() && dir.name !== 'en')
  .filter((dir) => !localeIndexes.has(dir.name))
  .map((dir) => `${dir.name}/**/*.md`);

// When a page's file was first committed.
const getCreatedDate = async (filePath: string) => {
  try {
    const { stdout } = await execPromise(
      `git log --follow --format=%ad --date iso-strict ${join(SRC_DIR, filePath)} | tail -1`,
    );
    return stdout.trim();
  } catch {
    return undefined;
  }
};

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base,
  buildEnd: ({ outDir }) =>
    writeForwardingPages(
      outDir,
      ['en', ...localeIndexes],
      (locale, page) => `${base.slice(0, -1)}${link(locale, page)}`,
    ),
  cleanUrls: true,
  head: [
    // Favicon variants
    [
      'link',
      {
        href: `${base}icons/icon-128x128.png`,
        rel: 'icon',
        sizes: '128x128',
        type: 'image/png',
      },
    ],
    [
      'link',
      {
        href: `${base}icons/icon-96x96.png`,
        rel: 'icon',
        sizes: '96x96',
        type: 'image/png',
      },
    ],
    [
      'link',
      {
        href: `${base}icons/icon-32x32.png`,
        rel: 'icon',
        sizes: '32x32',
        type: 'image/png',
      },
    ],
    [
      'link',
      {
        href: `${base}icons/icon-16x16.png`,
        rel: 'icon',
        sizes: '16x16',
        type: 'image/png',
      },
    ],
    ['link', { href: `${base}favicon.ico`, rel: 'icon', type: 'image/ico' }],
    [
      'link',
      {
        href: `${base}logo.svg`,
        rel: 'icon',
        type: 'image/svg+xml',
      },
    ],

    // General meta tags
    ['meta', { content: 'light dark', name: 'color-scheme' }],
    ['meta', { content: '#3075F2', name: 'theme-color' }],
    ['meta', { content: 'yes', name: 'mobile-web-app-capable' }],
    ['meta', { content: 'telephone=no', name: 'format-detection' }],
    [
      'meta',
      { content: `${base}browserconfig.xml`, name: 'msapplication-config' },
    ],

    // Apple meta tags
    ['meta', { content: 'yes', name: 'apple-mobile-web-app-capable' }],
    [
      'meta',
      { content: 'black', name: 'apple-mobile-web-app-status-bar-style' },
    ],

    // Twitter meta tags
    ['meta', { content: 'summary_large_image', name: 'twitter:card' }],
    [
      'meta',
      {
        content: `${CANONICAL_URL}m3-project-cover.png`,
        name: 'twitter:image',
      },
    ],
    ['meta', { content: 'M³ project cover', name: 'twitter:image:alt' }],

    // Project cover og image
    [
      'meta',
      { content: `${CANONICAL_URL}m3-project-cover.png`, property: 'og:image' },
    ],
    ['meta', { content: 'image/png', property: 'og:image:type' }],
    ['meta', { content: '1442', property: 'og:image:width' }],
    ['meta', { content: '865', property: 'og:image:height' }],
    ['meta', { content: 'M³ project cover', property: 'og:image:alt' }],
  ],
  lastUpdated: true,
  locales: mapLocales(),
  markdown: {
    config: (md) => {
      showSettingsReference(md, appSettings, (locale) => ({
        ...en,
        ...messages[kebabToCamelCase(locale) as LanguageValue],
      }));
      showAppTexts(md);
      localizeMarkdownLinks(md, localeIndexes, hasPage);
      describePages(
        md,
        (path) => !PAGES_WITHOUT_DESCRIPTION.has(path.split('/').at(-1) ?? ''),
      );
      // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
      const fence = md.renderer.rules.fence!;
      md.renderer.rules.fence = function (tokens, idx, options, env, self) {
        const { localeIndex = 'root' } = env;
        const locale: LanguageValue =
          localeIndex === 'root'
            ? 'en'
            : (kebabToCamelCase(localeIndex) as LanguageValue);
        const codeCopyButtonTitle = (() =>
          messages[locale]?.codeCopyButtonTitle ||
          messages?.en?.codeCopyButtonTitle)();
        return fence(tokens, idx, options, env, self).replace(
          '<button title="Copy Code" class="copy"></button>',
          `<button title="${codeCopyButtonTitle}" class="copy"></button>`,
        );
      };
    },
    image: { lazyLoad: true },
  },
  rewrites: { 'en/:rest*': ':rest*' },
  sitemap: { hostname: CANONICAL_URL },
  srcDir: './src',
  srcExclude,
  themeConfig: {
    externalLinkIcon: true,
    logo: '/logo.svg',
    search: mapSearch(),
    socialLinks: [{ ariaLabel: 'GitHub', icon: 'github', link: GH_REPO_URL }],
  },
  async transformPageData(pageData) {
    const canonicalUrl = `${CANONICAL_URL}${pageData.relativePath}`
      .replace(/index\.md$/, '')
      .replace(/\.md$/, '');

    const pageLang = pageData.relativePath.split('/')[0];
    const messageLocale = kebabToCamelCase(pageLang) as LanguageValue;
    const isEnglish = pageData.relativePath.split('/').length === 1;
    const pageName = basename(pageData.relativePath, '.md');

    // The demo page gives the "On this page" column's room to the demo, for
    // its text to stay readable. Set here, not in the page's frontmatter,
    // which Crowdin translates.
    if (DEMO_PAGES.has(pageData.relativePath.split('/').at(-1) ?? '')) {
      pageData.frontmatter.aside = false;
    }

    const createdDate = await getCreatedDate(pageData.filePath);

    const lastUpdated = (
      pageData.lastUpdated ? new Date(pageData.lastUpdated) : new Date()
    ).toISOString();

    const description: string | undefined = pageData.frontmatter.description;

    let title = `${pageData.title} | M³ docs`;

    if (pageData.frontmatter.layout === 'home') {
      title =
        (isEnglish ? messages?.en?.title : messages[messageLocale]?.title) ||
        '';

      // The home page is a component (theme/components/HomePage.vue), its text
      // in docs/locales: a language whose page still has the former hero and
      // features shows neither.
      delete pageData.frontmatter.features;
      delete pageData.frontmatter.hero;
    }

    pageData.frontmatter.head ??= [];
    pageData.frontmatter.head.push(
      // Site name
      [
        'meta',
        {
          content: messages[isEnglish ? 'en' : messageLocale]?.title,
          name: 'application-name',
        },
      ],
      [
        'meta',
        {
          content: messages[isEnglish ? 'en' : messageLocale]?.title,
          name: 'apple-mobile-web-app-title',
        },
      ],
      [
        'meta',
        {
          content: messages[isEnglish ? 'en' : messageLocale]?.title,
          property: 'og:site_name',
        },
      ],

      // Page url
      ['link', { href: canonicalUrl, rel: 'canonical' }],
      ['meta', { content: canonicalUrl, property: 'og:url' }],

      // Page type
      [
        'meta',
        {
          content:
            pageData.frontmatter.layout === 'home' ? 'website' : 'article',
          property: 'og:type',
        },
      ],

      // Page last updated
      ['meta', { content: lastUpdated, property: 'og:updated_time' }],
      ['meta', { content: lastUpdated, property: 'article:modified_time' }],

      // Page title
      [
        'meta',
        {
          content: title,
          name: 'twitter:title',
        },
      ],
      [
        'meta',
        {
          content: title,
          property: 'og:title',
        },
      ],

      // Page default locale
      [
        'link',
        {
          href: isEnglish
            ? canonicalUrl
            : canonicalUrl.replace(`/${pageLang}/`, '/'),
          hreflang: 'x-default',
          rel: 'alternate',
        },
      ],

      // The languages the page exists in
      ...localeOptions
        .filter((l) => l.value === 'en' || enabled.includes(l.value))
        .filter((l) => hasPage(camelToKebabCase(l.value), pageName))
        .map((l): [string, Record<string, string>] => {
          const lang = camelToKebabCase(l.value);
          return [
            'link',
            {
              href: (isEnglish
                ? `${CANONICAL_URL}${lang}/${pageData.relativePath.replace('index.md', '').replace('.md', '')}`
                : canonicalUrl.replace(`/${pageLang}/`, `/${lang}/`)
              ).replace('/en/', '/'),
              hreflang: lang,
              rel: 'alternate',
            },
          ];
        }),
      [
        'script',
        {},
        `
        {
          const firstVisit = sessionStorage.getItem('firstVisit') !== 'false';
          const parts = window.location.pathname.split('/');
          const isEnglish = parts.length === 3;

          if (firstVisit && isEnglish) {
            const langs = [${localeOptions.filter((l) => enabled.includes(l.value)).map((l) => `"${camelToKebabCase(l.value)}"`)}]

            function mapLang(lang) {
              switch (lang) {
                case 'zh':
                case 'zh-CN':
                case 'zh-TW':
                  return 'cmn-hans';
                default:
                  return lang.toLowerCase();
              }
            }

            let match;
            navigator.languages.forEach((lang) => {
              const mapped = mapLang(lang);
              if (!match) match = langs.find((l) => l === mapped);
              if (!match) match = langs.find((l) => l === mapped.split('-')[0]);
            })

            if (match) {
              sessionStorage.setItem('firstVisit', false);
              const page = isEnglish ? parts[2] : parts[3]
              window.location.pathname = "${base}" + (match !== 'en' ? match + '/' : '') + page
            }
          }
        }
        `,
      ],
    );

    if (description) {
      pageData.frontmatter.head.push(
        ['meta', { content: description, property: 'og:description' }],
        ['meta', { content: description, name: 'twitter:description' }],
      );
    }

    if (createdDate) {
      pageData.frontmatter.head.push(
        // Page published time
        ['meta', { content: createdDate, property: 'article:published_time' }],
      );
    }
  },
});
