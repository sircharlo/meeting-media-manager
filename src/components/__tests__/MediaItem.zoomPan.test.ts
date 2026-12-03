import type { SettingsValues } from 'src/types';

import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import VueZoomable from 'vue-zoomable';

import MediaItem from '../media/MediaItem.vue';

installQuasarPlugin();
installPinia();

// happy-dom does no layout, so every element reports a 0x0 box - and the pan
// bounds are derived from the thumbnail's size.
const THUMBNAIL_WIDTH = 160;
const THUMBNAIL_HEIGHT = 90;

let mountedItems: VueWrapper[] = [];
// A thumbnail's zoom outlives its row (see thumbnail-zoom-pan.ts), so each
// test gets its own media item.
let testMediaId = '';
let testCount = 0;

beforeEach(() => {
  testMediaId = `zoomable-image-${++testCount}`;
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(
    THUMBNAIL_WIDTH,
  );
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(
    THUMBNAIL_HEIGHT,
  );
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({
    bottom: THUMBNAIL_HEIGHT,
    height: THUMBNAIL_HEIGHT,
    left: 0,
    right: THUMBNAIL_WIDTH,
    top: 0,
    width: THUMBNAIL_WIDTH,
    x: 0,
    y: 0,
  } as DOMRect);
});

afterEach(() => {
  for (const item of mountedItems) item.unmount();
  mountedItems = [];
  vi.useRealTimers();
  vi.restoreAllMocks();
  useCurrentStateStore().currentCongregation = '';
  useCongregationSettingsStore().congregations = {};
  document.body.innerHTML = '';
});

const CONG_ID = '00000000-0000-4000-8000-000000000001';

const useSettings = (settings: Partial<SettingsValues>) => {
  useCongregationSettingsStore().congregations = {
    [CONG_ID]: { ...defaultSettings, ...settings },
  };
  useCurrentStateStore().currentCongregation = CONG_ID;
};

const mountImageItem = () => {
  const item = mount(MediaItem, {
    attachTo: document.body,
    props: {
      media: {
        fileUrl: 'file:///C:/media/image.jpg',
        isImage: true,
        title: 'Zoomable image',
        type: 'media',
        uniqueId: testMediaId,
      },
      repeat: false,
    },
  });
  mountedItems.push(item);
  return item;
};

// What vue-zoomable emits for a Ctrl/Shift + double-click zoom.
const zoomTo = async (item: VueWrapper, zoom: number, pan = { x: 0, y: 0 }) => {
  item.findComponent(VueZoomable).vm.$emit('zoom', { pan, zoom });
  await flushPromises();
};

// The row itself (the component has several root nodes, so not
// wrapper.element) - where the drag-and-drop library listens for the press
// that arms a reorder drag.
const rowOf = (item: VueWrapper) =>
  item.find(`[data-id="${testMediaId}"]`).element;

const viewportOf = (item: VueWrapper) =>
  item.find('.thumbnail-pan-viewport').element as HTMLElement;

const imageTransformOf = (item: VueWrapper) =>
  (item.find('.media-image-container').element as HTMLElement).style.transform;

const zoomPanOf = (item: VueWrapper) => {
  const [, x, y, zoom] =
    /^translate\((\S+)px, (\S+)px\) scale\((\S+)\)$/.exec(
      imageTransformOf(item),
    ) ?? [];
  return { x: Number(x), y: Number(y), zoom: Number(zoom) };
};

const dispatchPointer = async (
  target: Element,
  type: 'pointerdown' | 'pointerleave' | 'pointermove' | 'pointerup',
  clientX: number,
  clientY: number,
  init: PointerEventInit = {},
) => {
  const event = new PointerEvent(type, {
    bubbles: true,
    button: 0,
    cancelable: true,
    clientX,
    clientY,
    isPrimary: true,
    pointerId: 1,
    ...init,
  });
  target.dispatchEvent(event);
  await flushPromises();
  return event;
};

const dragViewport = async (
  item: VueWrapper,
  from: [number, number],
  to: [number, number],
) => {
  const viewport = viewportOf(item);
  await dispatchPointer(viewport, 'pointerdown', ...from);
  await dispatchPointer(viewport, 'pointermove', ...to);
  await dispatchPointer(viewport, 'pointerup', ...to);
};

