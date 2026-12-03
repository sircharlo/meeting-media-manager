export interface ThumbnailZoomPan {
  pan: { x: number; y: number };
  zoom: number;
}

// Each image thumbnail's zoom and pan, by media uniqueId, for the session.
// This can't live in MediaItem itself: a row is rebuilt from scratch whenever
// it moves into another section (a different MediaList renders it) or the day
// is switched away and back, which used to drop its zoom - even while the
// image was still showing, zoomed in, in the media window, so the rebuilt row
// showed it unzoomed and without its reset button.
const thumbnailZoomPans = new Map<string, ThumbnailZoomPan>();

export const getThumbnailZoomPan = (
  uniqueId: string,
): ThumbnailZoomPan | undefined => {
  const saved = thumbnailZoomPans.get(uniqueId);
  return saved && { pan: { ...saved.pan }, zoom: saved.zoom };
};

export const saveThumbnailZoomPan = (
  uniqueId: string,
  { pan, zoom }: ThumbnailZoomPan,
) => {
  if (zoom > 1) {
    thumbnailZoomPans.set(uniqueId, { pan: { x: pan.x, y: pan.y }, zoom });
  } else {
    thumbnailZoomPans.delete(uniqueId);
  }
};

export type PanDirection = 'down' | 'left' | 'right' | 'up';

// The thumbnail's pan arrows (the showImagePanButtons setting), in the order
// they're shown.
export const PAN_DIRECTIONS: readonly PanDirection[] = [
  'up',
  'down',
  'left',
  'right',
];

// The arrows move the view, as scrolling would: "up" brings more of the
// image's top into view, so it moves the image down.
const PAN_ARROW_VECTORS: Record<PanDirection, { x: number; y: number }> = {
  down: { x: 0, y: -1 },
  left: { x: 1, y: 0 },
  right: { x: -1, y: 0 },
  up: { x: 0, y: 1 },
};

/**
 * How far one step of a pan arrow moves the image.
 * @param direction The arrow pressed
 * @param step The step, in pixels of the thumbnail
 * @returns The change to the pan's x and y
 */
export const panArrowOffset = (direction: PanDirection, step: number) => ({
  x: PAN_ARROW_VECTORS[direction].x * step,
  y: PAN_ARROW_VECTORS[direction].y * step,
});

/**
 * Keeps only the larger of a drag's two moves, measured from where the drag
 * started (the enableImagePanAxisLock setting, with Shift held). Measured from
 * the start rather than decided once, so a wobble in the first few pixels
 * doesn't pick the wrong axis for the whole drag.
 * @param deltaX The drag's horizontal move so far
 * @param deltaY The drag's vertical move so far
 * @returns The move along that axis only
 */
export const lockToDominantAxis = (deltaX: number, deltaY: number) =>
  Math.abs(deltaX) >= Math.abs(deltaY)
    ? { x: deltaX, y: 0 }
    : { x: 0, y: deltaY };
