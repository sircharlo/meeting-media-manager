import type { DateInfo, MultimediaItem, PublicationFetcher } from 'src/types';

import { createPersistedPinia } from 'app/test/vitest/mocks/pinia';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { setActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import { updateLookupPeriod } from 'src/helpers/date';
import { applyDayExtra } from 'src/helpers/day-extras';
import { errorCatcher } from 'src/helpers/error-catcher';
import { repeatMediaInParts } from 'src/helpers/part-repeats';
import { addToDate, formatDate, getSpecificWeekday } from 'src/utils/date';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { join } from 'upath';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  fetchPubMediaLinks: vi.fn(),
  root: { path: '' },
}));

vi.mock('src/helpers/day-extras', { spy: true });
vi.mock('src/helpers/part-repeats', { spy: true });

vi.mock('src/utils/api', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  fetchPubMediaLinks: mocks.fetchPubMediaLinks,
}));

vi.mock('src/utils/fs', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getPublicationDirectory: async () => mocks.root.path,
}));

// The Watchtower's database, as the main process answers for it: a read that
// fails is counted, and answers an empty list.
const database = {
  failedReads: 0,
  /** How many more times the pictures can't be read. */
  failures: 0,
  pictures: [] as Partial<MultimediaItem>[],
  picturesRead: 0,
};

const MEETING_DATE = getSpecificWeekday(addToDate(new Date(), { days: 14 }), 6);
const MONDAY = Number(
  formatDate(getSpecificWeekday(MEETING_DATE, 0), 'YYYYMMDD'),
);

const executeQuery = vi.fn(async (_db: string, query: string) => {
  if (query.includes('FROM DatedText')) return [{ FirstDateOffset: MONDAY }];
  if (query.includes('GROUP BY DocumentMultimedia.MultimediaId')) {
    database.picturesRead += 1;
    if (database.failures > 0) {
      database.failures -= 1;
      database.failedReads += 1;
      return [];
    }
    return database.pictures.map((picture) => ({ ...picture }));
  }
  if (/SELECT\s+(Document\.)?DocumentId/.test(query)) {
    return [{ DocumentId: 5, Title: 'Study article' }];
  }
  return [];
});

// jw-media takes these from electronApi when it loads.
Object.assign(globalThis.electronApi, {
  countFailedSqliteReads: async () => database.failedReads,
  executeQuery,
  getZipEntries: async () => ({ contents: 1 }),
  inspectPath: async () => ({ usable: true }),
  isUsablePath: async () => true,
});
const { fetchMedia } = await import('src/helpers/jw-media');

const picture = (id: number): Partial<MultimediaItem> => ({
  BeginParagraphOrdinal: id,
  CategoryType: 8,
  DocumentId: 5,
  FilePath: `picture_${id}.jpg`,
  Label: `Picture ${id}`,
  MimeType: 'image/jpeg',
  MultimediaId: id,
});

const isMeetingDay = ({ date }: DateInfo) =>
  formatDate(date, 'YYYYMMDD') === formatDate(MEETING_DATE, 'YYYYMMDD');

const meetingDay = () => {
  const day = useJwStore().lookupPeriod['cong-1']?.find(isMeetingDay);
  if (!day) throw new Error('The meeting day is gone');
  return day;
};

const titles = () =>
  meetingDay()
    .mediaSections?.flatMap((section) => section.items ?? [])
    .map((item) => item.title);

/** Fetches the day again, as "Try again" and the next launch do. */
const refetch = async () => {
  meetingDay().status = 'error';
  await fetchMedia();
};

beforeEach(async () => {
  mocks.root.path = await mkdtemp(join(tmpdir(), 'm3-failed-reads-'));
  await Promise.all(
    [
      'w_E.jwpub',
      'w.db',
      'picture_1.jpg',
      'picture_2.jpg',
      'picture_3.jpg',
    ].map((name) => writeFile(join(mocks.root.path, name), '12345')),
  );
  mocks.fetchPubMediaLinks.mockImplementation(
    async ({ fileformat, pub }: PublicationFetcher) =>
      pub === 'w' && (!fileformat || fileformat === 'JWPUB')
        ? {
            files: {
              E: {
                JWPUB: [
                  {
                    file: { checksum: 'a', url: 'https://cdn.test/w_E.jwpub' },
                    filesize: 5,
                    track: 0,
                  },
                ],
              },
            },
          }
        : null,
  );
  Object.assign(database, {
    failedReads: 0,
    failures: 0,
    pictures: [picture(1), picture(2), picture(3)],
    picturesRead: 0,
  });
  vi.mocked(errorCatcher).mockClear();

  setActivePinia(createPersistedPinia());
  useCongregationSettingsStore().congregations = {
    'cong-1': {
      ...defaultSettings,
      congregationName: 'Springfield',
      lang: 'E',
      mwDay: '2',
      weDay: '6',
    },
  };
  const currentState = useCurrentStateStore();
  currentState.currentCongregation = 'cong-1';
  currentState.online = true;
  currentState.extractedFiles = { [mocks.root.path]: mocks.root.path };
  // Not the days an earlier test saved. Every other day has been fetched
  // already.
  useJwStore().lookupPeriod = {};
  updateLookupPeriod();
  useJwStore().lookupPeriod['cong-1']?.forEach((day) => {
    if (!isMeetingDay(day)) day.status = 'complete';
  });
});

