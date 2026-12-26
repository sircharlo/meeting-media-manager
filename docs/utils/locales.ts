import type {
  DefaultTheme,
  LocaleConfig,
  LocaleSpecificConfig,
} from 'vitepress';

import enBase from './../locales/en.json' with { type: 'json' };
import messages, { enabled, localeOptions } from './../locales/index.ts';
import { fetchLatestVersion } from './api.ts';
import { AUTHOR, GH_ISSUES, GH_REPO_URL } from './constants.ts';
import { camelToKebabCase } from './general.ts';
import { getPageTitle, getUntranslatedPages, hasPage } from './pages.ts';

export type MessageSchema = typeof enBase;

export interface ThemeConfig extends DefaultTheme.Config {
  /** The pages the site's own components link to in English for now. */
  untranslatedPages: string[];
}

interface ButtonTranslations {
  buttonAriaLabel?: string;
  buttonText?: string;
}

interface FooterTranslations {
  closeKeyAriaLabel?: string;
  closeText?: string;
  navigateDownKeyAriaLabel?: string;
  navigateText?: string;
  navigateUpKeyAriaLabel?: string;
  selectKeyAriaLabel?: string;
  selectText?: string;
}

//Re-created LocalSearchTranslations from ../../node_modules/vitepress/types/local-search.d.ts
interface LocalSearchTranslations {
  button?: ButtonTranslations;
  modal?: ModalTranslations;
}

interface ModalTranslations {
  backButtonTitle?: string;
  displayDetails?: string;
  footer?: FooterTranslations;
  noResultsText?: string;
  resetButtonTitle?: string;
}

const withDefaults = (
  msg: Partial<MessageSchema> | undefined,
): MessageSchema => ({ ...enBase, ...msg });

const latestVersion = await fetchLatestVersion();

const mapLocale = (
  lang: string,
  label: string,
  msg: MessageSchema,
): LocaleSpecificConfig<DefaultTheme.Config> & {
  label: string;
  link?: string;
} => ({
  description: msg.description,
  head: [
    // Site description
    ['meta', { content: msg.description, property: 'og:description' }],
    ['meta', { content: msg.description, name: 'twitter:description' }],

    // Current locale and alternate locales
    ['meta', { content: lang, property: 'og:locale' }],
    ...localeOptions
      .filter(
        (l) =>
          l.label !== label && (l.value === 'en' || enabled.includes(l.value)),
      )
      .map((l): [string, Record<string, string>] => [
        'meta',
        {
          content: camelToKebabCase(l.value),
          // VitePress keeps only the last of the tags with the same
          // property, unless each has an ID.
          id: `og-locale-${camelToKebabCase(l.value)}`,
          property: 'og:locale:alternate',
        },
      ]),

    // Translate the "Copied" message in code blocks
    [
      'style',
      {},
      `:lang(${lang}) {--vp-code-copy-copied-text-content: '${msg.copied}'}`,
    ],
  ],
  label,
  lang,
  themeConfig: mapThemeConfig(lang, msg, latestVersion),
  title: msg.title,
});

export const mapLocales = (): LocaleConfig<DefaultTheme.Config> => {
  const locales: LocaleConfig<DefaultTheme.Config> = {
    root: mapLocale('en', 'English', withDefaults(messages.en)),
  };

  localeOptions
    .filter((l) => enabled.includes(l.value))
    .forEach((locale) => {
      const lang = camelToKebabCase(locale.value);
      const msg = withDefaults(messages[locale.value]);
      locales[lang] = mapLocale(lang, locale.label, msg);
    });

  return locales;
};

const mapSearchTranslations = (
  msg: MessageSchema,
): LocalSearchTranslations => ({
  button: { buttonAriaLabel: msg.search, buttonText: msg.search },
  modal: {
    backButtonTitle: msg.backButtonTitle,
    displayDetails: msg.displayDetails,
    footer: {
      closeKeyAriaLabel: msg.esc,
      closeText: msg.closeText,
      navigateDownKeyAriaLabel: msg.arrowDown,
      navigateText: msg.navigateText,
      navigateUpKeyAriaLabel: msg.arrowUp,
      selectKeyAriaLabel: msg.enter,
      selectText: msg.selectText,
    },
    noResultsText: msg.noResultsText,
    resetButtonTitle: msg.resetButtonTitle,
  },
});

