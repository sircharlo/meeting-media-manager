import type {
  CongregationMeeting,
  CongregationSearchResult,
  JwLangCode,
  MeetingLanguage,
  MeetingSearchResponse,
  NormalizedSchedule,
  ScheduleDetails,
  SettingsValues,
} from 'src/types';

import { i18n } from 'boot/i18n';
import { storeToRefs } from 'pinia';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { log } from 'src/shared/vanilla';
import { fetchJson } from 'src/utils/api';
import { isInPast } from 'src/utils/date';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';

import { updateLookupPeriod } from './date';
import { errorCatcher } from './error-catcher';
import { fetchMedia } from './jw-media';

// The configured Website's own meetings API - never jw.org's when a
// different Website is set. No base, no URL (fetchJson('') returns null).
const getMeetingsApiUrl = (endpoint: string) => {
  const { base } = useJwStore().urlVariables;
  return base ? `https://hub.${base}/meetings/api/${endpoint}` : '';
};

// Keyed by URL, so switching Website doesn't reuse another host's answer.
const meetingLanguages = new Map<string, MeetingLanguage[]>();

type SyncableScheduleSettings = SettingsValues & {
  congregationName: string;
};

const getMeetingLanguages = async () => {
  const url = getMeetingsApiUrl('languages');
  const known = meetingLanguages.get(url);
  if (known) return known;

  const languages = await fetchJson<MeetingLanguage[]>(
    url,
    undefined,
    useCurrentStateStore().online,
  );
  // Only an answer with languages is kept: after a failed request, the next
  // lookup asks again.
  if (!Array.isArray(languages) || !languages.length) return [];
  meetingLanguages.set(url, languages);
  return languages;
};

/**
 * Finds the media language of a meeting. The meetings site has languages
 * that can't be matched to one on the website: "Chinese (Mandarin)", for
 * example, is two there, one for each script.
 * @param languageGuid The meetings site's ID of the language.
 * @returns The language's code, or null when it can't be told.
 */
export const findMeetingMediaLanguage = async (
  languageGuid: string,
): Promise<JwLangCode | null> => {
  const languages = await getMeetingLanguages();
  const language = languages.find((l) => l?.languageGuid === languageGuid);
  const mediaLanguage = useJwStore().jwLanguages.list.find(
    (l) => l.langcode === language?.code,
  );
  if (mediaLanguage) return mediaLanguage.langcode;

  log(
    `⚠️ No media language found for a meeting's language (${languages.length} meeting languages known)`,
    'congregationSchedule',
    'warn',
    language ?? languageGuid,
  );
  return null;
};

export const normalizeSchedule = (
  schedule: ScheduleDetails,
): NormalizedSchedule => {
  const normalized: NormalizedSchedule = {
    current: null,
    future: null,
  };

  if (schedule.current) {
    normalized.current = {
      mwDay: `${schedule.current.midweek.weekday - 1}`,
      mwStartTime: schedule.current.midweek.time,
      weDay: `${schedule.current.weekend.weekday - 1}`,
      weStartTime: schedule.current.weekend.time,
    };
  }

  if (schedule.future && schedule.futureDate) {
    if (isInPast(schedule.futureDate, true)) {
      normalized.current = {
        mwDay: `${schedule.future.midweek.weekday - 1}`,
        mwStartTime: schedule.future.midweek.time,
        weDay: `${schedule.future.weekend.weekday - 1}`,
        weStartTime: schedule.future.weekend.time,
      };
    } else {
      normalized.future = {
        date: schedule.futureDate.replaceAll(
          '-',
          '/',
        ) as `${number}/${number}/${number}`,
        mwDay: `${schedule.future.midweek.weekday - 1}`,
        mwStartTime: schedule.future.midweek.time,
        weDay: `${schedule.future.weekend.weekday - 1}`,
        weStartTime: schedule.future.weekend.time,
      };
    }
  }

  return normalized;
};

