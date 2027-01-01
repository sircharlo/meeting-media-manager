// Measures and compares two pictures of a yeartext. A picture is
// { data, height, width }: 3 bytes (red, green, blue) per pixel.

/** How far apart (in pixels) the same edge may be: rounding, antialiasing. */
export const MAX_SHIFT = 2;
/** How far apart the text's color may be, out of 255. */
export const MAX_COLOR = 8;
/** The share of the text (in %) that may be where the other has none. */
export const MAX_STRAY = 5;

/** Bright enough to be part of a letter. */
const INK = 128;
/** What the logo's box may be: gray, neither the background nor a letter. */
const MIN_BOX = 16;
/** A row or column of the logo's box has at least this many of its pixels. */
const MIN_BOX_RUN = 20;
/** Marks above or under letters aren't lines of their own. */
const MAX_GAP = 8;

const level = ({ data, width }, x, y) => data[(y * width + x) * 3 + 1];

const edges = (counts, least) => {
  const first = counts.findIndex((count) => count >= least);
  if (first < 0) return null;
  return [first, counts.findLastIndex((count) => count >= least)];
};

const findMostCommon = (counts) => {
  const most = Math.max(...counts);
  return most ? counts.indexOf(most) : -1;
};

/** Where the logo's box is: a gray square, at the bottom right. */
const findLogo = (picture) => {
  const { height, width } = picture;
  const fromX = Math.floor(width * 0.75);
  const fromY = Math.floor(height * 0.66);
  const levels = new Array(256).fill(0);
  const scan = (visit) => {
    for (let y = fromY; y < height; y++) {
      for (let x = fromX; x < width; x++) visit(level(picture, x, y), x, y);
    }
  };
  scan((value) => {
    if (value >= MIN_BOX && value < INK) levels[value]++;
  });
  const gray = findMostCommon(levels);
  if (gray < 0) return null;
  const columns = new Array(width).fill(0);
  const rows = new Array(height).fill(0);
  scan((value, x, y) => {
    if (Math.abs(value - gray) > 1) return;
    columns[x]++;
    rows[y]++;
  });
  const across = edges(columns, MIN_BOX_RUN);
  const down = edges(rows, MIN_BOX_RUN);
  if (!across || !down) return null;
  return {
    bottom: down[1],
    gray,
    left: across[0],
    right: across[1],
    top: down[0],
  };
};

const findBands = (rows) => {
  const bands = [];
  rows.forEach((count, y) => {
    if (!count) return;
    const last = bands.at(-1);
    if (last && y - last.bottom <= MAX_GAP) last.bottom = y;
    else bands.push({ bottom: y, top: y });
  });
  return bands;
};

/** The lines of text, the logo, and the text's color. */
export const measure = (picture) => {
  const { data, height, width } = picture;
  const logo = findLogo(picture);
  const isLogo = (x, y) =>
    !!logo &&
    x >= logo.left &&
    x <= logo.right &&
    y >= logo.top &&
    y <= logo.bottom;
  const ink = new Uint8Array(width * height);
  const rows = new Array(height).fill(0);
  const colors = new Map();
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (level(picture, x, y) < INK || isLogo(x, y)) continue;
      const at = y * width + x;
      ink[at] = 1;
      rows[y]++;
      const color = data.subarray(at * 3, at * 3 + 3).join(',');
      colors.set(color, (colors.get(color) ?? 0) + 1);
    }
  }
  const lines = findBands(rows).map(({ bottom, top }) => {
    const columns = new Array(width).fill(0);
    for (let y = top; y <= bottom; y++) {
      for (let x = 0; x < width; x++) columns[x] += ink[y * width + x];
    }
    const [left, right] = edges(columns, 1);
    return { bottom, left, right, top };
  });
  const [color] = [...colors].sort(([, a], [, b]) => b - a)[0] ?? [''];
  return {
    color: color ? color.split(',').map(Number) : null,
    height,
    ink,
    lines,
    logo,
    width,
  };
};

/** The share of `a`'s letters (in %) more than a pixel away from `b`'s. */
const countStray = (a, b) => {
  const { height, width } = a;
  const isNear = (x, y) => {
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const isInside =
          x + dx >= 0 && x + dx < width && y + dy >= 0 && y + dy < height;
        if (isInside && b.ink[(y + dy) * width + x + dx]) return true;
      }
    }
    return false;
  };
  let all = 0;
  let stray = 0;
  a.ink.forEach((isInk, at) => {
    if (!isInk) return;
    all++;
    if (!isNear(at % width, Math.floor(at / width))) stray++;
  });
  return all ? (100 * stray) / all : 0;
};

const SIDES = ['left', 'right', 'top', 'bottom'];

const compareBox = (what, expected, found) =>
  SIDES.filter(
    (side) => Math.abs(expected[side] - found[side]) > MAX_SHIFT,
  ).map((side) => ({
    expected: `${expected[side]} px`,
    found: `${found[side]} px`,
    what: `${what}: ${side} edge`,
  }));

const compareLogo = (expected, found) => {
  if (expected && found) return compareBox('Logo', expected, found);
  if (!expected && !found) return [];
  const describe = (logo) => (logo ? 'shown' : 'not shown');
  return [
    { expected: describe(expected), found: describe(found), what: 'Logo' },
  ];
};

/**
 * What differs, in measurements only: never what the text says.
 * @param expected What `measure` gave for JW Library's picture.
 * @param found What it gave for M³'s.
 */
export const compare = (expected, found) => {
  if (expected.width !== found.width || expected.height !== found.height) {
    return {
      problems: [
        {
          expected: `${expected.width}x${expected.height}`,
          found: `${found.width}x${found.height}`,
          what: 'Size of the picture',
        },
      ],
      stray: null,
    };
  }
  const problems = compareLogo(expected.logo, found.logo);
  const stray = Math.max(
    countStray(expected, found),
    countStray(found, expected),
  );
  if (expected.lines.length !== found.lines.length) {
    problems.unshift({
      expected: String(expected.lines.length),
      found: String(found.lines.length),
      what: 'Lines of text',
    });
    return { problems, stray };
  }
  expected.lines.forEach((line, index) => {
    problems.push(...compareBox(`Line ${index + 1}`, line, found.lines[index]));
  });
  const hasOtherColor = expected.color?.some(
    (value, index) => Math.abs(value - found.color[index]) > MAX_COLOR,
  );
  if (hasOtherColor) {
    problems.push({
      expected: `rgb(${expected.color.join(', ')})`,
      found: `rgb(${found.color.join(', ')})`,
      what: 'Color of the text',
    });
  }
  if (stray > MAX_STRAY) {
    problems.push({
      expected: `at most ${MAX_STRAY}%`,
      found: `${stray.toFixed(1)}%`,
      what: 'Letters that don’t overlap',
    });
  }
  return { problems, stray };
};
