import type {
  Asset,
  CongRecord,
  CongregationMeeting,
  CongregationSearchResult,
  ImageSizes,
  ImageTypeSizes,
  JwLanguage,
  JwLanguageResult,
  JwVideoCategory,
  JwVideoCategoryListing,
  MediaItemsMediator,
  MediaItemsMediatorFile,
  MediaItemsMediatorItem,
  MediaLink,
  MeetingLanguage,
  MeetingSearchResponse,
  MultimediaItem,
  Publication,
  PublicationFetcher,
  PublicationFiles,
  Release,
  SearchResultItem,
  SearchResults,
} from 'src/types';

import { dependencies } from 'app/package.json';
import { buildGlyphCodePointMap } from 'app/scripts/lib/jw-icons-fallback-map.mjs';
import {
  fallbackJwIconsGlyphMap,
  keywordToJwIconMapping,
} from 'src/constants/jw-icons';
import {
  fetchCongregationSuggestions,
  fetchMeetingLocations,
  normalizeOnlineMeetingSchedule,
} from 'src/helpers/congregation-schedule';
import { setUrlVariables } from 'src/helpers/jw-media';
import {
  fetchJson,
  fetchJwLanguages,
  fetchMediaItems,
  fetchPubMediaLinks,
  fetchRaw,
  fetchYeartext,
  getLibraryFilterUrl,
  type YeartextResult,
} from 'src/utils/api';
import {
  formatDate,
  getSpecificWeekday,
  subtractFromDate,
} from 'src/utils/date';
import { getBestImageUrl } from 'src/utils/jw-images';
import {
  getBibleReadingOrdinal,
  getPublicationInfoFromDb,
  getSjjExtractOrdinals,
  readDocumentMultimediaItems,
} from 'src/utils/sqlite';
import { hasText, keepValidVideos } from 'src/utils/website-data';
import { useJwStore } from 'stores/jw';

import { type CheckContext, CheckStop, type ExternalCheck } from './check';
import { executeQuery, readZip, takeQueryErrors, withDatabase } from './jwpub';
import {
  boolean,
  httpsUrl,
  like,
  list,
  number,
  object,
  optional,
  type Shape,
  text,
  textOrEmpty,
  textOrNumber,
  wholeNumber,
} from './shape';

// What M³ gets from other companies' and the website's servers, and what it
// reads from it. The queries are the same for everybody: public publications
// in English, and congregations found by the name of a big city, of which
// nothing is kept or shown.
//
// Whenever it can, a check calls M³'s own function, so that it asks for the
// same address and tries the same parser. Requests that are written inside a
// component are repeated here: keep them the same (`readBy` says where).

const LANG = 'E';
const CITY = 'London';
/** How many congregations' meetings to look at. */
const CONGREGATIONS = 3;

const DATE_TIME = like(/^\d{4}-\d{2}-\d{2}/, '2026-01-31');
const TIME = like(/^([01]\d|2[0-3]):[0-5]\d(:\d{2})?$/, '19:00:00');
/** The website's own days: Sunday is 0. */
const DAY = wholeNumber(0, 7);

/** The share of a long list M³ can do without: it drops broken entries. */
const FEW = { tolerance: 0.1 };
const HALF = { tolerance: 0.5 };

// Meetings

export const congregationsShape = list(
  object<CongregationSearchResult>({ congregationGuid: text, name: text }, [
    'formattedName',
  ]),
  FEW,
);

export const meetingLanguagesShape = list(
  object<MeetingLanguage>({ code: text, languageGuid: text }, ['name']),
  FEW,
);

export const meetingShape = object<CongregationMeeting>(
  {
    languageGuid: text,
    midweekMeetingDay: DAY,
    midweekMeetingTime: TIME,
    name: text,
    weekendMeetingDay: DAY,
    weekendMeetingTime: TIME,
  },
  ['address', 'groupMeetings', 'id', 'isPrivateHome', 'phoneNumber'],
  {
    // Only there while a change of schedule is planned.
    futureMeetingTimesStartDate: optional(DATE_TIME),
    futureMidweekMeetingDay: optional(DAY),
    futureMidweekMeetingTime: optional(TIME),
    futureWeekendMeetingDay: optional(DAY),
    futureWeekendMeetingTime: optional(TIME),
  },
);

export const meetingSearchShape = object<MeetingSearchResponse>(
  {
    items: list(
      object<CongRecord>(
        { congregationMeetings: list(meetingShape, { min: 0, ...HALF }) },
        [
          'assemblies',
          'congregationGroupMeetings',
          'conventions',
          'distanceFromRequestLocationInMeters',
          'id',
          'latitude',
          'longitude',
          'memorials',
        ],
      ),
      HALF,
    ),
  },
  ['hasResultsOutsideViewport'],
);

