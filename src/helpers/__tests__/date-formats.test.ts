import { describe, expect, it } from 'vitest';

import { DEFAULT_DATE_FORMAT, getDateFormats } from '../date-formats';

const formatsOf = (locale: string) =>
  getDateFormats((options) => new Intl.DateTimeFormat(locale, options));

describe('getDateFormats', () => {
  it.each([
    ['en', ['MMMM D, YYYY', 'dddd, MMMM D, YYYY', 'MM/DD/YYYY']],
    [
      'es',
      ['D[ de ]MMMM[ de ]YYYY', 'dddd, D[ de ]MMMM[ de ]YYYY', 'DD/MM/YYYY'],
    ],
    ['de', ['D. MMMM YYYY', 'dddd, D. MMMM YYYY', 'DD.MM.YYYY']],
    ['ja', ['YYYY[年]M[月]D[日]', 'YYYY[年]M[月]D[日]dddd', 'YYYY/MM/DD']],
  ])('starts with the way %s writes dates', (locale, expected) => {
    expect(formatsOf(locale).slice(0, 3)).toEqual(expected);
  });

  it('offers each format once', () => {
    const formats = formatsOf('fr');
    expect(new Set(formats).size).toBe(formats.length);
    expect(formats).toContain(DEFAULT_DATE_FORMAT);
  });

  it('offers the common formats for a language without its own', () => {
    expect(getDateFormats(() => undefined)[0]).toBe(DEFAULT_DATE_FORMAT);
  });
});
