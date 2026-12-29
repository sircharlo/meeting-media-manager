import type { DateInfo, MediaItem } from 'src/types';

import { mkdir, mkdtemp, rm, utimes, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { createPinia, setActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import { formatDate } from 'src/utils/date';
import { registerCachePathProvider } from 'src/utils/fs';
import { useAppSettingsStore } from 'stores/app-settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { join } from 'upath';
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

// The spies are created before export-media loads, since the module grabs
// the fs functions once at import time. They call through unless a test
// overrides them.
const {
  convertSpy,
  copySpy,
  createTemporaryNotificationMock,
  ensureDirSpy,
  errorCatcherMock,
} = vi.hoisted(() => ({
  convertSpy: vi.spyOn(globalThis.electronApi, 'createVideoFromNonVideo'),
  copySpy: vi.spyOn(globalThis.electronApi.fs, 'copy'),
  createTemporaryNotificationMock: vi.fn(),
  ensureDirSpy: vi.spyOn(globalThis.electronApi.fs, 'ensureDir'),
  errorCatcherMock: vi.fn(),
}));

vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: createTemporaryNotificationMock,
}));

vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: errorCatcherMock,
}));

import { addDayToExportQueue, pendingDays } from '../export-media';

registerCachePathProvider(() => undefined);

const CONGREGATION_ID = 'test-cong';

// Each run exports into a folder of its own, removed afterwards: files left
// in the shared temp folder by an earlier run (an export already there, or
// an export folder meant to be missing that exists) made these tests fail
// on that computer.
let exportRoot = '';

beforeAll(async () => {
  exportRoot = await mkdtemp(join(tmpdir(), 'm3-export-media-test-'));
});

afterAll(async () => {
  await rm(exportRoot, { force: true, recursive: true });
});

// addDayToExportQueue() enqueues fire-and-forget work on a module-level
// PQueue (shared across tests, since it isn't reset between them) and
// returns as soon as the task is queued, not once it's done - poll
// pendingDays (cleared in the queued task's own `finally`) instead of a
// fixed setTimeout, which under full-suite load was too short and let one
// test's assertion run before its export actually finished.
const waitForExportToSettle = async (dateStr: string, maxAttempts = 100) => {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (!pendingDays.has(dateStr)) return;
    await new Promise((resolve) => {
      setTimeout(resolve, 20);
    });
  }
  throw new Error('waitForExportToSettle: export never finished');
};

const setupCongregationDay = (
  targetDate: Date,
  item: Partial<MediaItem> = {},
) => {
  const currentState = useCurrentStateStore();
  currentState.currentCongregation = CONGREGATION_ID;
  // The default electronApi mock's createVideoFromNonVideo always throws
  // "Function not implemented." - exactly the genuine-failure path these
  // tests exercise. Setting ffmpegPath directly skips setupFFmpeg()'s real
  // network/download logic entirely.
  currentState.ffmpegPath = '/fake/ffmpeg';

  const jwStore = useJwStore();
  jwStore.lookupPeriod[CONGREGATION_ID] = [
    {
      date: targetDate,
      mediaSections: [
        {
          config: { uniqueId: 'test-section' },
          items: [
            {
              fileUrl: import.meta.url,
              title: 'Test Item',
              type: 'media',
              uniqueId: 'item-1',
              ...item,
            },
          ],
        },
      ],
      status: 'complete',
    } as unknown as DateInfo,
  ];
};

const exportDayTo = async (
  targetDate: Date,
  folder: string,
  item: Partial<MediaItem> = {},
) => {
  setupCongregationDay(targetDate, item);
  const congregationSettings = useCongregationSettingsStore();
  congregationSettings.congregations[CONGREGATION_ID] = {
    ...defaultSettings,
    convertFilesToMp4: false,
    enableMediaAutoExport: true,
    mediaAutoExportFolder: folder,
  };

  await addDayToExportQueue(targetDate);
  await waitForExportToSettle(formatDate(targetDate, 'YYYY-MM-DD'));
};

