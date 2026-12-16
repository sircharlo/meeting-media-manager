import type { MediaLink, Publication, PublicationFetcher } from 'src/types';
import type { Songbook } from 'stores/current-state';

import { createPinia, setActivePinia } from 'pinia';
import { errorCatcher } from 'src/helpers/error-catcher';
import {
  fetchMemorials,
  fetchPubMediaLinks,
  fetchYeartext,
} from 'src/utils/api';
import { useJwStore } from 'stores/jw';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('src/utils/api', () => ({
  fetchMemorials: vi.fn(),
  fetchPubMediaLinks: vi.fn(),
  fetchYeartext: vi.fn(),
}));

const YEAR = new Date().getFullYear();

beforeEach(() => {
  vi.resetAllMocks();
  setActivePinia(createPinia());
});

describe('updateJwSongs', () => {
  const song = (track: number, extension = 'mp4') =>
    ({
      file: { url: `https://cdn.test/song_${track}.${extension}` },
      label: '720p',
      title: `Song ${track}`,
      track,
    }) as unknown as MediaLink;

  const answer = (files: { MP3?: MediaLink[]; MP4?: MediaLink[] }) => {
    vi.mocked(fetchPubMediaLinks).mockImplementation(
      async ({ fileformat }: PublicationFetcher) => {
        const links = files[fileformat as 'MP3' | 'MP4'];
        return links
          ? ({ files: { E: { [fileformat as 'MP4']: links } } } as Publication)
          : null;
      },
    );
  };

  const update = () =>
    useJwStore().updateJwSongs({
      currentSongbook: { pub: 'sjjm' } as Songbook,
      force: true,
      lang: 'E',
      maxRes: '720p',
      online: true,
    });

  const savedOn = new Date('2026-01-01T00:00:00Z');

  it('keeps the saved songs when the website answers with none', async () => {
    useJwStore().jwSongs = { E: { list: [song(1)], updated: savedOn } };
    answer({ MP3: [], MP4: [] });

    await update();

    // Still as old as it was, so that the next launch tries again.
    expect(useJwStore().jwSongs.E).toEqual({
      list: [song(1)],
      updated: savedOn,
    });
  });

  it('lists the recordings when there are no song videos', async () => {
    answer({ MP3: [song(1, 'mp3')], MP4: [] });

    await update();

    expect(useJwStore().jwSongs.E?.list).toEqual([song(1, 'mp3')]);
  });

  it('replaces the saved songs with a new list', async () => {
    useJwStore().jwSongs = { E: { list: [song(1)], updated: savedOn } };
    answer({ MP4: [song(1), song(2)] });

    await update();

    expect(useJwStore().jwSongs.E?.list).toEqual([song(1), song(2)]);
    expect(useJwStore().jwSongs.E?.updated).not.toEqual(savedOn);
  });
});

describe('updateMemorials', () => {
  it('keeps the saved dates when none of the new ones can be used', async () => {
    const saved = { [YEAR - 1]: `${YEAR - 1}/04/02` as const };
    useJwStore().memorials = saved;
    vi.mocked(fetchMemorials).mockResolvedValue({});

    await useJwStore().updateMemorials(true);

    expect(useJwStore().memorials).toEqual(saved);
  });
});

describe('updateYeartext', () => {
  const update = () =>
    useJwStore().updateYeartext({
      isSignLanguage: false,
      lang: 'F',
      langFallback: null,
      online: true,
    });

  it("doesn't save a yeartext without text, and asks for it again", async () => {
    vi.mocked(fetchYeartext).mockImplementation(async (wtlocale) => ({
      wtlocale,
      yeartext: wtlocale === 'E' ? 'Text' : '<p> </p><img>',
    }));

    await update();

    expect(useJwStore().yeartexts).toEqual({
      [YEAR]: { E: 'Text' },
    });

    vi.mocked(fetchYeartext).mockImplementation(async (wtlocale) => ({
      wtlocale,
      yeartext: 'Texte',
    }));
    await update();

    expect(useJwStore().yeartexts[YEAR]).toEqual({
      E: 'Text',
      F: 'Texte',
    });
    expect(errorCatcher).not.toHaveBeenCalled();
  });
});
