import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { getAppText, getPageLocale } from '../app-text.ts';
import { SRC_DIR } from '../pages.ts';

describe('getAppText', () => {
  it("gives the app's own text", () => {
    expect(getAppText('en', 'extra-media')).toBe('Add media');
  });

  it('fills in the texts it links to', () => {
    expect(getAppText('en', 'obsEnable')).toBe('Integrate M³ with OBS Studio');
    expect(getAppText('en', 'obs.connected')).toBe('OBS Studio: Connected');
  });

  it("falls back to English for a language that isn't there", () => {
    expect(getAppText('xx', 'extra-media')).toBe('Add media');
  });

  it("refuses a text M³ doesn't have", () => {
    expect(() => getAppText('en', 'no-such-button')).toThrow('no-such-button');
  });

  it('has every text the pages show', () => {
    const missing = readdirSync(SRC_DIR, { recursive: true })
      .map(String)
      .filter((path) => path.endsWith('.md'))
      .flatMap((path) =>
        [
          ...readFileSync(`${SRC_DIR}/${path}`, 'utf-8').matchAll(
            /`app:([^`]*)`/g,
          ),
        ].map(([, key = '']) => ({ key, path })),
      )
      .filter(({ key }) => {
        try {
          return !getAppText('en', key);
        } catch {
          return true;
        }
      });
    expect(missing).toEqual([]);
  });
});

describe('getPageLocale', () => {
  it.each([
    ['fr', 'fr/download.md'],
    ['en', 'download.md'],
    ['en', 'en/download.md'],
    ['en', undefined],
  ])('finds %s for %s', (locale, relativePath) => {
    expect(getPageLocale({ relativePath })).toBe(locale);
  });
});
