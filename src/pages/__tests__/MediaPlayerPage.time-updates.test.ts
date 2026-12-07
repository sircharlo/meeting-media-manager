import type * as VueUse from '@vueuse/core';

import { mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ref, type Ref } from 'vue';

// The media window talks to the main window over BroadcastChannels: feed
// them directly, and keep what it posts.
const channels = new Map<string, Ref<unknown>>();
const posts = new Map<string, ReturnType<typeof vi.fn>>();
const channel = (name: string) => {
  if (!channels.has(name)) channels.set(name, ref());
  return channels.get(name) as Ref<unknown>;
};
const postsTo = (name: string) => {
  if (!posts.has(name)) posts.set(name, vi.fn());
  return posts.get(name) as ReturnType<typeof vi.fn>;
};

vi.mock('@vueuse/core', async (importOriginal) => ({
  ...(await importOriginal<typeof VueUse>()),
  useBroadcastChannel: ({ name }: { name: string }) => ({
    data: channel(name),
    post: postsTo(name),
  }),
}));

vi.mock('src/helpers/fonts', () => ({
  getJwIconFromKeyword: () => '',
  loadYeartextFont: vi.fn(() => Promise.resolve('')),
  setElementFont: vi.fn(() => Promise.resolve(true)),
}));

installQuasarPlugin();
installPinia();

const VIDEO = 'file:///C:/media/video.mp4';

let wrapper: undefined | VueWrapper;

const mountPlaying = async () => {
  const { default: MediaPlayerPage } = await import('../MediaPlayerPage.vue');
  wrapper = mount(MediaPlayerPage, {
    global: {
      // Outside a QLayout, QPageContainer renders nothing.
      stubs: { QPageContainer: { template: '<div><slot /></div>' } },
    },
  });
  channel('media-url').value = VIDEO;
  await vi.advanceTimersByTimeAsync(10);
  return wrapper.get('video');
};

/** How many positions the window posts over `ms` of playback. */
const postsOver = async (ms: number) => {
  postsTo('current-time').mockClear();
  await vi.advanceTimersByTimeAsync(ms);
  return postsTo('current-time').mock.calls.length;
};

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  channels.clear();
  posts.clear();
  vi.useRealTimers();
});

describe('MediaPlayerPage position updates', () => {
  it('keeps a single position loop when a file is loaded again', async () => {
    const video = await mountPlaying();
    await video.trigger('loadedmetadata');
    await video.trigger('timeupdate');
    // Throttled to one post every 300 ms or so.
    const onePlay = await postsOver(3000);
    expect(onePlay).toBeGreaterThanOrEqual(8);

    // playMedia runs again on every loadedmetadata: for each file played,
    // and for a file loaded again after its audio output failed.
    await video.trigger('loadedmetadata');
    await video.trigger('timeupdate');
    await video.trigger('loadedmetadata');
    await video.trigger('timeupdate');

    expect(await postsOver(3000)).toBeLessThanOrEqual(onePlay + 1);
  });

  it('stops posting positions once the media is stopped', async () => {
    const video = await mountPlaying();
    await video.trigger('loadedmetadata');
    await video.trigger('timeupdate');
    expect(await postsOver(1000)).toBeGreaterThan(0);

    channel('media-url').value = '';
    await vi.advanceTimersByTimeAsync(10);

    expect(await postsOver(3000)).toBe(0);
  });
});

describe('MediaPlayerPage duration report', () => {
  it('reports the duration with its url, each time the file is loaded', async () => {
    const video = await mountPlaying();
    Object.defineProperty(video.element, 'duration', {
      configurable: true,
      value: 42,
    });
    await video.trigger('loadedmetadata');
    // The same file played again: the main window takes in each report as a
    // new one (a bare number, the same again, wasn't).
    await video.trigger('loadedmetadata');

    const reports = postsTo('media-duration').mock.calls.map(([r]) => r);
    expect(reports).toEqual([
      { duration: 42, url: VIDEO },
      { duration: 42, url: VIDEO },
    ]);
    expect(reports[0]).not.toBe(reports[1]);
  });
});
