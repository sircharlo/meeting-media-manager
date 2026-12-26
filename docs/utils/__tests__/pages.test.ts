import { describe, expect, it } from 'vitest';

import { getPageTitle, getUntranslatedPages, hasPage } from '../pages.ts';

describe('pages', () => {
  it('knows which pages a language has', () => {
    expect(hasPage('en', 'download')).toBe(true);
    expect(hasPage('en', 'not-a-page')).toBe(false);
  });

  it('lists the pages that only exist in English', () => {
    expect(getUntranslatedPages('en')).toEqual([]);
    const untranslated = getUntranslatedPages('not-a-language');
    expect(untranslated).toContain('download');
    expect(untranslated).toContain('index');
  });

  it("names a page as its first heading does, without the heading's anchor", () => {
    expect(getPageTitle('en', 'fix-a-problem')).toBe('Fix a problem');
  });

  it('names a page in English until it is translated', () => {
    expect(getPageTitle('not-a-language', 'fix-a-problem')).toBe(
      'Fix a problem',
    );
  });
});
