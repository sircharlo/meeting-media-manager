import type {
  JwLangCode,
  MultimediaExtractItem,
  MultimediaItem,
  MultimediaItemsFetcher,
  PublicationFetcher,
  TableItemCount,
  VideoMarker,
} from 'src/types';

const { executeQuery, join } = globalThis.electronApi;

import { errorCatcher } from 'src/helpers/error-catcher';
import { log } from 'src/shared/vanilla';
import { findFile, getPublicationDirectory } from 'src/utils/fs';
import { decodeEntities } from 'src/utils/general';
import { useCurrentStateStore } from 'stores/current-state';

let getCitedPublicationDbProvider:
  | ((
      publication: PublicationFetcher,
      meetingDate?: string,
    ) => Promise<null | string>)
  | null = null;
let ensureCitedPublicationFilesProvider:
  | ((
      publication: PublicationFetcher,
      items: MultimediaItem[],
      meetingDate?: string,
    ) => Promise<void>)
  | null = null;
let getJwLangCodeProvider: ((mepsId?: number) => JwLangCode | null) | null =
  null;

/**
 * Registers providers for sqlite utilities to avoid circular dependencies.
 */
export const registerSqliteProviders = (providers: {
  ensureCitedPublicationFiles: (
    publication: PublicationFetcher,
    items: MultimediaItem[],
    meetingDate?: string,
  ) => Promise<void>;
  getCitedPublicationDb: (
    publication: PublicationFetcher,
    meetingDate?: string,
  ) => Promise<null | string>;
  getJwLangCode: (mepsId?: number) => JwLangCode | null;
}) => {
  ensureCitedPublicationFilesProvider = providers.ensureCitedPublicationFiles;
  getCitedPublicationDbProvider = providers.getCitedPublicationDb;
  getJwLangCodeProvider = providers.getJwLangCode;
};

const getCitedPublicationDb = async (
  publication: PublicationFetcher,
  meetingDate?: string,
) => {
  if (!getCitedPublicationDbProvider) {
    throw new Error('getCitedPublicationDbProvider not registered');
  }
  return getCitedPublicationDbProvider(publication, meetingDate);
};

const ensureCitedPublicationFiles = async (
  publication: PublicationFetcher,
  items: MultimediaItem[],
  meetingDate?: string,
) => {
  if (!ensureCitedPublicationFilesProvider) {
    throw new Error('ensureCitedPublicationFilesProvider not registered');
  }
  return ensureCitedPublicationFilesProvider(publication, items, meetingDate);
};

const getJwLangCode = (mepsId?: number) => {
  if (!getJwLangCodeProvider) {
    throw new Error('getJwLangCodeProvider not registered');
  }
  return getJwLangCodeProvider(mepsId);
};

export async function addFullFilePathToMultimediaItem(
  multimediaItem: MultimediaItem,
  publication: PublicationFetcher,
): Promise<MultimediaItem> {
  try {
    const paths = [
      'FilePath',
      'LinkedPreviewFilePath',
      'CoverPictureFilePath',
    ] as const;

    const baseDir = await getPublicationDirectory(publication);

    for (const pathKey of paths) {
      if (multimediaItem[pathKey]) {
        multimediaItem[pathKey] = join(baseDir, multimediaItem[pathKey]);
      }
    }
    return multimediaItem;
  } catch (error) {
    errorCatcher(error);
    return multimediaItem;
  }
}

export const findDb = async (publicationDirectory: string | undefined) => {
  return findFile(publicationDirectory, '.db');
};

export const tableExists = async (db: string, tableName: string) => {
  try {
    if (!db || !tableName) return false;
    return (
      (
        await executeQuery<{ name: string }>(
          db,
          "SELECT name FROM sqlite_master WHERE type='table' AND name=?",
          [tableName],
        )
      ).length > 0
    );
  } catch (error) {
    errorCatcher(error);
    return false;
  }
};

/**
 * Filters a list of column names down to those that actually exist on a
 * table, so optional columns (e.g. ones absent from older publication
 * schemas) can be added to a SELECT without risking a query failure.
 * @param db Database path.
 * @param tableName Table to inspect.
 * @param columns Candidate column names.
 * @returns The subset of `columns` that exist on `tableName`.
 */
export const getExistingColumns = async (
  db: string,
  tableName: string,
  columns: string[],
) => {
  try {
    if (!db || !tableName || !/^\w+$/.test(tableName)) return [];
    const existing = new Set(
      (
        await executeQuery<{ name: string }>(
          db,
          `PRAGMA table_info(${tableName})`,
        )
      ).map((column) => column.name),
    );
    return columns.filter((column) => existing.has(column));
  } catch (error) {
    errorCatcher(error);
    return [];
  }
};

const publicationTitleColumns = [
  'DisplayTitle',
  'ShortTitle',
  'Title',
  'ReferenceTitle',
  'UndatedReferenceTitle',
  'DisplayTitleRich',
  'ShortTitleRich',
  'TitleRich',
  'ReferenceTitleRich',
  'UndatedReferenceTitleRich',
  'Symbol',
  'UndatedSymbol',
  'UniqueSymbol',
  'EnglishSymbol',
  'UniqueEnglishSymbol',
  'RootSymbol',
];