const dispatchWheel = async (item: VueWrapper, init: WheelEventInit) => {
  const { clientX, clientY, ctrlKey, shiftKey, ...wheelInit } = init;
  const event = new WheelEvent('wheel', {
    bubbles: true,
    cancelable: true,
    ...wheelInit,
  });
  // happy-dom's WheelEvent drops the MouseEvent fields it should inherit.
  Object.defineProperties(event, {
    clientX: { value: clientX ?? THUMBNAIL_WIDTH / 2 },
    clientY: { value: clientY ?? THUMBNAIL_HEIGHT / 2 },
    ctrlKey: { value: !!ctrlKey },
    shiftKey: { value: !!shiftKey },
  });
  viewportOf(item).dispatchEvent(event);
  await flushPromises();
  return event;
};

// Chromium turns each step of a touchpad pinch into a Ctrl + wheel event
// with deltaY = -100 * ln(scale), without any Ctrl key actually held.
const pinch = (item: VueWrapper, scale: number) =>
  dispatchWheel(item, { ctrlKey: true, deltaY: -100 * Math.log(scale) });

const showHoverControls = async (item: VueWrapper) => {
  rowOf(item).dispatchEvent(new MouseEvent('mouseenter'));
  await vi.waitFor(() => {
    expect(item.findAll('.thumbnail-zoom-control .q-badge')).toHaveLength(2);
  });
};

