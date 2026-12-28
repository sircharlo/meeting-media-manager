import type { SettingsValues } from 'src/types';

import { i18n } from 'boot/i18n';
import { locales } from 'src/constants/locales';
import { isMwMeetingDay, isWeMeetingDay } from 'src/helpers/date';
import { errorCatcher } from 'src/helpers/error-catcher';
import { getRendererPlatform } from 'src/helpers/fs';
import { createTemporaryNotification } from 'src/helpers/notifications';
import {
  getDatedFolderDate,
  getDatedFolderName,
} from 'src/shared/dated-folders';
import { isExpectedNetworkPathAccessError } from 'src/shared/filesystem-errors';
import { log } from 'src/shared/vanilla';
import { correctDate } from 'src/utils/correct-time';
import {
  addToDate,
  dateFromString,
  datesAreSame,
  formatDate,
  getSpecificWeekday,
} from 'src/utils/date';
import { camelToKebabCase } from 'src/utils/general';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';

/** The upcoming meetings' dates of a profile that has a shared folder. */
export interface MeetingFolderPlan {
  congregation: string;
  folder: string;
  /** By meeting: its week's Monday and its type, then its date. */
  meetings: Record<string, string>;
}

interface MeetingFolderMove {
  congregation: string;
  folder: string;
  from: string;
  reported?: boolean;
  to: string;
}

// People can prepare folders by hand well before M³ makes its own.
const WEEKS_AHEAD = 26;

const FOLDER_DATE_FORMAT = 'YYYY-MM-DD';

// What M³, the operating system or a cloud drive leaves in a folder nobody
// put anything in.
const LEFTOVER_FILE =
  /^(?:\.section-order\.json.*|\.DS_Store|\.dropbox.*|desktop\.ini|Icon\r?|Thumbs\.db)$/i;

const toFolderDate = (date: Date) => formatDate(date, FOLDER_DATE_FORMAT);

const getWeek = (monday: Date) =>
  Array.from({ length: 7 }, (_, day) => addToDate(monday, { day }));

/**
 * When the upcoming meetings are held, as the settings say now, or undefined
 * when the current profile doesn't use a shared folder.
 */
export const getMeetingFolderPlan = (): MeetingFolderPlan | undefined => {
  const { currentCongregation, currentSettings } = useCurrentStateStore();
  if (
    !currentCongregation ||
    !currentSettings?.enableFolderWatcher ||
    !currentSettings.folderToWatch ||
    currentSettings.disableMediaFetching
  ) {
    return undefined;
  }

  const meetings: Record<string, string> = {};
  const thisMonday = getSpecificWeekday(correctDate(), 0);
  for (let week = 0; week < WEEKS_AHEAD; week++) {
    const monday = addToDate(thisMonday, { day: week * 7 });
    const days = getWeek(monday);
    for (const [type, isMeeting] of [
      ['mw', isMwMeetingDay],
      ['we', isWeMeetingDay],
    ] as const) {
      const dates = days.filter((day) => isMeeting(day));
      // None when the Memorial replaces it; two when a change that starts
      // midweek gives that week both its old and its new day.
      if (dates.length === 1 && dates[0]) {
        meetings[`${toFolderDate(monday)} ${type}`] = toFolderDate(dates[0]);
      }
    }
  }
  return {
    congregation: currentCongregation,
    folder: currentSettings.folderToWatch,
    meetings,
  };
};

const getMoves = (
  oldPlan: MeetingFolderPlan | undefined,
  newPlan: MeetingFolderPlan | undefined,
): MeetingFolderMove[] => {
  if (
    !oldPlan ||
    !newPlan ||
    oldPlan.congregation !== newPlan.congregation ||
    oldPlan.folder !== newPlan.folder
  ) {
    return [];
  }
  const { congregation, folder } = newPlan;
  const today = toFolderDate(correctDate());
  return Object.entries(newPlan.meetings).flatMap(([meeting, to]) => {
    const from = oldPlan.meetings[meeting];
    // YYYY-MM-DD dates compare as text. A meeting already held stays put.
    if (!from || from === to || from < today || to < today) return [];
    return [{ congregation, folder, from, to }];
  });
};