const cleanPublicationTitle = (value: unknown) => {
  if (typeof value !== 'string') return '';
  return decodeEntities(value).trim();
};

export const getPublicationTitleFromDb = async (db: string) => {
  try {
    if (!db || !(await tableExists(db, 'Publication'))) return '';

    const columns = new Set(
      (
        await executeQuery<{ name: string }>(
          db,
          'PRAGMA table_info(Publication)',
        )
      ).map((column) => column.name),
    );
    const availableTitleColumns = publicationTitleColumns.filter((column) =>
      columns.has(column),
    );
    if (!availableTitleColumns.length) return '';

    const publication = (
      await executeQuery<Record<string, unknown>>(
        db,
        `SELECT ${availableTitleColumns.join(', ')} FROM Publication LIMIT 1`,
      )
    )[0];
    if (!publication) return '';

    return (
      availableTitleColumns
        .map((column) => cleanPublicationTitle(publication[column]))
        .find(Boolean) ?? ''
    );
  } catch (error) {
    errorCatcher(error);
    return '';
  }
};

export const getMediaVideoMarkers = async (
  source: MultimediaItemsFetcher,
  mediaId: number,
) => {
  try {
    if (!source.db || !mediaId) return [];
    const videoMarkerTableExists = await tableExists(source.db, 'VideoMarker');
    if (!videoMarkerTableExists) return [];
    const mediaVideoMarkers = await executeQuery<VideoMarker>(
      source.db,
      'SELECT VideoMarkerId, Label, StartTimeTicks, DurationTicks, EndTransitionDurationTicks from VideoMarker WHERE MultimediaId = ? ORDER by StartTimeTicks',
      [mediaId],
    );
    return mediaVideoMarkers;
  } catch (error) {
    errorCatcher(error);
    return [];
  }
};

export const getPublicationInfoFromDb = async (
  db: string,
): Promise<PublicationFetcher> => {
  try {
    const pubQuery = (
      await executeQuery<{
        IssueTagNumber: number;
        MepsLanguageIndex: number;
        UndatedSymbol: string;
      }>(
        db,
        'SELECT IssueTagNumber, MepsLanguageIndex, UndatedSymbol FROM Publication',
      )
    )[0];

    if (!pubQuery) return { issue: '', langwritten: '', pub: '' };

    const publication: PublicationFetcher = {
      issue: pubQuery.IssueTagNumber,
      langwritten: getJwLangCode(pubQuery.MepsLanguageIndex) ?? '',
      pub: pubQuery.UndatedSymbol,
    };

    return publication;
  } catch (error) {
    errorCatcher(error);
    return { issue: '', langwritten: '', pub: '' };
  }
};

export interface MepsLanguageByMediaItem {
  IssueTagNumber: number;
  KeySymbol: null | string;
  MepsLanguageIndex: number;
  Track: null | number;
}

const MEPS_LANGUAGE_TABLES = [
  'Multimedia',
  'DocumentMultimedia',
  'ExtractMultimedia',
] as const;

const getTableMepsLanguages = async (
  source: MultimediaItemsFetcher,
  db: string,
  table: (typeof MEPS_LANGUAGE_TABLES)[number],
): Promise<MepsLanguageByMediaItem[]> => {
  try {
    const thisTableExists = await tableExists(db, table);
    if (!thisTableExists) return [];
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: { name: 'getMepsLanguagesByMediaItem', source, table },
      },
    });
    return [];
  }
  const columnQueryResult = await executeQuery<{ name: string }>(
    db,
    `PRAGMA table_info(${table})`,
  );

  const columnMLIExists = columnQueryResult.some(
    (column) => column.name === 'MepsLanguageIndex',
  );
  const columnKSExists = columnQueryResult.some(
    (column) => column.name === 'KeySymbol',
  );
  if (!columnKSExists || !columnMLIExists) return [];

  return executeQuery<MepsLanguageByMediaItem>(
    db,
    `SELECT DISTINCT IssueTagNumber, KeySymbol, MepsLanguageIndex, Track from ${table} ORDER by KeySymbol, IssueTagNumber, Track`,
  );
};

export const getMepsLanguagesByMediaItem = async (
  source: MultimediaItemsFetcher,
): Promise<MepsLanguageByMediaItem[]> => {
  try {
    const { db } = source;
    if (!db) return [];
    // Read-only lookups against independent tables; results are kept in
    // table order.
    const mepsLanguagesByTable = await Promise.all(
      MEPS_LANGUAGE_TABLES.map((table) =>
        getTableMepsLanguages(source, db, table),
      ),
    );
    const mepsLanguagesByMediaItem = mepsLanguagesByTable.flat();

    const filterSjjm = (items: typeof mepsLanguagesByMediaItem) => {
      // Build a set of sjj keys (IssueTagNumber + Track)
      const sjjSet = new Set(
        items
          .filter((i) => i.KeySymbol === 'sjj')
          .map((i) => `${i.IssueTagNumber}-${i.Track}`),
      );

      return items.filter((item) => {
        if (item.KeySymbol !== 'sjjm') return true;

        const key = `${item.IssueTagNumber}-${item.Track}`;

        // If equivalent sjj exists → remove sjjm
        return !sjjSet.has(key);
      });
    };

    return filterSjjm(mepsLanguagesByMediaItem);
  } catch (error) {
    errorCatcher(error);
    return [];
  }
};