// Languages, yeartext

export const languagesShape = object<JwLanguageResult>(
  {
    languages: list(
      object<JwLanguage>(
        {
          hasWebContent: boolean,
          isSignLanguage: boolean,
          langcode: text,
          name: text,
          symbol: text,
          vernacularName: text,
        },
        ['altSpellings', 'direction', 'isCounted', 'script'],
      ),
      FEW,
    ),
  },
  ['localizedCount', 'status'],
);

export const yeartextShape = object<YeartextResult>({ content: text }, [
  'exists',
  'jsonUrl',
  'url',
]);

// Publications

const mediaLinkShape = (markers: Shape) =>
  object<MediaLink>(
    {
      duration: number,
      file: object<MediaLink['file']>({ checksum: text, url: httpsUrl }, [
        'modifiedDatetime',
        'stream',
      ]),
      filesize: number,
      frameHeight: number,
      label: textOrEmpty,
      markers,
      subtitled: boolean,
      title: textOrEmpty,
      track: number,
      trackImage: object<MediaLink['trackImage']>({ url: textOrEmpty }, [
        'checksum',
        'modifiedDatetime',
      ]),
    },
    [
      'bitRate',
      'booknum',
      'docid',
      'edition',
      'editionDescr',
      'format',
      'formatDescr',
      'frameRate',
      'frameWidth',
      'hasTrack',
      'mimetype',
      'pub',
      'specialty',
      'specialtyDescr',
    ],
  );

const markersShape = object<MediaLink['markers']>(
  {
    markers: list(
      object<MediaLink['markers']['markers'][number]>(
        { duration: text, startTime: text, verseNumber: number },
        ['mepsParagraphId'],
      ),
    ),
  },
  [
    'bibleBookChapter',
    'bibleBookNumber',
    'documentId',
    'hash',
    'introduction',
    'mepsLanguageSpoken',
    'mepsLanguageWritten',
    'type',
  ],
);

export const publicationShape = (
  format: keyof PublicationFiles,
  markers: Shape = () => undefined,
) =>
  object<Publication>(
    {
      files: object<Publication['files']>({
        [LANG]: object<PublicationFiles>({
          [format]: list(mediaLinkShape(markers)),
        }),
      }),
      pubImage: object<Publication['pubImage']>({ url: textOrEmpty }, [
        'checksum',
        'modifiedDatetime',
      ]),
      pubName: text,
    },
    [
      'booknum',
      'fileformat',
      'formattedDate',
      'issue',
      'languages',
      'parentPubName',
      'pub',
      'specialty',
      'track',
    ],
  );

// Videos

const imagesShape: Shape = (value, path, findings) => {
  object<ImageTypeSizes>({}, ['lsr', 'lss', 'pnr', 'sqr', 'sqs', 'wsr', 'wss'])(
    value,
    path,
    findings,
  );
  if (typeof value !== 'object' || value === null) return;
  for (const [type, sizes] of Object.entries(value)) {
    object<ImageSizes>({}, ['lg', 'md', 'sm', 'xl', 'xs'])(
      sizes,
      `${path}.${type}`,
      findings,
    );
  }
  httpsUrl(
    getBestImageUrl(value as ImageTypeSizes, 'md'),
    `${path} (the picture M³ picks)`,
    findings,
  );
};

const videoShape = object<MediaItemsMediatorItem>(
  {
    availableLanguages: list(text),
    duration: number,
    files: list(
      object<MediaItemsMediatorFile>(
        {
          checksum: text,
          filesize: number,
          // Lists of videos don't have the height: M³ reads it in the label.
          frameHeight: optional(number),
          label: like(/^\d+p$/, '720p'),
          modifiedDatetime: DATE_TIME,
          progressiveDownloadURL: httpsUrl,
          subtitled: boolean,
          subtitles: optional(
            object<MediaItemsMediatorFile['subtitles']>({ url: httpsUrl }, [
              'checksum',
              'modifiedDatetime',
            ]),
          ),
        },
        ['bitRate', 'duration', 'frameRate', 'frameWidth', 'mimetype', 'track'],
      ),
    ),
    firstPublished: DATE_TIME,
    guid: text,
    images: imagesShape,
    languageAgnosticNaturalKey: text,
    primaryCategory: text,
    title: text,
  },
  [
    'description',
    'durationFormattedHHMM',
    'durationFormattedMinSec',
    'key',
    'name',
    'naturalKey',
    'printReferences',
    'tags',
    'type',
  ],
);

export const mediaItemShape = object<MediaItemsMediator>(
  { media: list(videoShape) },
  ['language'],
);

const CATEGORY_FIELDS = [
  'description',
  'images',
  'key',
  'media',
  'name',
  'parentCategory',
  'subcategories',
  'tags',
  'type',
];

