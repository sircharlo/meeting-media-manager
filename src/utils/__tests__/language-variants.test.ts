import type { JwLanguage } from 'src/types';

import { describe, expect, it } from 'vitest';

import {
  getLanguageVariants,
  getVariantRegion,
  isInRegion,
  isSameFilm,
} from '../language-variants';

const language = (
  langcode: string,
  symbol: string,
  overrides: Partial<JwLanguage> = {},
) =>
  ({
    hasWebContent: true,
    isSignLanguage: false,
    langcode,
    symbol,
    ...overrides,
  }) as JwLanguage;

const LANGUAGES = [
  language('F', 'fr'),
  language('FCA', 'fr-ca', { hasWebContent: false }),
  language('FBN', 'fr-bj', { hasWebContent: false }),
  language('T', 'pt'),
  language('TPO', 'pt-pt'),
  language('E', 'en'),
  language('ENG', 'en-ng', { hasWebContent: false }),
  language('CHS', 'cmn-hans'),
  language('LSF', 'fsl', { isSignLanguage: true }),
];

describe('getLanguageVariants', () => {
  const codes = (lang: string) =>
    getLanguageVariants(lang as JwLanguage['langcode'], LANGUAGES).map(
      (l) => l.langcode,
    );

  it("finds a language's regional variants", () => {
    expect(codes('F')).toEqual(['FCA', 'FBN']);
    expect(codes('E')).toEqual(['ENG']);
  });

  it('leaves out a variant that has pages of its own: it is a media language', () => {
    expect(codes('T')).toEqual([]);
  });

  it('finds none for a variant, a script, a sign language or no language', () => {
    expect(codes('FCA')).toEqual([]);
    expect(codes('CHS')).toEqual([]);
    expect(codes('LSF')).toEqual([]);
    expect(getLanguageVariants(null, LANGUAGES)).toEqual([]);
  });
});

describe('getVariantRegion', () => {
  it("reads it from the language's symbol", () => {
    expect(getVariantRegion(LANGUAGES[1])).toBe('CA');
    expect(getVariantRegion(LANGUAGES[0])).toBe('');
    expect(getVariantRegion(LANGUAGES[7])).toBe('');
    expect(getVariantRegion(undefined)).toBe('');
  });
});

describe('isInRegion', () => {
  const winter = new Date('2026-12-17T12:00:00Z');

  it("goes by the computer's time zone", () => {
    expect(
      isInRegion('CA', { locales: ['en-US'], timeZone: 'America/Toronto' }),
    ).toBe(true);
    expect(
      isInRegion('CA', { locales: ['fr-FR'], timeZone: 'Europe/Paris' }),
    ).toBe(false);
  });

  it("takes a neighbour's time zone that tells the same time, with a language of the region", () => {
    const timeZone = 'America/New_York';
    expect(isInRegion('CA', { locales: ['fr-CA'], timeZone }, winter)).toBe(
      true,
    );
    expect(isInRegion('CA', { locales: ['fr-FR'], timeZone }, winter)).toBe(
      false,
    );
  });

  it('does not go by the language alone', () => {
    // Spanish (Spain) is common on computers in Latin America
    expect(
      isInRegion(
        'ES',
        { locales: ['es-ES'], timeZone: 'America/Bogota' },
        winter,
      ),
    ).toBe(false);
  });

  it('is in no region without a time zone, or with a locale it cannot read', () => {
    expect(isInRegion('CA', { locales: ['fr-CA'], timeZone: '' })).toBe(false);
    expect(
      isInRegion(
        'CA',
        { locales: ['not a locale'], timeZone: 'America/New_York' },
        winter,
      ),
    ).toBe(false);
  });
});

describe('isSameFilm', () => {
  it('allows for the second or so between two soundtracks', () => {
    expect(isSameFilm(171.4, 172.6)).toBe(true);
    expect(isSameFilm(172.6, 171.4)).toBe(true);
  });

  it('tells another edition of a film', () => {
    expect(isSameFilm(105.272, 145.312)).toBe(false);
    expect(isSameFilm(106.494, 84.5)).toBe(false);
  });

  it('cannot tell without both runtimes', () => {
    expect(isSameFilm(0, 0)).toBe(false);
    expect(isSameFilm(105, 0)).toBe(false);
  });
});
