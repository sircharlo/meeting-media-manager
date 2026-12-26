import { describe, expect, it } from 'vitest';

import {
  getTrailingHeadingAnchors,
  hasSameOutline,
  replaceHeadingAnchor,
  setHeadingAnchor,
} from '../heading-anchors.mjs';

describe('getTrailingHeadingAnchors', () => {
  it('reads every trailing anchor, in order', () => {
    expect(getTrailingHeadingAnchors('## Title {#one} {#two}  ')).toEqual({
      anchors: ['one', 'two'],
      start: 8,
    });
  });

  it('reports the line length when there is no anchor', () => {
    expect(getTrailingHeadingAnchors('## Title')).toEqual({
      anchors: [],
      start: 8,
    });
  });

  it.each([
    ['an empty anchor', '## Title {#}'],
    ['an anchor with a space', '## Title {#two words}'],
    ['an anchor that is not at the end', '## Title {#one} text'],
  ])('ignores %s', (_label, line) => {
    expect(getTrailingHeadingAnchors(line).anchors).toEqual([]);
  });
});

describe('replaceHeadingAnchor', () => {
  it('replaces all trailing anchors with one', () => {
    expect(replaceHeadingAnchor('## Titre {#old} {#older}', 'new')).toBe(
      '## Titre {#new}',
    );
  });

  it('adds an anchor without keeping trailing whitespace', () => {
    expect(replaceHeadingAnchor('## Titre   ', 'new')).toBe('## Titre {#new}');
  });

  it.each([
    ['a bare anchor', '{#old}'],
    ['an anchor after a space', ' {#new}'],
  ])('leaves no space before the anchor of %s', (_label, line) => {
    expect(replaceHeadingAnchor(line, 'new')).toBe('{#new}');
  });
});

describe('setHeadingAnchor', () => {
  it('gives a heading the anchor of the English one', () => {
    expect(setHeadingAnchor('## Titre {#wrong}', 'install')).toBe(
      '## Titre {#install}',
    );
  });

  it('removes the anchor of a heading whose English one has none', () => {
    expect(setHeadingAnchor('# Titre {#install}', null)).toBe('# Titre');
  });

  it('leaves a heading without anchor alone when it should have none', () => {
    expect(setHeadingAnchor('# Titre', undefined)).toBe('# Titre');
  });
});

describe('hasSameOutline', () => {
  const headings = (...levels: number[]) => levels.map((level) => ({ level }));

  it('recognizes a page with the same headings', () => {
    expect(hasSameOutline(headings(1, 2, 3), headings(1, 2, 3))).toBe(true);
  });

  it.each([
    ['fewer headings', headings(1, 2)],
    ['more headings', headings(1, 2, 3, 3)],
    ['other levels', headings(1, 3, 2)],
  ])('tells a page with %s apart', (_label, localeHeadings) => {
    expect(hasSameOutline(headings(1, 2, 3), localeHeadings)).toBe(false);
  });
});