export const videoListShape = object<JwVideoCategory>(
  {
    category: object<JwVideoCategoryListing>(
      { media: list(videoShape, FEW) },
      CATEGORY_FIELDS,
    ),
  },
  ['language', 'pagination'],
);

export const videoCategoriesShape = object<JwVideoCategory>(
  {
    category: object<JwVideoCategoryListing>(
      {
        subcategories: list(
          object<JwVideoCategoryListing>({ key: text }, CATEGORY_FIELDS),
        ),
      },
      CATEGORY_FIELDS,
    ),
  },
  ['language', 'pagination'],
);

// The library's filters, the search (see DialogPublicationMedia.vue)

interface FilterChoice {
  optionName: string;
  optionValue: number | string;
}

export const filterShape = object<{ choices: FilterChoice[] }>(
  {
    choices: list(
      object<FilterChoice>({ optionName: text, optionValue: textOrNumber }, [
        'altSpellings',
        'optionClasses',
        'optionLang',
        'optionLangDir',
      ]),
      // The first one is "All Items" or "Latest".
      { min: 2, ...FEW },
    ),
  },
  ['id', 'title'],
);

export const searchShape = object<SearchResults>(
  {
    results: list(
      object<SearchResultItem>(
        {
          context: optional(textOrEmpty),
          image: object<SearchResultItem['image']>(
            { url: optional(textOrEmpty) },
            ['type'],
          ),
          insight: object<SearchResultItem['insight']>({ rank: number }, [
            'lank',
          ]),
          links: object<SearchResultItem['links']>(
            {
              // M³ finds the publication in it.
              'jw.org': like(/^https:.*[?&]pub=\w/, 'https://…?pub=…'),
            },
            ['wol'],
          ),
          snippet: optional(textOrEmpty),
          subtype: textOrEmpty,
          title: text,
          type: text,
        },
        ['lank', 'printReference', 'score'],
      ),
      HALF,
    ),
  },
  ['filters', 'insight', 'layout', 'messages', 'pagination', 'sorts'],
);

// GitHub

export const releaseShape: Shape = (value, path, findings) => {
  const { assets, tag_name } = (value ?? {}) as Partial<Release>;
  text(tag_name, `${path}tag_name`, findings);
  list((asset, assetPath, assetFindings) => {
    const { browser_download_url, name, size } = (asset ??
      {}) as Partial<Asset>;
    text(name, `${assetPath}.name`, assetFindings);
    number(size, `${assetPath}.size`, assetFindings);
    httpsUrl(
      browser_download_url,
      `${assetPath}.browser_download_url`,
      assetFindings,
    );
  })(assets, `${path}assets`, findings);
};

// A publication's database

const multimediaShape = object<MultimediaItem>({
  BeginParagraphOrdinal: optional(number),
  CategoryType: number,
  DocumentId: number,
  FilePath: optional(textOrEmpty),
  IssueTagNumber: optional(number),
  KeySymbol: optional(textOrEmpty),
  MepsDocumentId: optional(number),
  MimeType: text,
  MultimediaId: number,
  Track: optional(number),
});

/** For a list of a database's rows, whose other columns don't matter. */
const withoutNotes =
  (shape: Shape): Shape =>
  (value, path, findings) =>
    shape(value, path, { notes: [], problems: findings.problems });

// The checks

const { base, mediator, pubMedia } = { ...useJwStore().urlVariables };
const mediatorOrigin = URL.parse(mediator)?.origin ?? '';

/** Found by one check, for the next ones. */
const found: { congregations: string[] } = { congregations: [] };

const askPublication = async (
  context: CheckContext,
  publication: Omit<PublicationFetcher, 'langwritten'>,
  markers?: Shape,
) => {
  const { data, value } = await context.askJson(() =>
    fetchPubMediaLinks({ ...publication, langwritten: LANG }, pubMedia),
  );
  const format = publication.fileformat ?? 'MP4';
  context.compare(data, publicationShape(format, markers));
  const files = (value?.files[LANG]?.[format] ?? []) as MediaLink[];
  context.expect(
    files.length > 0,
    `files.${LANG}.${format}`,
    'files M³ can download',
    'none',
  );
  return files;
};

const loadFont = async (context: CheckContext, url: string) => {
  const { exchange } = await context.load(() => fetchRaw(url));
  const signature = new TextDecoder().decode(exchange.body.subarray(0, 4));
  context.expect(
    ['wOF2', 'wOFF'].includes(signature),
    'font file',
    'a WOFF font',
    `${exchange.headers.get('content-type') ?? 'no content type'}, ${exchange.body.length} bytes`,
  );
  return globalThis.Buffer.from(exchange.body);
};

