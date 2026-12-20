import type { JwLangCode, JwLanguage } from 'src/types';

import { errorCatcher } from 'src/helpers/error-catcher';
import {
  getLanguageVariants,
  getVariantRegion,
  isInRegion,
  type SystemRegion,
} from 'src/utils/language-variants';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { shallowRef } from 'vue';

// Where this computer is, from its own settings. It never leaves it.
const systemRegion = shallowRef<SystemRegion>({ locales: [], timeZone: '' });
let loading: Promise<void> | undefined;

const readSystemRegion = async () => {
  let locales: string[] = [];
  try {
    locales = await globalThis.electronApi.getLocales();
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'readSystemRegion' } } });
  }
  const { timeZone } = new Intl.DateTimeFormat().resolvedOptions();
  systemRegion.value = { locales: locales ?? [], timeZone };
};

/**
 * Reads this computer's languages and time zone, once: what 'auto' goes by.
 */
export const loadSystemRegion = () => {
  loading ??= readSystemRegion();
  return loading;
};

/** Forgets them (for tests). */
export const resetSystemRegion = () => {
  loading = undefined;
  systemRegion.value = { locales: [], timeZone: '' };
};

/**
 * The variants of a media language on the website.
 * @param lang The media language
 * @returns The variants, none for most languages
 */
export const listLanguageVariants = (lang: JwLangCode | null | undefined) =>
  getLanguageVariants(lang, useJwStore().jwLanguages?.list ?? []);

/**
 * The variant of a media language that's used where this computer is, once
 * loadSystemRegion is done.
 * @param lang The media language
 * @returns The variant, or null when there's none
 */
export const detectLanguageVariant = (
  lang: JwLangCode | null | undefined,
): JwLanguage | null =>
  listLanguageVariants(lang).find((variant) =>
    isInRegion(getVariantRegion(variant), systemRegion.value),
  ) ?? null;

/**
 * The local variant the current profile prefers, by its langVariant setting.
 * @returns The variant, or null when it has none
 */
export const getPreferredVariant = (): JwLanguage | null => {
  const { lang, langVariant } = useCurrentStateStore().currentSettings ?? {};
  if (!langVariant || langVariant === 'none') return null;
  if (langVariant === 'auto') return detectLanguageVariant(lang);
  return (
    listLanguageVariants(lang).find((l) => l.langcode === langVariant) ?? null
  );
};

/**
 * Goes back to 'auto' when the variant picked by hand isn't one of the media
 * language's, such as after changing the media language.
 */
export const dropUnfitLanguageVariant = () => {
  const settings = useCurrentStateStore().currentSettings;
  if (!settings?.langVariant || !useJwStore().jwLanguages?.list?.length) return;
  if (['auto', 'none'].includes(settings.langVariant)) return;
  if (!getPreferredVariant()) settings.langVariant = 'auto';
};

/**
 * A language's own name, as "Français (Canada)".
 * @param lang The language's code
 * @returns Its name, or its code when the list of languages doesn't have it
 */
export const getLanguageName = (lang: JwLangCode) => {
  const language = useJwStore().jwLanguages?.list?.find(
    (l) => l.langcode === lang,
  );
  return language?.vernacularName || language?.name || lang; // NOSONAR: '' means no name
};
