import { basePath } from 'app/test/vitest/mocks/electronApi';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { formatDate } from 'src/utils/date';
import { registerCachePathProvider } from 'src/utils/fs';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useDemoModeStore } from 'stores/demo-mode';
import { useJwStore } from 'stores/jw';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useCurrentStateStore } from '../current-state';

// createTestingPinia stubs actions by default (they become no-op spies) -
// this store's method under test is an action, so the real implementation
// needs to actually run.
installPinia({ stubActions: false });

registerCachePathProvider(() => undefined);

describe('getDatedAdditionalMediaDirectory', () => {
  it('never returns an empty string, even with no selectedDate available', async () => {
    const store = useCurrentStateStore();
    store.currentCongregation = 'test-cong';
    store.selectedDate = '';

    const dir = await store.getDatedAdditionalMediaDirectory();

    // A bare relative filename joined onto '' would resolve against
    // process.cwd() - the app's own install directory in a packaged
    // build - instead of a real cache path. Guard against that regression.
    expect(dir).not.toBe('');
    expect(dir).toContain(basePath);
    expect(dir).toContain('test-cong');
  });

  it('defaults the date portion to today when no date is available', async () => {
    const store = useCurrentStateStore();
    store.currentCongregation = 'test-cong';
    store.selectedDate = '';

    const dir = await store.getDatedAdditionalMediaDirectory();

    expect(dir).toContain(formatDate(new Date(), 'YYYYMMDD'));
  });

  it('still uses an explicit destDate when one is passed', async () => {
    const store = useCurrentStateStore();
    store.currentCongregation = 'test-cong';
    store.selectedDate = '2026-01-01';

    const dir = await store.getDatedAdditionalMediaDirectory('2026-07-19');

    expect(dir).toContain(formatDate(new Date('2026-07-19'), 'YYYYMMDD'));
    expect(dir).not.toContain(formatDate(new Date('2026-01-01'), 'YYYYMMDD'));
  });
});

describe('addZoomHelperLog', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('prefixes each line with the local time, to the millisecond', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 9, 9, 7, 3, 12, 45));
    const store = useCurrentStateStore();
    store.zoomHelperLogs = [];

    store.addZoomHelperLog('[Zoom Helper] Process started');

    expect(store.zoomHelperLogs).toEqual([
      '07:03:12.045 [Zoom Helper] Process started',
    ]);
  });
});

// BE-8 (full-audit-2026-09-04.md): extracted from hasActiveMediaWork so
// MainLayout.vue's periodic low-disk-space check can gate on "downloads
// specifically" rather than firing during a plain meeting-schedule check
// (no disk writes involved).
describe('hasActiveDownloads / hasActiveMediaWork', () => {
  it('is false with no download progress entries', () => {
    const store = useCurrentStateStore();
    store.downloadProgress = {};

    expect(store.hasActiveDownloads).toBe(false);
    expect(store.hasActiveMediaWork).toBe(false);
  });

  it('is true while a download is still in progress', () => {
    const store = useCurrentStateStore();
    store.downloadProgress = {
      'file.mp4': { filename: 'file.mp4', loaded: 1, total: 10 },
    };

    expect(store.hasActiveDownloads).toBe(true);
    expect(store.hasActiveMediaWork).toBe(true);
  });

  it('is false once every download is complete', () => {
    const store = useCurrentStateStore();
    store.downloadProgress = {
      'file.mp4': {
        complete: true,
        filename: 'file.mp4',
        loaded: 10,
        total: 10,
      },
    };

    expect(store.hasActiveDownloads).toBe(false);
  });

  it('is false for a download that ended in error, not just completion', () => {
    const store = useCurrentStateStore();
    store.downloadProgress = {
      'file.mp4': { error: true, filename: 'file.mp4' },
    };

    expect(store.hasActiveDownloads).toBe(false);
  });

  it('hasActiveMediaWork is true while a meeting check is running, even with no downloads', () => {
    const store = useCurrentStateStore();
    store.downloadProgress = {};
    store.meetingCheckStatus = { 'test-cong': 'checking' };

    expect(store.hasActiveDownloads).toBe(false);
    expect(store.hasActiveMediaWork).toBe(true);
    expect(store.isFetchingMeetingMedia).toBe(true);
  });

  it('isFetchingMeetingMedia is false during a download that is not part of a meeting check', () => {
    const store = useCurrentStateStore();
    store.downloadProgress = {
      'file.mp4': { filename: 'file.mp4', loaded: 1, total: 10 },
    };
    store.meetingCheckStatus = { '20261215': 'complete', '20261219': 'error' };

    expect(store.hasActiveMediaWork).toBe(true);
    expect(store.isFetchingMeetingMedia).toBe(false);
  });
});

// UX-12 (full-audit-2026-09-05.md): getInvalidSettings() previously only
// checked `depends`, not `unless` - a setting hidden by `unless` (so there's
// no visible row anywhere for the user to fix it on) could still be counted
// invalid, driving a red badge on a Settings category with nothing to click.
describe('getInvalidSettings / isHiddenByUnless', () => {
  const CONGREGATION_ID = 'unless-test-cong';

  it('does not count a setting as invalid once it is hidden by an effective `unless`', () => {
    const congregationSettingsStore = useCongregationSettingsStore();
    const settings = {
      ...defaultSettings,
      disableMediaFetching: false,
      enableMediaAutoExport: true,
      enableMediaDisplayButton: true,
      mediaAutoExportFolder: '', // empty - rules: ['notEmpty'] makes this invalid
    };
    congregationSettingsStore.congregations = { [CONGREGATION_ID]: settings };

    const store = useCurrentStateStore();

    // Before disableMediaFetching is on: mediaAutoExportFolder is visible
    // and correctly flagged invalid.
    expect(store.getInvalidSettings(CONGREGATION_ID)).toContain(
      'mediaAutoExportFolder',
    );

    // disableMediaFetching's `unless` now hides mediaAutoExportFolder
    // entirely (per SettingsPage.vue's shouldShowSetting) - it must stop
    // counting as invalid, since there's no row left to fix it on.
    settings.disableMediaFetching = true;

    expect(store.getInvalidSettings(CONGREGATION_ID)).not.toContain(
      'mediaAutoExportFolder',
    );
  });
});