/** The week's workbook, as getMwMedia (src/helpers/jw-media.ts) finds it. */
const getWorkbook = () => {
  const monday = getSpecificWeekday(new Date(), 0);
  const issue = subtractFromDate(monday, {
    months: (monday.getMonth() + 1) % 2 === 0 ? 1 : 0,
  });
  return {
    issue: `${formatDate(issue, 'YYYYMM')}00`,
    monday: formatDate(monday, 'YYYYMMDD'),
  };
};

const readWorkbookDatabase = async (context: CheckContext, names: string[]) => {
  const db = 'publication.db';
  const { issue, monday } = getWorkbook();

  const info = await getPublicationInfoFromDb(db);
  context.expect(
    info.pub === 'mwb' && info.langwritten === LANG,
    'Publication',
    'the workbook (mwb), in English',
    `UndatedSymbol ${info.pub || 'missing'}, language ${info.langwritten || 'unknown'}`,
  );
  context.expect(
    String(info.issue) === issue,
    'Publication.IssueTagNumber',
    'the issue that was asked for',
    info.issue,
  );

  // As getMidweekDocumentId (src/helpers/jw-media.ts) does.
  const weeks = await executeQuery<{
    DocumentId: number;
    FirstDateOffset: number;
  }>(db, 'SELECT DocumentId, FirstDateOffset FROM DatedText');
  context.expect(
    weeks.some((week) => String(week.FirstDateOffset) === monday),
    'DatedText.FirstDateOffset',
    "this week's Monday",
    `${weeks.length} other dates`,
  );

  let songs = 0;
  let readings = 0;
  const items: MultimediaItem[] = [];
  for (const { DocumentId: docId } of weeks) {
    songs += (await getSjjExtractOrdinals(db, docId)).length;
    if (await getBibleReadingOrdinal(db, docId)) readings++;
    items.push(...(await readDocumentMultimediaItems({ db, docId }, true)));
  }
  context.expect(songs > 0, 'Extract', 'references to songs (sjj)', 'none');
  context.expect(
    readings > 0,
    'Extract',
    'references to the Teaching brochure (th)',
    'none',
  );
  context.compare(items, withoutNotes(list(multimediaShape)), 'Multimedia');
  const pictures = items.filter((item) => item.FilePath);
  context.expect(
    pictures.some((item) => names.includes(item.FilePath)),
    'Multimedia.FilePath',
    'names of pictures in the JWPUB',
    pictures.length ? 'names of no file in it' : 'no names',
  );
};

const checkWorkbookFile = async (context: CheckContext) => {
  const [link] = await askPublication(context, {
    fileformat: 'JWPUB',
    issue: getWorkbook().issue,
    pub: 'mwb',
  });
  if (!link?.file.url) return;

  const { exchange } = await context.load(() => fetchRaw(link.file.url));
  context.expect(
    exchange.body.length === link.filesize,
    `files.${LANG}.JWPUB[].filesize`,
    "the file's size",
    'another size',
  );
  // Without these, M³ downloads the whole file (see remote-jwpub.ts).
  if (!exchange.headers.get('etag')?.includes(link.file.checksum)) {
    context.note("The JWPUB's ETag isn't the checksum the API gives");
  }
  if (exchange.headers.get('accept-ranges') !== 'bytes') {
    context.note("The JWPUB's server doesn't offer parts of a file");
  }

  const jwpub = await readZip(
    globalThis.Buffer.from(exchange.body),
    (name) => name === 'contents',
  ).catch(() => null);
  const contents = jwpub?.contents.get('contents');
  context.expect(
    !!contents,
    'JWPUB',
    'a zip with a "contents" file',
    jwpub ? `a zip with ${jwpub.names.length} other files` : 'not a zip',
  );
  if (!contents) return;

  const inner = await readZip(contents, (name) => name.endsWith('.db')).catch(
    () => null,
  );
  const database = [...(inner?.contents.values() ?? [])][0];
  context.expect(
    !!database,
    'JWPUB contents',
    'a zip with a .db file',
    inner ? `a zip with ${inner.names.length} other files` : 'not a zip',
  );
  if (!database || !inner) return;

  takeQueryErrors();
  try {
    await withDatabase(database, () =>
      readWorkbookDatabase(context, inner.names),
    );
  } catch (error) {
    if (!takeQueryErrors().length) throw error;
    // Reported below, once more.
    await withDatabase(database, () =>
      readWorkbookDatabase(context, inner.names).catch(() => undefined),
    );
  }
  for (const error of takeQueryErrors()) {
    context.expect(false, 'JWPUB database', "tables M³'s queries fit", error);
  }
};