export const applyScheduleToSettings = (
  currentSettings: SettingsValues,
  normalized: NormalizedSchedule,
): { currentChanged: boolean; futureChanged: boolean } => {
  let currentChanged = false;
  let futureChanged = false;

  if (normalized.current) {
    const { mwDay, mwStartTime, weDay, weStartTime } = normalized.current;
    if (
      currentSettings.mwDay !== mwDay ||
      currentSettings.mwStartTime !== mwStartTime ||
      currentSettings.weDay !== weDay ||
      currentSettings.weStartTime !== weStartTime
    ) {
      currentSettings.mwDay = mwDay;
      currentSettings.mwStartTime = mwStartTime;
      currentSettings.weDay = weDay;
      currentSettings.weStartTime = weStartTime;
      currentChanged = true;
    }
  }

  if (normalized.future) {
    const {
      date,
      mwDay: fMwDay,
      mwStartTime: fMwStartTime,
      weDay: fWeDay,
      weStartTime: fWeStartTime,
    } = normalized.future;

    if (
      currentSettings.meetingScheduleChangeDate !== date ||
      currentSettings.meetingScheduleChangeMwDay !== fMwDay ||
      currentSettings.meetingScheduleChangeMwStartTime !== fMwStartTime ||
      currentSettings.meetingScheduleChangeWeDay !== fWeDay ||
      currentSettings.meetingScheduleChangeWeStartTime !== fWeStartTime
    ) {
      currentSettings.meetingScheduleChangeDate = date;
      currentSettings.meetingScheduleChangeMwDay = fMwDay;
      currentSettings.meetingScheduleChangeMwStartTime = fMwStartTime;
      currentSettings.meetingScheduleChangeWeDay = fWeDay;
      currentSettings.meetingScheduleChangeWeStartTime = fWeStartTime;
      currentSettings.meetingScheduleChangeOnce = false;
      futureChanged = true;
    }
  }

  return { currentChanged, futureChanged };
};

/**
 * Outcome of a sync attempt, granular enough for a manually-triggered sync
 * (see {@link syncMeetingScheduleManually}) to give the user feedback
 * covering every case, not just "something changed". `unavailable` covers
 * every reason the sync couldn't run to completion (offline, congregation
 * name not set/not matched, no online meeting found, or a thrown error) -
 * these aren't distinguished further since the user-facing message is the
 * same actionable "check your connection and congregation name" either way.
 */
type MeetingScheduleSyncOutcome = 'unavailable' | 'unchanged' | 'updated';

const runMeetingScheduleSync = async (
  force: boolean,
): Promise<MeetingScheduleSyncOutcome> => {
  try {
    const currentState = useCurrentStateStore();
    const { currentSettings, online } = storeToRefs(currentState);
    const settings = currentSettings.value;

    if (!canSyncMeetingSchedule(settings, online.value, force)) {
      return 'unavailable';
    }

    const suggestions = await fetchCongregationSuggestions(
      settings.congregationName,
    );
    const exactMatch = getExactCongregationMatch(
      suggestions,
      settings.congregationName,
    );
    if (!exactMatch) return 'unavailable';

    const response = await fetchMeetingLocations(exactMatch.congregationGuid);
    const selectedMeeting = findOnlineCongregationMeeting(
      response,
      settings.congregationName,
    );
    if (!selectedMeeting) return 'unavailable';

    const normalized = normalizeOnlineMeetingSchedule(selectedMeeting);
    const changes = applyScheduleToSettings(settings, normalized);
    await handleScheduleSyncChanges(changes);

    return changes.currentChanged || changes.futureChanged
      ? 'updated'
      : 'unchanged';
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'syncMeetingSchedule' } },
    });
    return 'unavailable';
  }
};

export const syncMeetingSchedule = async (force = false): Promise<boolean> =>
  (await runMeetingScheduleSync(force)) === 'updated';

/**
 * Same sync as {@link syncMeetingSchedule}, but for the user-initiated
 * "Refresh meeting schedule" settings button - always shows a notification
 * covering every outcome, not just "something changed" (see UX-2 in
 * full-audit-2026-09-04.md: a volunteer clicking this to check for a stale
 * schedule before a meeting previously got no feedback at all unless the
 * schedule actually changed). The automatic background sync
 * (`syncMeetingSchedule`, called from `MainLayout.vue` on launch/congregation
 * switch) intentionally stays silent on `unavailable`/`unchanged` - being
 * offline or not-yet-configured at launch is normal and shouldn't nag.
 */
