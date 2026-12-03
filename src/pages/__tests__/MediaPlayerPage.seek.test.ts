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
// What the media window sends back, per channel.
const posted = vi.hoisted(() => new Map<string, unknown[]>());
// The positions it sent the main window, in seconds.
const postedPositions = () =>
  (posted.get('current-time') ?? []).map(
    (report) => (report as { time: number }).time,
  );

vi.mock('@vueuse/core', async (importOriginal) => ({
  ...(await importOriginal<typeof VueUse>()),
  useBroadcastChannel: ({ name }: { name: string }) => ({
    data: channel(name),
    post: (value: unknown) => {
      posted.set(name, [...(posted.get(name) ?? []), value]);
    },
  }),
}));

vi.mock('src/helpers/fonts', () => ({
  getJwIconFromKeyword: () => '',
  loadYeartextFont: vi.fn(() => Promise.resolve('')),
  setElementFont: vi.fn(() => Promise.resolve(true)),
}));

installQuasarPlugin();
installPinia();

const CLIP = 'file:///C:/media/clip.mp4';

let wrapper: undefined | VueWrapper;

/** The video the media window plays CLIP in. */
const clip = () => {
  const video = wrapper
    ?.findAll('video')
    .map((found) => found.element as HTMLVideoElement)
    .find((element) => element.getAttribute('src') === CLIP);
  if (!video) throw new Error('The clip has no video');
  return video;
};

const mountPlaying = async () => {
  const { default: MediaPlayerPage } = await import('../MediaPlayerPage.vue');
  wrapper = mount(MediaPlayerPage, {
    global: {
      // Outside a QLayout, QPageContainer renders nothing.
      stubs: { QPageContainer: { template: '<div><slot /></div>' } },
    },
  });
  channel('media-url').value = CLIP;
  await vi.advanceTimersByTimeAsync(50);
};

/** What the main window's time slider sends (see seekTo in MediaItem.vue). */
const seek = async (position: number) => {
  channel('seek-to').value = { position, requestedAt: Date.now() };
  await vi.advanceTimersByTimeAsync(1);
};

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  channels.clear();
  posted.clear();
  vi.useRealTimers();
});

describe('MediaPlayerPage seeking', () => {
  it('goes back to the start (0) when asked', async () => {
    await mountPlaying();
    clip().currentTime = 42;

    await seek(0);

    expect(clip().currentTime).toBe(0);
  });

  it('goes to the same place again once the media has moved on', async () => {
    await mountPlaying();
    await seek(10);
    expect(clip().currentTime).toBe(10);

    clip().currentTime = 25; // played on, then paused again
    await seek(10);

    expect(clip().currentTime).toBe(10);
  });

  // A drag on the time bar sends one seek per move, each its own message.
  it('applies only the latest of a burst of seeks, and sends that back', async () => {
    const { nextTick } = await import('vue');
    await mountPlaying();
    posted.delete('current-time');

    for (const position of [40, 30, 20, 10, 0]) {
      channel('seek-to').value = { position, requestedAt: position };
      await nextTick();
    }
    await vi.advanceTimersByTimeAsync(1);

    expect(clip().currentTime).toBe(0);
    expect(postedPositions()).toEqual([0]);
  });

  // The main window's time bar shows the position the media window sends
  // back: at once after a seek, not with the next report up to 300 ms later.
  it('sends the new position back as soon as it seeks', async () => {
    await mountPlaying();
    clip().currentTime = 42;
    posted.delete('current-time');

    await seek(12.3);
    await seek(0);

    expect(postedPositions()).toEqual([12.3, 0]);
  });

  // A seek's own report goes before the video got there: once it has, the
  // video plays on from there, from then (the remote view's devices count
  // from when a position was read).
  it('reports the position again once a seek is done', async () => {
    await mountPlaying();
    await seek(12.3);
    await vi.advanceTimersByTimeAsync(250);
    posted.delete('current-time');

    clip().dispatchEvent(new Event('seeked'));

    expect(posted.get('current-time')).toEqual([
      { at: Date.now(), time: 12.3 },
    ]);
  });

  // The main window gets it a moment later: the remote view and the media
  // preview count from when it was read here.
  it('sends each position with when it was read', async () => {
    await mountPlaying();
    posted.delete('current-time');
    const before = Date.now();

    await seek(12.3);

    expect(posted.get('current-time')).toEqual([
      { at: expect.any(Number), time: 12.3 },
    ]);
    const [report] = posted.get('current-time') as { at: number }[];
    expect(report?.at).toBeGreaterThanOrEqual(before);
    expect(report?.at).toBeLessThanOrEqual(Date.now());
  });
});
