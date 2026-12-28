import type { SettingsValues } from 'src/types';

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const {
  congregationStore,
  currentState,
  errorCatcherMock,
  jwStore,
  notifyMock,
} = vi.hoisted(() => ({
  congregationStore: {
    congregations: {} as Record<string, Partial<SettingsValues>>,
  },
  currentState: {
    currentCongregation: 'abc',
    currentSettings: {} as Partial<SettingsValues>,
  },
  errorCatcherMock: vi.fn(),
  jwStore: { lookupPeriod: {}, memorials: {} as Record<string, string> },
  notifyMock: vi.fn(),
}));

vi.mock('boot/i18n', () => ({
  i18n: {
    global: {
      t: (key: string) =>
        key === 'days-long'
          ? 'Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday'
          : key,
    },
  },
}));
vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: errorCatcherMock,
}));
vi.mock('src/helpers/fs', () => ({ getRendererPlatform: () => 'win32' }));
vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: notifyMock,
}));
vi.mock('stores/congregation-settings', () => ({
  useCongregationSettingsStore: () => congregationStore,
}));
vi.mock('stores/current-state', () => ({
  useCurrentStateStore: () => currentState,
}));
vi.mock('stores/jw', () => ({ useJwStore: () => jwStore }));

const ROOT = '/watch';
// The shared folder: each folder's files and their content.
let folders: Record<string, Record<string, string>>;
let rootReachable: boolean;
const renameMock = vi.fn();

const split = (path: string) =>
  path.slice(ROOT.length + 1).split('/') as [string, string?];

const fakeRename = async (from: string, to: string) => {
  const [oldFolder, oldFile] = split(from);
  const [newFolder, newFile] = split(to);
  const source = folders[oldFolder];
  if (!source) throw Object.assign(new Error('ENOENT'), { code: 'ENOENT' });
  if (!oldFile || !newFile) {
    folders[newFolder] = source;
    // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
    delete folders[oldFolder];
    return;
  }
  (folders[newFolder] ??= {})[newFile] = source[oldFile] ?? '';
  // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
  delete source[oldFile];
};

const fakeElectronApi = {
  fs: {
    pathExists: async (path: string) => {
      if (path === ROOT) return rootReachable;
      const [folder, file] = split(path);
      return file ? file in (folders[folder] ?? {}) : folder in folders;
    },
    remove: async (path: string) => {
      const [folder, file] = split(path);

      if (file) delete folders[folder]?.[file];
    },
    rename: renameMock,
    rmdir: async (path: string) => {
      const [folder] = split(path);
      if (Object.keys(folders[folder] ?? {}).length) {
        throw Object.assign(new Error('ENOTEMPTY'), { code: 'ENOTEMPTY' });
      }
      // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
      delete folders[folder];
    },
  },
  join: (...parts: string[]) => parts.join('/'),
  readdir: vi.fn(async (path: string) =>
    path === ROOT
      ? Object.keys(folders).map((name) => ({ isDirectory: true, name }))
      : Object.keys(folders[split(path)[0]] ?? {}).map((name) => ({
          isDirectory: false,
          name,
        })),
  ),
};

const originalApi = globalThis.electronApi;

// Weekdays as the settings have them: Monday is 0. Midweek meetings on
// Tuesdays, weekend ones on Saturdays, until a test changes them.
const settings = (changes: Partial<SettingsValues> = {}) => ({
  enableFolderWatcher: true,
  folderToWatch: ROOT,
  mwDay: '1' as const,
  weDay: '5' as const,
  ...changes,
});

const SUNDAYS_FROM_JANUARY: Partial<SettingsValues> = {
  meetingScheduleChangeDate: '2027/01/01',
  meetingScheduleChangeWeDay: '6',
};

const change = async (
  after: Partial<SettingsValues>,
  before: Partial<SettingsValues> = {},
) => {
  const { getMeetingFolderPlan, moveMeetingFolders } =
    await import('../meeting-folders');
  currentState.currentSettings = settings(before);
  const oldPlan = getMeetingFolderPlan();
  currentState.currentSettings = settings(after);
  await moveMeetingFolders(oldPlan, getMeetingFolderPlan());
};

