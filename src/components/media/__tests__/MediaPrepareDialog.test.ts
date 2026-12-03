import type { MediaItem, RelativeZoomPan } from 'src/types';

import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import {
  getMeasuredFrameRate,
  rememberFrameRate,
} from 'src/helpers/media-frame-rates';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import MediaPrepareDialog from '../MediaPrepareDialog.vue';

installQuasarPlugin();
installPinia();

// The Quasar dialog itself isn't under test: what the view shows and does is.
const BaseDialogStub = {
  name: 'BaseDialog',
  props: ['modelValue'],
  template: '<div v-if="modelValue" class="base-dialog-stub"><slot /></div>',
};

const DURATION = 120;
// The frame rate measurements are kept for the session, by URL (see
// media-frame-rates.ts): each test gets its own video.
let testCount = 0;
let videoUrl = '';

let wrapper: undefined | VueWrapper;

beforeEach(() => {
  videoUrl = `file:///C:/media/prepare-${++testCount}.mp4`;
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

const videoItem = (overrides: Partial<MediaItem> = {}): MediaItem => ({
  duration: DURATION,
  fileUrl: videoUrl,
  isVideo: true,
  title: 'Prepared video',
  type: 'media',
  uniqueId: `prepare-video-${testCount}`,
  ...overrides,
});

const mountDialog = (props: Record<string, unknown> = {}) => {
  const mounted: VueWrapper = mount(MediaPrepareDialog, {
    attachTo: document.body,
    global: { stubs: { BaseDialog: BaseDialogStub } },
    props: {
      kind: 'video',
      media: videoItem(),
      modelValue: true,
      'onUpdate:modelValue': (value: boolean) =>
        mounted.setProps({ modelValue: value }),
      playState: 'ready',
      src: videoUrl,
      title: 'Prepared video',
      zoomPan: { pan: { x: 0, y: 0 }, zoom: 1 },
      ...props,
    },
  });
  wrapper = mounted;
  return mounted;
};

const videoOf = (dialog: VueWrapper) =>
  dialog.get('video').element as HTMLVideoElement;

// What a loaded file reports: happy-dom never loads one.
const loadVideo = async (dialog: VueWrapper, duration = DURATION) => {
  Object.defineProperty(videoOf(dialog), 'duration', {
    configurable: true,
    value: duration,
  });
  await dialog.get('video').trigger('loadedmetadata');
};

// By its label, or its aria-label for an icon-only button.
const buttonLabelled = (dialog: VueWrapper, label: string) => {
  const button = dialog
    .findAll('button')
    .find(
      (candidate) =>
        candidate.element.querySelector('.block')?.textContent?.trim() ===
          label || candidate.attributes('aria-label') === label,
    );
  if (!button) throw new Error(`No "${label}" button`);
  return button;
};

const pressKey = async (
  key: string,
  init: KeyboardEventInit = {},
  target: Element = document.body,
) => {
  target.dispatchEvent(
    new KeyboardEvent('keydown', { bubbles: true, key, ...init }),
  );
  await flushPromises();
};

// The typed start or end, by its field's label.
const timeField = (dialog: VueWrapper, label: 'End' | 'Start') => {
  const field = dialog
    .findAll('.media-prepare__time-input')
    .find((candidate) => candidate.find('.q-field__label').text() === label);
  if (!field) throw new Error(`No "${label}" field`);
  return field.get('input');
};

const typeTime = async (
  dialog: VueWrapper,
  label: 'End' | 'Start',
  text: string,
) => {
  // Typed, then committed: setValue fires the input's change too.
  await timeField(dialog, label).setValue(text);
  await flushPromises();
};

// The green bar: the start and end handles, in that order.
const trimHandles = (dialog: VueWrapper) =>
  dialog.get('.media-prepare__trim').findAll('[role="slider"]');

const trimEmits = (dialog: VueWrapper) =>
  dialog.emitted('update:customDuration')?.map(([value]) => value);

describe('MediaPrepareDialog', () => {
  it('says plainly that what it shows is not live', () => {
    const dialog = mountDialog();
    expect(
      dialog.get('.media-prepare__stage .media-prepare__not-live').text(),
    ).toContain('Not live: only you can see this');
  });

  it('plays the file itself, muted, from where the item starts', async () => {
    const dialog = mountDialog({
      media: videoItem({ customDuration: { max: 60, min: 12.5 } }),
    });
    await loadVideo(dialog);

    expect(videoOf(dialog).getAttribute('src')).toBe(videoUrl);
    expect(videoOf(dialog).muted).toBe(true);
    expect(videoOf(dialog).currentTime).toBe(12.5);
  });

  describe('frame stepping', () => {
    it('steps 24 fps frames until it knows the frame rate, landing mid-frame', async () => {
      const dialog = mountDialog({
        media: videoItem({ customDuration: { max: 60, min: 10 } }),
      });
      await loadVideo(dialog);

      await buttonLabelled(dialog, 'Next frame (→)').trigger('click');
      expect(videoOf(dialog).currentTime).toBeCloseTo(241.5 / 24, 9);

      await buttonLabelled(dialog, 'Previous frame (←)').trigger('click');
      expect(videoOf(dialog).currentTime).toBeCloseTo(240.5 / 24, 9);
      expect(dialog.text()).toContain('About 24 fps');
    });

    it("steps the video's own frames once its frame rate is known", async () => {
      rememberFrameRate(videoUrl, 30000 / 1001);
      const dialog = mountDialog();
      await loadVideo(dialog);

      await pressKey('ArrowRight');
      await pressKey('ArrowRight');
      expect(videoOf(dialog).currentTime).toBeCloseTo(2.5 * (1001 / 30000), 9);

      await pressKey('ArrowLeft');
      expect(videoOf(dialog).currentTime).toBeCloseTo(1.5 * (1001 / 30000), 9);
      expect(dialog.text()).toContain('29.97 fps');
    });

    it('moves a second with Shift, pausing the video, and never before the start', async () => {
      const dialog = mountDialog();
      await loadVideo(dialog);
      await videoOf(dialog).play();
      videoOf(dialog).currentTime = 30.2;

      await pressKey('ArrowRight', { shiftKey: true });
      expect(videoOf(dialog).paused).toBe(true);
      expect(videoOf(dialog).currentTime).toBeCloseTo(31.2, 9);

      videoOf(dialog).currentTime = 0.4;
      await pressKey('ArrowLeft', { shiftKey: true });
      expect(videoOf(dialog).currentTime).toBe(0);
    });

    it('measures the frame rate while the video plays here, and remembers it', async () => {
      let pendingFrame: undefined | VideoFrameRequestCallback;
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
        { configurable: true, value: () => undefined },
      );
      try {
        const dialog = mountDialog();
        await loadVideo(dialog);
        await buttonLabelled(dialog, 'Play here, without sound').trigger(
          'click',
        );
        await flushPromises();

        // Frame times as Chromium gives them, in whole microseconds.
        for (let frame = 0; frame < 30; frame++) {
          const callback = pendingFrame;
          pendingFrame = undefined;
          callback?.(0, {
            mediaTime: Math.round((frame * 1001 * 1e6) / 24000) / 1e6,
            presentedFrames: frame + 1,
          } as VideoFrameCallbackMetadata);
        }
        await flushPromises();

        expect(getMeasuredFrameRate(videoUrl)).toBe(24000 / 1001);
        expect(dialog.text()).toContain('23.976 fps');
      } finally {
        Reflect.deleteProperty(
          HTMLVideoElement.prototype,
          'requestVideoFrameCallback',
        );
        Reflect.deleteProperty(
          HTMLVideoElement.prototype,
          'cancelVideoFrameCallback',
        );
      }
    });

    it('leaves a focused text field its arrow keys', async () => {
      const dialog = mountDialog();
      await loadVideo(dialog);
      const input = document.createElement('input');
      document.body.append(input);

      input.dispatchEvent(
        new KeyboardEvent('keydown', { bubbles: true, key: 'ArrowRight' }),
      );
      await flushPromises();

      expect(videoOf(dialog).currentTime).toBe(0);
    });
  });

  describe('start and end', () => {
    it('sets the start at the current position, keeping the end', async () => {
      const dialog = mountDialog({
        media: videoItem({ customDuration: { max: 60, min: 10 } }),
      });
      await loadVideo(dialog);
      videoOf(dialog).currentTime = 30.25;

      await buttonLabelled(dialog, 'Start here').trigger('click');

      expect(trimEmits(dialog)).toEqual([{ max: 60, min: 30.25 }]);
    });

    it('runs to the end of the media when the start goes past the end', async () => {
      const dialog = mountDialog({
        media: videoItem({ customDuration: { max: 60, min: 10 } }),
      });
      await loadVideo(dialog);
      videoOf(dialog).currentTime = 90;

      await buttonLabelled(dialog, 'Start here').trigger('click');

      expect(trimEmits(dialog)).toEqual([{ max: DURATION, min: 90 }]);
    });

    it('sets the end, from the beginning when it comes before the start', async () => {
      const dialog = mountDialog({
        media: videoItem({ customDuration: { max: 60, min: 10 } }),
      });
      await loadVideo(dialog);

      videoOf(dialog).currentTime = 45;
      await buttonLabelled(dialog, 'End here').trigger('click');
      videoOf(dialog).currentTime = 5;
      await buttonLabelled(dialog, 'End here').trigger('click');

      expect(trimEmits(dialog)).toEqual([
        { max: 45, min: 10 },
        { max: 5, min: 0 },
      ]);
    });

    it('reads an end of 0 as the end of the media, and resets a trim', async () => {
      const dialog = mountDialog({
        media: videoItem({ customDuration: { max: 0, min: 10 } }),
      });
      await loadVideo(dialog);

      expect((timeField(dialog, 'End').element as HTMLInputElement).value).toBe(
        '02:00.00',
      );
      expect(dialog.text()).toContain('Length: 01:50.00');
      await buttonLabelled(dialog, 'Reset').trigger('click');

      expect(trimEmits(dialog)).toEqual([undefined]);
    });
  });

  // What the trim dialog, which this view replaces, did: typing exact times,
  // dragging a start and an end, resetting, and cancelling the changes.
  describe('typed start and end', () => {
    it('applies a typed start or end, and shows the media there', async () => {
      const dialog = mountDialog({
        media: videoItem({ customDuration: { max: 60, min: 10 } }),
      });
      await loadVideo(dialog);

      await typeTime(dialog, 'Start', '00:30.5');
      expect(videoOf(dialog).currentTime).toBe(30.5);
      await typeTime(dialog, 'End', '1:30');
      expect(videoOf(dialog).currentTime).toBe(90);
      await typeTime(dialog, 'Start', '45');

      expect(trimEmits(dialog)).toEqual([
        { max: 60, min: 30.5 },
        { max: 90, min: 10 },
        { max: 60, min: 45 },
      ]);
      expect(
        (timeField(dialog, 'Start').element as HTMLInputElement).value,
      ).toBe('00:45.00');
    });

    it('keeps the start before the end, as Start here and End here do', async () => {
      const dialog = mountDialog({
        media: videoItem({ customDuration: { max: 60, min: 10 } }),
      });
      await loadVideo(dialog);

      await typeTime(dialog, 'Start', '1:05,5');
      await typeTime(dialog, 'End', '00:05');
      await typeTime(dialog, 'End', '9:00');

      expect(trimEmits(dialog)).toEqual([
        // After the end: to the end of the media.
        { max: DURATION, min: 65.5 },
        // Before the start: from the beginning.
        { max: 5, min: 0 },
        // Past the end of the media: its end.
        { max: DURATION, min: 10 },
      ]);
    });

    it("puts back a time it can't take", async () => {
      const dialog = mountDialog({
        media: videoItem({ customDuration: { max: 60, min: 10 } }),
      });
      await loadVideo(dialog);

      await typeTime(dialog, 'Start', 'soon');
      await typeTime(dialog, 'Start', '2:00');
      await typeTime(dialog, 'End', '0');

      expect(trimEmits(dialog)).toBeUndefined();
      expect(
        (timeField(dialog, 'Start').element as HTMLInputElement).value,
      ).toBe('00:10.00');
      expect((timeField(dialog, 'End').element as HTMLInputElement).value).toBe(
        '01:00.00',
      );
    });
  });

  describe('the green bar', () => {
    it('shows the frame under a dragged handle, and sets it once let go', async () => {
      const dialog = mountDialog({
        media: videoItem({ customDuration: { max: 60, min: 10 } }),
      });
      await loadVideo(dialog);
      const range = dialog.findComponent({ name: 'QRange' });

      range.vm.$emit('update:modelValue', { max: 60, min: 20 });
      await flushPromises();
      expect(videoOf(dialog).currentTime).toBe(20);
      range.vm.$emit('update:modelValue', { max: 75, min: 20 });
      await flushPromises();
      expect(videoOf(dialog).currentTime).toBe(75);
      expect(trimEmits(dialog)).toBeUndefined();

      range.vm.$emit('change', { max: 75, min: 20 });
      expect(trimEmits(dialog)).toEqual([{ max: 75, min: 20 }]);
    });

    it('moves a focused handle a frame with the arrow keys, a second with Shift', async () => {
      const dialog = mountDialog({
        media: videoItem({ customDuration: { max: 60, min: 10 } }),
      });
      await loadVideo(dialog);
      const [startHandle, endHandle] = trimHandles(dialog);
      if (!startHandle || !endHandle) throw new Error('No handles');

      await pressKey('ArrowRight', {}, startHandle.element);
      expect(videoOf(dialog).currentTime).toBeCloseTo(241.5 / 24, 9);
      await pressKey('ArrowLeft', { shiftKey: true }, endHandle.element);
      expect(videoOf(dialog).currentTime).toBe(59);

      expect(trimEmits(dialog)).toEqual([
        { max: 60, min: expect.closeTo(241.5 / 24, 9) },
        { max: 59, min: 10 },
      ]);
    });

    it('never moves a handle past the other one', async () => {
      const dialog = mountDialog({
        media: videoItem({ customDuration: { max: 60, min: 59.99 } }),
      });
      await loadVideo(dialog);
      const [startHandle] = trimHandles(dialog);
      if (!startHandle) throw new Error('No handles');

      await pressKey('ArrowRight', {}, startHandle.element);

      expect(trimEmits(dialog)).toBeUndefined();
    });
  });

  it('undoes the changes made since it opened', async () => {
    const dialog = mountDialog({
      media: videoItem({ customDuration: { max: 60, min: 10 } }),
    });
    expect(() => buttonLabelled(dialog, 'Undo changes')).toThrow();

    // As the item's own start, once set, comes back to the view.
    await dialog.setProps({
      media: videoItem({ customDuration: { max: 60, min: 25 } }),
    });
    await buttonLabelled(dialog, 'Undo changes').trigger('click');

    expect(trimEmits(dialog)).toEqual([{ max: 60, min: 10 }]);
  });

  it('still sets the start and end of media it has no file for', async () => {
    const dialog = mountDialog({ src: '' });

    expect(dialog.find('video').exists()).toBe(false);
    expect(dialog.text()).toContain('This media item is missing.');
    expect(
      buttonLabelled(dialog, 'Start here').attributes('disabled'),
    ).toBeDefined();
    await typeTime(dialog, 'Start', '00:12');

    expect(trimEmits(dialog)).toEqual([{ max: DURATION, min: 12 }]);
  });

  describe('showing it on screen', () => {
    it('lets go of the file, closes, then asks for the normal play path', async () => {
      const dialog = mountDialog();
      await loadVideo(dialog);
      const video = videoOf(dialog);
      await video.play();
      const pause = vi.spyOn(video, 'pause');

      await buttonLabelled(dialog, 'Show on screen').trigger('click');

      expect(pause).toHaveBeenCalled();
      expect(video.hasAttribute('src')).toBe(false);
      expect(dialog.emitted('update:modelValue')).toEqual([[false]]);
      expect(dialog.emitted('play')).toHaveLength(1);
    });

    it("can't while its play button couldn't, and says why", async () => {
      const dialog = mountDialog({ playState: 'blocked' });

      const button = buttonLabelled(dialog, 'Show on screen');
      expect(button.attributes('disabled')).toBeDefined();
      await button.trigger('click');

      expect(dialog.emitted('play')).toBeUndefined();
      expect(dialog.text()).toContain("Stop the media that's playing first.");
    });

    it("isn't offered without media display, or anything to play", () => {
      const dialog = mountDialog({ playState: 'unavailable' });

      expect(() => buttonLabelled(dialog, 'Show on screen')).toThrow();
      expect(dialog.text()).not.toContain('Stop the media');
    });
  });

  it('lets go of the file when closed, so no decoder lingers', async () => {
    const dialog = mountDialog();
    await loadVideo(dialog);
    const video = videoOf(dialog);
    await video.play();
    const pause = vi.spyOn(video, 'pause');
    const load = vi.spyOn(video, 'load');

    await buttonLabelled(dialog, 'Close').trigger('click');

    expect(pause).toHaveBeenCalled();
    expect(video.hasAttribute('src')).toBe(false);
    expect(load).toHaveBeenCalled();
    expect(dialog.emitted('play')).toBeUndefined();
  });

  describe('audio files', () => {
    it('steps a tenth of a second, with no frames or playback here', async () => {
      const dialog = mountDialog({
        kind: 'audio',
        media: videoItem({ isAudio: true, isVideo: false }),
      });
      const audio = dialog.get('audio').element as HTMLAudioElement;
      Object.defineProperty(audio, 'duration', {
        configurable: true,
        value: DURATION,
      });
      await dialog.get('audio').trigger('loadedmetadata');

      await buttonLabelled(dialog, 'Forward a little (→)').trigger('click');
      expect(audio.currentTime).toBeCloseTo(0.1, 9);
      expect(audio.muted).toBe(true);
      expect(dialog.text()).not.toContain('fps');
      expect(() =>
        buttonLabelled(dialog, 'Play here, without sound'),
      ).toThrow();
    });
  });

  describe('images', () => {
    const WIDTH = 160;
    const HEIGHT = 90;

    const mountImage = (
      zoomPan: RelativeZoomPan,
      props: Record<string, unknown> = {},
    ) => {
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
        bottom: HEIGHT,
        height: HEIGHT,
        left: 0,
        right: WIDTH,
        top: 0,
        width: WIDTH,
        x: 0,
        y: 0,
      } as DOMRect);
      return mountDialog({
        kind: 'image',
        media: {
          fileUrl: 'file:///C:/media/picture.jpg',
          isImage: true,
          title: 'Picture',
          type: 'media',
          uniqueId: 'prepare-picture',
        },
        src: 'file:///C:/media/picture.jpg',
        zoomPan,
        ...props,
      });
    };

    const zoomPanEmits = (dialog: VueWrapper) =>
      dialog.emitted('update:zoomPan')?.map(([value]) => value);

    const pointer = async (
      dialog: VueWrapper,
      type: 'pointerdown' | 'pointermove' | 'pointerup',
      clientX: number,
      clientY: number,
      init: PointerEventInit = {},
      target: Element = dialog.get('.media-prepare__viewport').element,
    ) => {
      target.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          button: 0,
          cancelable: true,
          clientX,
          clientY,
          isPrimary: true,
          pointerId: 1,
          ...init,
        }),
      );
      await flushPromises();
    };

    it('shows the image with its zoom and pan, as fractions of the frame', () => {
      const dialog = mountImage({ pan: { x: 0.25, y: -0.1 }, zoom: 2 });
      expect(
        (dialog.get('.media-prepare__viewport img').element as HTMLElement)
          .style.transform,
      ).toBe('translate(25%, -10%) scale(2)');
      expect(dialog.text()).toContain('200%');
    });

    it('zooms toward the pointer with the mouse wheel', async () => {
      const dialog = mountImage({ pan: { x: 0, y: 0 }, zoom: 1 });
      const wheel = new WheelEvent('wheel', {
        bubbles: true,
        cancelable: true,
        deltaY: -100,
      });
      // happy-dom's WheelEvent drops the MouseEvent fields it should inherit.
      Object.defineProperties(wheel, {
        clientX: { value: WIDTH * 0.75 },
        clientY: { value: HEIGHT / 2 },
      });
      dialog.get('.media-prepare__viewport').element.dispatchEvent(wheel);
      await flushPromises();

      const zoom = Math.exp(0.1);
      expect(wheel.defaultPrevented).toBe(true);
      expect(zoomPanEmits(dialog)).toEqual([
        {
          pan: { x: expect.closeTo(-(zoom - 1) * 0.25, 9), y: 0 },
          zoom: expect.closeTo(zoom, 9),
        },
      ]);
    });

    it('pans a zoomed-in image by dragging it, never past its edges', async () => {
      const dialog = mountImage({ pan: { x: 0, y: 0 }, zoom: 2 });

      await pointer(dialog, 'pointerdown', 80, 45);
      await pointer(dialog, 'pointermove', 96, 36);
      await pointer(dialog, 'pointermove', 1000, 45);
      await pointer(dialog, 'pointerup', 1000, 45);

      expect(zoomPanEmits(dialog)).toEqual([
        { pan: { x: 0.1, y: -0.1 }, zoom: 2 },
        // At zoom 2, half its overflow: half the frame either way.
        { pan: { x: 0.5, y: 0 }, zoom: 2 },
      ]);
    });

    it('resets the zoom', async () => {
      const dialog = mountImage({ pan: { x: 0.2, y: 0.1 }, zoom: 3 });

      await buttonLabelled(dialog, 'Reset zoom').trigger('click');

      expect(zoomPanEmits(dialog)).toEqual([{ pan: { x: 0, y: 0 }, zoom: 1 }]);
    });

    // The showImagePanButtons and enableImagePanAxisLock settings, as on the
    // thumbnail (see MediaItem.zoomPan.test.ts for the arrows' own timing).
    describe('moving it in a straight line', () => {
      // The arrows, in their order on screen.
      const panArrowsOf = (dialog: VueWrapper) => {
        const [up, down, left, right] = dialog
          .findAll('.image-pan-arrows .q-badge')
          .map((badge) => badge.element);
        return { down, left, right, up };
      };

      it('shows the pan arrows on a zoomed-in picture, with the setting on', async () => {
        const dialog = mountImage({ pan: { x: 0, y: 0 }, zoom: 2 });
        expect(dialog.find('.image-pan-arrows').exists()).toBe(false);

        await dialog.setProps({ panArrows: true });
        expect(dialog.findAll('.image-pan-arrows .q-badge')).toHaveLength(4);

        // Nothing to pan at zoom 1.
        await dialog.setProps({ zoomPan: { pan: { x: 0, y: 0 }, zoom: 1 } });
        expect(dialog.find('.image-pan-arrows').exists()).toBe(false);
      });

      it('moves the picture with an arrow, held down too, by pixels of the picture as shown', async () => {
        vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
        // Frames are left unrun: one held step is enough here.
        vi.spyOn(globalThis, 'requestAnimationFrame').mockReturnValue(1);
        vi.spyOn(globalThis, 'cancelAnimationFrame').mockReturnValue();
        try {
          const dialog = mountImage(
            { pan: { x: 0, y: 0 }, zoom: 2 },
            { panArrows: true },
          );
          const { right, up } = panArrowsOf(dialog);
          if (!right || !up) throw new Error('No pan arrows');

          // "Up" brings more of the picture's top into view: it moves down.
          await pointer(dialog, 'pointerdown', 0, 0, {}, up);
          // Held: on it goes from half a second on.
          await vi.advanceTimersByTimeAsync(500);
          await pointer(dialog, 'pointerup', 0, 0, {}, up);
          await pointer(dialog, 'pointerdown', 0, 0, {}, right);
          await pointer(dialog, 'pointerup', 0, 0, {}, right);
          await vi.advanceTimersByTimeAsync(1000);

          expect(zoomPanEmits(dialog)).toEqual([
            { pan: { x: 0, y: 5 / HEIGHT }, zoom: 2 },
            { pan: { x: 0, y: 1.5 / HEIGHT }, zoom: 2 },
            { pan: { x: -5 / WIDTH, y: 0 }, zoom: 2 },
          ]);
        } finally {
          vi.useRealTimers();
        }
      });

      it('keeps a Shift-drag on one axis, with the setting on', async () => {
        const dialog = mountImage(
          { pan: { x: 0, y: 0 }, zoom: 2 },
          { panAxisLock: true },
        );

        await pointer(dialog, 'pointerdown', 80, 45, { shiftKey: true });
        await pointer(dialog, 'pointermove', 96, 36, { shiftKey: true });
        // Let go of Shift mid-drag: free again.
        await pointer(dialog, 'pointermove', 96, 36);
        await pointer(dialog, 'pointerup', 96, 36);

        expect(zoomPanEmits(dialog)).toEqual([
          { pan: { x: 0.1, y: 0 }, zoom: 2 },
          { pan: { x: 0.1, y: -0.1 }, zoom: 2 },
        ]);
      });

      it('drags freely with Shift when the setting is off', async () => {
        const dialog = mountImage({ pan: { x: 0, y: 0 }, zoom: 2 });

        await pointer(dialog, 'pointerdown', 80, 45, { shiftKey: true });
        await pointer(dialog, 'pointermove', 96, 36, { shiftKey: true });
        await pointer(dialog, 'pointerup', 96, 36);

        expect(zoomPanEmits(dialog)).toEqual([
          { pan: { x: 0.1, y: -0.1 }, zoom: 2 },
        ]);
      });
    });

    it('leaves the arrow keys alone', async () => {
      const dialog = mountImage({ pan: { x: 0, y: 0 }, zoom: 2 });
      const event = new KeyboardEvent('keydown', {
        bubbles: true,
        cancelable: true,
        key: 'ArrowRight',
      });
      document.body.dispatchEvent(event);
      await flushPromises();

      expect(event.defaultPrevented).toBe(false);
      expect(zoomPanEmits(dialog)).toBeUndefined();
    });
  });
});
