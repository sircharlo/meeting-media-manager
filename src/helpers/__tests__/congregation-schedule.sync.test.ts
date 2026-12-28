import type {
  CongregationMeeting,
  CongregationSearchResult,
  MeetingSearchResponse,
  SettingsValues,
} from 'src/types';

import { fetchJson } from 'src/utils/api';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { reactive, ref } from 'vue';

// UX-2 (full-audit-2026-09-04.md): the manual "Refresh meeting schedule"
// settings button previously gave no feedback at all unless the schedule
// actually changed. These tests exercise syncMeetingScheduleManually's three
// outcomes end to end (through the real fetchCongregationSuggestions /
// fetchMeetingLocations / applyScheduleToSettings call chain), and confirm
// syncMeetingSchedule's own boolean contract (relied on by MainLayout.vue to
// decide whether it needs to call updateLookupPeriod itself) is unchanged.
const errorCatcherMock = vi.fn();
const createTemporaryNotificationMock = vi.fn();
const tMock = vi.fn((key: string) => key);
const updateLookupPeriodMock = vi.fn();
const fetchMediaMock = vi.fn();

// congregation-schedule.ts reads some fields via storeToRefs(useCurrentStateStore())
// and others via direct property access (e.g. useCurrentStateStore().online).
// Pinia's storeToRefs only picks up properties whose RAW value is an actual
// Ref/reactive/computed (see pinia's storeToRefs source: `for (key in
// toRaw(store))`, `if (isRef(value) || isReactive(value)) ...`) - a plain
// mock object with primitive/plain-object properties is silently excluded,
// so this uses Vue's "ref unwrapping in reactive objects" feature to satisfy
// both access patterns with the same object: reading/writing
// `currentStateStore.currentSettings` behaves like a plain property, while
// `toRaw(currentStateStore).currentSettings` (what storeToRefs actually
// inspects) is the real underlying ref.
const currentSettingsRef = ref<Partial<SettingsValues>>({});
const onlineRef = ref(true);
const currentStateStore = reactive({
  currentSettings: currentSettingsRef,
  online: onlineRef,
});

vi.mock('boot/i18n', () => ({
  i18n: { global: { t: tMock } },
}));

vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: errorCatcherMock,
}));

vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: createTemporaryNotificationMock,
}));

vi.mock('src/helpers/date', () => ({
  updateLookupPeriod: updateLookupPeriodMock,
}));

vi.mock('src/helpers/jw-media', () => ({
  fetchMedia: fetchMediaMock,
}));

vi.mock('src/utils/api', () => ({
  fetchJson: vi.fn(),
}));

vi.mock('stores/current-state', () => ({
  useCurrentStateStore: () => currentStateStore,
}));

const jwStore = {
  jwLanguages: { list: [{ langcode: 'E' }, { langcode: 'F' }] },
  urlVariables: { base: 'jw.org' },
};

vi.mock('stores/jw', () => ({
  useJwStore: () => jwStore,
}));

const congregationName = 'Test Congregation';

const suggestion: CongregationSearchResult = {
  congregationGuid: 'guid-1',
  formattedName: congregationName,
  name: congregationName,
};

const onlineMeeting: CongregationMeeting = {
  address: '',
  groupMeetings: [],
  id: 'meeting-1',
  isPrivateHome: false,
  languageGuid: '',
  midweekMeetingDay: 2, // Tuesday
  midweekMeetingTime: '19:00:00',
  name: congregationName,
  phoneNumber: '',
  weekendMeetingDay: 7, // Sunday
  weekendMeetingTime: '10:00:00',
};

const meetingSearchResponse: MeetingSearchResponse = {
  hasResultsOutsideViewport: false,
  items: [
    {
      assemblies: [],
      congregationGroupMeetings: [],
      congregationMeetings: [onlineMeeting],
      conventions: [],
      id: 'cong-1',
      latitude: 0,
    } as unknown as MeetingSearchResponse['items'][number],
  ],
};

// Matches what onlineMeeting normalizes to (mwDay/weDay are 0-indexed:
// weekday - 1).
const alreadyCurrentSettings: Partial<SettingsValues> = {
  congregationName,
  congregationNameModified: false,
  mwDay: '1',
  mwStartTime: '19:00',
  weDay: '6',
  weStartTime: '10:00',
};

