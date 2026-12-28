import type { MediaItem as MediaItemType } from 'src/types';

import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { downloadFileIfNeeded } from 'src/helpers/jw-media';
import { getFileSizeIfExists } from 'src/utils/fs';
import { dirname } from 'upath';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import MediaItem from '../media/MediaItem.vue';

vi.mock('src/helpers/jw-media', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  downloadFileIfNeeded: vi.fn(async () => ({
    error: true,
    new: false,
    path: '',
  })),
}));

vi.mock('src/utils/fs', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getFileSizeIfExists: vi.fn(async () => null),
}));

installQuasarPlugin();
installPinia();

const STREAM_URL = 'https://cdn.example/sjjm_CHS_012_r720P.mp4';

let wrapper: undefined | VueWrapper;

const mountSong = async (fileUrl: string) => {
  const media: MediaItemType = {
    fileUrl,
    isVideo: true,
    source: 'additional',
    streamUrl: STREAM_URL,
    tag: { type: 'song', value: 12 },
    title: 'Song 12',
    type: 'media',
    uniqueId: 'song-12',
  };
  wrapper = mount(MediaItem, { props: { media, repeat: false } });
  // Until it's known that the file is missing
  await vi.waitFor(() => expect(getFileSizeIfExists).toHaveBeenCalled());
  await flushPromises();
};

beforeEach(() => {
  vi.mocked(downloadFileIfNeeded).mockClear();
  vi.mocked(getFileSizeIfExists).mockClear();
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe('MediaItem - a song whose file is missing', () => {
  it('is downloaded again', async () => {
    const fileUrl = 'file:///C:/cache/2026-12-27/sjjm_CHS_012_r720P.mp4';
    await mountSong(fileUrl);

    expect(downloadFileIfNeeded).toHaveBeenCalledWith({
      dir: dirname(window.electronApi.fileUrlToPath(fileUrl)),
      filename: 'sjjm_CHS_012_r720P.mp4',
      url: STREAM_URL,
    });
  });

  it("isn't replaced with the usual version when it's one with pinyin", async () => {
    await mountSong('file:///C:/songs/sjjm_s-Pi_CHS_012_r720P.mp4');

    expect(downloadFileIfNeeded).not.toHaveBeenCalled();
  });
});