export const syncMeetingScheduleManually = async (): Promise<void> => {
  const outcome = await runMeetingScheduleSync(true);

  if (outcome === 'updated') return; // already notified by handleScheduleSyncChanges

  createTemporaryNotification({
    deferWhileDialogOpen: true,
    message: i18n.global.t(
      outcome === 'unchanged'
        ? 'meeting-schedule-already-up-to-date'
        : 'meeting-schedule-sync-unavailable',
    ),
    timeout: outcome === 'unchanged' ? 6000 : 10_000,
    type: outcome === 'unchanged' ? 'info' : 'warning',
  });
};

const canSyncMeetingSchedule = (
  currentSettings: null | SettingsValues | undefined,
  online: boolean,
  force: boolean,
): currentSettings is SyncableScheduleSettings => {
  if (!currentSettings || !online) return false;
  if (!force && !currentSettings.enableAutomaticMeetingScheduleUpdates)
    return false;
  if (
    currentSettings.congregationNameModified ||
    !currentSettings.congregationName
  )
    return false;

  if (!currentSettings.meetingScheduleChangeDate) return true;

  log(
    '🔄 [syncMeetingSchedule] Skipping lookup as a future change is already scheduled.',
    'congregationSchedule',
    'log',
  );
  return false;
};

const findOnlineCongregationMeeting = (
  response: MeetingSearchResponse | null,
  congregationName: string,
) => {
  const congregationOnlineInfo = response?.items?.find((item) =>
    item.congregationMeetings.some(
      (meeting) => meeting.name === congregationName,
    ),
  );

  return congregationOnlineInfo?.congregationMeetings.find(
    (meeting) => meeting.name === congregationName,
  );
};

const getExactCongregationMatch = (
  suggestions: CongregationSearchResult[],
  congregationName: string,
) =>
  suggestions.find(
    (result) => result.name.toLowerCase() === congregationName.toLowerCase(),
  );

const getOnlineMeetingWeekday = (weekday: number) =>
  weekday === 0 ? 7 : weekday;

const handleScheduleSyncChanges = async (changes: {
  currentChanged: boolean;
  futureChanged: boolean;
}) => {
  notifyScheduleSyncChanges(changes);

  if (!changes.currentChanged && !changes.futureChanged) return;

  updateLookupPeriod({ reset: true });
  await fetchMedia();
};

const normalizeOnlineMeetingSchedule = (selectedMeeting: CongregationMeeting) =>
  normalizeSchedule({
    changeStamp: null,
    current: {
      midweek: {
        time: selectedMeeting.midweekMeetingTime.slice(
          0,
          5,
        ) as `${number}:${number}`,
        weekday: getOnlineMeetingWeekday(selectedMeeting.midweekMeetingDay),
      },
      weekend: {
        time: selectedMeeting.weekendMeetingTime.slice(
          0,
          5,
        ) as `${number}:${number}`,
        weekday: getOnlineMeetingWeekday(selectedMeeting.weekendMeetingDay),
      },
    },
    future: null,
    futureDate: null,
  });

const notifyScheduleSyncChanges = (changes: {
  currentChanged: boolean;
  futureChanged: boolean;
}) => {
  if (changes.currentChanged) {
    createTemporaryNotification({
      deferWhileDialogOpen: true,
      message: i18n.global.t('meeting-current-schedule-updated'),
      timeout: 10_000,
      type: 'info',
    });
  }

  if (changes.futureChanged) {
    createTemporaryNotification({
      deferWhileDialogOpen: true,
      message: i18n.global.t('meeting-future-schedule-updated'),
      timeout: 10_000,
      type: 'info',
    });
  }
};

export const fetchCongregationSuggestions = async (keywords: string) =>
  (await fetchJson<CongregationSearchResult[]>(
    getMeetingsApiUrl('congregations'),
    new URLSearchParams({
      congregationName: keywords,
    }),
    useCurrentStateStore().online,
  )) || [];

export const fetchMeetingLocations = async (
  meetingLocationEventGuid: string,
): Promise<MeetingSearchResponse | null> => {
  if (!meetingLocationEventGuid)
    return { hasResultsOutsideViewport: false, items: [] };

  const details = await fetchJson<MeetingSearchResponse>(
    getMeetingsApiUrl('meeting-search'),
    new URLSearchParams({
      first: '20',
      meetingLocationEventGuid,
    }),
    useCurrentStateStore().online,
  );

  return {
    hasResultsOutsideViewport: details?.hasResultsOutsideViewport ?? false,
    items: details?.items || [],
  };
};