describe('syncMeetingScheduleManually', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    currentStateStore.online = true;
    currentStateStore.currentSettings = { ...alreadyCurrentSettings };

    vi.mocked(fetchJson).mockImplementation(async (url: string) => {
      if (url.includes('/congregations')) return [suggestion];
      if (url.includes('/meeting-search')) return meetingSearchResponse;
      return null;
    });
  });

  it('notifies "already up to date" when nothing changed', async () => {
    const { syncMeetingScheduleManually } =
      await import('../congregation-schedule');

    await syncMeetingScheduleManually();

    expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        message: 'meeting-schedule-already-up-to-date',
        type: 'info',
      }),
    );
  });

  it('does not send its own notification when the schedule changed (handleScheduleSyncChanges already did)', async () => {
    currentStateStore.currentSettings = {
      ...alreadyCurrentSettings,
      mwStartTime: '18:00', // differs from onlineMeeting's 19:00
    };
    const { syncMeetingScheduleManually } =
      await import('../congregation-schedule');

    await syncMeetingScheduleManually();

    expect(createTemporaryNotificationMock).toHaveBeenCalledTimes(1);
    expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
      expect.objectContaining({ message: 'meeting-current-schedule-updated' }),
    );
    expect(updateLookupPeriodMock).toHaveBeenCalledWith({ reset: true });
    expect(fetchMediaMock).toHaveBeenCalled();
  });

  it('notifies an actionable warning when offline instead of staying silent', async () => {
    currentStateStore.online = false;
    const { syncMeetingScheduleManually } =
      await import('../congregation-schedule');

    await syncMeetingScheduleManually();

    expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        message: 'meeting-schedule-sync-unavailable',
        type: 'warning',
      }),
    );
  });

  it('says a schedule change is already set, instead of warning about the connection, when there is one', async () => {
    currentStateStore.currentSettings = {
      ...alreadyCurrentSettings,
      meetingScheduleChangeDate: '2099/01/05',
    };
    const { syncMeetingScheduleManually } =
      await import('../congregation-schedule');

    await syncMeetingScheduleManually();

    expect(fetchJson).not.toHaveBeenCalled();
    expect(tMock).toHaveBeenCalledWith('meeting-schedule-change-already-set', {
      date: expect.stringContaining('2099'),
    });
    expect(createTemporaryNotificationMock).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        message: 'meeting-schedule-change-already-set',
        type: 'info',
      }),
    );
  });

  it('notifies the same actionable warning when the congregation name has no exact match', async () => {
    vi.mocked(fetchJson).mockImplementation(async (url: string) => {
      if (url.includes('/congregations')) return [];
      return null;
    });
    const { syncMeetingScheduleManually } =
      await import('../congregation-schedule');

    await syncMeetingScheduleManually();

    expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        message: 'meeting-schedule-sync-unavailable',
        type: 'warning',
      }),
    );
  });

  it('notifies the actionable warning and reports the error when the fetch throws', async () => {
    vi.mocked(fetchJson).mockRejectedValue(new Error('network exploded'));
    const { syncMeetingScheduleManually } =
      await import('../congregation-schedule');

    await syncMeetingScheduleManually();

    expect(errorCatcherMock).toHaveBeenCalled();
    expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        message: 'meeting-schedule-sync-unavailable',
        type: 'warning',
      }),
    );
  });
});

describe('a schedule change the meetings site announces', () => {
  const change = {
    futureMeetingTimesStartDate: '2099-01-05',
    futureMidweekMeetingDay: 4, // Thursday
    futureMidweekMeetingTime: '19:30:00',
    futureWeekendMeetingDay: 6, // Saturday
    futureWeekendMeetingTime: '17:00:00',
  };

  const answerWith = (meeting: object) => {
    vi.mocked(fetchJson).mockImplementation(async (url: string) => {
      if (url.includes('/congregations')) return [suggestion];
      if (url.includes('/meeting-search')) {
        return {
          ...meetingSearchResponse,
          items: [{ congregationMeetings: [{ ...onlineMeeting, ...meeting }] }],
        };
      }
      return null;
    });
  };

  beforeEach(() => {
    vi.clearAllMocks();
    currentStateStore.online = true;
    currentStateStore.currentSettings = {
      ...alreadyCurrentSettings,
      enableAutomaticMeetingScheduleUpdates: true,
    };
  });

  it('is set in the profile by the automatic sync, which says so', async () => {
    answerWith(change);
    const { syncMeetingSchedule } = await import('../congregation-schedule');

    await expect(syncMeetingSchedule()).resolves.toBe(true);

    expect(currentStateStore.currentSettings).toMatchObject({
      ...alreadyCurrentSettings,
      meetingScheduleChangeDate: '2099/01/05',
      meetingScheduleChangeMwDay: '3',
      meetingScheduleChangeMwStartTime: '19:30',
      meetingScheduleChangeOnce: false,
      meetingScheduleChangeWeDay: '5',
      meetingScheduleChangeWeStartTime: '17:00',
    });
    expect(createTemporaryNotificationMock).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ message: 'meeting-future-schedule-updated' }),
    );
    expect(updateLookupPeriodMock).toHaveBeenCalledWith({ reset: true });
  });

  it('keeps the current day and time of a meeting the change leaves out', async () => {
    answerWith({
      ...change,
      futureMidweekMeetingDay: null,
      futureMidweekMeetingTime: null,
      futureWeekendMeetingDay: 0, // Sunday
    });
    const { syncMeetingSchedule } = await import('../congregation-schedule');

    await syncMeetingSchedule();

    expect(currentStateStore.currentSettings).toMatchObject({
      meetingScheduleChangeMwDay: '1',
      meetingScheduleChangeMwStartTime: '19:00',
      meetingScheduleChangeWeDay: '6',
      meetingScheduleChangeWeStartTime: '17:00',
    });
  });

  it('is the current schedule once its date has come', async () => {
    answerWith({ ...change, futureMeetingTimesStartDate: '2020-01-06' });
    const { syncMeetingSchedule } = await import('../congregation-schedule');

    await syncMeetingSchedule();

    expect(currentStateStore.currentSettings).toMatchObject({
      mwDay: '3',
      mwStartTime: '19:30',
      weDay: '5',
      weStartTime: '17:00',
    });
    expect(
      currentStateStore.currentSettings?.meetingScheduleChangeDate,
    ).toBeUndefined();
  });
});