const websiteChecks: ExternalCheck[] = [
  {
    endpoint: `https://www.${base}/en (div#pageConfig)`,
    id: 'website-addresses',
    readBy: ['src/helpers/jw-media.ts (setUrlVariables)', 'src/stores/jw.ts'],
    run: async (context) => {
      const jwStore = useJwStore();
      const defaults = { base, mediator, pubMedia };
      // With its addresses known, it asks nothing.
      jwStore.urlVariables = { base: '', mediator: '', pubMedia: '' };
      try {
        await context.load(() => setUrlVariables(base));
        const now = { ...jwStore.urlVariables };
        context.compare(now.mediator, httpsUrl, 'data-mediator_url');
        context.compare(now.pubMedia, httpsUrl, 'data-pubmedia_url');
        if (now.mediator && now.mediator !== mediator) {
          context.note(
            `The mediator's address is now ${now.mediator}: update the default in src/stores/jw.ts`,
          );
        }
        if (now.pubMedia && now.pubMedia !== pubMedia) {
          context.note(
            `The publication API's address is now ${now.pubMedia}: update the default in src/stores/jw.ts`,
          );
        }
      } finally {
        jwStore.urlVariables = defaults;
      }
    },
    title: "Website's API addresses",
  },
  {
    endpoint: `https://www.${base}/en/languages/`,
    id: 'languages',
    readBy: ['src/utils/api.ts (fetchJwLanguages)', 'src/utils/jw.ts'],
    run: async (context) => {
      const { data, value } = await context.askJson(() =>
        fetchJwLanguages(base),
      );
      context.compare(data, languagesShape);
      context.expect(
        !!value?.some((language) => language.langcode === LANG),
        'languages[].langcode',
        `a language with the code ${LANG}`,
        'none',
      );
      if (value?.length) {
        useJwStore().jwLanguages = { list: value, updated: new Date() };
      }
    },
    title: 'Languages',
  },
  {
    endpoint: `https://wol.${base}/wol/finder?docid=110{year}800&format=json&snip=yes`,
    id: 'yeartext',
    readBy: ['src/utils/api.ts (fetchYeartext)'],
    run: async (context) => {
      const { data, value } = await context.askJson(() =>
        fetchYeartext(LANG, base),
      );
      context.compare(data, yeartextShape);
      context.expect(
        !!value.yeartext && hasText(value.yeartext),
        'content',
        "this year's text",
        value.yeartext ? 'HTML without text' : 'no yeartext',
      );
    },
    title: 'Yeartext',
  },
  {
    endpoint: `https://wol.${base}/en/wol/h/r1/lp-e (stylesheets)`,
    id: 'icon-font',
    readBy: [
      'src/stores/jw.ts (updateJwIconsUrl)',
      'src/shared/vanilla.ts (findIconUrlInCss)',
      'src/constants/jw-icons.ts',
    ],
    run: async (context) => {
      const jwStore = useJwStore();
      jwStore.jwIconsUrl = '';
      const { exchanges } = await context.watch(() =>
        jwStore.updateJwIconsUrl(),
      );
      if (!jwStore.jwIconsUrl) {
        context.stopIfUnanswered(exchanges);
        throw new CheckStop(
          'changed',
          "No stylesheet has a @font-face for jw-icons that M³'s code finds",
        );
      }
      const glyphs = buildGlyphCodePointMap(
        await loadFont(context, jwStore.jwIconsUrl),
      ) as Record<string, number>;
      const names = new Set([
        ...Object.keys(fallbackJwIconsGlyphMap),
        ...Object.values(keywordToJwIconMapping),
      ]);
      const missing = [...names].filter((name) => name && !glyphs[name]);
      context.expect(
        !missing.length,
        'font glyphs',
        'the icons M³ shows',
        `none named ${missing.join(', ')}`,
      );
    },
    title: 'JW icons font',
  },
  {
    endpoint: `https://wol.${base}/en/wol/h/r1/lp-e (stylesheets)`,
    id: 'yeartext-fonts',
    readBy: [
      'src/stores/jw.ts (updateYeartextFontUrls)',
      'src/shared/vanilla.ts (getYeartextFontUrlsFromCss)',
    ],
    run: async (context) => {
      const jwStore = useJwStore();
      jwStore.yeartextFontUrls = {};
      const { exchanges } = await context.watch(() =>
        jwStore.updateYeartextFontUrls(),
      );
      const urls = jwStore.yeartextFontUrls;
      if (!Object.keys(urls).length) {
        context.stopIfUnanswered(exchanges);
        throw new CheckStop(
          'changed',
          "No stylesheet has a @font-face for a yeartext font that M³'s code finds",
        );
      }
      const missing = YEARTEXT_FONTS.filter((font) => !urls[font]);
      context.expect(
        !missing.length,
        '@font-face',
        "the yeartext's fonts",
        `none for ${missing.join(', ')}`,
      );
      const url = urls['Wt-ClearText-Bold'];
      if (url) await loadFont(context, url);
    },
    title: 'Yeartext fonts',
  },
];

