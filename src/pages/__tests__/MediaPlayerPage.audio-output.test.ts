import type * as VueUse from '@vueuse/core';

import { mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ref, type Ref } from 'vue';

// The media window gets everything from the main window over
// BroadcastChannels: feed them directly instead.
const channels = new Map<string, Ref<unknown>>();
const channel = (name: string) => {
  if (!channels.has(name)) channels.set(name, ref());
  return channels.get(name) as Ref<unknown>;
};
// What the media window sends back, in order.
const posted = vi.hoisted(() => [] as string[]);

vi.mock('@vueuse/core', async (importOriginal) => ({
  ...(await importOriginal<typeof VueUse>()),
  useBroadcastChannel: ({ name }: { name: string }) => ({
    data: channel(name),
    post: () => {
      posted.push(name);
    },
  }),
}));

vi.mock('src/helpers/fonts', () => ({
  getJwIconFromKeyword: () => '',
  loadYeartextFont: vi.fn(() => Promise.resolve('')),
  setElementFont: vi.fn(() => Promise.resolve(true)),
}));

vi.mock('src/helpers/error-catcher', () => ({ errorCatcher: vi.fn() }));

installQuasarPlugin();
installPinia();

const SONG = 'file:///C:/media/song.mp4';

let wrapper: undefined | VueWrapper;

/** Plays a song in the media window, and returns the video it plays in. */
const playSong = async () => {
  const { default: MediaPlayerPage } = await import('../MediaPlayerPage.vue');
  wrapper = mount(MediaPlayerPage, {
    global: {
      // Outside a QLayout, QPageContainer renders nothing.
      stubs: { QPageContainer: { template: '<div><slot /></div>' } },
    },
  });
  channel('media-url').value = SONG;
  await vi.advanceTimersByTimeAsync(50);
  const video = wrapper
    .findAll('video')
    .map((found) => found.element as HTMLVideoElement)
    .find((element) => element.getAttribute('src') === SONG);
  if (!video) throw new Error('The song has no video');
  posted.length = 0;
  return video;
};

/** Makes the video fail as Chromium does, with the given message. */
const fail = (video: HTMLVideoElement, message: string) => {
  Object.defineProperty(video, 'error', {
    configurable: true,
    value: { code: 3, message },
  });
  video.dispatchEvent(new Event('error'));
};

/** The main window is told of these two: the media ended, and why. */
const told = () =>
  posted.filter((name) =>
    ['audio-output-failed', 'last-end-timestamp'].includes(name),
  );

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  channels.clear();
  vi.useRealTimers();
});

// MMM-V2-3MH: the computer's sound output failed each time, and the song
// ended with nothing to say why.
describe('MediaPlayerPage with a sound output that fails', () => {
  const SOUND_OUTPUT_FAILED =
    'PipelineStatus::AUDIO_RENDERER_ERROR: audio render error';

  it('keeps it to itself while it tries again', async () => {
    const video = await playSong();

    fail(video, SOUND_OUTPUT_FAILED);
    fail(video, SOUND_OUTPUT_FAILED);

    expect(told()).toEqual([]);
  });

  it('says why the media ends once it gives up', async () => {
    const video = await playSong();

    fail(video, SOUND_OUTPUT_FAILED);
    fail(video, SOUND_OUTPUT_FAILED);
    fail(video, SOUND_OUTPUT_FAILED);

    expect(told()).toEqual(['audio-output-failed', 'last-end-timestamp']);
  });

  it("doesn't blame the sound for a file that can't be played", async () => {
    const video = await playSong();

    fail(video, 'PipelineStatus::DEMUXER_ERROR_COULD_NOT_OPEN');

    expect(told()).toEqual(['last-end-timestamp']);
  });
});