afterEach(async () => {
  // Retried: the fetch can still be writing a file in there.
  await rm(mocks.root.path, { force: true, maxRetries: 10, recursive: true });
});

// Titles, headings, repeats, colors… A meeting can do without all of them, so
// none may take its media away or show it as failed.
describe('a meeting whose media is fetched', () => {
  it('is complete even when an extra breaks its list and fails', async () => {
    vi.mocked(repeatMediaInParts).mockImplementationOnce(
      ({ mediaSections }) => {
        mediaSections.splice(0);
        throw new Error('Broken');
      },
    );
    await fetchMedia();

    expect(titles()).toEqual(['Picture 1', 'Picture 2', 'Picture 3']);
    expect(meetingDay().status).toBe('complete');
    expect(errorCatcher).toHaveBeenCalled();
  });

  it('is complete even when something fails without a guard', async () => {
    vi.mocked(applyDayExtra).mockImplementationOnce(() => {
      throw new Error('Broken');
    });
    await fetchMedia();

    expect(titles()).toEqual(['Picture 1', 'Picture 2', 'Picture 3']);
    expect(meetingDay().status).toBe('complete');
    expect(errorCatcher).toHaveBeenCalled();
  });
});

describe("a meeting whose publication can't be read", () => {
  it('lists its media when the database can be read', async () => {
    await fetchMedia();

    expect(titles()).toEqual(['Picture 1', 'Picture 2', 'Picture 3']);
    expect(meetingDay().status).toBe('complete');
    expect(database.picturesRead).toBe(1);
  });

  it('reads it again by itself after a failure', async () => {
    database.failures = 1;

    await fetchMedia();

    expect(titles()).toEqual(['Picture 1', 'Picture 2', 'Picture 3']);
    expect(meetingDay().status).toBe('complete');
    expect(database.picturesRead).toBe(2);
  });

  it("doesn't count another meeting's failed reads against it", async () => {
    // Another meeting, fetched alongside, fails a read while this one's are
    // all fine: the app-wide count goes up during this fetch.
    const answer = executeQuery.getMockImplementation();
    executeQuery.mockImplementationOnce(async (db, query) => {
      database.failedReads += 1;
      return (await answer?.(db, query)) ?? [];
    });

    await fetchMedia();

    expect(titles()).toEqual(['Picture 1', 'Picture 2', 'Picture 3']);
    // Fetched again on its own, where the count stays put.
    expect(meetingDay().status).toBe('complete');
    expect(database.picturesRead).toBe(2);
  });

  it('keeps the media it had, and shows an error, while the failure lasts', async () => {
    await fetchMedia();
    database.failures = Infinity;

    await refetch();

    expect(titles()).toEqual(['Picture 1', 'Picture 2', 'Picture 3']);
    expect(meetingDay().status).toBe('error');
    // Once more than the first fetch and this one: it doesn't try forever.
    expect(database.picturesRead).toBe(3);

    database.failures = 0;
    await refetch();

    expect(meetingDay().status).toBe('complete');
  });

  it('still drops the media a publication no longer has', async () => {
    await fetchMedia();
    database.pictures = [picture(1), picture(3)];

    await refetch();

    expect(titles()).toEqual(['Picture 1', 'Picture 3']);
    expect(meetingDay().status).toBe('complete');
  });
});

describe("a meeting with an item that can't be read", () => {
  // A file type that isn't text.
  const brokenPicture = () =>
    ({ ...picture(2), MimeType: 2 }) as unknown as MultimediaItem;

  it('lists the other items, reports that one, and shows an error', async () => {
    database.pictures = [picture(1), brokenPicture(), picture(3)];

    await fetchMedia();

    expect(titles()).toEqual(['Picture 1', 'Picture 3']);
    expect(meetingDay().status).toBe('error');
    expect(errorCatcher).toHaveBeenCalledExactlyOnceWith(
      expect.any(TypeError),
      {
        contexts: {
          fn: expect.objectContaining({
            multimediaId: 2,
            name: 'mapDynamicMedia',
          }),
        },
      },
    );
  });

  it('keeps the copy of it that was listed before', async () => {
    await fetchMedia();
    database.pictures = [picture(1), brokenPicture(), picture(3)];

    await refetch();

    expect(titles()).toEqual(['Picture 1', 'Picture 2', 'Picture 3']);
    expect(meetingDay().status).toBe('error');
  });
});