describe('MediaItem image zoom and pan', () => {
  it('pans a zoomed-in image by dragging it, without going past its edges', async () => {
    const item = mountImageItem();
    await zoomTo(item, 2);

    const viewport = viewportOf(item);
    await dispatchPointer(viewport, 'pointerdown', 100, 100);
    await dispatchPointer(viewport, 'pointermove', 130, 110);
    expect(imageTransformOf(item)).toBe('translate(30px, 10px) scale(2)');

    // At zoom 2, the image overflows by half its size on each side.
    await dispatchPointer(viewport, 'pointermove', 1000, -1000);
    expect(imageTransformOf(item)).toBe(
      `translate(${THUMBNAIL_WIDTH / 2}px, ${-THUMBNAIL_HEIGHT / 2}px) scale(2)`,
    );
    await dispatchPointer(viewport, 'pointerup', 1000, -1000);
  });

  it('leaves the thumbnail as the reorder drag handle until the image is zoomed in', async () => {
    const item = mountImageItem();
    const rowPointerdown = vi.fn();
    rowOf(item).addEventListener('pointerdown', rowPointerdown);

    await dispatchPointer(viewportOf(item), 'pointerdown', 10, 10);
    await dispatchPointer(viewportOf(item), 'pointerup', 10, 10);
    expect(rowPointerdown).toHaveBeenCalledTimes(1);

    // Once zoomed in, the press pans instead and never reaches the row, where
    // the drag-and-drop library would arm a reorder drag.
    await zoomTo(item, 2);
    await dragViewport(item, [10, 10], [40, 40]);
    expect(rowPointerdown).toHaveBeenCalledTimes(1);
  });

  it('still selects the item on a plain click of a zoomed-in image, but not after a pan', async () => {
    const item = mountImageItem();
    await zoomTo(item, 2);

    await dragViewport(item, [50, 50], [50, 50]);
    expect(item.emitted('click')).toHaveLength(1);

    await dragViewport(item, [50, 50], [70, 60]);
    expect(item.emitted('click')).toHaveLength(1);
  });

  it('zooms with a touchpad pinch, following the fingers', async () => {
    const item = mountImageItem();

    for (let i = 0; i < 4; i++) await pinch(item, 1.05);
    expect(zoomPanOf(item).zoom).toBeCloseTo(1.05 ** 4);

    await pinch(item, 1 / 1.05);
    expect(zoomPanOf(item).zoom).toBeCloseTo(1.05 ** 3);
  });

  it('zooms by about 10% per Ctrl/Shift + mouse wheel notch, toward the pointer', async () => {
    const item = mountImageItem();

    // Pointer on the right edge: that edge stays put, so the image grows
    // leftward - as far as it can go at that zoom.
    const event = await dispatchWheel(item, {
      clientX: THUMBNAIL_WIDTH,
      ctrlKey: true,
      deltaY: -100,
    });
    expect(event.defaultPrevented).toBe(true);
    const zoomed = zoomPanOf(item);
    expect(zoomed.zoom).toBeCloseTo(Math.exp(0.1));
    expect(zoomed.x).toBeCloseTo((-THUMBNAIL_WIDTH * (zoomed.zoom - 1)) / 2);
    expect(zoomed.y).toBe(0);

    // Shift + wheel, which some setups turn into a horizontal scroll.
    await dispatchWheel(item, { deltaX: -100, shiftKey: true });
    expect(zoomPanOf(item).zoom).toBeCloseTo(Math.exp(0.2));
  });

  it('leaves a plain mouse wheel or two-finger scroll to scroll the list', async () => {
    const item = mountImageItem();

    const event = await dispatchWheel(item, { deltaY: -100 });
    expect(event.defaultPrevented).toBe(false);
    expect(zoomPanOf(item).zoom).toBe(1);
  });

  it('pulls the image back inside its edges when zooming out', async () => {
    const item = mountImageItem();
    await zoomTo(item, 3);
    await dragViewport(item, [0, 0], [1000, 1000]);
    expect(imageTransformOf(item)).toBe(
      `translate(${THUMBNAIL_WIDTH}px, ${THUMBNAIL_HEIGHT}px) scale(3)`,
    );

    // Zoom-out button: 3 / 1.2 = 2.5, which allows 0.75 of the size either way.
    await showHoverControls(item);
    const zoomOut = item.findAll('.thumbnail-zoom-control .q-badge')[0];
    await zoomOut?.trigger('mousedown');
    await zoomOut?.trigger('mouseup');
    expect(imageTransformOf(item)).toBe(
      `translate(${THUMBNAIL_WIDTH * 0.75}px, ${THUMBNAIL_HEIGHT * 0.75}px) scale(2.5)`,
    );

    // Wheel and pinch zoom-out.
    await dispatchWheel(item, { ctrlKey: true, deltaY: 100 });
    const zoomedOut = zoomPanOf(item);
    expect(zoomedOut.x).toBeCloseTo(
      (THUMBNAIL_WIDTH * (zoomedOut.zoom - 1)) / 2,
    );
    expect(zoomedOut.y).toBeCloseTo(
      (THUMBNAIL_HEIGHT * (zoomedOut.zoom - 1)) / 2,
    );

    for (let i = 0; i < 20; i++) await pinch(item, 0.8);
    expect(imageTransformOf(item)).toBe('translate(0px, 0px) scale(1)');
  });

  it("keeps an image's zoom when its row is rebuilt, as on a move to another section", async () => {
    const first = mountImageItem();
    await zoomTo(first, 2);
    await dragViewport(first, [0, 0], [30, 10]);
    first.unmount();
    mountedItems = [];

    const rebuilt = mountImageItem();
    await flushPromises();
    expect(imageTransformOf(rebuilt)).toBe('translate(30px, 10px) scale(2)');
    const reset = rebuilt.find('.thumbnail-zoom-control');
    expect(reset.exists()).toBe(true);

    await reset.trigger('click');
    rebuilt.unmount();
    mountedItems = [];
    expect(imageTransformOf(mountImageItem())).toBe(
      'translate(0px, 0px) scale(1)',
    );
  });

  it('keeps a press on the zoom controls from starting a reorder drag', async () => {
    const item = mountImageItem();
    await zoomTo(item, 2);
    const rowPointerdown = vi.fn();
    rowOf(item).addEventListener('pointerdown', rowPointerdown);

    await showHoverControls(item);
    for (const control of item.findAll('.thumbnail-zoom-control')) {
      await dispatchPointer(control.element, 'pointerdown', 0, 0);
      await dispatchPointer(control.element, 'pointerup', 0, 0);
    }

    // The reset button and the zoom out/in pair.
    expect(item.findAll('.thumbnail-zoom-control')).toHaveLength(2);
    expect(rowPointerdown).not.toHaveBeenCalled();
  });

  it("passes a playing image's zoom and pan on to the media window every frame", async () => {
    const currentState = useCurrentStateStore();
    currentState.mediaPlaying = {
      ...currentState.mediaPlaying,
      pan: { x: 0, y: 0 },
      uniqueId: testMediaId,
      url: 'file:///C:/media/image.jpg',
      zoom: 1,
    };
    const item = mountImageItem();
    await flushPromises();
    const frameCallbacks: FrameRequestCallback[] = [];
    vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation(
      (callback) => frameCallbacks.push(callback),
    );
    const runFrame = () => {
      for (const callback of frameCallbacks.splice(0)) {
        callback(performance.now());
      }
    };

    // A zoom and a pan in the same frame go out together, on that frame.
    await zoomTo(item, 2);
    await dragViewport(item, [0, 0], [16, 9]);
    expect(currentState.mediaPlaying.zoom).toBe(1);
    runFrame();
    expect(currentState.mediaPlaying.zoom).toBe(2);
    // Sent as the shift inside the scale: 16 / 160 / 2 and 9 / 90 / 2.
    expect(currentState.mediaPlaying.pan).toEqual({ x: 0.05, y: 0.05 });

    // And the next change goes out on the very next frame, not 300ms later.
    await dragViewport(item, [0, 0], [16, 9]);
    runFrame();
    expect(currentState.mediaPlaying.pan).toEqual({ x: 0.1, y: 0.1 });

    currentState.$reset();
  });
});

