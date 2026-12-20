import type { PublicationFetcher, SettingsValues } from 'src/types';

import {
  createWebsiteVideo,
  LANGUAGES_WITH_VARIANT,
} from 'app/test/vitest/mocks/media-versions';
import { createPersistedPinia } from 'app/test/vitest/mocks/pinia';
import { setActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  detectLanguageVariant,
  dropUnfitLanguageVariant,
  getLanguageName,
  getPreferredVariant,
  loadSystemRegion,
  resetSystemRegion,
} from '../language-variants';
import {
  findVersionsOfPublication,
  findVersionsOfVideo,
  fitsPublicationTimes,
  isVersionChosen,
  rememberMediaVersion,
} from '../media-versions';

const { fetchMediaItem, fetchMediaItems } = vi.hoisted(() => ({
  fetchMediaItem: vi.fn(),
  fetchMediaItems: vi.fn(),
}));
vi.mock('src/utils/api', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  fetchMediaItem,
  fetchMediaItems,
}));

const PUBLICATION: Omit<PublicationFetcher, 'langwritten'> = {
  fileformat: 'MP4',
  issue: 0,
  pub: 'whkh',
  track: 1,
};

/** What the website has: the video in French, and in Canadian French. */
const serve = (standard: number, local: null | number) => {
  const languages: ('F' | 'FCA')[] = local === null ? ['F'] : ['F', 'FCA'];
  const video = createWebsiteVideo('F', standard, { languages });
  fetchMediaItems.mockResolvedValue({ media: [video] });
  fetchMediaItem.mockResolvedValue(
    local === null
      ? undefined
      : createWebsiteVideo('FCA', local, { languages }),
  );
  return video;
};

const useComputer = (locales: string[], timeZone: string) => {
  resetSystemRegion();
  vi.spyOn(globalThis.electronApi, 'getLocales').mockResolvedValue(locales);
  vi.spyOn(Intl.DateTimeFormat.prototype, 'resolvedOptions').mockReturnValue({
    timeZone,
  } as Intl.ResolvedDateTimeFormatOptions);
};

const useSettings = (settings: Partial<SettingsValues>) => {
  useCongregationSettingsStore().congregations = {
    test: { ...defaultSettings, lang: 'F', ...settings },
  };
  useCurrentStateStore().currentCongregation = 'test';
};

const settings = () => {
  const { currentSettings } = useCurrentStateStore();
  if (!currentSettings) throw new Error('No settings');
  return currentSettings;
};

beforeEach(() => {
  setActivePinia(createPersistedPinia());
  useJwStore().jwLanguages = {
    list: LANGUAGES_WITH_VARIANT,
    updated: new Date(),
  };
  useSettings({});
  useComputer(['fr-CA'], 'America/Toronto');
});

afterEach(() => {
  vi.restoreAllMocks();
  fetchMediaItem.mockReset();
  fetchMediaItems.mockReset();
  localStorage.clear();
});

describe("the profile's local variant", () => {
  it("is the one of this computer's region, by default", async () => {
    await loadSystemRegion();
    expect(getPreferredVariant()?.langcode).toBe('FCA');
  });

  it('is none elsewhere', async () => {
    useComputer(['fr-FR'], 'Europe/Paris');
    await loadSystemRegion();
    expect(getPreferredVariant()).toBeNull();
    expect(detectLanguageVariant('E')).toBeNull();
  });

  it("goes by the time zone when the computer's languages can't be read", async () => {
    vi.spyOn(globalThis.electronApi, 'getLocales').mockRejectedValue(
      new Error('no'),
    );
    await loadSystemRegion();
    expect(getPreferredVariant()?.langcode).toBe('FCA');
  });

  it('can be picked by hand, or turned off', async () => {
    useComputer(['fr-FR'], 'Europe/Paris');
    await loadSystemRegion();
    settings().langVariant = 'FCA';
    expect(getPreferredVariant()?.langcode).toBe('FCA');
    useComputer(['fr-CA'], 'America/Toronto');
    await loadSystemRegion();
    settings().langVariant = 'none';
    expect(getPreferredVariant()).toBeNull();
  });

  it('goes back to automatic when the media language no longer has it', () => {
    settings().langVariant = 'FCA';
    dropUnfitLanguageVariant();
    expect(settings().langVariant).toBe('FCA');

    settings().lang = 'E';
    dropUnfitLanguageVariant();
    expect(settings().langVariant).toBe('auto');
  });

  it('stays off when it was turned off', () => {
    useSettings({ lang: 'E', langVariant: 'none' });
    dropUnfitLanguageVariant();
    expect(settings().langVariant).toBe('none');
  });

  it('has the name the language gives itself', () => {
    expect(getLanguageName('FCA')).toBe('Français (Canada)');
    expect(getLanguageName('TPO')).toBe('TPO');
  });
});