/** Those M³ gets from the website only (see wtFontCssNames). */
const YEARTEXT_FONTS = [
  'Wt-BaeumMyungjo',
  'Wt-ClearText-Bold',
  'WTClearTextGeorgian',
  'WTClearTextJapanese',
  'WTMannaSansKaren',
  'WTMannaSansMongolian',
  'WTMannaSansMyanmar',
  'WTMannaSansTibetan',
  'WTSetthaSpecial',
  'WTTextNew',
  'WTXBZSpecial',
] as const;

const meetingChecks: ExternalCheck[] = [
  {
    endpoint: `https://hub.${base}/meetings/api/languages`,
    id: 'meeting-languages',
    readBy: ['src/helpers/congregation-schedule.ts (getMeetingLanguages)'],
    run: async (context) => {
      const { data } = await context.askJson(() =>
        fetchJson<MeetingLanguage[]>(
          `https://hub.${base}/meetings/api/languages`,
        ),
      );
      context.compare(data, meetingLanguagesShape, 'languages');
      const known = new Set<string>(
        useJwStore().jwLanguages.list.map((language) => language.langcode),
      );
      if (!known.size || !Array.isArray(data)) return;
      const matching = (data as MeetingLanguage[]).filter((language) =>
        known.has(language?.code),
      );
      context.expect(
        matching.length > data.length / 2,
        'languages[].code',
        "the codes of the website's languages",
        `${matching.length} of ${data.length} are`,
      );
    },
    title: "Meetings' languages",
  },
  {
    endpoint: `https://hub.${base}/meetings/api/congregations?congregationName={name}`,
    id: 'congregations',
    readBy: [
      'src/helpers/congregation-schedule.ts (fetchCongregationSuggestions)',
    ],
    run: async (context) => {
      const { data, value } = await context.askJson(() =>
        fetchCongregationSuggestions(CITY),
      );
      context.compare(data, congregationsShape, 'congregations');
      found.congregations = Array.isArray(value)
        ? value
            .map((congregation) => congregation?.congregationGuid)
            .filter(Boolean)
            .slice(0, CONGREGATIONS)
        : [];
    },
    title: 'Congregation search',
  },
  {
    endpoint: `https://hub.${base}/meetings/api/meeting-search?first=20&meetingLocationEventGuid={id}`,
    id: 'meeting-schedules',
    readBy: [
      'src/helpers/congregation-schedule.ts (fetchMeetingLocations, normalizeOnlineMeetingSchedule)',
    ],
    run: async (context) => {
      if (!found.congregations.length) {
        throw new CheckStop('skipped', 'No congregation to look up');
      }
      const answers: Partial<MeetingSearchResponse>[] = [];
      for (const id of found.congregations) {
        const { data } = await context.askJson(() => fetchMeetingLocations(id));
        answers.push((data ?? {}) as Partial<MeetingSearchResponse>);
      }
      // Together: one congregation can have something missing.
      const items = answers.flatMap((answer) => answer.items ?? []);
      context.compare({ ...answers[0], items }, meetingSearchShape);

      const usable = items
        .flatMap((item) => item?.congregationMeetings ?? [])
        .filter((meeting) => normalizeOnlineMeetingSchedule(meeting).current);
      context.expect(
        usable.length > 0,
        'items[].congregationMeetings[]',
        "days and times M³'s code can use",
        'none',
      );
    },
    title: 'Meeting schedules',
  },
];

const publicationChecks: ExternalCheck[] = [
  {
    endpoint: `${pubMedia}?pub=sjjm&fileformat=MP4,M4V`,
    id: 'publication-video',
    readBy: ['src/utils/api.ts (fetchPubMediaLinks)', 'src/stores/jw.ts'],
    run: async (context) => {
      await askPublication(context, {
        fileformat: 'MP4',
        pub: 'sjjm',
        track: 1,
      });
    },
    title: 'Publications: a song video',
  },
  {
    endpoint: `${pubMedia}?pub=nwt&booknum={book}&fileformat=MP3`,
    id: 'publication-bible',
    readBy: [
      'src/utils/api.ts (fetchPubMediaLinks)',
      'src/components/dialog/DialogBible.vue',
    ],
    run: async (context) => {
      await askPublication(
        context,
        { booknum: 65, fileformat: 'MP3', pub: 'nwt' },
        markersShape,
      );
    },
    title: 'Publications: Bible audio with verses',
  },
  {
    endpoint: `${pubMedia}?pub=mwb&issue={issue}&fileformat=JWPUB`,
    id: 'publication-jwpub',
    readBy: [
      'src/utils/sqlite.ts',
      'src/helpers/jw-media.ts (getMwMedia)',
      'src-electron/main/remote-jwpub.ts',
    ],
    run: checkWorkbookFile,
    title: "Publications: this week's workbook, and its database",
  },
  {
    endpoint: `${pubMedia}?pub=jwlb&fileformat=ZIP`,
    id: 'publication-jw-library',
    readBy: ['src/helpers/jw-media.ts (getJwMepsInfo)'],
    run: async (context) => {
      await askPublication(context, { fileformat: 'ZIP', pub: 'jwlb' });
    },
    title: "Publications: JW Library's address (languages of publications)",
  },
];

