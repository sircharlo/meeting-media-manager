import type {
  JwLangCode,
  MultimediaItem,
  PathProbe,
  PublicationFetcher,
  SettingsValues,
} from 'src/types';

import {
  createWebsiteVideo,
  LANGUAGES_WITH_VARIANT,
} from 'app/test/vitest/mocks/media-versions';
import { createPersistedPinia } from 'app/test/vitest/mocks/pinia';
import { setActivePinia } from 'pinia';
import { LONG_MEDIA_DURATION } from 'src/constants/jw';
import { defaultSettings } from 'src/constants/settings';
import { rememberMediaVersion } from 'src/helpers/media-versions';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { beforeEach, describe, expect, it, vi } from 'vitest';

// What the website has, by language: each video's runtime in seconds.
const { website } = vi.hoisted(() => ({
  website: {} as Partial<Record<string, number>>,
}));

vi.mock('src/utils/api', async (importOriginal) => {
  const video = (lang: JwLangCode, duration: number | undefined) =>
    duration
      ? createWebsiteVideo(lang, duration, {
          languages: Object.keys(website) as JwLangCode[],
        })
      : undefined;
  return {
    ...(await importOriginal<object>()),
    fetchMediaItem: async (lang: JwLangCode) => video(lang, website[lang]),
    fetchMediaItems: async ({ langwritten }: PublicationFetcher) => {
      const found = video(langwritten as JwLangCode, website[langwritten]);
      return found ? { media: [found] } : null;
    },
    fetchPubMediaLinks: async ({ langwritten }: PublicationFetcher) =>
      website[langwritten]
        ? {
            files: {
              [langwritten]: {
                MP4: [
                  {
                    duration: website[langwritten],
                    file: {
                      url: `https://cdn.test/whkh_${langwritten}_01_r720P.mp4`,
                    },
                    filesize: 720_000,
                    label: '720p',
                    title: `From the list (${langwritten})`,
                    track: 1,
                  },
                ],
              },
            },
          }
        : null,
  };
});

vi.mock('src/utils/fs', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getPublicationDirectory: async ({ langwritten, pub }: PublicationFetcher) =>
    `C:/pubs/${pub}_${langwritten}`,
}));

const item = (overrides: Partial<MultimediaItem> = {}): MultimediaItem => ({
  BeginParagraphOrdinal: 1,
  Caption: '',
  CategoryType: -1,
  DocumentId: 1,
  FilePath: '',
  IssueTagNumber: 0,
  KeySymbol: 'whkh',
  Label: '',
  MajorType: 2,
  MimeType: 'video/mp4',
  MultimediaId: 1,
  TargetParagraphNumberLabel: 0,
  Track: 1,
  ...overrides,
});

const useSettings = (settings: Partial<SettingsValues>) => {
  useCongregationSettingsStore().congregations = {
    test: { ...defaultSettings, lang: 'F', langVariant: 'FCA', ...settings },
  };
  useCurrentStateStore().currentCongregation = 'test';
};

const serve = (durations: Partial<Record<JwLangCode, number>>) => {
  for (const lang of Object.keys(website)) website[lang] = undefined;
  Object.assign(website, durations);
};

// Everything is on disk already, so that nothing is really downloaded.
// jw-media takes these from electronApi when it loads.
const { fs } = globalThis.electronApi;
vi.spyOn(fs, 'pathExists').mockImplementation(async (path) => !!path);
vi.spyOn(fs, 'stat').mockResolvedValue({ size: 720_000 } as never);
vi.spyOn(globalThis.electronApi, 'inspectPath').mockResolvedValue({
  usable: true,
} as PathProbe);
const {
  downloadAdditionalRemoteVideo,
  dynamicMediaMapper,
  processMissingMediaInfo,
} = await import('../jw-media');

const process = async (media: MultimediaItem, options = {}) => {
  const errors = await processMissingMediaInfo({
    allMedia: [media],
    isDynamicMedia: true,
    meetingDate: '2026/12/17',
    ...options,
  });
  return errors;
};

beforeEach(() => {
  setActivePinia(createPersistedPinia());
  useJwStore().jwLanguages = {
    list: LANGUAGES_WITH_VARIANT,
    updated: new Date(),
  };
  useSettings({});
});

