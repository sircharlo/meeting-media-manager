import type { Publication } from 'src/types';

import {
  hasText,
  keepValidMediaLinks,
  keepValidMemorials,
  keepValidPublicationFiles,
  keepValidVideos,
} from 'src/utils/website-data';
import { describe, expect, it } from 'vitest';

import memorialDates from '../../../memorials.json';

const song = {
  file: { url: 'https://cdn.test/song_1.mp4' },
  title: 'Song 1',
  track: 1,
};

const brokenLinks = [
  null,
  'song',
  { title: 'No file', track: 2 },
  { file: null, title: 'No file', track: 3 },
  { file: { url: '' }, title: 'No address', track: 4 },
  { file: { url: 5 }, title: 'No address', track: 5 },
];

describe('keepValidMediaLinks', () => {
  it('keeps the files that have an address', () => {
    expect(keepValidMediaLinks([...brokenLinks, song])).toEqual([song]);
  });

  it.each([null, undefined, false, 7])(
    'gives a file with the title %s an empty one',
    (title) => {
      expect(keepValidMediaLinks([{ ...song, title }])).toEqual([
        { ...song, title: '' },
      ]);
    },
  );

  it.each([undefined, null, {}, 'files'])('has no files in %s', (links) => {
    expect(keepValidMediaLinks(links)).toEqual([]);
  });
});

describe('keepValidPublicationFiles', () => {
  it('checks the files of every language and format', () => {
    expect(
      keepValidPublicationFiles({
        files: { E: { MP3: [song], MP4: [...brokenLinks, song] }, F: null },
        pubName: 'Songs',
      } as unknown as Publication),
    ).toEqual({
      files: { E: { MP3: [song], MP4: [song] }, F: {} },
      pubName: 'Songs',
    });
  });

  it('leaves a publication without files as it is', () => {
    const publication = { pubName: 'Songs' } as Publication;
    expect(keepValidPublicationFiles(publication)).toBe(publication);
  });
});

describe('keepValidVideos', () => {
  const video = {
    files: [],
    firstPublished: '2026-12-01T00:00:00Z',
    guid: 'a',
    images: { lss: { lg: 'https://cdn.test/a.jpg' } },
    primaryCategory: 'VODStudio',
    title: 'Video',
  };

  it('keeps the videos that can be listed', () => {
    expect(
      keepValidVideos([
        null,
        { ...video, guid: undefined },
        { ...video, title: false },
        { ...video, files: undefined },
        video,
      ]),
    ).toEqual([video]);
  });

  it('empties what a listed video can do without', () => {
    expect(
      keepValidVideos([
        {
          ...video,
          firstPublished: null,
          images: null,
          primaryCategory: null,
        },
      ]),
    ).toEqual([
      { ...video, firstPublished: '', images: {}, primaryCategory: '' },
    ]);
  });

  it('has no videos without a list', () => {
    expect(keepValidVideos(undefined)).toEqual([]);
  });
});

describe('keepValidMemorials', () => {
  it('keeps the dates that fall in their year', () => {
    expect(
      keepValidMemorials({
        2026: '2026/04/02',
        2027: '22/03/2027',
        2028: '2029/04/09',
        2029: '2029/02/30',
        2030: 20300417,
        year: 'yyyy/mm/dd',
      }),
    ).toEqual({ 2026: '2026/04/02' });
  });

  it.each([null, undefined, [], 'dates'])('has no dates in %s', (memorials) => {
    expect(keepValidMemorials(memorials)).toEqual({});
  });

  // The file M³ downloads, as it is in this repository.
  it('keeps every date of memorials.json', () => {
    const years = Object.keys(memorialDates).filter((key) => key !== 'year');
    expect(years.length).toBeGreaterThan(0);
    expect(Object.keys(keepValidMemorials(memorialDates))).toEqual(years);
  });
});

describe('hasText', () => {
  it.each([
    ['<p class="themeScrp"><strong>“Trust in Jehovah.”</strong></p>', true],
    ['Text', true],
    ['<p class="themeScrp"><strong> </strong></p>\r\n<p>&nbsp;</p>', false],
    ['', false],
  ])('%s: %s', (html, expected) => {
    expect(hasText(html)).toBe(expected);
  });
});
