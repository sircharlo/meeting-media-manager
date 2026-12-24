import { describe, expect, it } from 'vitest';

import {
  describeTv,
  NO_MEDIA_DISPLAYED,
  readDemoLanguage,
  readDemoOptions,
} from '../protocol';

describe('readDemoLanguage', () => {
  it('reads a language named as the docs name them', () => {
    expect(readDemoLanguage('?lang=fr')).toBe('fr');
    expect(readDemoLanguage('?meeting=we&lang=pt-pt')).toBe('pt-pt');
    expect(readDemoLanguage('?lang=cmn-hans')).toBe('cmn-hans');
  });

  it('reads nothing without one, or with anything else', () => {
    expect(readDemoLanguage('')).toBeUndefined();
    expect(readDemoLanguage('?lang=')).toBeUndefined();
    expect(readDemoLanguage('?lang=FR')).toBeUndefined();
    expect(readDemoLanguage('?lang=../en')).toBeUndefined();
    expect(readDemoLanguage('?lang=fr%3Cscript%3E')).toBeUndefined();
  });
});

describe('readDemoOptions', () => {
  it('falls back to English for a language that is no name', () => {
    expect(readDemoOptions('?lang=fr').lang).toBe('fr');
    expect(readDemoOptions('?lang=x').lang).toBe('en');
    expect(readDemoOptions('').lang).toBe('en');
  });
});

describe('describeTv', () => {
  it('says Zoom while the media display is hidden, whatever it shows', () => {
    expect(
      describeTv(true, { kind: 'video', picture: '', playing: true }),
    ).toBe('demoTvShowsZoom');
  });

  it('says what the media display shows', () => {
    const picture = 'data:image/png;base64,';
    expect(describeTv(false, { kind: 'image', picture, playing: false })).toBe(
      'demoTvShowsPicture',
    );
    expect(describeTv(false, { kind: 'video', picture, playing: false })).toBe(
      'demoTvShowsVideo',
    );
    expect(describeTv(false, NO_MEDIA_DISPLAYED)).toBe('demoTvShowsMedia');
  });
});