// The arrows, in their order on screen.
const panArrowsOf = (item: VueWrapper) => {
  const [up, down, left, right] = item
    .findAll('.thumbnail-pan-arrows .q-badge')
    .map((badge) => badge.element);
  return { down, left, right, up };
};

const pointAt = async (item: VueWrapper) => {
  rowOf(item).dispatchEvent(new MouseEvent('mouseenter'));
  await vi.waitFor(() => {
    expect(item.findAll('.thumbnail-zoom-control .q-badge')).toHaveLength(2);
  });
};

describe('MediaItem image pan arrows (showImagePanButtons)', () => {
  it('shows them on a zoomed-in image being pointed at, only with the setting on', async () => {
    const item = mountImageItem();
    await zoomTo(item, 2);
    await pointAt(item);
    expect(item.find('.thumbnail-pan-arrows').exists()).toBe(false);

    useSettings({ showImagePanButtons: true });
    await flushPromises();
    expect(item.findAll('.thumbnail-pan-arrows .q-badge')).toHaveLength(4);

    // Nothing to pan at zoom 1.
    await zoomTo(item, 1);
    expect(item.find('.thumbnail-pan-arrows').exists()).toBe(false);
  });

  it('moves the view 5px on a press, then 1.5px a frame while held, within the edges', async () => {
    useSettings({ showImagePanButtons: true });
    const item = mountImageItem();
    await zoomTo(item, 2);
    await pointAt(item);
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const frames = new Map<number, FrameRequestCallback>();
    let lastFrameId = 0;
    vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation(
      (callback) => {
        frames.set(++lastFrameId, callback);
        return lastFrameId;
      },
    );
    vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation((id) => {
      frames.delete(id);
    });
    const runFrame = async () => {
      const due = [...frames.values()];
      frames.clear();
      for (const callback of due) callback(performance.now());
      await flushPromises();
    };
    const { left, right, up } = panArrowsOf(item);
    if (!left || !right || !up) throw new Error('No pan arrows');

    // "Up" brings more of the image's top into view: the image moves down.
    await dispatchPointer(up, 'pointerdown', 0, 0);
    expect(imageTransformOf(item)).toBe('translate(0px, 5px) scale(2)');
    await vi.advanceTimersByTimeAsync(499);
    await runFrame();
    expect(imageTransformOf(item)).toBe('translate(0px, 5px) scale(2)');
    await vi.advanceTimersByTimeAsync(1);
    expect(imageTransformOf(item)).toBe('translate(0px, 6.5px) scale(2)');
    await runFrame();
    await runFrame();
    expect(imageTransformOf(item)).toBe('translate(0px, 9.5px) scale(2)');

    // Released: it stops there.
    await dispatchPointer(up, 'pointerup', 0, 0);
    await runFrame();
    await vi.advanceTimersByTimeAsync(1000);
    expect(imageTransformOf(item)).toBe('translate(0px, 9.5px) scale(2)');

    // Held to the edge: at zoom 2, the image can move half its size.
    await dispatchPointer(right, 'pointerdown', 0, 0);
    await vi.advanceTimersByTimeAsync(500);
    for (let i = 0; i < 100; i++) await runFrame();
    expect(imageTransformOf(item)).toBe(
      `translate(${-THUMBNAIL_WIDTH / 2}px, 9.5px) scale(2)`,
    );
    await dispatchPointer(right, 'pointerup', 0, 0);

    // Leaving the arrow with the button still down stops it too.
    await dispatchPointer(left, 'pointerdown', 0, 0);
    await vi.advanceTimersByTimeAsync(500);
    await runFrame();
    expect(imageTransformOf(item)).toBe('translate(-72px, 9.5px) scale(2)');
    await dispatchPointer(left, 'pointerleave', 0, 0);
    await runFrame();
    await runFrame();
    expect(imageTransformOf(item)).toBe('translate(-72px, 9.5px) scale(2)');
  });

  it("keeps a press on an arrow from starting a reorder drag or changing the row's selection", async () => {
    useSettings({ showImagePanButtons: true });
    const item = mountImageItem();
    await zoomTo(item, 2);
    await pointAt(item);
    const rowPointerdown = vi.fn();
    rowOf(item).addEventListener('pointerdown', rowPointerdown);
    const { left } = panArrowsOf(item);
    if (!left) throw new Error('No pan arrows');

    const press = await dispatchPointer(left, 'pointerdown', 0, 0);
    await dispatchPointer(left, 'pointerup', 0, 0);

    expect(rowPointerdown).not.toHaveBeenCalled();
    // What keeps the browser from following up with the mousedown/mouseup
    // that select the row.
    expect(press.defaultPrevented).toBe(true);
    expect(imageTransformOf(item)).toBe('translate(5px, 0px) scale(2)');
  });

  it('stops panning when the arrows go away while one is held', async () => {
    useSettings({ showImagePanButtons: true });
    const item = mountImageItem();
    await zoomTo(item, 2);
    await pointAt(item);
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { down } = panArrowsOf(item);
    if (!down) throw new Error('No pan arrows');

    await dispatchPointer(down, 'pointerdown', 0, 0);
    expect(imageTransformOf(item)).toBe('translate(0px, -5px) scale(2)');
    // The zoom is reset (its button, a shortcut...) before the release.
    await zoomTo(item, 1);
    await zoomTo(item, 2);
    await vi.advanceTimersByTimeAsync(1000);

    expect(imageTransformOf(item)).toBe('translate(0px, 0px) scale(2)');
  });
});

