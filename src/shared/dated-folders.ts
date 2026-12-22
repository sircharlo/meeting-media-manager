import { sanitizeFilename } from 'src/shared/vanilla';

/**
 * A meeting's folder in the shared folder: named with the meeting's date
 * written as year-month-day, alone
 * (`2026-12-27`) or followed by anything that doesn't start with a digit
 * (M³ adds the weekday: `2026-12-27 Sunday`). Only the leading date counts:
 * it says which meeting the folder is for, and keeps the folders in date
 * order when sorted by name.
 */
const DATED_FOLDER_NAME = /^(\d{4}-\d{2}-\d{2})(?:\D.*)?$/;

/**
 * The date a meeting's folder is for.
 * @param folderName The folder's name, not its path.
 * @returns Its date as YYYY-MM-DD, or undefined when the name doesn't start
 * with one.
 * @example
 * getDatedFolderDate('2026-12-27 Sunday') // '2026-12-27'
 * getDatedFolderDate('2026-12-27') // '2026-12-27'
 * getDatedFolderDate('Talks') // undefined
 */
export const getDatedFolderDate = (folderName: string) =>
  DATED_FOLDER_NAME.exec(folderName)?.[1];

/**
 * The name M³ gives a meeting's folder: its date, then its weekday, so the
 * folders read easily and still sort by date.
 * @param date The meeting's date, as YYYY-MM-DD.
 * @param weekdays The weekdays' names in the app's language, Sunday first.
 * @returns The folder's name; just the date when there's no weekday name
 * that can be part of a folder name.
 * @example
 * getDatedFolderName('2026-12-27', ['Sunday', 'Monday', ...]) // '2026-12-27 Sunday'
 */
export const getDatedFolderName = (
  date: string,
  weekdays: readonly string[],
) => {
  // Without a time zone, a date and time is read as local time.
  const weekday = weekdays[new Date(`${date}T00:00:00`).getDay()];
  const label = sanitizeFilename(weekday ?? '').trim();
  return label ? `${date} ${label}` : date;
};