export const mapSearch = (): {
  options: DefaultTheme.LocalSearchOptions;
  provider: 'local';
} => {
  const locales: Record<
    string,
    Partial<Omit<DefaultTheme.LocalSearchOptions, 'locales'>>
  > = {};

  localeOptions
    .filter((l) => enabled.includes(l.value))
    .forEach((locale) => {
      const lang = camelToKebabCase(locale.value);
      const msg = withDefaults(messages[locale.value]);
      locales[lang] = { translations: mapSearchTranslations(msg) };
    });

  return {
    options: {
      detailedView: true,
      locales,
      translations: mapSearchTranslations(withDefaults(messages.en)),
    },
    provider: 'local',
  };
};

// A page not translated yet is linked to in English.
const link = (locale: string, page: string) =>
  locale === 'en' || !hasPage(locale, page) ? `/${page}` : `/${locale}/${page}`;

const pageItem = (locale: string, page: string) => ({
  link: link(locale, page),
  text: getPageTitle(locale, page),
});

/**
 * Where the language menu leads: the same page in that language, or its home
 * page while the page isn't translated. VitePress sends this function to the
 * browser as text, so it can't use anything from outside itself.
 */
export const routeToLocale: DefaultTheme.I18nRouting = (
  { site },
  route,
  locale,
) => {
  const file = route.data.relativePath.split('/').at(-1) ?? '';
  const page = file.replace(/(^index)?\.md$/, '');
  const { untranslatedPages = [] } = (site.value.locales[locale]?.themeConfig ??
    {}) as Partial<ThemeConfig>;
  const home = locale === 'root' ? '/' : `/${locale}/`;
  if (!page || untranslatedPages.includes(page)) return home;
  return `${home}${page}${route.hash}`;
};

export const mapThemeConfig = (
  locale: string,
  msg: MessageSchema,
  version: string,
): ThemeConfig => ({
  darkModeSwitchLabel: msg.darkModeSwitchLabel,
  darkModeSwitchTitle: msg.darkModeSwitchTitle,
  docFooter: { next: msg.docFooterNext, prev: msg.docFooterPrev },
  editLink: {
    pattern: 'https://crowdin.com/project/meeting-media-manager',
    text: msg.editLink,
  },
  footer: {
    copyright: `${msg.copyright} © 2022-${new Date().getFullYear()} ${AUTHOR}`,
    message: msg.footerMessage?.replace(
      '{linkToLicense}',
      `<a href="${GH_REPO_URL}/blob/master/LICENSE.md">AGPL-3.0 License</a>`,
    ),
  },
  i18nRouting: routeToLocale,
  langMenuLabel: msg.langMenuLabel,
  lastUpdated: {
    formatOptions: { dateStyle: 'long', forceLocale: true },
    text: msg.lastUpdated,
  },
  lightModeSwitchTitle: msg.lightModeSwitchTitle,
  nav: [
    { link: link(locale, 'download'), text: msg.download },
    { link: link(locale, 'faq'), text: msg.faq },
    { link: link(locale, 'about'), text: msg.about },
    {
      items: [
        {
          link: `${GH_REPO_URL}/blob/master/CHANGELOG.md`,
          text: 'Changelog',
        },
        { link: GH_ISSUES, text: msg.reportIssue },
      ],
      text: version,
    },
  ],
  notFound: {
    linkLabel: msg.notFoundLink,
    linkText: msg.notFoundLink,
    quote: msg.notFoundQuote,
    title: msg.notFoundTitle,
  },
  outline: { label: msg.outline, level: [2, 3] },
  returnToTopLabel: msg.returnToTopLabel,
  sidebar: [
    {
      items: [
        { link: link(locale, 'download'), text: msg.download },
        pageItem(locale, 'set-up'),
        pageItem(locale, 'run-a-meeting'),
        pageItem(locale, 'add-media'),
      ],
      text: msg.homeGetStarted,
    },
    {
      items: [
        pageItem(locale, 'zoom-obs'),
        pageItem(locale, 'zoom-display-setup-demo'),
        pageItem(locale, 'timer'),
      ],
      text: msg.sidebarConnect,
    },
    {
      items: [
        pageItem(locale, 'fix-a-problem'),
        { link: link(locale, 'settings-guide'), text: msg.settingsGuide },
        { link: link(locale, 'faq'), text: msg.faq },
        { link: link(locale, 'user-guide'), text: msg.userGuide },
      ],
      text: msg.sidebarHelp,
    },
    {
      items: [
        { link: link(locale, 'about'), text: msg.about },
        pageItem(locale, 'privacy'),
      ],
      text: msg.sidebarAbout,
    },
  ],
  sidebarMenuLabel: msg.sidebarMenuLabel,
  siteTitle: msg.title,
  skipToContentLabel: msg.skipToContentLabel,
  untranslatedPages: getUntranslatedPages(locale),
});