/**
 * Get BeginParagraphOrdinal and EndParagraphOrdinal from DocumentExtract for sjj items
 * This is used to fix unreliable ordinals in DocumentMultimedia for sjjm items
 * The songbook is looked up by its English symbol: UndatedSymbol is in the
 * workbook's language, e.g. 喜歌 in Japanese
 * @param db Database path
 * @param docId Document ID
 * @returns Array of ordinals sorted by SortPosition
 */
export const getSjjExtractOrdinals = async (db: string, docId: number) => {
  try {
    if (!db || !docId) return [];

    // Check if required tables exist
    if (
      !(await tableExists(db, 'DocumentExtract')) ||
      !(await tableExists(db, 'Extract')) ||
      !(await tableExists(db, 'RefPublication'))
    ) {
      return [];
    }

    const ordinals = await executeQuery<{
      BeginParagraphOrdinal: number;
      EndParagraphOrdinal: number;
      SortPosition: number;
    }>(
      db,
      `SELECT DocumentExtract.BeginParagraphOrdinal, DocumentExtract.EndParagraphOrdinal, DocumentExtract.SortPosition
       FROM DocumentExtract
       INNER JOIN Extract ON DocumentExtract.ExtractId = Extract.ExtractId
       INNER JOIN RefPublication ON Extract.RefPublicationId = RefPublication.RefPublicationId
       WHERE DocumentExtract.DocumentId = ?
       AND RefPublication.UniqueEnglishSymbol = 'sjj'
       ORDER BY DocumentExtract.SortPosition`,
      [docId],
    );

    return ordinals;
  } catch (error) {
    errorCatcher(error);
    return [];
  }
};

/**
 * The paragraph of a workbook week's Bible reading, which closes the Treasures
 * From God's Word section: the first one that refers to a study of the
 * Teaching brochure (th). The database doesn't say where its sections start,
 * and that moves by a paragraph or two from week to week.
 * @param db The workbook's database
 * @param docId The week's document
 * @returns The paragraph's ordinal, or null when the week has no such reference
 */
export const getBibleReadingOrdinal = async (
  db: string,
  docId: number,
): Promise<null | number> => {
  const [row] = await executeQuery<{ BibleReading: null | number }>(
    db,
    `SELECT MIN(DocumentExtract.BeginParagraphOrdinal) AS BibleReading
    FROM DocumentExtract
      INNER JOIN Extract ON DocumentExtract.ExtractId = Extract.ExtractId
      INNER JOIN RefPublication ON Extract.RefPublicationId = RefPublication.RefPublicationId
    WHERE DocumentExtract.DocumentId = ?
    AND RefPublication.UniqueEnglishSymbol = 'th'`,
    [docId],
  );
  return row?.BibleReading ?? null;
};

const getDbMetadata = async (db: string) => {
  const DocumentMultimediaTable = (
    await executeQuery<{ name: string }>(
      db,
      "SELECT name FROM sqlite_master WHERE type='table' AND name='DocumentMultimedia'",
    )
  ).map((item) => item.name);

  const mmTable =
    DocumentMultimediaTable.length === 0
      ? 'Multimedia'
      : DocumentMultimediaTable[0];

  const columnQueryResult = await executeQuery<{ name: string }>(
    db,
    `PRAGMA table_info(${mmTable})`,
  );

  const ParagraphColumnsExist = columnQueryResult.some(
    (column) => column.name === 'BeginParagraphOrdinal',
  );

  const QuestionTableInfo = await executeQuery<{ name: string }>(
    db,
    "PRAGMA table_info('Question')",
  );

  const targetParNrExists =
    QuestionTableInfo.some(
      (item) => item.name === 'TargetParagraphNumberLabel',
    ) &&
    !!(
      await executeQuery<TableItemCount>(db, 'SELECT COUNT(*) FROM Question')
    )[0]?.count;

  const MultimediaTableInfo = await executeQuery<{ name: string }>(
    db,
    "PRAGMA table_info('Multimedia')",
  );

  const LinkMultimediaIdExists = MultimediaTableInfo.some(
    (item) => item.name === 'LinkMultimediaId',
  );

  const suppressZoomExists = MultimediaTableInfo.some(
    (item) => item.name === 'SuppressZoom',
  );

  return {
    LinkMultimediaIdExists,
    mmTable,
    ParagraphColumnsExist,
    suppressZoomExists,
    targetParNrExists,
  };
};

/**
 * The WHERE clause (and its parameters) of buildDocumentMultimediaQuery:
 * the document, the kinds of media to keep, and the paragraph range.
 */
