import {
  getYeartextFontUrlsFromCss,
  yeartextFontNames,
} from 'src/shared/vanilla';
import { describe, expect, it } from 'vitest';

const CDN = 'https://cdn.example.org/fonts';

const face = (family: string, files: string[], rest = '') =>
  `@font-face{font-family:${family};src:${files
    .map((file) => `url("${CDN}/${file}")`)
    .join(',')};${rest}}`;

describe('getYeartextFontUrlsFromCss', () => {
  it("takes each font's boldest upright file, wherever it is", () => {
    const css = [
      face('NotoNaskhArabic', ['Naskh-Bold.ttf'], 'font-weight:700'),
      face('NotoNaskhArabic', ['Naskh-Regular.ttf'], 'font-weight:400'),
      face('WTTextNew', ['TextNew-Regular.woff'], 'font-weight:400'),
      face('WTTextNew', ['TextNew-Bold.woff'], 'font-weight:bold'),
      face(
        'WTTextNew',
        ['TextNew-BoldItalic.woff'],
        'font-weight:700;font-style:italic',
      ),
    ].join('\n');

    expect(getYeartextFontUrlsFromCss(css)).toEqual({
      'NotoNaskhArabic-Bold': `${CDN}/Naskh-Bold.ttf`,
      WTTextNew: `${CDN}/TextNew-Bold.woff`,
    });
  });

  it('takes the smallest format, and a font without a weight', () => {
    const css = [
      face('AbyssinicaSIL', ['a.ttf', 'a.woff', 'a.woff2']),
      face('NotoSansSC', ['sc.otf'], 'font-weight:700'),
    ].join('');

    expect(getYeartextFontUrlsFromCss(css)).toEqual({
      'AbyssinicaSIL-Regular': `${CDN}/a.woff2`,
      'NotoSansSC-Bold': `${CDN}/sc.otf`,
    });
  });

  it("leaves out the fonts the yeartext doesn't use", () => {
    expect(
      getYeartextFontUrlsFromCss(face('NotoSans', ['NotoSans-Bold.woff2'])),
    ).toEqual({});
    expect(yeartextFontNames.has('NotoSansSC')).toBe(false);
    expect(yeartextFontNames.has('jw-icons-all')).toBe(false);
  });
});