describe('MediaItem image pan with Shift (enableImagePanAxisLock)', () => {
  const shiftDrag = async (
    item: VueWrapper,
    moves: [number, number, boolean][],
  ) => {
    const viewport = viewportOf(item);
    await dispatchPointer(viewport, 'pointerdown', 100, 100, {
      shiftKey: true,
    });
    for (const [x, y, shiftKey] of moves) {
      await dispatchPointer(viewport, 'pointermove', x, y, { shiftKey });
    }
    const [lastX = 100, lastY = 100] = moves.at(-1) ?? [];
    await dispatchPointer(viewport, 'pointerup', lastX, lastY);
  };

  it('follows only the axis dragged along the most while Shift is held', async () => {
    useSettings({ enableImagePanAxisLock: true });
    const item = mountImageItem();
    await zoomTo(item, 2);

    await shiftDrag(item, [[130, 110, true]]);
    expect(imageTransformOf(item)).toBe('translate(30px, 0px) scale(2)');

    // Measured from where the drag started, so it switches once the other
    // axis takes over.
    await shiftDrag(item, [[110, 140, true]]);
    expect(imageTransformOf(item)).toBe('translate(30px, 40px) scale(2)');

    // Letting go of Shift mid-drag moves it freely again.
    await shiftDrag(item, [
      [120, 105, true],
      [120, 105, false],
    ]);
    expect(imageTransformOf(item)).toBe('translate(50px, 45px) scale(2)');
  });

  it('pans freely with Shift held when the setting is off', async () => {
    const item = mountImageItem();
    await zoomTo(item, 2);

    await shiftDrag(item, [[130, 110, true]]);

    expect(imageTransformOf(item)).toBe('translate(30px, 10px) scale(2)');
  });

  it('leaves Shift + click to select a range of items, and Shift + wheel to zoom', async () => {
    useSettings({ enableImagePanAxisLock: true });
    const item = mountImageItem();
    await zoomTo(item, 2);

    const viewport = viewportOf(item);
    await dispatchPointer(viewport, 'pointerdown', 50, 50, { shiftKey: true });
    await dispatchPointer(viewport, 'pointerup', 50, 50, { shiftKey: true });
    const clicks = item.emitted<[PointerEvent]>('click');
    expect(clicks).toHaveLength(1);
    expect(clicks?.[0]?.[0].shiftKey).toBe(true);

    await dispatchWheel(item, { deltaY: -100, shiftKey: true });
    expect(zoomPanOf(item).zoom).toBeCloseTo(2 * Math.exp(0.1));
  });
});