// FE-9 (full-audit-2026-09-04.md): a genuine ffmpeg conversion failure
// during auto-export previously only went to errorCatcher (Sentry/log) -
// the user found out only by later noticing the file missing from the
// export folder.
describe('export-media conversion failure notification', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('shows one grouped notification when a conversion genuinely fails during export', async () => {
    const targetDate = new Date('2026-08-17T00:00:00');
    setupCongregationDay(targetDate);

    const congregationSettings = useCongregationSettingsStore();
    congregationSettings.congregations[CONGREGATION_ID] = {
      ...defaultSettings,
      convertFilesToMp4: true,
      enableMediaAutoExport: true,
      mediaAutoExportFolder: 'C:/export-test',
    };

    await addDayToExportQueue(targetDate);
    await waitForExportToSettle(formatDate(targetDate, 'YYYY-MM-DD'));

    expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'negative' }),
    );
  });

  it('does not notify when file conversion is disabled (nothing to convert)', async () => {
    const targetDate = new Date('2026-08-18T00:00:00');
    setupCongregationDay(targetDate);

    const congregationSettings = useCongregationSettingsStore();
    congregationSettings.congregations[CONGREGATION_ID] = {
      ...defaultSettings,
      convertFilesToMp4: false,
      enableMediaAutoExport: true,
      mediaAutoExportFolder: 'C:/export-test',
    };

    await addDayToExportQueue(targetDate);
    await waitForExportToSettle(formatDate(targetDate, 'YYYY-MM-DD'));

    expect(createTemporaryNotificationMock).not.toHaveBeenCalled();
  });
});

// Pictures used to be exported larger than Zoom takes.
describe('export-media pictures exported earlier', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it.each([
    { made: 'before', minutes: 1, times: 1 },
    { made: 'after', minutes: -1, times: 0 },
  ])(
    'converts a picture exported $made the fix $times time(s)',
    async ({ minutes, times }) => {
      convertSpy.mockRejectedValueOnce(new Error('not needed'));
      const folder = join(exportRoot, `pictures-${times}`);
      const picture = join(folder, 'picture.jpg');
      const day = join(folder, 'out', '2026-08-24');
      const exported = join(day, '01 test-section - 01 Test Item.mp4');
      await mkdir(day, { recursive: true });
      await writeFile(picture, 'x');
      await utimes(picture, new Date(0), new Date(0));
      await writeFile(exported, 'x');

      const targetDate = new Date('2026-08-24T00:00:00');
      setupCongregationDay(targetDate, { fileUrl: `file:///${picture}` });
      useAppSettingsStore().exportedPicturesValidSince =
        Date.now() + minutes * 60_000;
      useCongregationSettingsStore().congregations[CONGREGATION_ID] = {
        ...defaultSettings,
        convertFilesToMp4: true,
        enableMediaAutoExport: true,
        mediaAutoExportFolder: join(folder, 'out'),
      };

      await addDayToExportQueue(targetDate);
      await waitForExportToSettle('2026-08-24');

      expect(convertSpy).toHaveBeenCalledTimes(times);
    },
  );
});

