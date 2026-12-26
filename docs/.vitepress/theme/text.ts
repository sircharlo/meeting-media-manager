import { useData, withBase } from 'vitepress';
import { computed } from 'vue';

import type { LanguageValue } from '../../../src/constants/locales.ts';
import type { ThemeConfig } from '../../utils/locales.ts';

import en from '../../locales/en.json' with { type: 'json' };
import messages from '../../locales/index.ts';
import { kebabToCamelCase } from '../../utils/general.ts';

/**
 * The strings of the site's own components (docs/locales) in the page's
 * language, English filling in, and links to that language's pages,
 * or to the English ones while they aren't translated.
 * @returns The language's folder, its strings and a link maker.
 */
export const useDocsText = () => {
  const { localeIndex, theme } = useData<ThemeConfig>();
  const lang = computed(() =>
    localeIndex.value === 'root' ? 'en' : localeIndex.value,
  );
  const text = computed(() => ({
    ...en,
    ...messages[kebabToCamelCase(lang.value) as LanguageValue],
  }));
  const pageLink = (page: string) =>
    withBase(
      lang.value === 'en' || theme.value.untranslatedPages.includes(page)
        ? `/${page}`
        : `/${lang.value}/${page}`,
    );
  return { lang, pageLink, text };
};
