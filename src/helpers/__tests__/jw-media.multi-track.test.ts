import type { MediaLink, MultimediaItem, Publication } from 'src/types';

import { createPersistedPinia } from 'app/test/vitest/mocks/pinia';
import { setActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  fetchMediaItems: vi.fn(),
  fetchPubMediaLinks: vi.fn(),
  log: vi.fn(),
  pathExists: vi.fn<(path: string) => Promise<boolean>>(),
  stat: vi.fn<(path: string) => Promise<{ size: number }>>(),
  updateLastUsedDate: vi.fn(async () => undefined),
}));

vi.mock('src/utils/api', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  fetchMediaItems: mocks.fetchMediaItems,
  fetchPubMediaLinks: mocks.fetchPubMediaLinks,
}));

vi.mock('src/utils/fs', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getPublicationDirectory: async () => '/pub-dir',
}));

vi.mock('src/helpers/usage', () => ({
  LAST_USED_FILENAME: '.last-used',
  updateLastUsedDate: mocks.updateLastUsedDate,
}));

vi.mock('src/shared/vanilla', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  log: mocks.log,
}));

// jw-media reads these from electronApi when it loads.
globalThis.electronApi.fs.pathExists =
  mocks.pathExists as unknown as typeof globalThis.electronApi.fs.pathExists;
globalThis.electronApi.fs.stat =
  mocks.stat as unknown as typeof globalThis.electronApi.fs.stat;

const { downloadAdditionalRemoteVideo, processMissingMediaInfo } =
  await import('src/helpers/jw-media');

const videoLink = (
  track: number,
  resolution: '240p' | '720p',
  title: string,
): MediaLink =>
  ({
    duration: 221,
    file: {
      checksum: `${track}-${resolution}`,
      modifiedDatetime: '',
      stream: '',
      url: `https://cdn.test/jwbcov21_T_${track}_r${resolution.replace('p', 'P')}.mp4`,
    },
    filesize: resolution === '720p' ? 720_000 : 240_000,
    frameHeight: resolution === '720p' ? 720 : 240,
    label: resolution,
    title,
    track,
  }) as unknown as MediaLink;

const rightVideo = '‘Tenha fé nas boas novas’';
const wrongVideo =
  'Congresso de 2021 “Poderosos pela Fé!” — Vídeo musical (Com audiodescrição)';
const rightTrackLinks = [
  videoLink(24, '240p', rightVideo),
  videoLink(24, '720p', rightVideo),
];
const multiTrackLinks = [
  ...rightTrackLinks,
  videoLink(126, '720p', wrongVideo),
];

const publication = (links: MediaLink[]): Publication =>
  ({
    files: { T: { MP4: links } },
  }) as unknown as Publication;

const missingVideo = (track?: number): MultimediaItem =>
  ({
    FilePath: '',
    KeySymbol: 'jwbcov21',
    Label: '',
    MimeType: 'video/mp4',
    ...(track === undefined ? {} : { Track: track }),
  }) as MultimediaItem;

beforeEach(() => {
  vi.clearAllMocks();
  setActivePinia(createPersistedPinia());
  useCongregationSettingsStore().congregations = {
    'cong-1': {
      ...defaultSettings,
      congregationName: 'Springfield',
      lang: 'T',
    },
  };
  const currentState = useCurrentStateStore();
  currentState.currentCongregation = 'cong-1';
  currentState.online = true;
  currentState.downloadProgress = {};
  const jwStore = useJwStore();
  jwStore.jwLanguages = { list: [], updated: undefined };
  jwStore.urlVariables = {
    base: 'jw.org',
    mediator: 'https://mediator.test',
    pubMedia: 'https://pubmedia.test',
  };
  mocks.fetchMediaItems.mockResolvedValue(null);
  mocks.pathExists.mockResolvedValue(false);
  mocks.stat.mockResolvedValue({ size: 0 });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('publication media with more than one track', () => {
  it('does not pick a video when no track is requested and the answer has more than one track', async () => {
    mocks.fetchPubMediaLinks.mockResolvedValue(publication(multiTrackLinks));
    const media = missingVideo();

    const errors = await processMissingMediaInfo({
      allMedia: [media],
      meetingDate: '2026-12-19',
    });

    expect(media.FilePath).toBe('');
    expect(errors).toEqual([
      expect.objectContaining({ langwritten: 'T', pub: 'jwbcov21' }),
    ]);
    expect(mocks.pathExists).not.toHaveBeenCalled();
    expect(mocks.log).toHaveBeenCalledWith(
      expect.stringMatching(/more than one track/i),
      'mediaFetching',
      'warn',
      expect.objectContaining({ tracks: [24, 126] }),
    );
  });

  it('uses the only track when no track is requested and the answer has one track', async () => {
    mocks.fetchPubMediaLinks.mockResolvedValue(publication(rightTrackLinks));
    mocks.pathExists.mockImplementation(
      async (path) => path === '/pub-dir/jwbcov21_T_24_r720P.mp4',
    );
    mocks.stat.mockResolvedValue({ size: 720_000 });
    const media = missingVideo();

    const errors = await processMissingMediaInfo({
      allMedia: [media],
      meetingDate: '2026-12-19',
    });

    expect(errors).toEqual([]);
    expect(media.FilePath).toBe('/pub-dir/jwbcov21_T_24_r720P.mp4');
    expect(media.Label).toBe(rightVideo);
  });

  it('uses track 24 when track 24 is requested', async () => {
    mocks.fetchPubMediaLinks.mockImplementation(
      async (fetcher: { track?: number }) => {
        expect(fetcher.track).toBe(24);
        return publication(rightTrackLinks);
      },
    );
    mocks.pathExists.mockImplementation(
      async (path) => path === '/pub-dir/jwbcov21_T_24_r720P.mp4',
    );
    mocks.stat.mockResolvedValue({ size: 720_000 });
    const media = missingVideo(24);

    const errors = await processMissingMediaInfo({
      allMedia: [media],
      meetingDate: '2026-12-19',
    });

    expect(errors).toEqual([]);
    expect(media.FilePath).toBe('/pub-dir/jwbcov21_T_24_r720P.mp4');
    expect(media.Label).toBe(rightVideo);
  });
});

describe('a video added from a list of media links', () => {
  it('does not pick a video when the links have more than one track', async () => {
    const item = await downloadAdditionalRemoteVideo({
      mediaItemLinks: multiTrackLinks,
      onlyCreateItem: true,
      title: 'Public Talk 47',
    });

    expect(item).toBeUndefined();
    expect(mocks.log).toHaveBeenCalledWith(
      expect.stringMatching(/more than one track/i),
      'mediaFetching',
      'warn',
      expect.objectContaining({ tracks: [24, 126] }),
    );
  });
});
