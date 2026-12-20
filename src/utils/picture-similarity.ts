// A picture that is nearly all one color (a fade, a black screen, a closing
// logo) is like any other one, so it tells nothing: at least this share of its
// pixels has to stand out from the others, by this much brightness.
const MIN_DETAIL_SHARE = 0.06;
const MIN_DETAIL_CONTRAST = 16;

/** How two versions of a video compare, from their pictures. */
export type PictureVerdict = 'different' | 'partly' | 'same' | 'unknown';

/**
 * The brightness of every pixel of a picture.
 * @param data Its pixels, as canvas image data has them (red, green, blue and
 * opacity)
 * @returns One value per pixel
 */
export const toBrightness = (data: ArrayLike<number>): number[] => {
  const brightness: number[] = [];
  for (let i = 0; i + 2 < data.length; i += 4) {
    const [red = 0, green = 0, blue = 0] = [data[i], data[i + 1], data[i + 2]];
    brightness.push(0.299 * red + 0.587 * green + 0.114 * blue);
  }
  return brightness;
};

const centerOnAverage = (values: number[]) => {
  const average = values.reduce((sum, v) => sum + v, 0) / values.length;
  return values.map((v) => v - average);
};

const hasDetail = (brightness: number[]) => {
  const sorted = [...brightness].sort((a, b) => a - b);
  const background = sorted[Math.floor(sorted.length / 2)] ?? 0;
  const standingOut = brightness.filter(
    (v) => Math.abs(v - background) > MIN_DETAIL_CONTRAST,
  );
  return standingOut.length >= MIN_DETAIL_SHARE * brightness.length;
};

const sumOfSquares = (values: number[]) =>
  values.reduce((sum, v) => sum + v * v, 0);

/**
 * How alike two pictures are, whatever their brightness and contrast (the
 * normalized cross-correlation of their pixels).
 * @param a A picture's brightness (see toBrightness)
 * @param b The other's, with as many pixels
 * @returns From -1 to 1, the same picture, or null when one of them is nearly
 * all one color
 */
export const getPictureSimilarity = (
  a: number[],
  b: number[],
): null | number => {
  if (!a.length || a.length !== b.length) return null;
  if (!hasDetail(a) || !hasDetail(b)) return null;
  const [centeredA, centeredB] = [centerOnAverage(a), centerOnAverage(b)];
  const [squaresA, squaresB] = [centeredA, centeredB].map(sumOfSquares) as [
    number,
    number,
  ];
  const product = centeredA.reduce(
    (sum, v, i) => sum + v * (centeredB[i] ?? 0),
    0,
  );
  return product / Math.sqrt(squaresA * squaresB);
};

/**
 * What the compared moments say about two versions of a video. A few may
 * differ in the same film: its titles and credits are in its own language.
 * @param matches Whether the pictures were the same at each moment, null when
 * that can't be told
 * @returns The verdict, unknown with fewer than two moments to go by
 */
export const getPictureVerdict = (
  matches: (boolean | null)[],
): PictureVerdict => {
  const known = matches.filter((match) => match !== null);
  if (known.length < 2) return 'unknown';
  const share = known.filter(Boolean).length / known.length;
  if (share >= 0.6) return 'same';
  return share <= 0.25 ? 'different' : 'partly';
};