const getCategory = (category: string, params: Record<string, string>) =>
  fetchJson<JwVideoCategory>(
    `${mediator}/v1/categories/${LANG}/${category}`,
    new URLSearchParams({ clientType: 'www', ...params }),
  );

const videoChecks: ExternalCheck[] = [
  {
    endpoint: `${mediator}/v1/media-items/${LANG}/{id}`,
    id: 'media-item',
    readBy: [
      'src/utils/api.ts (fetchMediaItems, fetchMediaItem)',
      'src/helpers/jw-media.ts (getJwMediaInfo)',
      'src/helpers/media-versions.ts',
    ],
    run: async (context) => {
      const { data } = await context.askJson(() =>
        fetchMediaItems(
          { fileformat: 'MP4', langwritten: LANG, pub: 'sjjm', track: 1 },
          mediator,
        ),
      );
      context.compare(data, mediaItemShape);
    },
    title: "A video's details",
  },
  {
    endpoint: `${mediator}/v1/categories/${LANG}/VideoOnDemand?detailed=1&mediaLimit=0`,
    id: 'video-categories',
    readBy: ['src/components/dialog/DialogRemoteVideo.vue (getJwVideos)'],
    run: async (context) => {
      const { data } = await context.askJson(() =>
        getCategory('VideoOnDemand', { detailed: '1', mediaLimit: '0' }),
      );
      context.compare(data, videoCategoriesShape);
    },
    title: 'Video categories',
  },
  {
    endpoint: `${mediator}/v1/categories/${LANG}/LatestVideos?detailed=0`,
    id: 'video-list',
    readBy: [
      'src/components/dialog/DialogRemoteVideo.vue (getJwVideos)',
      'src/utils/website-data.ts (keepValidVideos)',
    ],
    run: async (context) => {
      const { data, value } = await context.askJson(() =>
        getCategory('LatestVideos', { detailed: '0' }),
      );
      context.compare(data, videoListShape);
      context.expect(
        keepValidVideos(value?.category?.media).length > 0,
        'category.media',
        'videos M³ can list',
        'none',
      );
    },
    title: 'Latest videos',
  },
];

const FILTERS = [
  { category: 'brochures', filter: 'PseudoSearchViewsFilter' },
  { category: 'books', filter: 'PseudoSearchViewsFilter' },
  { category: 'tracts', filter: 'PseudoSearchViewsFilter' },
  { category: 'programs', filter: 'PseudoSearchViewsFilter' },
  { category: 'magazines', filter: 'IssueYearViewsFilter', pub: 'w' },
  {
    category: 'jw-meeting-workbook',
    filter: 'IssueYearViewsFilter',
    pub: 'mwb',
  },
] as const;