// MMM-V2-3KX: a cloud sync client briefly holding an already-exported file
// made copy() fail with UNKNOWN. The next export run retries it.
describe('export-media copy failures', () => {
  const unknownLstatError = () =>
    Object.assign(new Error("UNKNOWN: unknown error, lstat 'x.png'"), {
      code: 'UNKNOWN',
      syscall: 'lstat',
    });

  beforeEach(() => {
    setActivePinia(createPinia());
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('does not report a transient failure in a cloud-synced export folder', async () => {
    copySpy.mockRejectedValueOnce(unknownLstatError());

    await exportDayTo(
      new Date('2026-08-19T00:00:00'),
      join(exportRoot, 'Nextcloud', 'm3-export-test'),
    );

    expect(copySpy).toHaveBeenCalledTimes(1);
    expect(errorCatcherMock).not.toHaveBeenCalled();
  });

  it('still reports the same failure in a local export folder, with context', async () => {
    copySpy.mockRejectedValueOnce(unknownLstatError());
    const folder = join(exportRoot, 'm3-export-test');

    await exportDayTo(new Date('2026-08-20T00:00:00'), folder);

    expect(errorCatcherMock).toHaveBeenCalledWith(
      expect.objectContaining({ code: 'UNKNOWN' }),
      {
        contexts: {
          fn: expect.objectContaining({
            destFolder: join(folder, '2026-08-20'),
            name: 'processSectionItems',
          }),
        },
      },
    );
  });
});

// The operator's note on a media item is for the operator only: an exported
// file is named after the item's title.
describe('export-media file names', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("names the file after the item's title, never its note", async () => {
    copySpy.mockResolvedValueOnce(undefined);

    await exportDayTo(
      new Date('2026-08-27T00:00:00'),
      join(exportRoot, 'm3-export-notes'),
      { note: 'Show when the speaker says “harvest”' },
    );

    expect(copySpy).toHaveBeenCalledTimes(1);
    const destination = String(copySpy.mock.calls[0]?.[1]);
    expect(destination).toContain('Test Item');
    expect(destination).not.toContain('harvest');
  });
});

// MMM-V2-3FW: the auto-export folder was under a Windows user folder that
// didn't exist on that computer, so creating it always failed with EPERM.
describe('export-media unavailable export folder', () => {
  const missingUserFolderError = () =>
    Object.assign(
      new Error("EPERM: operation not permitted, mkdir 'C:\\Users\\someone'"),
      { code: 'EPERM', syscall: 'mkdir' },
    );

  beforeEach(() => {
    setActivePinia(createPinia());
  });

  afterEach(() => {
    ensureDirSpy.mockReset();
    vi.clearAllMocks();
    globalThis.location.hash = '';
  });

  it('tells the user once, without retrying or reporting it', async () => {
    ensureDirSpy.mockRejectedValue(missingUserFolderError());
    const folder = join(exportRoot, 'm3-missing-user', 'Export');

    await exportDayTo(new Date('2026-08-21T00:00:00'), folder);
    await exportDayTo(new Date('2026-08-22T00:00:00'), folder);

    expect(ensureDirSpy).toHaveBeenCalledTimes(2);
    expect(copySpy).not.toHaveBeenCalled();
    expect(errorCatcherMock).not.toHaveBeenCalled();
    expect(createTemporaryNotificationMock).toHaveBeenCalledTimes(1);
    expect(createTemporaryNotificationMock).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'negative' }),
    );
  });

  it('opens the auto-export folder setting from the notification', async () => {
    ensureDirSpy.mockRejectedValue(missingUserFolderError());

    await exportDayTo(
      new Date('2026-08-23T00:00:00'),
      join(exportRoot, 'm3-missing-user-settings', 'Export'),
    );
    createTemporaryNotificationMock.mock.calls[0]?.[0].actions[0].handler();

    expect(globalThis.location.hash).toBe('#/settings/mediaAutoExportFolder');
  });

  it('tells the user again if the folder comes back and then goes missing again', async () => {
    const parentFolder = join(exportRoot, 'm3-export-comes-and-goes');
    const folder = join(parentFolder, 'Export');
    await rm(parentFolder, { force: true, recursive: true });

    ensureDirSpy.mockRejectedValueOnce(missingUserFolderError());
    await exportDayTo(new Date('2026-08-24T00:00:00'), folder);
    await exportDayTo(new Date('2026-08-25T00:00:00'), folder);
    await rm(parentFolder, { force: true, recursive: true });
    ensureDirSpy.mockRejectedValueOnce(missingUserFolderError());
    await exportDayTo(new Date('2026-08-26T00:00:00'), folder);

    expect(createTemporaryNotificationMock).toHaveBeenCalledTimes(2);
  });
});
