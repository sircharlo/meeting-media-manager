export interface ClockFormat {
  hour12: boolean;
  /** AM/PM, with a 12-hour clock: off, the time alone. */
  showAmPm: boolean;
  showSeconds: boolean;
}

/** A time of day whose seconds are shown apart, smaller. */
export interface ClockParts {
  /** What the language puts after the seconds: AM/PM, in most. */
  end: string;
  /** Empty when the seconds aren't shown. */
  seconds: string;
  start: string;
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
 * The parts of the time of day, in the given language. AM/PM is left out by
 * dropping that part of the language's own format, so it goes wherever the
 * language puts it (after the time in English, before it in Korean). A
 * 12-hour clock has no leading 0: 7:05, not 07:05.
 */
const getParts = (
  date: Date,
  locale: string | undefined,
  { hour12, showAmPm, showSeconds }: ClockFormat,
) =>
  clockFormatter(locale, {
    hour: hour12 ? 'numeric' : '2-digit',
    hour12,
    minute: '2-digit',
    second: showSeconds ? '2-digit' : undefined,
  })
    .formatToParts(date)
    .filter((part) => part.type !== 'dayPeriod' || showAmPm);

const joinParts = (parts: Intl.DateTimeFormatPart[]) =>
  parts.map((part) => part.value).join('');

/** The time of day for the timer's clock, in the given language. */
export const formatClockTime = (
  date: Date,
  locale: string | undefined,
  format: ClockFormat,
) => joinParts(getParts(date, locale, format)).trim();

/**
 * The same, with the seconds apart to show them smaller. What the language
 * puts between the minutes and the seconds (":") is left out.
 */
export const splitClockTime = (
  date: Date,
  locale: string | undefined,
  format: ClockFormat,
): ClockParts => {
  const parts = getParts(date, locale, format);
  const index = parts.findIndex((part) => part.type === 'second');
  if (index < 1)
    return { end: '', seconds: '', start: joinParts(parts).trim() };
  return {
    end: joinParts(parts.slice(index + 1)).trimEnd(),
    seconds: parts[index]?.value ?? '',
    start: joinParts(parts.slice(0, index - 1)).trimStart(),
  };
};