describe('findVersionsOfVideo', () => {
  it('uses the local version of the same film', async () => {
    const versions = await findVersionsOfVideo(serve(171.4, 172.5));

    expect(versions).toMatchObject({
      key: 'pub-whkh_1_VIDEO',
      local: { duration: 172.5, lang: 'FCA' },
      sameFilm: true,
      standard: { duration: 171.4, lang: 'F' },
      using: 'local',
    });
    expect(fetchMediaItem).toHaveBeenCalledWith(
      'FCA',
      'pub-whkh_1_VIDEO',
      expect.any(String),
      expect.anything(),
    );
  });

  it("keeps the media language's version when the local one is a different film", async () => {
    const versions = await findVersionsOfVideo(serve(105.272, 145.312));

    expect(versions).toMatchObject({ sameFilm: false, using: 'standard' });
  });

  it("plays it in the profile's resolution, and compares a smaller copy", async () => {
    settings().maxRes = '720p';
    const versions = await findVersionsOfVideo(serve(105, 105));

    expect(versions?.local.url).toContain('whkh_FCA_01_r720P');
    expect(versions?.local.previewUrl).toContain('whkh_FCA_01_r360P');
  });

  it('asks nothing more for a video without a local version', async () => {
    expect(await findVersionsOfVideo(serve(105, null))).toBeUndefined();
    expect(fetchMediaItem).not.toHaveBeenCalled();
    expect(Object.keys(useJwStore().mediaVersions)).toEqual([]);
  });

  it('has nothing to choose between when both are the same file', async () => {
    const languages: ('F' | 'FCA')[] = ['F', 'FCA'];
    const same = { checksum: 'same', languages };
    fetchMediaItem.mockResolvedValue(createWebsiteVideo('FCA', 105, same));

    expect(
      await findVersionsOfVideo(createWebsiteVideo('F', 105, same)),
    ).toBeUndefined();
  });

  it('is off without a local variant', async () => {
    settings().langVariant = 'none';
    expect(await findVersionsOfVideo(serve(105, 105))).toBeUndefined();
    expect(fetchMediaItem).not.toHaveBeenCalled();
  });

  it('keeps the version picked by hand', async () => {
    const versions = await findVersionsOfVideo(serve(105, 145));
    if (!versions) throw new Error('No versions');
    expect(isVersionChosen(versions)).toBe(false);

    rememberMediaVersion(versions, 'local');

    expect(isVersionChosen(versions)).toBe(true);
    expect((await findVersionsOfVideo(serve(105, 145)))?.using).toBe('local');
  });

  it('forgets that choice once the website has another film in its place', async () => {
    const versions = await findVersionsOfVideo(serve(105, 145));
    if (!versions) throw new Error('No versions');
    rememberMediaVersion(versions, 'local');

    expect((await findVersionsOfVideo(serve(120, 145)))?.using).toBe(
      'standard',
    );
  });
});

describe('findVersionsOfPublication', () => {
  it("doesn't look anything up without a local variant", async () => {
    settings().langVariant = 'none';
    serve(105, 105);

    expect(await findVersionsOfPublication(PUBLICATION)).toBeUndefined();
    expect(fetchMediaItems).not.toHaveBeenCalled();
  });

  it('knows the versions, and the choice made, when offline', async () => {
    serve(105, 145);
    const versions = await findVersionsOfPublication(PUBLICATION);
    if (!versions) throw new Error('No versions');
    expect(versions.publication).toEqual(PUBLICATION);
    rememberMediaVersion(versions, 'local');
    fetchMediaItems.mockResolvedValue(null);

    expect(await findVersionsOfPublication(PUBLICATION)).toMatchObject({
      key: 'pub-whkh_1_VIDEO',
      using: 'local',
    });
    expect(
      await findVersionsOfPublication({ ...PUBLICATION, track: 2 }),
    ).toBeUndefined();
  });

  it("isn't the publication's version when the video was added by hand", async () => {
    serve(105, 105);
    await findVersionsOfPublication(PUBLICATION);

    const added = await findVersionsOfVideo(serve(105, 105));

    expect(added?.publication).toBeUndefined();
    // Still known as the publication's when offline
    fetchMediaItems.mockResolvedValue(null);
    expect(await findVersionsOfPublication(PUBLICATION)).toBeDefined();
  });
});

describe('fitsPublicationTimes', () => {
  it("only doubts the times for another film than the media language's", async () => {
    const other = await findVersionsOfVideo(serve(105, 145));
    const same = await findVersionsOfVideo(serve(105, 105));
    if (!other || !same) throw new Error('No versions');

    expect(fitsPublicationTimes(undefined)).toBe(true);
    expect(fitsPublicationTimes(same)).toBe(true);
    expect(fitsPublicationTimes(other)).toBe(true);
    expect(fitsPublicationTimes({ ...other, using: 'local' })).toBe(false);
  });
});
