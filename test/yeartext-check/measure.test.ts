import { compare, measure } from 'app/scripts/yeartext-check/measure.mjs';
import { describe, expect, it } from 'vitest';

interface Box {
  color: [number, number, number];
  height: number;
  width: number;
  x: number;
  y: number;
}

const TEXT: Box['color'] = [247, 247, 245];
const GRAY: Box['color'] = [51, 51, 51];
const WIDTH = 320;
const HEIGHT = 180;

const line = (x: number, y: number, width: number, color = TEXT): Box => ({
  color,
  height: 10,
  width,
  x,
  y,
});
const LOGO: Box = { color: GRAY, height: 28, width: 28, x: 266, y: 130 };

/** A black picture with these boxes on it. */
const draw = (...boxes: Box[]) => {
  const data = new Uint8Array(WIDTH * HEIGHT * 3);
  for (const { color, height, width, x, y } of boxes) {
    for (let row = y; row < y + height; row++) {
      for (let column = x; column < x + width; column++) {
        data.set(color, (row * WIDTH + column) * 3);
      }
    }
  }
  return { data, height: HEIGHT, width: WIDTH };
};

const compareDrawn = (expected: Box[], found: Box[]) =>
  compare(measure(draw(...expected)), measure(draw(...found)));

describe('measure', () => {
  it('finds the lines, the logo and the color of the text', () => {
    const found = measure(draw(line(100, 60, 120), line(120, 90, 80), LOGO));

    expect(found.lines).toEqual([
      { bottom: 69, left: 100, right: 219, top: 60 },
      { bottom: 99, left: 120, right: 199, top: 90 },
    ]);
    expect(found.logo).toEqual({
      bottom: 157,
      gray: 51,
      left: 266,
      right: 293,
      top: 130,
    });
    expect(found.color).toEqual(TEXT);
  });

  it('counts a mark just under a line as part of it', () => {
    const mark = { ...line(110, 75, 4), height: 3 };

    expect(measure(draw(line(100, 60, 120), mark)).lines).toEqual([
      { bottom: 77, left: 100, right: 219, top: 60 },
    ]);
  });

  it('finds nothing in an empty picture', () => {
    expect(measure(draw())).toMatchObject({
      color: null,
      lines: [],
      logo: null,
    });
  });
});

describe('compare', () => {
  const same = [line(100, 60, 120), LOGO];

  it('accepts the same picture, and one shifted by a pixel', () => {
    expect(compareDrawn(same, same)).toEqual({ problems: [], stray: 0 });
    expect(compareDrawn(same, [line(101, 61, 120), LOGO]).problems).toEqual([]);
  });

  it('reports a line that breaks elsewhere', () => {
    const { problems } = compareDrawn(same, [
      line(130, 45, 60),
      line(130, 75, 60),
      LOGO,
    ]);

    expect(problems).toEqual([
      { expected: '1', found: '2', what: 'Lines of text' },
    ]);
  });

  it('reports a line of another size', () => {
    const { problems } = compareDrawn(same, [line(90, 60, 140), LOGO]);

    expect(problems.map(({ what }) => what)).toEqual([
      'Line 1: left edge',
      'Line 1: right edge',
      'Letters that don’t overlap',
    ]);
  });

  it('reports other letters between the same edges', () => {
    const letters = (...at: number[]) => [
      line(100, 60, 5),
      line(215, 60, 5),
      ...at.map((x) => line(x, 60, 8)),
    ];

    const { problems } = compareDrawn(letters(120, 160), letters(140, 180));

    expect(problems.map(({ what }) => what)).toEqual([
      'Letters that don’t overlap',
    ]);
  });

  it('reports another color', () => {
    const { problems } = compareDrawn(same, [
      line(100, 60, 120, [255, 255, 255]),
      LOGO,
    ]);

    expect(problems).toEqual([
      {
        expected: 'rgb(247, 247, 245)',
        found: 'rgb(255, 255, 255)',
        what: 'Color of the text',
      },
    ]);
  });

  it('reports a logo that moved or is missing', () => {
    const moved = compareDrawn(same, [line(100, 60, 120), { ...LOGO, x: 256 }]);
    const missing = compareDrawn(same, [line(100, 60, 120)]);

    expect(moved.problems.map(({ what }) => what)).toEqual([
      'Logo: left edge',
      'Logo: right edge',
    ]);
    expect(missing.problems).toEqual([
      { expected: 'shown', found: 'not shown', what: 'Logo' },
    ]);
  });

  it('reports no text at all', () => {
    expect(compareDrawn(same, [LOGO]).problems).toEqual([
      { expected: '1', found: '0', what: 'Lines of text' },
    ]);
  });
});
