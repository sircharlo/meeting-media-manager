import type { JwLangCode, JwLanguage } from 'src/types';

import { SAME_FILM_TOLERANCE_SECONDS } from 'src/constants/media-versions';

/** A computer's own region settings, which stay on the computer. */
export interface SystemRegion {
  /** Its languages, as `fr-CA`, the preferred one first. */
  locales: string[];
  /** Its time zone, as `America/Toronto`. */
  timeZone: string;
}

const REGIONAL_SYMBOL = /^([a-z]{2,3})-([a-z]{2})$/;

/**
 * The region of a regional variant.
 * @param language The language
 * @returns The region's code, as `CA` for Canadian French (`fr-ca`), or ''
 */
export const getVariantRegion = (language: JwLanguage | undefined) =>
  REGIONAL_SYMBOL.exec(language?.symbol ?? '')?.[2]?.toUpperCase() ?? '';

/**
 * The regional variants of a language, such as Canadian French for French:
 * the website has a few videos in them, but no pages. A variant with pages of
 * its own, such as Portuguese (Portugal), isn't listed: congregations using
 * it have it as their media language.
 * @param lang The media language
 * @param languages The website's languages
 * @returns The variants, none if the language has no variant
 */
export const getLanguageVariants = (
  lang: JwLangCode | null | undefined,
  languages: JwLanguage[],
): JwLanguage[] => {
  const language = languages.find((l) => l.langcode === lang);
  if (!language || language.isSignLanguage) return [];
  return languages.filter(
    (l) =>
      !l.isSignLanguage &&
      !l.hasWebContent &&
      REGIONAL_SYMBOL.exec(l.symbol)?.[1] === language.symbol,
  );
};

// TypeScript doesn't know getTimeZones yet; older engines have a property.
type LocaleWithTimeZones = Intl.Locale & {
  getTimeZones?: () => string[] | undefined;
  timeZones?: string[];
};

const getTimeZonesOf = (region: string): string[] => {
  const locale: LocaleWithTimeZones = new Intl.Locale('und', { region });
  return locale.getTimeZones?.() ?? locale.timeZones ?? [];
};

const getUtcOffset = (timeZone: string, date: Date) =>
  new Intl.DateTimeFormat('en', { timeZone, timeZoneName: 'longOffset' })
    .formatToParts(date)
    .find((part) => part.type === 'timeZoneName')?.value;

const getLocaleRegion = (locale: string) => {
  try {
    return new Intl.Locale(locale).region ?? '';
  } catch {
    return '';
  }
};

/**
 * Whether a computer is in a region, by its own settings: its time zone is
 * one of the region's, or it's set to the region and tells the same time.
 * The region alone isn't enough: computers in Latin America, for example,
 * are often set to Spanish (Spain).
 * @param region The region's code, as `CA`
 * @param system The computer's languages and time zone
 * @param date When to compare the time zones
 * @returns Whether it seems to be there
 */
export const isInRegion = (
  region: string,
  { locales, timeZone }: SystemRegion,
  date = new Date(),
) => {
  if (!region || !timeZone) return false;
  const timeZones = getTimeZonesOf(region);
  if (timeZones.includes(timeZone)) return true;
  if (!locales.some((locale) => getLocaleRegion(locale) === region)) {
    return false;
  }
  const offset = getUtcOffset(timeZone, date);
  return timeZones.some((zone) => getUtcOffset(zone, date) === offset);
};

/**
 * Whether two versions of a video are the same film, going by how long they
 * run: a dubbed one runs for as long, another edition doesn't.
 * @param duration A version's runtime, in seconds
 * @param otherDuration The other's
 * @returns Whether they are, false when a runtime isn't known
 */
export const isSameFilm = (duration: number, otherDuration: number) =>
  duration > 0 &&
  otherDuration > 0 &&
  Math.abs(duration - otherDuration) <= SAME_FILM_TOLERANCE_SECONDS;
