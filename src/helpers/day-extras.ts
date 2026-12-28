import type { DateInfo } from 'src/types';

import { errorCatcher } from 'src/helpers/error-catcher';
import { MEDIA_LIST_RESTORED_EVENT } from 'src/helpers/media-undo';

/**
 * A day as an extra gets it: its status isn't an extra's to change, since it
 * only tells whether the meeting's media could be fetched.
 */
export type DayForExtras = Omit<DateInfo, 'status'> &
  Readonly<Pick<DateInfo, 'status'>>;

/**
 * Does something to a day that its meeting can do without: a title, headings,
 * an order, a color. Whatever goes wrong in it is reported, and the day's media
 * list and status are left as they were before it.
 *
 * Everything that isn't fetching the meeting's own media goes through this (or
 * catches its own errors, when it's asynchronous), so that a problem in it
 * can't take the media away or show the meeting as failed.
 * @param day The day.
 * @param name What it does, for the report.
 * @param extra What to do. Synchronous, for nothing else to change the day
 * before it's put back.
 * @returns Whether it was done.
 */
export const applyDayExtra = (
  day: DateInfo,
  name: string,
  extra: (day: DayForExtras) => void,
): boolean => {
  const { status } = day;
  // As it's saved: a copy that later changes don't reach.
  const mediaSections = JSON.stringify(day.mediaSections ?? []);
  try {
    extra(day);
    return true;
  } catch (error) {
    day.mediaSections = JSON.parse(mediaSections);
    day.status = status;
    // The lists on screen keep their own copies: they take the day's again.
    globalThis.dispatchEvent(new CustomEvent(MEDIA_LIST_RESTORED_EVENT));
    errorCatcher(error, {
      contexts: {
        fn: { date: String(day.date), extra: name, name: 'applyDayExtra' },
      },
    });
    return false;
  }
};
