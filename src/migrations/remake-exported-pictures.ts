import type { MigrationFunction } from './types';

// Pictures exported as MP4 could be larger than Full HD, which Zoom refuses to
// share: those already exported are made again with the next export.
export const remakeExportedPictures: MigrationFunction = (store) => {
  store.exportedPicturesValidSince = Date.now();
  return true;
};
