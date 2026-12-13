import { DatabaseSync } from 'node:sqlite';
import { beforeEach, describe, expect, it, vi } from 'vitest';

// Real (in-memory) SQLite databases, queried the way the main process does,
// so these tests exercise the actual SQL rather than matching query strings.

const errorCatcher = vi.fn();
vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: (e: unknown) => errorCatcher(e),
}));
vi.mock('src/utils/fs', () => ({
  findFile: vi.fn(),
  getPublicationDirectory: async () => '/publications',
}));
vi.mock('stores/current-state', () => ({
  useCurrentStateStore: () => ({
    currentLangObject: { isSignLanguage: false },
    currentSettings: { includePrinted: false, lang: 'E' },
  }),
}));

const WORKBOOK = 'workbook.db';
const CHAPTER_MEPS_ID = 1102026526;

interface PublicationDocument {
  // Paragraph ordinal -> printed paragraph number ('' when unnumbered).
  labels: string[];
  media: { file: string; ordinal: number }[];
  mepsId: number;
}

const createPublication = (
  documents: PublicationDocument[],
  { paragraphTable = true } = {},
) => {
  const db = new DatabaseSync(':memory:');
  db.exec(`
    CREATE TABLE Document (DocumentId INTEGER PRIMARY KEY, MepsDocumentId INTEGER);
    CREATE TABLE Multimedia (MultimediaId INTEGER PRIMARY KEY, MimeType TEXT,
      CategoryType INTEGER, FilePath TEXT);
    CREATE TABLE DocumentMultimedia (DocumentId INTEGER, MultimediaId INTEGER,
      BeginParagraphOrdinal INTEGER, EndParagraphOrdinal INTEGER);
  `);
  if (paragraphTable) {
    db.exec(`CREATE TABLE DocumentParagraph (DocumentId INTEGER,
      ParagraphIndex INTEGER, ParagraphNumberLabel TEXT);`);
  }
  let mediaId = 0;
  documents.forEach(({ labels, media, mepsId }, index) => {
    const docId = index + 1;
    db.prepare('INSERT INTO Document VALUES (?, ?)').run(docId, mepsId);
    if (paragraphTable) {
      labels.forEach((label, i) => {
        db.prepare('INSERT INTO DocumentParagraph VALUES (?, ?, ?)').run(
          docId,
          i + 1,
          label,
        );
      });
    }
    for (const { file, ordinal } of media) {
      mediaId++;
      db.prepare('INSERT INTO Multimedia VALUES (?, ?, 8, ?)').run(
        mediaId,
        'image/jpeg',
        file,
      );
      db.prepare('INSERT INTO DocumentMultimedia VALUES (?, ?, ?, ?)').run(
        docId,
        mediaId,
        ordinal,
        ordinal,
      );
    }
  });
  return db;
};

const createWorkbook = (
  extracts: { refBegin: number; refEnd: number; symbol: string }[],
) => {
  const db = new DatabaseSync(':memory:');
  db.exec(`
    CREATE TABLE Document (DocumentId INTEGER PRIMARY KEY);
    CREATE TABLE RefPublication (RefPublicationId INTEGER PRIMARY KEY,
      UniqueEnglishSymbol TEXT, IssueTagNumber TEXT);
    CREATE TABLE Extract (ExtractId INTEGER PRIMARY KEY, Link TEXT, Caption TEXT,
      RefPublicationId INTEGER, RefMepsDocumentId INTEGER,
      RefBeginParagraphOrdinal INTEGER, RefEndParagraphOrdinal INTEGER);
    CREATE TABLE DocumentExtract (DocumentId INTEGER, ExtractId INTEGER,
      BeginParagraphOrdinal INTEGER, EndParagraphOrdinal INTEGER);
    INSERT INTO Document VALUES (1);
  `);
  extracts.forEach(({ refBegin, refEnd, symbol }, index) => {
    const id = index + 1;
    db.prepare('INSERT INTO RefPublication VALUES (?, ?, ?)').run(
      id,
      symbol,
      '0',
    );
    db.prepare('INSERT INTO Extract VALUES (?, ?, ?, ?, ?, ?, ?)').run(
      id,
      '',
      `${symbol} reference ${id}`,
      id,
      CHAPTER_MEPS_ID,
      refBegin,
      refEnd,
    );
    db.prepare('INSERT INTO DocumentExtract VALUES (1, ?, ?, ?)').run(
      id,
      id * 10,
      id * 10,
    );
  });
  return db;
};

// A chapter that opens like those of God's Word Is Truth: title and
// introduction (ordinals 1-9, unnumbered, with the Bible writer's portrait
// at 5), ¶1-¶6 at ordinals 10-15, a subheading, then ¶7-¶8 with a picture
// next to ¶8.
const numberedChapter: PublicationDocument = {
  labels: ',,,,,,,,,1,2,3,4,5,6,,7,8'.split(','),
  media: [
    { file: 'portrait.jpg', ordinal: 5 },
    { file: 'paragraph-8.jpg', ordinal: 18 },
  ],
  mepsId: CHAPTER_MEPS_ID,
};

// A lesson with no numbered paragraphs, like those of Enjoy Life Forever:
// its opening picture sits at ordinal 1, its first point starts at 3.
const unnumberedLesson: PublicationDocument = {
  labels: Array.from({ length: 12 }, () => ''),
  media: [
    { file: 'lesson-opening.jpg', ordinal: 1 },
    { file: 'point-3.jpg', ordinal: 9 },
  ],
  mepsId: CHAPTER_MEPS_ID,
};

