import type { MediaItem, SettingsValues } from 'src/types';

import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import MediaPrepareDialog from 'components/media/MediaPrepareDialog.vue';
import { defaultSettings } from 'src/constants/settings';
import { getThumbnailZoomPan } from 'src/helpers/thumbnail-zoom-pan';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import MediaItemComponent from '../media/MediaItem.vue';

installQuasarPlugin();
installPinia();

const CONGREGATION_ID = 'prepare-test-cong';
const DURATION = 120;

// Dialogs show their content only while open, without Quasar's own dialog.
const BaseDialogStub = {
  name: 'BaseDialog',
  props: ['modelValue'],
  template: '<div v-if="modelValue" class="base-dialog-stub"><slot /></div>',
};

let testCount = 0;
let wrapper: undefined | VueWrapper;

const useSettings = (settings: Partial<SettingsValues> = {}) => {
  useCongregationSettingsStore().congregations = {
    [CONGREGATION_ID]: {
      ...defaultSettings,
      enableMediaDisplayButton: true,
      ...settings,
    },
  };
  useCurrentStateStore().currentCongregation = CONGREGATION_ID;
};

beforeEach(() => {
  testCount++;
  useCurrentStateStore().mediaPlaying = {
    action: '',
    currentPosition: 0,
    currentPositionUpdatedAt: 0,
    duration: 0,
    pan: { x: 0, y: 0 },
    playbackConfirmedToken: 0,
    playbackRate: 1,
    playToken: 0,
    seekTo: 0,
    shouldLoop: false,
    slideshowAudioUrl: '',
    subtitlesUrl: '',
    uniqueId: '',
    url: '',
    zoom: 1,
  } as ReturnType<typeof useCurrentStateStore>['mediaPlaying'];
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

// Streamed, so it can play (and be prepared) without a file on disk.
const videoItem = (overrides: Partial<MediaItem> = {}): MediaItem => ({
  duration: DURATION,
  isVideo: true,
  streamUrl: `https://cdn.example.com/prepare-${testCount}.mp4`,
  title: 'Prepared video',
  type: 'media',
  uniqueId: `prepare-video-${testCount}`,
  ...overrides,
});

const mountItem = (media: MediaItem) => {
  wrapper = mount(MediaItemComponent, {
    attachTo: document.body,
    global: { stubs: { BaseDialog: BaseDialogStub } },
    props: { media, repeat: false },
  });
  return wrapper;
};

// The item's menu teleports to document.body.
const prepareMenuItem = () =>
  [...document.body.querySelectorAll<HTMLElement>('.q-item__label')]
    .find((label) => label.textContent?.trim() === 'Prepare')
    ?.closest<HTMLElement>('.q-item');

const openMenu = async (item: VueWrapper) => {
  await item.get('button[aria-label="More options"]').trigger('click');
  await nextTick();
  await nextTick();
};

const openPrepare = async (item: VueWrapper) => {
  await openMenu(item);
  prepareMenuItem()?.click();
  await flushPromises();
  return item.findComponent(MediaPrepareDialog);
};

// Where the trim dialog used to open from.
const clickDurationBadge = async (item: VueWrapper) => {
  await item.get('.media-thumbnail-container .q-badge').trigger('click');
  await flushPromises();
  return item.findComponent(MediaPrepareDialog);
};

const buttonLabelled = (item: VueWrapper, label: string) => {
  const button = item
    .findAll('button')
    .find(
      (candidate) =>
        candidate.element.querySelector('.block')?.textContent?.trim() ===
        label,
    );
  if (!button) throw new Error(`No "${label}" button`);
  return button;
};

describe('MediaItem Prepare view', () => {
  it('is offered in the menu of media that can play', async () => {
    useSettings();
    const item = mountItem(videoItem());
    await openMenu(item);

    expect(prepareMenuItem()).toBeDefined();
    expect(prepareMenuItem()?.getAttribute('aria-disabled')).toBeNull();
  });

  it("isn't in the menu without media display, or anything to play", async () => {
    useSettings({ enableMediaDisplayButton: false });
    const item = mountItem(videoItem());
    await openMenu(item);
    expect(prepareMenuItem()).toBeUndefined();
    item.unmount();
    document.body.innerHTML = '';

    useSettings();
    const missing = mountItem(videoItem({ streamUrl: undefined }));
    await openMenu(missing);
    expect(prepareMenuItem()).toBeUndefined();
  });

  it('opens from the duration badge, in place of the trim dialog', async () => {
    useSettings();
    const media = videoItem({ customDuration: { max: 90, min: 10 } });
    const item = mountItem(media);

    const dialog = await clickDurationBadge(item);

    expect(dialog.props('modelValue')).toBe(true);
    expect(dialog.props('kind')).toBe('video');
    expect(dialog.props('src')).toBe(media.streamUrl);
    expect(dialog.props('playState')).toBe('ready');
  });

  it('opens from the duration badge without media display, or a file, to set the start and end', async () => {
    useSettings({ enableMediaDisplayButton: false });
    const item = mountItem(
      videoItem({ isAudio: true, isVideo: false, streamUrl: undefined }),
    );

    const dialog = await clickDurationBadge(item);

    expect(dialog.props('kind')).toBe('audio');
    expect(dialog.props('src')).toBe('');
    expect(dialog.props('playState')).toBe('unavailable');
    const start = item
      .findAll('.media-prepare__time-input')
      .find((field) => field.find('.q-field__label').text() === 'Start')
      ?.get('input');
    // Typed, then committed: setValue fires the input's change too.
    await start?.setValue('1:02.5');
    expect(item.emitted('update:customDuration')).toEqual([
      [JSON.stringify({ max: DURATION, min: 62.5 })],
    ]);
  });

  it("doesn't open from the duration badge of the item on screen", async () => {
    useSettings();
    const media = videoItem();
    Object.assign(useCurrentStateStore().mediaPlaying, {
      action: 'pause',
      uniqueId: media.uniqueId,
      url: media.streamUrl,
    });
    const item = mountItem(media);

    const dialog = await clickDurationBadge(item);

    expect(dialog.exists()).toBe(false);
  });

  it("isn't offered for the item already on screen", async () => {
    useSettings();
    const media = videoItem();
    Object.assign(useCurrentStateStore().mediaPlaying, {
      action: 'play',
      uniqueId: media.uniqueId,
      url: media.streamUrl,
    });
    const item = mountItem(media);
    await openMenu(item);

    expect(prepareMenuItem()?.getAttribute('aria-disabled')).toBe('true');
  });

  it('opens the item in the view, from what its play button would play', async () => {
    useSettings();
    const media = videoItem();
    const item = mountItem(media);

    const dialog = await openPrepare(item);

    expect(dialog.exists()).toBe(true);
    expect(dialog.props('modelValue')).toBe(true);
    expect(dialog.props('kind')).toBe('video');
    expect(dialog.props('src')).toBe(media.streamUrl);
    // Nothing reaches the media window.
    expect(useCurrentStateStore().mediaPlaying.url).toBe('');
  });

  it("sets the start through the item's custom duration, as the badge and media window have it", async () => {
    useSettings();
    const item = mountItem(videoItem());
    await openPrepare(item);

    (item.get('video').element as HTMLVideoElement).currentTime = 12.5;
    await buttonLabelled(item, 'Start here').trigger('click');

    expect(item.emitted('update:customDuration')).toEqual([
      [JSON.stringify({ max: DURATION, min: 12.5 })],
    ]);
  });

  it('shows the item on screen through its normal play path', async () => {
    useSettings();
    const media = videoItem();
    const item = mountItem(media);
    const dialog = await openPrepare(item);

    await buttonLabelled(item, 'Show on screen').trigger('click');
    await vi.waitFor(() => {
      expect(useCurrentStateStore().mediaPlaying).toMatchObject({
        action: 'play',
        uniqueId: media.uniqueId,
        url: media.streamUrl,
      });
    });
    expect(dialog.props('modelValue')).toBe(false);
  });

  it("can't show it while a video is playing, like its play button", async () => {
    useSettings();
    Object.assign(useCurrentStateStore().mediaPlaying, {
      action: 'play',
      uniqueId: 'another-item',
      url: 'https://cdn.example.com/another.mp4',
    });
    const item = mountItem(videoItem());
    const dialog = await openPrepare(item);

    expect(dialog.props('playState')).toBe('blocked');
  });

  it('closes once the item is on screen, started from elsewhere', async () => {
    useSettings();
    const media = videoItem();
    const item = mountItem(media);
    const dialog = await openPrepare(item);

    Object.assign(useCurrentStateStore().mediaPlaying, {
      action: 'play',
      uniqueId: media.uniqueId,
      url: media.streamUrl,
    });
    await flushPromises();

    expect(dialog.props('modelValue')).toBe(false);
  });

  it("gives the view the thumbnail's straight-line panning settings", async () => {
    const media: MediaItem = {
      fileUrl: `file:///C:/media/prepare-${testCount}.jpg`,
      isImage: true,
      streamUrl: `https://cdn.example.com/prepare-${testCount}.jpg`,
      title: 'Prepared picture',
      type: 'media',
      uniqueId: `prepare-picture-${testCount}`,
    };
    useSettings();
    const item = mountItem(media);
    const dialog = await openPrepare(item);
    expect(dialog.props('panArrows')).toBe(false);
    expect(dialog.props('panAxisLock')).toBe(false);

    useSettings({ enableImagePanAxisLock: true, showImagePanButtons: true });
    await flushPromises();

    expect(dialog.props('panArrows')).toBe(true);
    expect(dialog.props('panAxisLock')).toBe(true);
  });

  it("takes an image's zoom and pan into its thumbnail, and on screen", async () => {
    const WIDTH = 160;
    const HEIGHT = 90;
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(
      WIDTH,
    );
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(
      HEIGHT,
    );
    useSettings();
    const media: MediaItem = {
      fileUrl: `file:///C:/media/prepare-${testCount}.jpg`,
      isImage: true,
      streamUrl: `https://cdn.example.com/prepare-${testCount}.jpg`,
      title: 'Prepared picture',
      type: 'media',
      uniqueId: `prepare-picture-${testCount}`,
    };
    const item = mountItem(media);
    const dialog = await openPrepare(item);
    expect(dialog.props('kind')).toBe('image');

    dialog.vm.$emit('update:zoomPan', { pan: { x: 0.25, y: -0.1 }, zoom: 2 });
    await flushPromises();

    expect(
      (item.get('.media-image-container').element as HTMLElement).style
        .transform,
    ).toBe('translate(40px, -9px) scale(2)');
    expect(getThumbnailZoomPan(media.uniqueId)).toEqual({
      pan: { x: 40, y: -9 },
      zoom: 2,
    });
    expect(dialog.props('zoomPan')).toEqual({
      pan: { x: 0.25, y: -0.1 },
      zoom: 2,
    });

    await buttonLabelled(item, 'Show on screen').trigger('click');
    await vi.waitFor(() => {
      expect(useCurrentStateStore().mediaPlaying.uniqueId).toBe(media.uniqueId);
    });
    // As the media window gets a thumbnail's zoom (see calculatedPan).
    expect(useCurrentStateStore().mediaPlaying.zoom).toBe(2);
    expect(useCurrentStateStore().mediaPlaying.pan).toEqual({
      x: 0.125,
      y: -0.05,
    });
  });
});
