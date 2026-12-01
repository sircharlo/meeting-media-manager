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
// happy-dom has no requestVideoFrameCallback: the video presents the
// frames the test hands it.
let pendingFrame: undefined | VideoFrameRequestCallback;
const present = (mediaTime: number, presentedFrames: number) => {
  const callback = pendingFrame;
  pendingFrame = undefined;
  callback?.(0, { mediaTime, presentedFrames } as VideoFrameCallbackMetadata);
};

beforeEach(() => {
  vi.useFakeTimers();
  Object.defineProperty(
    HTMLVideoElement.prototype,
    'requestVideoFrameCallback',
    {
      configurable: true,
      value: (callback: VideoFrameRequestCallback) => {
        pendingFrame = callback;
        return 1;
      },
    },
  );
  Object.defineProperty(
    HTMLVideoElement.prototype,
    'cancelVideoFrameCallback',
    {
      configurable: true,
      value: () => {
        pendingFrame = undefined;
      },
    },
  );
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  channels.clear();
  posts.clear();
  pendingFrame = undefined;
  Reflect.deleteProperty(
    HTMLVideoElement.prototype,
    'requestVideoFrameCallback',
  );
  Reflect.deleteProperty(
    HTMLVideoElement.prototype,
    'cancelVideoFrameCallback',
  );
  vi.useRealTimers();
});

describe('MediaPlayerPage frame rate report', () => {
  it("reports the video's frame rate, with its url, for the main window's media preview", async () => {
    const { default: MediaPlayerPage } = await import('../MediaPlayerPage.vue');
    wrapper = mount(MediaPlayerPage, {
      global: {
        // Outside a QLayout, QPageContainer renders nothing.
        stubs: { QPageContainer: { template: '<div><slot /></div>' } },
      },
    });
    channel('media-url').value = VIDEO;
    await vi.advanceTimersByTimeAsync(10);

    await wrapper.get('video').trigger('loadedmetadata');
    // Playing (a happy-dom video never plays by itself): frames shown while
    // paused don't count (see watchVideoFrameRate).
    Object.defineProperty(wrapper.get('video').element, 'paused', {
      configurable: true,
      value: false,
    });
    const frame = 1001 / 30000;
    for (let n = 0; n < 40; n++) present(n * frame, n + 1);

    expect(postsTo('media-frame-rate')).toHaveBeenCalledTimes(1);
    expect(postsTo('media-frame-rate')).toHaveBeenCalledWith({
      frameRate: expect.closeTo(30000 / 1001, 6),
      url: VIDEO,
    });
  });
});