const buildDocumentMultimediaWhere = (
  source: MultimediaItemsFetcher,
  {
    includePrinted,
    mmTable,
    ParagraphColumnsExist,
    suppressZoomExists,
  }: {
    includePrinted: boolean | undefined;
    mmTable: string | undefined;
    ParagraphColumnsExist: boolean;
    suppressZoomExists: boolean;
  },
) => {
  const params: (number | string)[] = [];
  let where = 'WHERE ';
  if (source.docId || source.docId === 0) {
    where += 'Document.DocumentId = ?';
    params.push(source.docId);
  } else {
    where += 'Document.MepsDocumentId = ?';
    params.push(source.mepsId as number);
  }

  const videoString =
    "(Multimedia.MimeType LIKE '%video%' OR Multimedia.MimeType LIKE '%audio%')";
  const imgString = `(Multimedia.MimeType LIKE '%image%'${
    includePrinted
      ? ''
      : ' AND Multimedia.CategoryType <> 4 AND Multimedia.CategoryType <> 6'
  } AND Multimedia.CategoryType <> 9 AND Multimedia.CategoryType <> 10 AND Multimedia.CategoryType <> 25)`;

  where += ` AND (${videoString} OR ${imgString})`;

  if (
    'BeginParagraphOrdinal' in source &&
    'EndParagraphOrdinal' in source &&
    ParagraphColumnsExist
  ) {
    where += ` AND ${mmTable}.BeginParagraphOrdinal >= ? AND ${mmTable}.EndParagraphOrdinal <= ?`;
    params.push(
      source.BeginParagraphOrdinal ?? 0,
      source.EndParagraphOrdinal ?? 0,
    );
  }

  if (suppressZoomExists) {
    where += ' AND Multimedia.SuppressZoom <> 1';
  }

  return { params, where };
};

const buildDocumentMultimediaQuery = async (
  db: string,
  source: MultimediaItemsFetcher,
  includePrinted: boolean | undefined,
) => {
  const {
    LinkMultimediaIdExists,
    mmTable,
    ParagraphColumnsExist,
    suppressZoomExists,
    targetParNrExists,
  } = await getDbMetadata(db);

  let select = 'SELECT Document.*, Multimedia.*';
  if (mmTable === 'DocumentMultimedia') select += ', DocumentMultimedia.*';
  if (ParagraphColumnsExist) select += ', DocumentParagraph.*';
  if (LinkMultimediaIdExists)
    select += ', LinkedMultimedia.FilePath AS LinkedPreviewFilePath';
  if (ParagraphColumnsExist) {
    // The same MultimediaId can appear in multiple DocumentMultimedia rows
    // (e.g. one picture referenced at several points in a document), and the
    // outer query GROUP BYs on MultimediaId, arbitrarily collapsing those rows
    // into one. Aggregate the paragraph range across *all* of a media item's
    // placements so the label reflects every paragraph it's associated with,
    // not just whichever placement SQLite happened to keep.
    const aggregatedBegin = `(SELECT MIN(dmAgg.BeginParagraphOrdinal) FROM ${mmTable} dmAgg WHERE dmAgg.DocumentId = ${mmTable}.DocumentId AND dmAgg.MultimediaId = ${mmTable}.MultimediaId)`;
    const aggregatedEnd = `(SELECT MAX(dmAgg.EndParagraphOrdinal) FROM ${mmTable} dmAgg WHERE dmAgg.DocumentId = ${mmTable}.DocumentId AND dmAgg.MultimediaId = ${mmTable}.MultimediaId)`;

    // A media item can span a range of paragraphs (BeginParagraphOrdinal to
    // EndParagraphOrdinal), and not every paragraph in that range has a label
    // (e.g. headings). Find the label of the first and last *labeled*
    // paragraph in the range so multi-paragraph items can be shown as
    // "first-last" instead of just the (possibly unlabeled) first paragraph.
    const labeledParagraphInRange = (order: 'ASC' | 'DESC') =>
      `(SELECT dpr.ParagraphNumberLabel FROM DocumentParagraph dpr
          WHERE dpr.DocumentId = ${mmTable}.DocumentId
            AND dpr.ParagraphIndex >= ${aggregatedBegin}
            AND dpr.ParagraphIndex <= ${aggregatedEnd}
            AND dpr.ParagraphNumberLabel IS NOT NULL
            AND dpr.ParagraphNumberLabel <> ''
          ORDER BY dpr.ParagraphIndex ${order} LIMIT 1)`;
    const firstLabel = labeledParagraphInRange('ASC');
    const lastLabel = labeledParagraphInRange('DESC');
    const rangeLabel = `CASE
        WHEN ${firstLabel} IS NULL THEN NULL
        WHEN ${firstLabel} = ${lastLabel} THEN ${firstLabel}
        ELSE ${firstLabel} || '-' || ${lastLabel}
      END`;

    // Question.TargetParagraphNumberLabel only exists for documents with study
    // questions (e.g. Watchtower study articles); fall back to the paragraph
    // range label so a real paragraph number is always available.
    select += targetParNrExists
      ? `, COALESCE(Question.TargetParagraphNumberLabel, ${rangeLabel}) AS TargetParagraphNumberLabel`
      : `, ${rangeLabel} AS TargetParagraphNumberLabel`;
  }

  let from = ' FROM Multimedia';
  if (mmTable === 'DocumentMultimedia') {
    from +=
      ' INNER JOIN DocumentMultimedia ON DocumentMultimedia.MultimediaId = Multimedia.MultimediaId';
    from += ` LEFT JOIN DocumentParagraph ON ${mmTable}.BeginParagraphOrdinal = DocumentParagraph.ParagraphIndex
                AND DocumentParagraph.DocumentId = ${mmTable}.DocumentId`;
  }
  from += ` INNER JOIN Document ON ${mmTable}.DocumentId = Document.DocumentId`;
  if (LinkMultimediaIdExists) {
    from +=
      ' LEFT JOIN Multimedia AS LinkedMultimedia ON Multimedia.LinkMultimediaId = LinkedMultimedia.MultimediaId';
  }
  if (targetParNrExists && ParagraphColumnsExist) {
    from += ` LEFT JOIN Question ON Question.DocumentId = ${mmTable}.DocumentId AND Question.TargetParagraphOrdinal = ${mmTable}.BeginParagraphOrdinal`;
  }

  const { params, where } = buildDocumentMultimediaWhere(source, {
    includePrinted,
    mmTable,
    ParagraphColumnsExist,
    suppressZoomExists,
  });

  const groupAndSort = ParagraphColumnsExist
    ? 'GROUP BY Multimedia.MultimediaId ORDER BY DocumentMultimedia.BeginParagraphOrdinal'
    : '';

  return {
    ParagraphColumnsExist,
    params,
    query: `${select} ${from} ${where} ${groupAndSort}`,
  };
};

