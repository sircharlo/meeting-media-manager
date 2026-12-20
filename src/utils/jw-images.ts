import type { ImageSizes, ImageTypeSizes } from 'src/types';

import { errorCatcher } from 'src/helpers/error-catcher';

const getPreferredImageTypes = (square: boolean): (keyof ImageTypeSizes)[] => {
  if (square) return ['sqr', 'wss', 'lsr', 'pnr'];
  return ['wss', 'lsr', 'sqr', 'pnr'];
};

const getImageSizesToConsider = (
  minSize: keyof ImageSizes | undefined,
): (keyof ImageSizes)[] => {
  const sizeOrder: (keyof ImageSizes)[] = ['sm', 'md', 'lg', 'xl'];
  const startIndex = minSize ? sizeOrder.indexOf(minSize) : 0;
  return sizeOrder.slice(startIndex);
};

const getFirstPreferredImageSize = (
  imageSizes: ImageSizes,
  sizesToConsider: (keyof ImageSizes)[],
) => {
  const preferredSize = sizesToConsider.find((size) => size in imageSizes);
  if (preferredSize) return imageSizes[preferredSize];

  const fallbackSize = (Object.keys(imageSizes) as (keyof ImageSizes)[]).find(
    (size) => !sizesToConsider.includes(size),
  );
  return fallbackSize ? imageSizes[fallbackSize] : undefined;
};

export function getBestImageUrl(
  images: ImageTypeSizes,
  minSize?: keyof ImageSizes,
  square = false,
) {
  try {
    const sizesToConsider = getImageSizesToConsider(minSize);

    for (const key of getPreferredImageTypes(square)) {
      const imageSizes = images[key];
      if (!imageSizes) continue;

      const imageUrl = getFirstPreferredImageSize(imageSizes, sizesToConsider);
      if (imageUrl) return imageUrl;
    }
  } catch (e) {
    errorCatcher(e);
    return '';
  }
}