const libraryChecks: ExternalCheck[] = [
  {
    endpoint: `https://www.${base}/en/library/{category}/json/filters/{filter}/`,
    id: 'library-filters',
    readBy: [
      'src/utils/api.ts (getLibraryFilterUrl)',
      'src/components/dialog/DialogPublicationMedia.vue',
      'src/components/form-inputs/PubSymbolsInput.vue',
    ],
    run: async (context) => {
      for (const { category, filter, ...rest } of FILTERS) {
        const params: Record<string, string> =
          filter === 'IssueYearViewsFilter'
            ? { yearFilter: '' }
            : { sortBy: '1' };
        const { data } = await context.askJson(() =>
          fetchJson(
            getLibraryFilterUrl(base, category, filter),
            new URLSearchParams({
              contentLanguageFilter: 'en',
              pubFilter: 'pub' in rest ? rest.pub : '',
              ...params,
            }),
          ),
        );
        context.compare(data, filterShape, category);
      }
    },
    title: 'Library lists (brochures, books, magazines…)',
  },
  {
    endpoint: `${mediatorOrigin}/tokens/jworg.jwt, ${mediatorOrigin}/apis/search/results/${LANG}/publications?q={text}`,
    id: 'search',
    readBy: [
      'src/components/dialog/DialogPublicationMedia.vue (performSearch)',
    ],
    run: async (context) => {
      const { exchange } = await context.load(() =>
        fetchRaw(`${mediatorOrigin}/tokens/jworg.jwt`, {
          headers: { Accept: 'text/plain' },
        }),
      );
      const token = new TextDecoder().decode(exchange.body).trim();
      const isToken = /^[\w-]+\.[\w-]+\.[\w-]+$/.test(token);
      context.expect(isToken, 'token', 'a JWT', `${token.length} characters`);
      if (!isToken) return;

      const { data } = await context.askJson(() =>
        fetchRaw(
          `${mediatorOrigin}/apis/search/results/${LANG}/publications?q=love`,
          {
            headers: {
              Accept: 'application/json',
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          },
        ),
      );
      context.compare(data, searchShape);
    },
    title: 'Publication search',
  },
];

const checkFiles = async (context: CheckContext, urls: string[]) => {
  for (const url of urls) {
    const { exchanges } = await context.watch(() =>
      fetchRaw(url, { method: 'HEAD' }).catch(() => null),
    );
    const [answer] = exchanges;
    if (answer?.kind === 'gone') {
      context.expect(false, answer.url, 'a file', answer.detail);
    } else {
      context.stopIfUnanswered(exchanges);
    }
  }
};

const FFMPEG_TARGETS = ['linux', 'macos', 'win'];

const otherChecks: ExternalCheck[] = [
  {
    endpoint: 'https://cdn.jsdelivr.net (fonts, PDF worker)',
    id: 'cdn-files',
    readBy: ['src/stores/jw.ts (fontUrls)', 'src/utils/converters.ts'],
    run: async (context) => {
      const pdfParse = dependencies['pdf-parse'].replace(/^[\^~]/, '');
      await checkFiles(context, [
        ...Object.values(useJwStore().fontUrls).filter(
          (url) => URL.parse(url)?.host === 'cdn.jsdelivr.net',
        ),
        `https://cdn.jsdelivr.net/npm/pdf-parse@${pdfParse}/dist/pdf-parse/web/pdf.worker.mjs`,
      ]);
    },
    title: 'Fonts and PDF worker on jsDelivr',
  },
  {
    endpoint:
      'https://api.github.com/repos/ffbinaries/ffbinaries-prebuilt/releases/latest',
    id: 'ffmpeg-release',
    readBy: ['src/helpers/fs.ts (fetchLatestRelease, getValidVersion)'],
    run: async (context) => {
      const { data } = await context.askJson(() =>
        fetchJson<Release>(
          'https://api.github.com/repos/ffbinaries/ffbinaries-prebuilt/releases/latest',
        ),
      );
      context.compare(data, releaseShape);
      const names = ((data as null | Partial<Release>)?.assets ?? []).map(
        (asset) => asset.name ?? '',
      );
      for (const target of FFMPEG_TARGETS) {
        context.expect(
          names.some(
            (name) => name.includes(`${target}-64`) && name.includes('ffmpeg'),
          ),
          'assets[].name',
          `a file named ffmpeg…${target}-64…`,
          `${names.length} other names`,
        );
      }
    },
    title: 'FFmpeg release (GitHub)',
  },
  {
    endpoint: 'https://cloudflare.com/cdn-cgi/trace, https://www.apple.com/',
    id: 'clock',
    readBy: ['src-electron/main/clock.ts'],
    run: async (context) => {
      const sources = [
        { method: 'GET', url: 'https://cloudflare.com/cdn-cgi/trace' },
        { method: 'HEAD', url: 'https://www.apple.com/' },
      ];
      for (const { method, url } of sources) {
        const { exchange } = await context.load(() =>
          fetchRaw(url, { method, redirect: 'error' }),
        );
        const date = Date.parse(exchange.headers.get('date') ?? '');
        context.expect(
          !Number.isNaN(date),
          `${exchange.url} (Date header)`,
          'a date',
          'none',
        );
      }
    },
    title: 'Correct time',
  },
  {
    endpoint: 'http://ip-api.com/json/',
    id: 'country',
    readBy: ['src-electron/main/downloads.ts (isDownloadErrorExpected)'],
    run: async (context) => {
      const { data } = await context.askJson(() =>
        fetchRaw('http://ip-api.com/json/'),
      );
      // Its other fields are about the computer that asks.
      context.compare(
        data,
        withoutNotes(
          object<{ countryCode: string }>({
            countryCode: like(/^[A-Z]{2}$/, 'FR'),
          }),
        ),
      );
    },
    title: 'Country of the connection',
  },
];

// In this order: some use what an earlier one found.
export const checks: ExternalCheck[] = [
  ...websiteChecks,
  ...meetingChecks,
  ...publicationChecks,
  ...videoChecks,
  ...libraryChecks,
  ...otherChecks,
];
