import type { PublicationFetcher, SettingsValues } from 'src/types';

import {
  createDifferentFilms,
  createMediaVersions,
} from 'app/test/vitest/mocks/media-versions';
import { createPersistedPinia } from 'app/test/vitest/mocks/pinia';
import { setActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getSubtitlesUrlOfPublication, registerMediaProviders } from '../fs';

const { errorCatcher } = vi.hoisted(() => {
  // helpers/fs takes this from electronApi when it loads.
  vi.spyOn(globalThis.electronApi.fs, 'pathExists').mockImplementation(
    async () => true,
  );
  return { errorCatcher: vi.fn() };
});
vi.mock('src/helpers/error-catcher', () => ({ errorCatcher }));
vi.mock('src/utils/fs', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getPublicationDirectory: async ({ langwritten, pub }: PublicationFetcher) =>
    `C:/pubs/${pub}_${langwritten}`,
}));

const PUBLICATION = { issue: 0, pub: 'whkh', track: 1 };

// The runtime of the film each language's subtitles are for
let subtitles: Partial<Record<string, number>> = {};

registerMediaProviders({
  downloadFileIfNeeded: async () => ({ path: '' }),
  getJwMediaInfo: async ({ langwritten }) => ({
    duration: subtitles[langwritten] ?? 0,
    subtitles: subtitles[langwritten]
      ? `https://cdn.test/whkh_${langwritten}.vtt`
      : '',
    thumbnail: '',
    title: '',
  }),
});

const useSettings = (settings: Partial<SettingsValues>) => {
  useCongregationSettingsStore().congregations = {
    test: { ...defaultSettings, enableSubtitles: true, lang: 'F', ...settings },
  };
  useCurrentStateStore().currentCongregation = 'test';
};

beforeEach(() => {
  setActivePinia(createPersistedPinia());
  useSettings({});
  subtitles = { E: 105, F: 105, FCA: 145 };
  errorCatcher.mockClear();
});

describe("a video's subtitles", () => {
  it("are the local version's own ones", async () => {
    const versions = createDifferentFilms({ using: 'local' });
    expect(
      await getSubtitlesUrlOfPublication(PUBLICATION, 145, versions),
    ).toContain('whkh_FCA.vtt');
  });

  it("are the media language's for the same film without any", async () => {
    subtitles = { F: 105 };
    expect(
      await getSubtitlesUrlOfPublication(
        PUBLICATION,
        105,
        createMediaVersions(),
      ),
    ).toContain('whkh_F.vtt');
  });

  it('are none when the only ones are those of another film', async () => {
    subtitles = { F: 105 };
    expect(
      await getSubtitlesUrlOfPublication(
        PUBLICATION,
        145,
        createDifferentFilms({ using: 'local' }),
      ),
    ).toBe('');
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it('stay in the language chosen for them', async () => {
    useSettings({ langSubtitles: 'E' });
    expect(
      await getSubtitlesUrlOfPublication(
        PUBLICATION,
        105,
        createMediaVersions(),
      ),
    ).toContain('whkh_E.vtt');
  });

  it("are the media language's for its own version, and for other videos", async () => {
    expect(
      await getSubtitlesUrlOfPublication(
        PUBLICATION,
        105,
        createDifferentFilms(),
      ),
    ).toContain('whkh_F.vtt');
    expect(await getSubtitlesUrlOfPublication(PUBLICATION, 105)).toContain(
      'whkh_F.vtt',
    );
  });

  it('are none when turned off', async () => {
    useSettings({ enableSubtitles: false });
    expect(await getSubtitlesUrlOfPublication(PUBLICATION, 105)).toBe('');
  });
});
