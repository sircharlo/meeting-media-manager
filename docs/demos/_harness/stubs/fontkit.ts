// Stands in for fontkit in the demos (see vite.config.mts): the app reads
// the official fonts it downloads with it, and the demos download nothing.
export const create = () => {
  throw new Error('No fonts to read in the docs demos');
};
