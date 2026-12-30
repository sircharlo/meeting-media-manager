import { describe, expect, it } from 'vitest';

import { getIslandDensity, getIslandWidth } from '../island-density';

// Eight buttons with a 24 px icon each.
const content = { buttons: 8, contentWidth: 8 * 24, separators: 2 };

describe('island density', () => {
  it('has the usual spacing while it fits', () => {
    expect(getIslandWidth('normal', content)).toBe(626);
    expect(getIslandDensity(626, content)).toBe('normal');
  });

  it('gets closer together as the window gets narrower', () => {
    expect(getIslandDensity(625, content)).toBe('compact');
    expect(
      getIslandDensity(getIslandWidth('compact', content) - 1, content),
    ).toBe('tight');
    expect(getIslandDensity(100, content)).toBe('tight');
  });

  it('fits every button in the narrowest window', () => {
    const everything = { buttons: 9, contentWidth: 9 * 24, separators: 2 };
    const narrowest = 500 - 2 * 36;
    const density = getIslandDensity(narrowest, everything);

    expect(getIslandWidth(density, everything)).toBeLessThanOrEqual(narrowest);
  });

  it('counts the text a button shows, such as the timer', () => {
    const width = getIslandWidth('normal', content);
    expect(
      getIslandDensity(width, { ...content, contentWidth: 8 * 24 + 60 }),
    ).toBe('compact');
  });
});
