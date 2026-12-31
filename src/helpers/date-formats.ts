export const DEFAULT_DATE_FORMAT = 'D MMMM YYYY';

/** The formats offered in every language, after the language's own. */
const COMMON_DATE_FORMATS = [
  DEFAULT_DATE_FORMAT,
  'dddd, D MMMM YYYY',
  'MMMM D, YYYY',
  'D MMM YYYY',
  'DD/MM/YYYY',
  'DD/MM/YY',
  'DD.MM.YYYY',
  'MM/DD/YYYY',
  'YYYY-MM-DD',
];

/** How the language itself writes dates, in order. */
const LOCALE_DATE_STYLES: Intl.DateTimeFormatOptions[] = [
  { day: 'numeric', month: 'long', year: 'numeric' },
  { day: 'numeric', month: 'long', weekday: 'long', year: 'numeric' },
  { day: '2-digit', month: '2-digit', year: 'numeric' },
];

// Its day and month have one digit, so that padded ones are told apart.
const SAMPLE_DATE = new Date(2026, 0, 5);

const getPartFormat = ({ type, value }: Intl.DateTimeFormatPart) => {
  switch (type) {
    case 'day':
      return value.length > 1 ? 'DD' : 'D';
    case 'literal':
      // Letters would be read as codes (the "de" of "5 de enero de 2026").
      return /\p{L}/u.test(value) ? `[${value}]` : value;
    case 'month':
      if (!/^\d+$/.test(value)) return 'MMMM';
      return value.length > 1 ? 'MM' : 'M';
    case 'weekday':
      return 'dddd';
    case 'year':
      return 'YYYY';
    default:
      return '';
  }
};

/**
 * The date formats to choose from: those of the language, then the common
 * ones, without duplicates.
 * @param getFormatter Gives the language's formatter, when there is one.
 */
export const getDateFormats = (
  getFormatter: (
    options: Intl.DateTimeFormatOptions,
  ) => Intl.DateTimeFormat | undefined,
): string[] => {
  const localeFormats = LOCALE_DATE_STYLES.flatMap((style) => {
    const parts = getFormatter(style)?.formatToParts(SAMPLE_DATE);
    return parts ? [parts.map(getPartFormat).join('')] : [];
  });
  return [...new Set([...localeFormats, ...COMMON_DATE_FORMATS])];
};
