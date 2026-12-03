import { describe, expect, it } from 'vitest';

import { describeForReport } from '../vanilla';

// MMM-V2-3PN / MMM-V2-3PQ: the reports carry button names quoted, with every
// character that shows as nothing escaped, so two names that read the same on
// screen can be told apart in Sentry.
describe('describeForReport', () => {
  it.each([
    // The ones the Zoom reports were built for: a no-break space, a soft
    // hyphen and a zero-width space, each between the two words.
    ['Start\u00a0Video', '"Start\\u00a0Video"'],
    ['Start\u00adVideo', '"Start\\u00adVideo"'],
    ['Start\u200bVideo', '"Start\\u200bVideo"'],
    // Bidi controls, a word joiner, a line separator and the BOM.
    ['\u200fStart', '"\\u200fStart"'],
    ['Start\u2060Video', '"Start\\u2060Video"'],
    ['Start\u2028Video', '"Start\\u2028Video"'],
    ['\ufeffStart Video', '"\\ufeffStart Video"'],
    // A tag character past the basic plane: the braced escape, never a
    // truncated one that reads as a different character.
    ['\u{e0001}Start', '"\\u{e0001}Start"'],
    // Spaces that aren't U+0020: narrow no-break, em space, ideographic.
    ['Start\u202fVideo', '"Start\\u202fVideo"'],
    ['Start\u2003Video', '"Start\\u2003Video"'],
    ['Start\u3000Video', '"Start\\u3000Video"'],
  ])('escapes the characters that show as nothing in %j', (value, expected) => {
    expect(describeForReport(value)).toBe(expected);
  });

  it('leaves a plain space and ordinary text alone', () => {
    expect(describeForReport('Start Video')).toBe('"Start Video"');
    expect(describeForReport('Démarrer la vidéo')).toBe('"Démarrer la vidéo"');
    expect(describeForReport('🎬 Start')).toBe('"🎬 Start"');
  });

  it('quotes a name that is empty', () => {
    expect(describeForReport('')).toBe('""');
  });

  it.each([null, undefined, 0, false, {}])(
    'says "null" for a non-string (%j)',
    (value) => {
      expect(describeForReport(value)).toBe('null');
    },
  );
});