const setUp = async (
  publications: Record<string, DatabaseSync>,
  workbook: DatabaseSync,
) => {
  const databases: Record<string, DatabaseSync> = {
    ...Object.fromEntries(
      Object.entries(publications).map(([symbol, db]) => [`${symbol}.db`, db]),
    ),
    [WORKBOOK]: workbook,
  };
  const queries: string[] = [];
  globalThis.electronApi.join = ((...parts: string[]) =>
    parts.join('/')) as typeof globalThis.electronApi.join;
  globalThis.electronApi.executeQuery = (async (
    dbPath: string,
    query: string,
    params: (null | number | string)[] = [],
  ) => {
    queries.push(query);
    const db = databases[dbPath];
    if (!db) return [];
    try {
      return db.prepare(query).all(...params);
    } catch {
      // The main process logs a failed query and answers with no rows.
      return [];
    }
  }) as unknown as typeof globalThis.electronApi.executeQuery;

  const { getDocumentExtractItems, registerSqliteProviders } =
    await import('../sqlite');
  registerSqliteProviders({
    ensureCitedPublicationFiles: async () => undefined,
    getCitedPublicationDb: async ({ pub }) =>
      `${pub}.db` in databases ? `${pub}.db` : null,
    getJwLangCode: () => 'E',
  });
  const { items } = await getDocumentExtractItems(WORKBOOK, 1, '2027/01/04');
  return {
    filesByReference: (caption: string) =>
      items
        .filter((item) => item.ExtractCaption === caption)
        .map((item) => item.FilePath),
    queries,
  };
};

describe('getDocumentExtractItems: pictures above where a reference starts', () => {
  beforeEach(() => {
    vi.resetModules();
    errorCatcher.mockClear();
  });

  it('includes the chapter-opening picture when a reference starts at ¶1', async () => {
    const { filesByReference } = await setUp(
      { gwt: createPublication([numberedChapter]) },
      createWorkbook([
        { refBegin: 10, refEnd: 15, symbol: 'gwt' }, // ¶1-6
        { refBegin: 17, refEnd: 18, symbol: 'gwt' }, // ¶7-8
      ]),
    );

    expect(filesByReference('gwt reference 1')).toEqual([
      '/publications/portrait.jpg',
    ]);
    expect(filesByReference('gwt reference 2')).toEqual([
      '/publications/paragraph-8.jpg',
    ]);
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it('includes it when a reference starts before ¶1, but not from ¶2 on', async () => {
    const { filesByReference } = await setUp(
      { jr: createPublication([numberedChapter]) },
      createWorkbook([
        { refBegin: 7, refEnd: 12, symbol: 'jr' }, // a heading, then ¶1-3
        { refBegin: 11, refEnd: 15, symbol: 'jr' }, // ¶2-6
      ]),
    );

    expect(filesByReference('jr reference 1')).toEqual([
      '/publications/portrait.jpg',
    ]);
    expect(filesByReference('jr reference 2')).toEqual([]);
  });

  it.each(['lff', 'lmd'])(
    'includes the opening picture of an unnumbered %s lesson only for references in its opening',
    async (symbol) => {
      const { filesByReference } = await setUp(
        { [symbol]: createPublication([unnumberedLesson]) },
        createWorkbook([
          { refBegin: 3, refEnd: 9, symbol }, // the first points
          { refBegin: 8, refEnd: 9, symbol }, // a later point
        ]),
      );

      expect(filesByReference(`${symbol} reference 1`)).toEqual([
        '/publications/lesson-opening.jpg',
        '/publications/point-3.jpg',
      ]);
      expect(filesByReference(`${symbol} reference 2`)).toEqual([
        '/publications/point-3.jpg',
      ]);
    },
  );

  it('leaves other unnumbered publications to the exact range', async () => {
    const { filesByReference } = await setUp(
      { wp: createPublication([unnumberedLesson]) },
      createWorkbook([{ refBegin: 3, refEnd: 9, symbol: 'wp' }]),
    );

    expect(filesByReference('wp reference 1')).toEqual([
      '/publications/point-3.jpg',
    ]);
  });

  it('skips the ¶1 lookup on a database that stores no paragraph numbers', async () => {
    const { queries } = await setUp(
      { gwt: createPublication([numberedChapter], { paragraphTable: false }) },
      createWorkbook([{ refBegin: 10, refEnd: 15, symbol: 'gwt' }]),
    );

    expect(queries).toContain("PRAGMA table_info('DocumentParagraph')");
    expect(
      queries.some((query) => query.includes('FirstNumberedParagraph')),
    ).toBe(false);
  });

  it("looks up ¶1 in the referenced document, not the publication's first", async () => {
    const otherChapter: PublicationDocument = {
      labels: ['', '1', '2'],
      media: [],
      mepsId: 1102026527,
    };
    const { filesByReference } = await setUp(
      { gwt: createPublication([otherChapter, numberedChapter]) },
      createWorkbook([{ refBegin: 10, refEnd: 15, symbol: 'gwt' }]),
    );

    expect(filesByReference('gwt reference 1')).toEqual([
      '/publications/portrait.jpg',
    ]);
  });
});
