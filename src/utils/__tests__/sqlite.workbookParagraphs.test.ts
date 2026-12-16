import type { MultimediaItem } from 'src/types';

import { DatabaseSync } from 'node:sqlite';
import { describe, expect, it, vi } from 'vitest';

// Real (in-memory) SQLite databases, queried the way the main process does.

const SONG = 'song';
const DOC_ID = 7;

interface WorkbookWeek {
  // localSymbol: the symbol in the workbook's language, if it's not the same.
  extracts: { localSymbol?: string; ordinal: number; symbol: string }[];
  media: { name: string; ordinal: number }[];
}

const createWorkbook = ({ extracts, media }: WorkbookWeek) => {
  const db = new DatabaseSync(':memory:');
  db.exec(`
    CREATE TABLE Document (DocumentId INTEGER PRIMARY KEY);
    CREATE TABLE Multimedia (MultimediaId INTEGER PRIMARY KEY, MimeType TEXT,
      CategoryType INTEGER, FilePath TEXT, KeySymbol TEXT, Track INTEGER);
    CREATE TABLE DocumentMultimedia (DocumentId INTEGER, MultimediaId INTEGER,
      BeginParagraphOrdinal INTEGER, EndParagraphOrdinal INTEGER);
    CREATE TABLE DocumentParagraph (DocumentId INTEGER, ParagraphIndex INTEGER,
      ParagraphNumberLabel TEXT, BeginPosition INTEGER);
    CREATE TABLE RefPublication (RefPublicationId INTEGER PRIMARY KEY,
      UndatedSymbol TEXT, UniqueEnglishSymbol TEXT);
    CREATE TABLE Extract (ExtractId INTEGER PRIMARY KEY, RefPublicationId INTEGER);
    CREATE TABLE DocumentExtract (DocumentId INTEGER, ExtractId INTEGER,
      BeginParagraphOrdinal INTEGER, EndParagraphOrdinal INTEGER,
      SortPosition INTEGER);
    INSERT INTO Document VALUES (${DOC_ID});
  `);
  media.forEach(({ name, ordinal }, index) => {
    const isSong = name.startsWith(SONG);
    db.prepare('INSERT INTO Multimedia VALUES (?, ?, ?, ?, ?, ?)').run(
      index + 1,
      isSong ? 'video/mp4' : 'image/jpeg',
      isSong ? -1 : 8,
      name,
      isSong ? 'sjjm' : null,
      isSong ? index + 1 : null,
    );
    db.prepare('INSERT INTO DocumentMultimedia VALUES (?, ?, ?, ?)').run(
      DOC_ID,
      index + 1,
      ordinal,
      ordinal,
    );
  });
  extracts.forEach(({ localSymbol, ordinal, symbol }, index) => {
    db.prepare('INSERT INTO RefPublication VALUES (?, ?, ?)').run(
      index + 1,
      localSymbol ?? symbol,
      symbol,
    );
    db.prepare('INSERT INTO Extract VALUES (?, ?)').run(index + 1, index + 1);
    db.prepare('INSERT INTO DocumentExtract VALUES (?, ?, ?, ?, ?)').run(
      DOC_ID,
      index + 1,
      ordinal,
      ordinal,
      ordinal * 100,
    );
  });
  return db;
};

const openWorkbook = async (week: WorkbookWeek) => {
  const db = createWorkbook(week);
  globalThis.electronApi.executeQuery = (async (
    _dbPath: string,
    query: string,
    params: (null | number | string)[] = [],
  ) => {
    try {
      return db.prepare(query).all(...params);
    } catch {
      // The main process logs a failed query and answers with no rows.
      return [];
    }
  }) as unknown as typeof globalThis.electronApi.executeQuery;
  vi.resetModules();
  return await import('../sqlite');
};

const songExtracts = (...ordinals: number[]) =>
  ordinals.map((ordinal) => ({ ordinal, symbol: 'sjj' }));

const paragraphsOf = (items: MultimediaItem[]) =>
  items.map((item) => [item.FilePath, item.BeginParagraphOrdinal]);

describe('getDocumentMultimediaItems: paragraphs of a workbook week', () => {
  it('keeps the paragraphs of the media between songs that are in the right place', async () => {
    // The week of December 14, 2026: the picture at 25 goes with "What Would
    // You Say?", a field ministry part.
    const { getDocumentMultimediaItems } = await openWorkbook({
      extracts: songExtracts(3, 30, 43),
      media: [
        { name: 'song-49', ordinal: 3 },
        { name: 'treasures.jpg', ordinal: 5 },
        { name: 'what-would-you-say.jpg', ordinal: 25 },
        { name: 'song-153', ordinal: 30 },
        { name: 'video-scene.jpg', ordinal: 34 },
        { name: 'song-133', ordinal: 43 },
      ],
    });

    const items = await getDocumentMultimediaItems(
      { db: 'mwb.db', docId: DOC_ID },
      false,
    );

    expect(paragraphsOf(items)).toEqual([
      ['song-49', 3],
      ['treasures.jpg', 5],
      ['what-would-you-say.jpg', 25],
      ['song-153', 30],
      ['video-scene.jpg', 34],
      ['song-133', 43],
    ]);
  });

  it.each([
    { language: 'English', localSymbol: 'sjj' },
    { language: 'Japanese', localSymbol: '喜歌' },
  ])(
    'lines the media up with a song that had to be moved ($language)',
    async ({ localSymbol }) => {
      const { getDocumentMultimediaItems } = await openWorkbook({
        extracts: songExtracts(3, 30, 43).map((extract) => ({
          ...extract,
          localSymbol,
        })),
        media: [
          { name: 'song-49', ordinal: 3 },
          { name: 'treasures.jpg', ordinal: 5 },
          { name: 'song-153', ordinal: 50 },
          { name: 'video-scene.jpg', ordinal: 54 },
          { name: 'song-133', ordinal: 63 },
        ],
      });

      const items = await getDocumentMultimediaItems(
        { db: 'mwb.db', docId: DOC_ID },
        false,
      );

      expect(paragraphsOf(items)).toEqual([
        ['song-49', 3],
        ['treasures.jpg', 4],
        ['song-153', 30],
        ['video-scene.jpg', 31],
        ['song-133', 43],
      ]);
    },
  );
});

describe('getBibleReadingOrdinal', () => {
  it('is the first paragraph that refers to a study of the Teaching brochure', async () => {
    const { getBibleReadingOrdinal } = await openWorkbook({
      extracts: [
        ...songExtracts(3, 27, 42),
        { ordinal: 25, symbol: 'th' }, // a talk, in the field ministry part
        { ordinal: 18, symbol: 'th' }, // the Bible reading
        { ordinal: 8, symbol: 'w' },
      ],
      media: [],
    });

    expect(await getBibleReadingOrdinal('mwb.db', DOC_ID)).toBe(18);
  });

  it('is null for a week without such a reference', async () => {
    const { getBibleReadingOrdinal } = await openWorkbook({
      extracts: songExtracts(3, 27, 42),
      media: [],
    });

    expect(await getBibleReadingOrdinal('mwb.db', DOC_ID)).toBeNull();
  });
});