describe("a meeting's videos with a local version", () => {
  it('come in the local version when it is the same film', async () => {
    serve({ F: 105.1, FCA: 106 });
    const media = item();

    await process(media);

    expect(media.FilePath).toContain('whkh_FCA_01_r720P.mp4');
    expect(media.FilePath).toContain('C:/pubs/whkh_FCA');
    expect(media).toMatchObject({
      Duration: 106,
      Label: 'whkh (FCA)',
      Versions: { using: 'local' },
    });
  });

  it("stay the media language's when the local one is a different film", async () => {
    serve({ F: 105, FCA: 145 });
    const media = item();

    await process(media);

    expect(media.FilePath).toContain('C:/pubs/whkh_F/');
    expect(media).toMatchObject({
      Duration: 105,
      Versions: {
        local: { duration: 145 },
        sameFilm: false,
        using: 'standard',
      },
    });
  });

  it('come in the version picked by hand', async () => {
    serve({ F: 105, FCA: 145 });
    const first = item();
    await process(first);
    if (!first.Versions) throw new Error('No versions');
    rememberMediaVersion(first.Versions, 'local');
    const media = item({ EndTime: 60, StartTime: 10 });

    await process(media);
    const mapped = await dynamicMediaMapper(
      [media],
      new Date('2026-12-17'),
      'dynamic',
    );

    expect(media.FilePath).toContain('C:/pubs/whkh_FCA');
    // The publication's start and end are for the other film
    expect(mapped[0]).toMatchObject({
      customDuration: undefined,
      versions: {
        setAside: { customDuration: { max: 60, min: 10 } },
        using: 'local',
      },
    });
  });

  it("keep the publication's start and end for the same film", async () => {
    serve({ F: 105, FCA: 105 });
    const media = item({ EndTime: 60, StartTime: 10 });

    await process(media);
    const mapped = await dynamicMediaMapper(
      [media],
      new Date('2026-12-17'),
      'dynamic',
    );

    expect(mapped[0]).toMatchObject({
      customDuration: { max: 60, min: 10 },
      versions: { using: 'local' },
    });
  });

  it('come in the local variant before the secondary language', async () => {
    useSettings({ langFallback: 'E' });
    serve({ E: 105, FCA: 105 });
    const media = item();

    expect(await process(media)).toEqual([]);

    expect(media.FilePath).toContain('C:/pubs/whkh_FCA');
    expect(media.Versions).toBeUndefined();
  });

  it('come in the secondary language when they are in neither, without an error for the variant', async () => {
    useSettings({ langFallback: 'E' });
    serve({ E: 105 });
    const media = item();

    expect(await process(media)).toEqual([]);
    expect(media.FilePath).toContain('C:/pubs/whkh_E');

    serve({});
    const errors = await process(item());
    expect(errors?.map(({ langwritten }) => langwritten)).toEqual(['F', 'E']);
  });

  it('have no versions without a local variant', async () => {
    useSettings({ langVariant: 'none' });
    serve({ F: 105, FCA: 105 });
    const media = item();

    await process(media);

    expect(media.FilePath).toContain('C:/pubs/whkh_F/');
    expect(media.Versions).toBeUndefined();
  });

  it('keep their versions on refresh when the file already exists on disk', async () => {
    serve({ F: 105, FCA: 145 });
    const media = item({ FilePath: 'C:/pubs/whkh_F/whkh_F_01_r720P.mp4' });

    await process(media);

    expect(media.FilePath).toBe('C:/pubs/whkh_F/whkh_F_01_r720P.mp4');
    expect(media.Versions).toMatchObject({
      local: { duration: 145 },
      sameFilm: false,
      using: 'standard',
    });
  });

  it('keep the chosen local version on refresh when both files exist on disk', async () => {
    serve({ F: 105, FCA: 145 });
    const initial = item();
    await process(initial);
    if (!initial.Versions) throw new Error('No versions');
    rememberMediaVersion(initial.Versions, 'local');

    const refreshed = item({ FilePath: 'C:/pubs/whkh_F/whkh_F_01_r720P.mp4' });
    await process(refreshed);

    expect(refreshed.FilePath).toContain('whkh_FCA_01_r720P.mp4');
    expect(refreshed.FilePath).toContain('C:/pubs/whkh_FCA');
    expect(refreshed.Versions).toMatchObject({ using: 'local' });
  });
});

describe('the secondary language', () => {
  it("doesn't replace a long video the media language has", async () => {
    useSettings({ langFallback: 'E', langVariant: 'none' });
    serve({ E: LONG_MEDIA_DURATION + 9, F: LONG_MEDIA_DURATION + 1 });
    const media = item();

    await process(media);

    expect(media.FilePath).toBe('');
    expect(media.StreamUrl).toContain('whkh_F_01');
    expect(media.Label).toBe('From the list (F)');
  });
});

describe('a video added by hand', () => {
  it('is downloaded in the version in use', async () => {
    serve({ F: 105, FCA: 106 });
    const media = item();
    await process(media);

    const added = await downloadAdditionalRemoteVideo({
      mediaItemLinks: createWebsiteVideo('F', 105).files,
      onlyCreateItem: true,
      title: 'whkh (F)',
      versions: media.Versions,
    });

    expect(added).toMatchObject({
      duration: 106,
      streamUrl: 'https://cdn.test/whkh_FCA_01_r720P.mp4',
      title: 'whkh (FCA)',
      versions: { using: 'local' },
    });
  });
});