describe('meeting folders', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 28, 12)); // a Monday
    vi.clearAllMocks();
    renameMock.mockImplementation(fakeRename);
    folders = {};
    rootReachable = true;
    congregationStore.congregations = {};
    jwStore.memorials = {};
    currentState.currentCongregation = 'abc';
    globalThis.electronApi =
      fakeElectronApi as unknown as typeof globalThis.electronApi;
  });

  afterEach(() => {
    vi.useRealTimers();
    globalThis.electronApi = originalApi;
  });

  it('moves the folders of the meetings a coming schedule change moves', async () => {
    folders = {
      '2026-12-29 Tuesday': { 'a.mp4': 'a' },
      '2027-01-02 Saturday': { '.section-order.json': '{}', 'b.mp4': 'b' },
      '2027-01-09 Saturday': {},
    };

    await change(SUNDAYS_FROM_JANUARY);

    expect(folders).toEqual({
      '2026-12-29 Tuesday': { 'a.mp4': 'a' },
      '2027-01-03 Sunday': { '.section-order.json': '{}', 'b.mp4': 'b' },
      '2027-01-10 Sunday': {},
    });
    expect(notifyMock).not.toHaveBeenCalled();
  });

  it('moves them back when the change is undone', async () => {
    folders = { '2027-01-03 Sunday': { 'b.mp4': 'b' } };

    await change({}, SUNDAYS_FROM_JANUARY);

    expect(folders).toEqual({ '2027-01-02 Saturday': { 'b.mp4': 'b' } });
  });

  it("moves the midweek meeting's folder for a circuit overseer's visit", async () => {
    folders = { '2027-01-07 Thursday': { 'a.mp4': 'a' } };

    await change({ coWeek: '2027/01/05', mwDay: '3' }, { mwDay: '3' });

    expect(folders).toEqual({ '2027-01-05 Tuesday': { 'a.mp4': 'a' } });
  });

  it.each([
    ['2027-01-02', '2027-01-03'],
    ['2027-01-02 samedi', '2027-01-03 Sunday'],
    ['2027-01-02 - Talk', '2027-01-03 - Talk'],
  ])('renames %s to %s', async (oldName, newName) => {
    folders = { [oldName]: { 'b.mp4': 'b' } };

    await change(SUNDAYS_FROM_JANUARY);

    expect(Object.keys(folders)).toEqual([newName]);
  });

  it('leaves the folder of a meeting the Memorial replaces', async () => {
    folders = { '2027-03-23 Tuesday': { 'a.mp4': 'a' } };

    await change({ memorialDate: '2027/03/22' });

    expect(Object.keys(folders)).toEqual(['2027-03-23 Tuesday']);
  });

  it('leaves the folder of a meeting already held', async () => {
    vi.setSystemTime(new Date(2026, 11, 30, 12));
    folders = { '2026-12-29 Tuesday': { 'a.mp4': 'a' } };

    await change({ mwDay: '3' });

    expect(Object.keys(folders)).toEqual(['2026-12-29 Tuesday']);
  });

  it('only deletes the old folder when it is unused and the new date has one', async () => {
    folders = {
      '2027-01-02 Saturday': { '.DS_Store': '' },
      '2027-01-03 Sunday': { 'b.mp4': 'b' },
    };

    await change(SUNDAYS_FROM_JANUARY);

    expect(folders).toEqual({ '2027-01-03 Sunday': { 'b.mp4': 'b' } });
  });

  it('moves the files into the unused folder the new date already has', async () => {
    folders = {
      '2027-01-02 Saturday': { '.section-order.json': '{}', 'b.mp4': 'b' },
      '2027-01-03 Sunday': {},
    };

    await change(SUNDAYS_FROM_JANUARY);

    expect(folders).toEqual({
      '2027-01-03 Sunday': { '.section-order.json': '{}', 'b.mp4': 'b' },
    });
  });

  it('leaves both folders and says so when both have files', async () => {
    const before = {
      '2027-01-02 Saturday': { 'b.mp4': 'old' },
      '2027-01-03 Sunday': { 'b.mp4': 'new' },
    };
    folders = structuredClone(before);

    await change(SUNDAYS_FROM_JANUARY);

    expect(folders).toEqual(before);
    expect(notifyMock).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        message: 'meeting-folder-both-dates-have-files',
      }),
    );
  });

  // The folder listing comes back empty when it fails.
  it('never deletes a folder whose files could not be listed', async () => {
    folders = {
      '2027-01-02 Saturday': { 'b.mp4': 'b' },
      '2027-01-03 Sunday': { 'c.mp4': 'c' },
    };
    const before = structuredClone(folders);
    const list = fakeElectronApi.readdir.getMockImplementation();
    fakeElectronApi.readdir.mockImplementation(async (path) =>
      path === ROOT ? ((await list?.(path)) ?? []) : [],
    );

    await change(SUNDAYS_FROM_JANUARY);
    if (list) fakeElectronApi.readdir.mockImplementation(list);

    expect(folders).toEqual(before);
  });

  it("leaves a folder another profile's meeting uses", async () => {
    congregationStore.congregations = { abc: settings(), def: settings() };
    folders = { '2027-01-02 Saturday': { 'b.mp4': 'b' } };

    await change(SUNDAYS_FROM_JANUARY);

    expect(Object.keys(folders)).toEqual(['2027-01-02 Saturday']);
  });

  it('does nothing when another profile is chosen', async () => {
    const { getMeetingFolderPlan, moveMeetingFolders } =
      await import('../meeting-folders');
    folders = { '2027-01-02 Saturday': { 'b.mp4': 'b' } };
    currentState.currentSettings = settings();
    const oldPlan = getMeetingFolderPlan();
    currentState.currentCongregation = 'def';
    currentState.currentSettings = settings({ weDay: '6' });

    await moveMeetingFolders(oldPlan, getMeetingFolderPlan());

    expect(Object.keys(folders)).toEqual(['2027-01-02 Saturday']);
  });

  it('tries again later when the shared folder cannot be reached or changed', async () => {
    const { applyPendingMeetingFolderMoves } =
      await import('../meeting-folders');
    folders = { '2027-01-02 Saturday': { 'b.mp4': 'b' } };
    rootReachable = false;
    await change(SUNDAYS_FROM_JANUARY);
    expect(Object.keys(folders)).toEqual(['2027-01-02 Saturday']);

    rootReachable = true;
    const locked = Object.assign(new Error('EPERM'), { code: 'EPERM' });
    renameMock.mockRejectedValueOnce(locked).mockRejectedValueOnce(locked);
    await applyPendingMeetingFolderMoves();
    await applyPendingMeetingFolderMoves();
    // Reported once, however often it fails.
    expect(errorCatcherMock).toHaveBeenCalledTimes(1);

    await applyPendingMeetingFolderMoves();
    expect(Object.keys(folders)).toEqual(['2027-01-03 Sunday']);
  });

  it('deletes the unused folders left from before the change, once', async () => {
    const { removeUnusedMovedMeetingFolders } =
      await import('../meeting-folders');
    folders = {
      '2027-01-02 Saturday': {},
      '2027-01-03 Sunday': { 'a.mp4': 'a' },
      '2027-01-09 Saturday': { 'mine.mp4': 'x' },
      '2027-01-10 Sunday': {},
      '2027-01-16 Our picnic': {},
      '2027-01-17 Sunday': {},
      '2027-01-23 Saturday': {},
    };
    currentState.currentSettings = settings(SUNDAYS_FROM_JANUARY);

    await removeUnusedMovedMeetingFolders();

    expect(Object.keys(folders)).toEqual([
      '2027-01-03 Sunday',
      '2027-01-09 Saturday',
      '2027-01-10 Sunday',
      '2027-01-16 Our picnic',
      '2027-01-17 Sunday',
      '2027-01-23 Saturday',
    ]);

    folders['2027-01-02 Saturday'] = {};
    await removeUnusedMovedMeetingFolders();
    expect(folders).toHaveProperty(['2027-01-02 Saturday']);
  });
});