const meetsOn = (settings: SettingsValues, date: string) => {
  const day = dateFromString(date);
  const weekday = String((day.getDay() + 6) % 7) as SettingsValues['mwDay'];
  return (
    [
      settings.meetingScheduleChangeMwDay,
      settings.meetingScheduleChangeWeDay,
      settings.mwDay,
      settings.weDay,
    ].includes(weekday) ||
    (!!settings.coWeek && datesAreSame(settings.coWeek, day))
  );
};

/** Whether another profile sharing this folder can have a meeting that day. */
const isUsedByOtherProfile = ({
  congregation,
  folder,
  from,
}: MeetingFolderMove) =>
  Object.entries(useCongregationSettingsStore().congregations).some(
    ([id, settings]) =>
      id !== congregation &&
      !!settings?.enableFolderWatcher &&
      settings.folderToWatch === folder &&
      meetsOn(settings, from),
  );

const getWeekdayNames = () => i18n.global.t('days-long').split('_');

const isSameText = (a: string, b: string) =>
  a.localeCompare(b, undefined, { sensitivity: 'base' }) === 0;

/** Whether this is the date's weekday, in any of the app's languages. */
const isWeekdayOf = (text: string, date: string) => {
  const day = dateFromString(date);
  return (
    isSameText(text, getWeekdayNames()[day.getDay()] ?? '') ||
    locales.some(({ value }) =>
      isSameText(
        text,
        day.toLocaleDateString(camelToKebabCase(value), { weekday: 'long' }),
      ),
    )
  );
};

/**
 * A moved folder's new name: the new date, then the new weekday if it had
 * the old one, or else whatever followed the date. A date alone stays alone,
 * which is all that older versions of M³ recognize.
 */
const getMovedFolderName = (name: string, { from, to }: MeetingFolderMove) => {
  const label = name.slice(from.length);
  if (!label.trim()) return to;
  return isWeekdayOf(label.trim(), from)
    ? getDatedFolderName(to, getWeekdayNames())
    : `${to}${label}`;
};

const listDatedFolders = async (folder: string, date: string) =>
  (await globalThis.electronApi.readdir(folder))
    .filter(
      (entry) => entry.isDirectory && getDatedFolderDate(entry.name) === date,
    )
    .map((entry) => entry.name);

const hasFiles = async (path: string) =>
  (await globalThis.electronApi.readdir(path)).some(
    ({ name }) => !LEFTOVER_FILE.test(name),
  );

/**
 * Deletes a folder nobody put anything in. The folder itself is deleted
 * without its content, so the system refuses if there's still something in
 * it: files a cloud drive just added, or that couldn't be listed.
 * @returns Whether it's gone.
 */
const removeUnusedFolder = async (path: string) => {
  const { fs, join, readdir } = globalThis.electronApi;
  if (await hasFiles(path)) return false;
  for (const { name } of await readdir(path)) {
    await fs.remove(join(path, name)); // NOSONAR: sequential - avoid flooding the network drive
  }
  try {
    await fs.rmdir(path);
    return true;
  } catch (error) {
    if (await fs.pathExists(path)) {
      log('Kept a folder that is not empty', 'mediaSections', 'warn', error);
      return false;
    }
    return true;
  }
};

/**
 * Moves a folder's files into the new date's folder that M³ (here or on
 * another computer) already made, and that nothing was put in yet.
 * @returns Whether everything was moved.
 */
const moveFilesInto = async (source: string, target: string) => {
  const { fs, join, readdir } = globalThis.electronApi;
  for (const { name } of await readdir(source)) {
    const destination = join(target, name);
    const isLeftover = LEFTOVER_FILE.test(name);
    // NOSONAR: sequential - avoid flooding the network drive
    if (!isLeftover && (await fs.pathExists(destination))) return false;
    await fs.rename(join(source, name), destination);
  }
  return removeUnusedFolder(source);
};

