import { describe, expect, it } from 'vitest';

import {
  getPictureSimilarity,
  getPictureVerdict,
  toBrightness,
} from '../picture-similarity';

const gradient = Array.from({ length: 64 }, (_, i) => i * 3);
const checkered = Array.from({ length: 64 }, (_, i) => (i % 2 ? 200 : 20));

describe('toBrightness', () => {
  it('gives one value per pixel', () => {
    expect(toBrightness([255, 255, 255, 255, 0, 0, 0, 255])).toEqual([
      expect.closeTo(255),
      0,
    ]);
  });
});

describe('getPictureSimilarity', () => {
  it('finds a picture the same when only brighter or with more contrast', () => {
    expect(getPictureSimilarity(gradient, gradient)).toBeCloseTo(1);
    expect(
      getPictureSimilarity(
        gradient,
        gradient.map((v) => v * 1.2 + 10),
      ),
    ).toBeCloseTo(1);
  });

  it('tells other pictures apart', () => {
    expect(getPictureSimilarity(gradient, checkered)).toBeLessThan(0.3);
  });

  it('cannot compare a black screen, nor pictures of two sizes', () => {
    const black = gradient.map(() => 0);
    expect(getPictureSimilarity(black, black)).toBeNull();
    expect(getPictureSimilarity(gradient, black)).toBeNull();
    expect(getPictureSimilarity(gradient, gradient.slice(1))).toBeNull();
    expect(getPictureSimilarity([], [])).toBeNull();
  });
});

describe('getPictureSimilarity of a closing logo', () => {
  it('says nothing of a small logo on a plain screen', () => {
    const withLogo = (at: number) =>
      Array.from({ length: 100 }, (_, i) => (i >= at && i < at + 4 ? 255 : 0));
    expect(getPictureSimilarity(withLogo(40), withLogo(44))).toBeNull();
    expect(getPictureSimilarity(withLogo(40), withLogo(40))).toBeNull();
  });
});

describe('getPictureVerdict', () => {
  it('allows for the titles and credits of the same film', () => {
    expect(
      getPictureVerdict([false, true, true, true, true, true, true, false]),
    ).toBe('same');
  });

  it('tells two films apart, and leaves out what cannot be compared', () => {
    expect(getPictureVerdict([null, false, false, false, null])).toBe(
      'different',
    );
    expect(getPictureVerdict([true, false, false, true, false])).toBe('partly');
  });

  it('says nothing with fewer than two moments to go by', () => {
    expect(getPictureVerdict([])).toBe('unknown');
    expect(getPictureVerdict([true, null, null])).toBe('unknown');
  });
});
