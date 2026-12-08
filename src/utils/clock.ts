export interface ClockFormat {
  hour12: boolean;
  /** AM/PM, with a 12-hour clock: off, the time alone. */
  showAmPm: boolean;
  showSeconds: boolean;
}

const clockFormatter = (
  locale: string | undefined,
  options: Intl.DateTimeFormatOptions,
) => {
  try {
    return new Intl.DateTimeFormat(locale ? [locale] : [], options);
  } catch {
    // Not a language the browser knows: its own instead.
    return new Intl.DateTimeFormat([], options);
  }
};

/**
 * The time of day for the timer's clock, in the given language. AM/PM is left
 * out by dropping that part of the language's own format, so it goes wherever
 * the language puts it (after the time in English, before it in Korean).
 */
export const formatClockTime = (
  date: Date,
  locale: string | undefined,
  { hour12, showAmPm, showSeconds }: ClockFormat,
) => {
  const formatter = clockFormatter(locale, {
    hour: '2-digit',
    hour12,
    minute: '2-digit',
    second: showSeconds ? '2-digit' : undefined,
  });
  if (!hour12 || showAmPm) return formatter.format(date);
  return formatter
    .formatToParts(date)
    .filter((part) => part.type !== 'dayPeriod')
    .map((part) => part.value)
    .join('')
    .trim();
};