const fixSjjmItems = async (
  items: MultimediaItem[],
  db: string,
  docId: number | undefined,
  ParagraphColumnsExist: boolean,
) => {
  const sjjmItems = items.filter((item) => item?.KeySymbol?.includes('sjj'));
  if (sjjmItems.length === 0 || docId === undefined) return;

  const sjjOrdinals = await getSjjExtractOrdinals(db, docId);
  if (sjjOrdinals.length === 0) return;

  // Capture original ordinals to reliably identify "between" items
  const originalOrdinals = new Map<number, number>();
  items.forEach((item) => {
    originalOrdinals.set(item.MultimediaId, item.BeginParagraphOrdinal || 0);
  });

  // 1. Map sjjm items sequentially: 1st sjjm item gets 1st sjj ordinal, etc.
  sjjmItems.forEach((item, index) => {
    const ordinal = sjjOrdinals[index];
    if (ordinal) {
      if (ordinal.BeginParagraphOrdinal !== item.BeginParagraphOrdinal) {
        log(
          '⚠️ BeginParagraphOrdinal mismatch for sjjm item; updating:',
          'sqlite',
          'log',
          item.MultimediaId,
          'from',
          item.BeginParagraphOrdinal,
          'to',
          ordinal.BeginParagraphOrdinal,
        );
        item.BeginParagraphOrdinal = ordinal.BeginParagraphOrdinal;
      }
      if (ordinal.EndParagraphOrdinal !== item.EndParagraphOrdinal) {
        log(
          '⚠️ EndParagraphOrdinal mismatch for sjjm item; updating:',
          'sqlite',
          'log',
          item.MultimediaId,
          'from',
          item.EndParagraphOrdinal,
          'to',
          ordinal.EndParagraphOrdinal,
        );
        item.EndParagraphOrdinal = ordinal.EndParagraphOrdinal;
      }
      if (ordinal.SortPosition !== item.BeginPosition) {
        log(
          '⚠️ SortPosition mismatch for sjjm item; updating:',
          'sqlite',
          'log',
          item.MultimediaId,
          'from',
          item.BeginPosition,
          'to',
          ordinal.SortPosition,
        );
        item.BeginPosition = ordinal.SortPosition;
      }
    }
  });

  const wasMoved = (item: MultimediaItem) =>
    (item.BeginParagraphOrdinal || 0) !==
    originalOrdinals.get(item.MultimediaId);

  // 2. Fix items between sjjm items by incrementing ordinals. Only next to an
  // sjjm item that was moved: elsewhere the ordinals are right, and they're
  // what puts the items in the right section, and in order with the extracts.
  for (let i = 0; i < sjjmItems.length - 1; i++) {
    const current = sjjmItems[i];
    const next = sjjmItems[i + 1];
    if (!current || !next) continue;
    if (!wasMoved(current) && !wasMoved(next)) continue;

    const currentOrigP = originalOrdinals.get(current.MultimediaId) ?? 0;
    const nextOrigP = originalOrdinals.get(next.MultimediaId) ?? 0;

    const betweenItems = items.filter((item) => {
      const origP = originalOrdinals.get(item.MultimediaId) ?? 0;
      return (
        origP > currentOrigP && origP < nextOrigP && !sjjmItems.includes(item)
      );
    });

    if (betweenItems.length > 0) {
      betweenItems.sort((a, b) => {
        const aP = originalOrdinals.get(a.MultimediaId) ?? 0;
        const bP = originalOrdinals.get(b.MultimediaId) ?? 0;
        return aP - bP;
      });

      let lastP = current.BeginParagraphOrdinal || 0;
      let lastS = current.BeginPosition ?? 0;

      betweenItems.forEach((item) => {
        lastP++;
        lastS++;
        log(
          '⚠️ Incrementing ordinals for item between sjjm items:',
          'sqlite',
          'log',
          item.MultimediaId,
          'to p:',
          lastP,
          's:',
          lastS,
        );
        item.BeginParagraphOrdinal = lastP;
        item.EndParagraphOrdinal = lastP;
        item.BeginPosition = lastS;
      });
    }
  }

  // Re-sort all items by BeginParagraphOrdinal after mapping
  if (ParagraphColumnsExist) {
    items.sort(
      (a, b) => (a.BeginParagraphOrdinal || 0) - (b.BeginParagraphOrdinal || 0),
    );
  }
};

