import type { MediaItem } from 'src/types';

import {
  createDifferentFilms,
  createMediaVersions,
} from 'app/test/vitest/mocks/media-versions';
import { createPersistedPinia } from 'app/test/vitest/mocks/pinia';
import { setActivePinia } from 'pinia';
import { LONG_MEDIA_DURATION } from 'src/constants/jw';
import { isVersionChosen } from 'src/helpers/media-versions';
import { useCurrentStateStore } from 'stores/current-state';
import { join } from 'upath';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { switchMediaVersion } from '../media-version-switch';

const { downloadFileIfNeeded, getSubtitlesUrlOfPublication } = vi.hoisted(
  () => ({
    downloadFileIfNeeded: vi.fn(async () => ({ path: '' })),
    getSubtitlesUrlOfPublication: vi.fn(async () => 'file:///subtitles.vtt'),
  }),
);
vi.mock('src/helpers/jw-media', () => ({ downloadFileIfNeeded }));
vi.mock('src/helpers/fs', () => ({ getSubtitlesUrlOfPublication }));
const PUBS_DIR = join(process.cwd(), 'pubs');
const ADDED_DIR = join(process.cwd(), 'added', '20261217');

vi.mock('src/utils/fs', async (importOriginal) => {
  const { join: joinPath } = await import('upath');
  return {
    ...(await importOriginal<object>()),
    getPublicationDirectory: async (publication: {
      langwritten: string;
      pub: string;
    }) =>
      joinPath(
        process.cwd(),
        'pubs',
        `${publication.pub}_${publication.langwritten}`,
      ),
  };
});

const TRIM = { max: 60, min: 10 };
const PUBLICATION = { issue: 0, pub: 'whkh', track: 1 };
const toFileUrl = (path: string) => globalThis.electronApi.pathToFileURL(path);

const video = (overrides: Partial<MediaItem>): MediaItem => ({
  customDuration: TRIM,
  duration: 105,
  fileUrl: toFileUrl(join(ADDED_DIR, 'whkh_F_01_r720P.mp4')),
  isVideo: true,
  source: 'additional',
  streamUrl: 'https://cdn.test/whkh_F_01_r720P.mp4',
  title: 'whkh (F)',
  type: 'media',
  uniqueId: 'video',
  ...overrides,
});

beforeEach(() => {
  setActivePinia(createPersistedPinia());
  useCurrentStateStore().selectedDate = '2026/12/17';
  downloadFileIfNeeded.mockClear();
  getSubtitlesUrlOfPublication.mockClear();
});

describe('switchMediaVersion', () => {
  it("downloads a video added by hand to its day's folder, and remembers the choice", async () => {
    const versions = createDifferentFilms();

    const changes = await switchMediaVersion(video({ versions }), 'local');

    expect(changes).toMatchObject({
      duration: 145,
      fileUrl: toFileUrl(join(ADDED_DIR, 'whkh_FCA_01_r720P.mp4')),
      streamUrl: 'https://cdn.test/whkh_FCA_01_r720P.mp4',
      title: 'whkh (FCA)',
      versions: { using: 'local' },
    });
    expect(downloadFileIfNeeded).toHaveBeenCalledExactlyOnceWith({
      dir: ADDED_DIR,
      lowPriority: false,
      meetingDate: '2026/12/17',
      size: 720_000,
      url: 'https://cdn.test/whkh_FCA_01_r720P.mp4',
    });
    expect(isVersionChosen(versions)).toBe(true);
    // It's the same item: nothing that would move or duplicate it
    expect(changes).not.toHaveProperty('uniqueId');
  });

  it("downloads a publication's video to that language's folder, with its subtitles", async () => {
    const versions = createDifferentFilms({ publication: PUBLICATION });
    const media = video({
      fileUrl: toFileUrl(join(PUBS_DIR, 'whkh_F', 'whkh_F_01_r720P.mp4')),
      source: 'dynamic',
      versions,
    });

    const changes = await switchMediaVersion(media, 'local');

    expect(changes?.fileUrl).toBe(
      toFileUrl(join(PUBS_DIR, 'whkh_FCA', 'whkh_FCA_01_r720P.mp4')),
    );
    expect(changes?.subtitlesUrl).toBe('file:///subtitles.vtt');
    expect(getSubtitlesUrlOfPublication).toHaveBeenCalledWith(
      PUBLICATION,
      145,
      expect.objectContaining({ using: 'local' }),
    );
  });

  it('sets the start, end and clips aside for a different film, and brings them back', async () => {
    const markers = [{ Label: 'Clip' }] as MediaItem['markers'];
    const media = video({ markers, versions: createDifferentFilms() });

    const toLocal = await switchMediaVersion(media, 'local');
    expect(toLocal).toMatchObject({
      customDuration: undefined,
      markers: undefined,
    });

    Object.assign(media, toLocal, { customDuration: { max: 140, min: 5 } });
    const back = await switchMediaVersion(media, 'standard');
    expect(back).toMatchObject({ customDuration: TRIM, duration: 105 });
    expect(back?.markers).toEqual(markers);

    Object.assign(media, back);
    expect((await switchMediaVersion(media, 'local'))?.customDuration).toEqual({
      max: 140,
      min: 5,
    });
  });

  it('keeps them for the same film, and a title typed by the operator', async () => {
    const media = video({
      title: 'After the interview',
      versions: createMediaVersions({ using: 'standard' }),
    });

    const changes = await switchMediaVersion(media, 'local');

    expect(changes).toMatchObject({
      customDuration: TRIM,
      title: 'After the interview',
    });
  });

  it('only plays a long video of the meeting from the website', async () => {
    const versions = createMediaVersions(
      { publication: PUBLICATION, using: 'standard' },
      { local: LONG_MEDIA_DURATION + 1, standard: LONG_MEDIA_DURATION + 1 },
    );
    const media = video({ fileUrl: 'whkh_F_1', source: 'dynamic', versions });

    const changes = await switchMediaVersion(media, 'local');

    expect(changes?.fileUrl).toBe('whkh_F_1');
    expect(changes?.streamUrl).toContain('whkh_FCA');
    expect(downloadFileIfNeeded).not.toHaveBeenCalled();
  });

  it('does nothing for the version already in use, or without versions', async () => {
    const versions = createMediaVersions();
    expect(
      await switchMediaVersion(video({ versions }), 'local'),
    ).toBeUndefined();
    expect(await switchMediaVersion(video({}), 'local')).toBeUndefined();
    expect(downloadFileIfNeeded).not.toHaveBeenCalled();
  });
});