describe('a schedule the meetings site sent with mistakes', () => {
  const answerWith = (meeting: object) => {
    vi.mocked(fetchJson).mockImplementation(async (url: string) => {
      if (url.includes('/congregations')) return [suggestion];
      if (url.includes('/meeting-search')) {
        return {
          ...meetingSearchResponse,
          items: [{ congregationMeetings: [{ ...onlineMeeting, ...meeting }] }],
        };
      }
      return null;
    });
  };

  beforeEach(() => {
    vi.clearAllMocks();
    currentStateStore.online = true;
    currentStateStore.currentSettings = { ...alreadyCurrentSettings };
  });

  it.each([
    ['no weekday', { midweekMeetingDay: null }],
    ['a weekday that does not exist', { weekendMeetingDay: 9 }],
    ['no time', { weekendMeetingTime: null }],
    ['a time that does not exist', { midweekMeetingTime: '29:75:00' }],
    ['a time written otherwise', { midweekMeetingTime: '7:00 PM' }],
  ])("keeps the profile's when there's %s", async (_name, meeting) => {
    answerWith({ midweekMeetingTime: '18:30:00', ...meeting });
    const { syncMeetingScheduleManually } =
      await import('../congregation-schedule');

    await syncMeetingScheduleManually();

    expect(currentStateStore.currentSettings).toEqual(alreadyCurrentSettings);
    expect(updateLookupPeriodMock).not.toHaveBeenCalled();
    expect(createTemporaryNotificationMock).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ message: 'meeting-schedule-sync-unavailable' }),
    );
  });

  it('reports the days and times it got', async () => {
    answerWith({ midweekMeetingDay: null, weekendMeetingTime: null });
    const { syncMeetingScheduleManually } =
      await import('../congregation-schedule');

    await syncMeetingScheduleManually();

    expect(errorCatcherMock).toHaveBeenCalledExactlyOnceWith(
      new Error("The meetings site's schedule can't be used"),
      {
        contexts: {
          fn: {
            midweek: { time: '19:00', weekday: null },
            name: 'toScheduleSettings',
            weekend: { time: 'null', weekday: 7 },
          },
        },
      },
    );
  });

  it('takes over a Sunday written as day 0', async () => {
    answerWith({ midweekMeetingTime: '18:30:00', weekendMeetingDay: 0 });
    const { syncMeetingScheduleManually } =
      await import('../congregation-schedule');

    await syncMeetingScheduleManually();

    expect(currentStateStore.currentSettings).toMatchObject({
      mwStartTime: '18:30',
      weDay: '6',
    });
  });

  it.each([
    ['in the past', '2020-01-06', 'current'],
    ['to come', '2099-01-05', 'future'],
    ['that cannot be read', 'soon', undefined],
  ])('uses a change on a date %s', async (_name, futureDate, expected) => {
    const { normalizeSchedule } = await import('../congregation-schedule');
    const meeting = { time: '19:30', weekday: 3 } as const;

    const normalized = normalizeSchedule({
      changeStamp: null,
      current: null,
      future: { midweek: meeting, weekend: meeting },
      futureDate,
    });

    const times = {
      mwDay: '2',
      mwStartTime: '19:30',
      weDay: '2',
      weStartTime: '19:30',
    };
    expect(normalized).toEqual({
      current: expected === 'current' ? times : null,
      future: expected === 'future' ? { date: '2099/01/05', ...times } : null,
    });
  });
});