// FE-17 (full-audit-2026-09-05.md): setCongregation used to re-read
// this.currentCongregation (after its internal await) to compute its
// return value, instead of using the value it was actually called with -
// a second, later setCongregation call overwriting currentCongregation in
// between made an earlier call's result reflect the wrong congregation.
describe('setCongregation', () => {
  it('resolves against the congregation it was called with, not whichever is current once it wakes up', async () => {
    const congregationSettingsStore = useCongregationSettingsStore();
    congregationSettingsStore.congregations = {
      // disableMediaFetching hides every meeting-schedule field (mwDay,
      // weStartTime, etc.) via their `unless` - the only way for a
      // congregation with otherwise-untouched defaultSettings to have zero
      // invalid settings.
      'cong-a': {
        ...defaultSettings,
        congregationName: 'Cong A',
        disableMediaFetching: true,
      },
      'cong-b': {
        ...defaultSettings,
        congregationName: 'Cong B',
        disableMediaFetching: false,
        enableMediaAutoExport: true,
        enableMediaDisplayButton: true,
        mediaAutoExportFolder: '', // invalid: rules include ['notEmpty']
      },
    };

    const store = useCurrentStateStore();

    // Deliberately not awaited yet - simulates a second switch starting
    // while the first is still mid-flight.
    const pendingA = store.setCongregation('cong-a');
    const invalidB = await store.setCongregation('cong-b');
    const invalidA = await pendingA;

    expect(invalidA).toBe(false);
    expect(invalidB).toBe(true);
  });

  // Nothing refetches media when the profile doesn't change, so a reset
  // here left every meeting day under a loading skeleton for good.
  it('leaves everything as it is when the active profile is picked again', async () => {
    const congregationSettingsStore = useCongregationSettingsStore();
    congregationSettingsStore.congregations = {
      'cong-a': {
        ...defaultSettings,
        congregationName: 'Cong A',
        disableMediaFetching: true,
      },
    };
    const store = useCurrentStateStore();
    store.currentCongregation = 'cong-a';
    store.mediaRefreshPending = false;
    store.meetingCheckStatus = { '20261110': 'complete' };
    store.downloadProgress = {
      'song.mp4': { filename: 'song.mp4', loaded: 10, total: 100 },
    };

    const invalid = await store.setCongregation('cong-a');

    expect(invalid).toBe(false);
    expect(store.currentCongregation).toBe('cong-a');
    expect(store.mediaRefreshPending).toBe(false);
    expect(store.meetingCheckStatus).toEqual({ '20261110': 'complete' });
    expect(Object.keys(store.downloadProgress)).toEqual(['song.mp4']);
  });

  it('still reports invalid settings when the active profile is picked again', async () => {
    const congregationSettingsStore = useCongregationSettingsStore();
    congregationSettingsStore.congregations = {
      'cong-b': {
        ...defaultSettings,
        congregationName: 'Cong B',
        disableMediaFetching: false,
        enableMediaAutoExport: true,
        enableMediaDisplayButton: true,
        mediaAutoExportFolder: '',
      },
    };
    const store = useCurrentStateStore();
    store.currentCongregation = 'cong-b';

    await expect(store.setCongregation('cong-b')).resolves.toBe(true);
  });

  it('resets the previous profile’s media state when switching to another one', async () => {
    const congregationSettingsStore = useCongregationSettingsStore();
    congregationSettingsStore.congregations = {
      'cong-a': { ...defaultSettings, disableMediaFetching: true },
      'cong-c': { ...defaultSettings, disableMediaFetching: true },
    };
    const store = useCurrentStateStore();
    store.currentCongregation = 'cong-a';
    store.mediaRefreshPending = false;
    store.meetingCheckStatus = { '20261110': 'complete' };
    store.downloadProgress = {
      'song.mp4': { filename: 'song.mp4', loaded: 10, total: 100 },
    };

    await store.setCongregation('cong-c');

    expect(store.currentCongregation).toBe('cong-c');
    expect(store.mediaRefreshPending).toBe(true);
    expect(store.meetingCheckStatus).toEqual({});
    expect(store.downloadProgress).toEqual({});
  });
});

describe('missingMedia', () => {
  const setUpPicture = (fileUrl: string) => {
    useJwStore().lookupPeriod = {
      'cong-a': [
        {
          date: new Date(2026, 0, 5),
          mediaSections: [
            {
              config: { uniqueId: 'tgw' },
              items: [
                {
                  fileUrl,
                  isImage: true,
                  title: 'Picture',
                  type: 'media',
                  uniqueId: 'picture',
                },
              ],
            },
          ],
          status: 'complete',
        },
      ],
    };
    const store = useCurrentStateStore();
    store.currentCongregation = 'cong-a';
    store.selectedDate = '2026/01/05';
    return store;
  };

  afterEach(() => useDemoModeStore().deactivate());

  it('lists the media whose file is missing', () => {
    const store = setUpPicture('data:image/png;base64,');

    expect(store.missingMedia.map(({ title }) => title)).toEqual(['Picture']);
  });

  it('lists nothing in demo mode, whose placeholders are not files', () => {
    const store = setUpPicture('data:image/png;base64,');
    useDemoModeStore().activate();

    expect(store.missingMedia).toEqual([]);
  });
});