/**
 * When a Multimedia row has a LinkMultimediaId, it and the row it points to
 * are two variants of the same picture (e.g. a portrait "content" crop and a
 * widescreen "television" crop). Only one should be shown: keep the item that
 * carries the paragraph/document association and adopt the linked item's file,
 * then drop the linked item from the results.
 *
 * This does not apply to videos (CategoryType === -1): there, LinkMultimediaId
 * points to the video's cover thumbnail picture, a distinct, unrelated media
 * item that must be kept separately rather than merged into the video.
 */
export const dedupeLinkedMultimedia = (
  items: MultimediaItem[],
): MultimediaItem[] => {
  const deduped = items.map((item) => {
    if (
      item.MultimediaId !== null &&
      item.LinkMultimediaId &&
      item.CategoryType !== -1
    ) {
      const linkedItem = items.find(
        (i) => i.MultimediaId === item.LinkMultimediaId,
      );
      if (linkedItem?.FilePath) {
        item.FilePath = linkedItem.FilePath;
        item.LinkMultimediaId = null;
        linkedItem.LinkMultimediaId = linkedItem.MultimediaId;
      }
    }
    return item;
  });

  // Videos are exempt from the "truthy LinkMultimediaId means drop" rule
  // below: their LinkMultimediaId is left pointing at their (unrelated,
  // separately kept) cover picture rather than being cleared by a merge.
  return deduped.filter(
    (item) => item.CategoryType === -1 || !item.LinkMultimediaId,
  );
};

export const readDocumentMultimediaItems = async (
  source: MultimediaItemsFetcher,
  includePrinted: boolean | undefined,
) => {
  if (!source.db) return [];

  const { ParagraphColumnsExist, params, query } =
    await buildDocumentMultimediaQuery(source.db, source, includePrinted);

  const items = await executeQuery<MultimediaItem>(source.db, query, params);

  await Promise.all(
    items.map(async (item) => {
      if (!item) return;
      const videoMarkers = await getMediaVideoMarkers(
        { db: source.db },
        item.MultimediaId,
      );
      if (videoMarkers) item.VideoMarkers = videoMarkers;
    }),
  );

  // Hack: Fix unreliable BeginParagraphOrdinal and EndParagraphOrdinal for sjjm items
  // by mapping them from DocumentExtract (sjj) ordinals sequentially
  await fixSjjmItems(items, source.db, source.docId, ParagraphColumnsExist);

  return dedupeLinkedMultimedia(items);
};

/** Same as {@link readDocumentMultimediaItems}, with no items when it fails. */
export const getDocumentMultimediaItems = async (
  source: MultimediaItemsFetcher,
  includePrinted: boolean | undefined,
) => {
  try {
    return await readDocumentMultimediaItems(source, includePrinted);
  } catch (error) {
    errorCatcher(error);
    return [];
  }
};