describe('syncMeetingSchedule (automatic sync, boolean contract preserved)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    currentStateStore.online = true;
    currentStateStore.currentSettings = {
      ...alreadyCurrentSettings,
      enableAutomaticMeetingScheduleUpdates: true,
    };

    vi.mocked(fetchJson).mockImplementation(async (url: string) => {
      if (url.includes('/congregations')) return [suggestion];
      if (url.includes('/meeting-search')) return meetingSearchResponse;
      return null;
    });
  });

  it('resolves false and sends no notification when nothing changed', async () => {
    const { syncMeetingSchedule } = await import('../congregation-schedule');

    await expect(syncMeetingSchedule()).resolves.toBe(false);
    expect(createTemporaryNotificationMock).not.toHaveBeenCalled();
  });

  it('resolves true when the schedule changed', async () => {
    currentStateStore.currentSettings = {
      ...currentStateStore.currentSettings,
      mwStartTime: '18:00',
    };
    const { syncMeetingSchedule } = await import('../congregation-schedule');

    await expect(syncMeetingSchedule()).resolves.toBe(true);
  });

  it('resolves false (not a thrown error) when offline', async () => {
    currentStateStore.online = false;
    const { syncMeetingSchedule } = await import('../congregation-schedule');

    await expect(syncMeetingSchedule()).resolves.toBe(false);
    expect(createTemporaryNotificationMock).not.toHaveBeenCalled();
  });
});

describe('findMeetingMediaLanguage', () => {
  const languages = [
    { code: 'F', languageGuid: 'guid-french', name: 'French' },
    { code: 'CHM', languageGuid: 'guid-mandarin', name: 'Chinese (Mandarin)' },
  ];

  beforeEach(() => {
    // The languages are remembered until M³ restarts.
    vi.resetModules();
    vi.clearAllMocks();
    currentStateStore.online = true;
  });

  it("finds a language by the meetings site's ID, and asks for the list once", async () => {
    vi.mocked(fetchJson).mockResolvedValue(languages);
    const { findMeetingMediaLanguage } =
      await import('../congregation-schedule');

    expect(await findMeetingMediaLanguage('guid-french')).toBe('F');
    expect(await findMeetingMediaLanguage('guid-french')).toBe('F');
    expect(fetchJson).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["isn't one of the website's", 'guid-mandarin'],
    ["isn't on the meetings site", 'guid-other'],
  ])('finds nothing for a language that %s', async (_, guid) => {
    vi.mocked(fetchJson).mockResolvedValue(languages);
    const { findMeetingMediaLanguage } =
      await import('../congregation-schedule');

    expect(await findMeetingMediaLanguage(guid)).toBeNull();
  });

  it.each([
    ['a failed request', null],
    ['an empty list', []],
    ["an answer that isn't a list", { message: 'Busy' }],
  ])('asks again after %s', async (_, answer) => {
    vi.mocked(fetchJson)
      .mockResolvedValueOnce(answer)
      .mockResolvedValueOnce(languages);
    const { findMeetingMediaLanguage } =
      await import('../congregation-schedule');

    expect(await findMeetingMediaLanguage('guid-french')).toBeNull();
    expect(await findMeetingMediaLanguage('guid-french')).toBe('F');
  });
});

// A congregation whose Website is set to something other than jw.org must
// never have its schedule looked up on jw.org.
describe('meetings API host', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    currentStateStore.online = true;
    vi.mocked(fetchJson).mockResolvedValue(null);
  });

  it("uses the configured Website's own hub host", async () => {
    jwStore.urlVariables.base = 'example.test';
    const { fetchCongregationSuggestions } =
      await import('../congregation-schedule');

    await fetchCongregationSuggestions('test');

    expect(fetchJson).toHaveBeenCalledWith(
      'https://hub.example.test/meetings/api/congregations',
      expect.any(URLSearchParams),
      true,
    );
  });

  it('makes no request to any host without a Website', async () => {
    jwStore.urlVariables.base = '';
    const { fetchCongregationSuggestions } =
      await import('../congregation-schedule');

    await fetchCongregationSuggestions('test');

    expect(fetchJson).toHaveBeenCalledWith('', expect.anything(), true);
    jwStore.urlVariables.base = 'jw.org';
  });
});
