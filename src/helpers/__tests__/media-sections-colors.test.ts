import { getVisibleColor } from 'src/helpers/media-sections';
import { describe, expect, it } from 'vitest';

const getChannels = (color: string) =>
  color.startsWith('#')
    ? [1, 3, 5].map((i) => Number.parseInt(color.slice(i, i + 2), 16))
    : (color.match(/\d+/g) ?? []).map(Number);

const getLuminance = (color: string) => {
  const [r = 0, g = 0, b = 0] = getChannels(color).map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const getContrast = (a: string, b: string) => {
  const [dark = 0, light = 0] = [getLuminance(a), getLuminance(b)].sort(
    (x, y) => x - y,
  );
  return (light + 0.05) / (dark + 0.05);
};

describe('getVisibleColor', () => {
  // Colors of real study articles, from the darkest to the brightest.
  it.each(['#143368', '#522149', '#3f3c6d', '#2f8ac9', '#34a999', '#f1a100'])(
    'keeps %s apart from the cards and from its white icons',
    (color) => {
      const light = getVisibleColor(color, false);
      const dark = getVisibleColor(color, true);

      expect(getContrast(light, '#ffffff')).toBeGreaterThanOrEqual(3);
      expect(getContrast(dark, '#ffffff')).toBeGreaterThanOrEqual(3);
      expect(getContrast(dark, '#1d1d1d')).toBeGreaterThanOrEqual(3);
    },
  );

  it('leaves a color that is already seen as printed', () => {
    expect(getVisibleColor('#2f8ac9', false)).toBe('rgb(47, 138, 201)');
    expect(getVisibleColor('#2f8ac9', true)).toBe('rgb(47, 138, 201)');
  });
});