/** @returns Whether nothing is left under the old date. */
const moveFolder = async (name: string, move: MeetingFolderMove) => {
  const { fs, join } = globalThis.electronApi;
  const source = join(move.folder, name);
  const [existing] = await listDatedFolders(move.folder, move.to);
  if (!existing) {
    await fs.rename(source, join(move.folder, getMovedFolderName(name, move)));
    return true;
  }
  if (await removeUnusedFolder(source)) return true;
  const target = join(move.folder, existing);
  return !(await hasFiles(target)) && moveFilesInto(source, target);
};

const applyMove = async (move: MeetingFolderMove) => {
  if (isUsedByOtherProfile(move)) return;

  let allMoved = true;
  for (const name of await listDatedFolders(move.folder, move.from)) {
    allMoved = (await moveFolder(name, move)) && allMoved; // NOSONAR: sequential - each depends on the folders left by the one before
  }
  if (allMoved) return;

  createTemporaryNotification({
    deferWhileDialogOpen: true,
    message: i18n.global.t('meeting-folder-both-dates-have-files', {
      newDate: move.to,
      oldDate: move.from,
    }),
    timeout: 20_000,
    type: 'warning',
  });
};

// Moves still to do, such as when the shared folder couldn't be reached.
let pendingMoves: MeetingFolderMove[] = [];
let lastRun: Promise<void> = Promise.resolve();

const runPendingMoves = async () => {
  const moves = pendingMoves;
  pendingMoves = [];
  for (const move of moves) {
    try {
      // NOSONAR: sequential - in the order the dates changed
      if (!(await globalThis.electronApi.fs.pathExists(move.folder))) {
        pendingMoves.push(move);
        continue;
      }
      await applyMove(move);
    } catch (error) {
      pendingMoves.push(move);
      const { folder, from, reported, to } = move;
      if (
        reported ||
        isExpectedNetworkPathAccessError(error, folder, getRendererPlatform())
      ) {
        continue;
      }
      move.reported = true;
      errorCatcher(error, {
        contexts: { fn: { folder, from, name: 'moveMeetingFolders', to } },
      });
    }
  }
};

/** Does the moves still to do, one run at a time. */
export const applyPendingMeetingFolderMoves = () => {
  lastRun = lastRun.then(runPendingMoves);
  return lastRun;
};

/**
 * Moves the shared folder's folders of the meetings whose date changed, with
 * the files in them.
 */
export const moveMeetingFolders = (
  oldPlan: MeetingFolderPlan | undefined,
  newPlan: MeetingFolderPlan | undefined,
) => {
  pendingMoves.push(...getMoves(oldPlan, newPlan));
  return applyPendingMeetingFolderMoves();
};

const checkedPlans = new Set<string>();

/**
 * Deletes, once each time M³ runs, the unused folders M³ made for a meeting's
 * usual date before a schedule change or a circuit overseer's visit moved it.
 * Only with M³'s own name, and only when the new date has its folder.
 */
export const removeUnusedMovedMeetingFolders = async () => {
  const plan = getMeetingFolderPlan();
  const settings = useCurrentStateStore().currentSettings;
  if (!plan || !settings) return;
  const planKey = `${plan.congregation} ${plan.folder}`;
  if (checkedPlans.has(planKey)) return;
  checkedPlans.add(planKey);

  const { join, readdir } = globalThis.electronApi;
  const folderNames = (await readdir(plan.folder))
    .filter((entry) => entry.isDirectory)
    .map((entry) => entry.name);
  const folderDates = new Set(folderNames.map(getDatedFolderDate));
  const meetingDates = new Set(Object.values(plan.meetings));
  for (const [meeting, to] of Object.entries(plan.meetings)) {
    const [monday = '', type] = meeting.split(' ');
    const usualDay = type === 'mw' ? settings.mwDay : settings.weDay;
    if (!usualDay) continue;
    const from = toFolderDate(
      addToDate(dateFromString(monday), { day: Number(usualDay) }),
    );
    const move = { ...plan, from, to };
    if (meetingDates.has(from) || isUsedByOtherProfile(move)) continue;

    const ownName = getDatedFolderName(from, getWeekdayNames());
    if (!folderNames.includes(ownName) || !folderDates.has(to)) continue;
    await removeUnusedFolder(join(plan.folder, ownName)); // NOSONAR: sequential - avoid flooding the network drive
  }
};
