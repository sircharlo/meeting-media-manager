import type { MediaItem, SettingsValues } from 'src/types';

import { flushPromises, shallowMount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { downloadFileIfNeeded } from 'src/helpers/jw-media';
import { formatDate } from 'src/utils/date';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import MediaCalendarPage from '../MediaCalendarPage.vue';

vi.mock('src/helpers/jw-media', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  downloadFileIfNeeded: vi.fn(async () => ({
    error: true,
    new: false,
    path: '',
  })),
  fetchMedia: vi.fn(async () => undefined),
  getMemorialMedia: vi.fn(async () => undefined),
}));

// Its singleton needs an active Pinia as soon as it's imported.
vi.mock('src/utils/dialog-plugin', () => ({
  closeAllDialogs: vi.fn(),
  getOpenDialogCount: () => 0,
  isAnyDialogOpen: () => false,
  openDialog: vi.fn(),
}));

vi.mock('vue-router', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  useRoute: () => ({ params: {}, path: '/media-calendar' }),
  useRouter: () => ({ push: vi.fn(async () => undefined) }),
}));

installQuasarPlugin();
installPinia();

const STREAM_URL = 'https://cdn.example/sjjm_CHS_018_r1080P.mp4';

let wrapper: undefined | VueWrapper;

const openMemorialWithSong = async (fileUrl: string) => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  const song: MediaItem = {
    fileUrl,
    isVideo: true,
    source: 'additional',
    streamUrl: STREAM_URL,
    tag: { type: 'song', value: 18 },
    title: 'Song 18',
    type: 'media',
    uniqueId: 'song-18',
  };

  useCongregationSettingsStore().congregations = {
    chinese: {
      ...defaultSettings,
      lang: 'CHS',
      memorialDate: formatDate(
        date,
        'YYYY/MM/DD',
      ) as SettingsValues['memorialDate'],
    },
  };
  useJwStore().lookupPeriod = {
    chinese: [
      {
        date,
        mediaSections: [
          { config: { uniqueId: 'memorial-talk' }, items: [song] },
        ],
        status: 'complete',
      },
    ],
  };
  const currentState = useCurrentStateStore();
  currentState.currentCongregation = 'chinese';
  vi.mocked(currentState.getDatedAdditionalMediaDirectory).mockResolvedValue(
    '/additional',
  );

  wrapper = shallowMount(MediaCalendarPage);
  await vi.waitFor(() => expect(downloadFileIfNeeded).toHaveBeenCalled());
  await flushPromises();
};

beforeEach(() => {
  vi.mocked(downloadFileIfNeeded).mockClear();
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe('MediaCalendarPage - a Memorial song whose file is missing', () => {
  it('is downloaded under the name it had', async () => {
    await openMemorialWithSong('file:///C:/cache/sjjm_CHS_018_r720P.mp4');

    expect(downloadFileIfNeeded).toHaveBeenCalledWith(
      expect.objectContaining({
        filename: 'sjjm_CHS_018_r720P.mp4',
        url: STREAM_URL,
      }),
    );
  });

  it("isn't saved under the name of the one with pinyin", async () => {
    await openMemorialWithSong('file:///C:/songs/sjjm_s-Pi_CHS_018_r720P.mp4');

    expect(downloadFileIfNeeded).toHaveBeenCalledWith(
      expect.objectContaining({
        filename: 'sjjm_CHS_018_r1080P.mp4',
        url: STREAM_URL,
      }),
    );
  });
});