const getExtractLanguage = (
  extract: MultimediaExtractItem,
  defaultLang: JwLangCode,
): JwLangCode => {
  if (extract.Link) {
    try {
      const matches = extract.Link.match(/\/(.*)\//);
      if (matches && matches.length > 0) {
        return (matches.pop()?.split(':')[0] ?? '') as JwLangCode;
      }
    } catch (e: unknown) {
      errorCatcher(e);
    }
  }
  return extract.Lang ?? defaultLang;
};

const getExtractSymbol = (
  uniqueEnglishSymbol: string,
  issueTagNumber?: number | string,
): string => {
  let symbol = /[^a-zA-Z0-9]/.test(uniqueEnglishSymbol)
    ? uniqueEnglishSymbol
    : uniqueEnglishSymbol.replaceAll(/\d/g, '');

  if (
    symbol === 'w' &&
    issueTagNumber &&
    Number.parseInt(issueTagNumber.toString()) >= 20_080_101 &&
    issueTagNumber.toString().endsWith('01')
  ) {
    symbol = 'wp';
  }
  return symbol;
};

/**
 * The ordinal of the first numbered paragraph ("¶1") of a document, or null
 * when the document has no numbered paragraphs (e.g. the lessons of the Enjoy
 * Life Forever book) or the database doesn't store paragraph numbers.
 */
const getFirstNumberedParagraphOrdinal = async (
  db: string,
  mepsId: number,
): Promise<null | number> => {
  const paragraphColumns = await executeQuery<{ name: string }>(
    db,
    "PRAGMA table_info('DocumentParagraph')",
  );
  if (
    !paragraphColumns.some((column) => column.name === 'ParagraphNumberLabel')
  ) {
    return null;
  }

  const [row] = await executeQuery<{ FirstNumberedParagraph: null | number }>(
    db,
    `SELECT MIN(DocumentParagraph.ParagraphIndex) AS FirstNumberedParagraph
    FROM DocumentParagraph
      INNER JOIN Document ON DocumentParagraph.DocumentId = Document.DocumentId
    WHERE Document.MepsDocumentId = ?
    AND DocumentParagraph.ParagraphNumberLabel IS NOT NULL
    AND DocumentParagraph.ParagraphNumberLabel <> ''`,
    [mepsId],
  );
  return row?.FirstNumberedParagraph ?? null;
};

// The ordinal of the first point of every lesson of the publications whose
// lessons have no numbered paragraphs, where the "¶1" of the rule below is.
// Paragraph ordinals are the same in every language. An Enjoy Life Forever
// lesson opens with its "LESSON" label (and the lesson's picture), its title
// and one paragraph of introduction; a Love People—Make Disciples lesson with
// its section, "LESSON" label, title, principle, "What Jesus Did" heading and
// video. The workbooks cite "lff lesson 46 points 1-2" from ordinal 4 and
// "lmd lesson N points 1-2" from ordinal 7, for every lmd lesson.
const UNNUMBERED_LESSON_FIRST_POINT: Partial<Record<string, number>> = {
  lff: 4,
  lmd: 7,
};

/**
 * Where a reference's media starts. A reference that starts at the top of
 * its document (at or before ¶1, or at or before the first point of an
 * unnumbered lesson) also gets the pictures placed above it, under the
 * title: e.g. the portrait of the Bible writer that opens each chapter of
 * God's Word Is Truth.
 */
const getExtractBeginParagraphOrdinal = (
  symbol: string,
  refBeginParagraphOrdinal: number,
  firstNumberedParagraphOrdinal: null | number,
): number => {
  const firstParagraphOrdinal =
    firstNumberedParagraphOrdinal ?? UNNUMBERED_LESSON_FIRST_POINT[symbol];

  return firstParagraphOrdinal !== undefined &&
    refBeginParagraphOrdinal <= firstParagraphOrdinal
    ? 1
    : refBeginParagraphOrdinal;
};

const getMultimediaRequestParams = (
  symbol: string,
  extract: MultimediaExtractItem,
  db: string,
  lang: JwLangCode,
  firstNumberedParagraphOrdinal: null | number,
) => {
  const params: MultimediaItemsFetcher = {
    db,
    lang,
    mepsId: extract.RefMepsDocumentId,
  };

  if (extract.RefBeginParagraphOrdinal) {
    params.BeginParagraphOrdinal = getExtractBeginParagraphOrdinal(
      symbol,
      extract.RefBeginParagraphOrdinal,
      firstNumberedParagraphOrdinal,
    );
  }

  if (extract.RefEndParagraphOrdinal) {
    params.EndParagraphOrdinal = extract.RefEndParagraphOrdinal;
  }

  return params;
};

const getExtractMultimedia = async (
  extract: MultimediaExtractItem,
  meetingDate: string,
  defaultLang: JwLangCode,
  settings: ReturnType<typeof useCurrentStateStore>['currentSettings'],
  isSignLanguage: boolean | undefined,
): Promise<{
  items: MultimediaItem[];
  mepsLanguagesByMediaItem: MepsLanguageByMediaItem[];
}> => {
  const extractLangOrig = getExtractLanguage(extract, defaultLang);
  const symbol = getExtractSymbol(
    extract.UniqueEnglishSymbol,
    extract.IssueTagNumber,
  );

  const empty = { items: [], mepsLanguagesByMediaItem: [] };

  if (['it', 'snnw'].includes(symbol)) return empty;

  let extractLang = extractLangOrig;
  let extractDb = await getCitedPublicationDb(
    {
      issue: extract.IssueTagNumber,
      langwritten: extractLang,
      pub: symbol,
    },
    meetingDate,
  );

  if (!extractDb && settings?.langFallback) {
    extractLang = settings.langFallback;
    extractDb = await getCitedPublicationDb(
      {
        issue: extract.IssueTagNumber,
        langwritten: extractLang,
        pub: symbol,
      },
      meetingDate,
    );
  }

  if (!extractDb) return empty;

  // The extract's own database is the authoritative source for what
  // languages its embedded media actually exist in (e.g. a video nested
  // inside this referenced document that isn't available in the
  // congregation's language may carry a different, but valid, MepsLanguageIndex
  // of its own — such as a sign language other than the congregation's).
  // Surface this alongside the items so callers can verify against it
  // instead of only the outer meeting document's database.
  const mepsLanguagesByMediaItem = await getMepsLanguagesByMediaItem({
    db: extractDb,
  });

  const firstNumberedParagraphOrdinal = extract.RefBeginParagraphOrdinal
    ? await getFirstNumberedParagraphOrdinal(
        extractDb,
        extract.RefMepsDocumentId,
      )
    : null;

  const requestParams = getMultimediaRequestParams(
    symbol,
    extract,
    extractDb,
    extractLang,
    firstNumberedParagraphOrdinal,
  );

  const extractItems = (
    await readDocumentMultimediaItems(requestParams, settings?.includePrinted)
  )
    .map((extractItem): MultimediaItem => ({
      ...extractItem,
      BeginParagraphOrdinal: extract.BeginParagraphOrdinal,
      EndParagraphOrdinal: extract.EndParagraphOrdinal,
      ExtractCaption: extract.ExtractCaption,
      // The item's own KeySymbol identifies where its file comes from (e.g. a
      // video pulled in from a separate video-compilation publication), which
      // can differ from the publication being read/discussed here. Keep that
      // distinct so callers can tell "what pub is this reading" from "what
      // pub does this specific file belong to".
      ExtractSymbol: symbol,
    }))
    .filter(
      (extractItem) =>
        isSignLanguage || // NOSONAR: false checks the next condition
        !(symbol === 'lmd' && extractItem.MimeType.includes('video')),
    );

  const extractPub: PublicationFetcher = {
    issue: extract.IssueTagNumber,
    langwritten: extractLang,
    pub: symbol,
  };
  const getExtractVideoMarkers = (mediaId: number) =>
    getMediaVideoMarkers({ db: extractDb }, mediaId);

  for (let i = 0; i < extractItems.length; i++) {
    const item = extractItems[i];
    if (!item) continue;

    const videoMarkers = await getExtractVideoMarkers(item.MultimediaId); // NOSONAR: sequential - avoid flooding the network drive
    if (videoMarkers) item.VideoMarkers = videoMarkers;

    extractItems[i] = await addFullFilePathToMultimediaItem(item, extractPub); // NOSONAR: sequential - avoid flooding the network drive
  }

  // Only the database may have been read so far (getCitedPublicationDb).
  await ensureCitedPublicationFiles(extractPub, extractItems, meetingDate);

  return { items: extractItems, mepsLanguagesByMediaItem };
};

export const getDocumentExtractItems = async (
  db: string,
  docId: number,
  meetingDate: string,
): Promise<{
  /** Whether some of the document's references couldn't be read. */
  incomplete: boolean;
  items: MultimediaItem[];
  mepsLanguagesByMediaItem: MepsLanguageByMediaItem[];
}> => {
  try {
    const currentStateStore = useCurrentStateStore();
    const settings = currentStateStore.currentSettings;
    const defaultLang = settings?.lang || 'E'; // NOSONAR: '' means not set

    const extracts = await executeQuery<MultimediaExtractItem>(
      db,
      `SELECT DocumentExtract.BeginParagraphOrdinal,DocumentExtract.EndParagraphOrdinal,DocumentExtract.DocumentId,
      Extract.RefMepsDocumentId,Extract.RefPublicationId,Extract.RefMepsDocumentId,UniqueEnglishSymbol,IssueTagNumber,
      Extract.RefBeginParagraphOrdinal,Extract.RefEndParagraphOrdinal, Extract.Link, Extract.Caption as ExtractCaption
    FROM DocumentExtract
      INNER JOIN Extract ON DocumentExtract.ExtractId = Extract.ExtractId
      INNER JOIN RefPublication ON Extract.RefPublicationId = RefPublication.RefPublicationId
      INNER JOIN Document ON DocumentExtract.DocumentId = Document.DocumentId
    WHERE DocumentExtract.DocumentId = ?
    AND NOT UniqueEnglishSymbol LIKE 'mwbr%'
    AND NOT UniqueEnglishSymbol = 'sjj'
    ${settings?.excludeTh ? "AND NOT UniqueEnglishSymbol = 'th' " : ''}
    ORDER BY DocumentExtract.BeginParagraphOrdinal`,
      [docId],
    );

    const allExtractItems: MultimediaItem[] = [];
    const allMepsLanguagesByMediaItem: MepsLanguageByMediaItem[] = [];

    const getMultimedia = (extract: MultimediaExtractItem) =>
      getExtractMultimedia(
        extract,
        meetingDate,
        defaultLang,
        settings,
        currentStateStore.currentLangObject?.isSignLanguage,
      );

    let incomplete = false;
    for (const extract of extracts) {
      try {
        const { items, mepsLanguagesByMediaItem } =
          await getMultimedia(extract); // NOSONAR: sequential - may download and unzip the same JWPUB
        allExtractItems.push(...items);
        allMepsLanguagesByMediaItem.push(...mepsLanguagesByMediaItem);
      } catch (e: unknown) {
        incomplete = true;
        errorCatcher(e, {
          contexts: {
            fn: {
              docId: extract.RefMepsDocumentId,
              issue: extract.IssueTagNumber,
              name: 'getDocumentExtractItems',
              symbol: extract.UniqueEnglishSymbol,
            },
          },
        });
      }
    }
    return {
      incomplete,
      items: allExtractItems,
      mepsLanguagesByMediaItem: allMepsLanguagesByMediaItem,
    };
  } catch (e: unknown) {
    errorCatcher(e);
    return { incomplete: true, items: [], mepsLanguagesByMediaItem: [] };
  }
};
