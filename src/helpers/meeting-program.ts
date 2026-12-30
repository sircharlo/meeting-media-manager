import type {
  BuiltInMeetingPart,
  DateInfo,
  JwLangCode,
  MediaItem,
  MediaSectionIdentifier,
  MeetingPart,
  MeetingProgram,
  MeetingProgramPart,
  TimerPartCounts,
} from 'src/types';

import { SIGN_LANGUAGE_WRITTEN_LANGUAGES } from 'src/constants/sign-languages';
import { isCoWeek } from 'src/helpers/date';
import { MAX_AYFM_PARTS, MAX_LAC_PARTS } from 'src/helpers/meeting-parts';

// The JWPUB's database has neither the parts' titles and lengths nor the
// study article's color, and its text can't be read. The EPUB of the same
// issue has all of them in its pages: each document is a page named after its
// MepsDocumentId, whose paragraphs (data-pid) are numbered like the database's
// BeginParagraphOrdinal, and whose class names tell the sections and colors
// whatever the language.

/** The EPUB's style sheet, which gives the colors the pages name. */
export const EPUB_STYLES = 'OEBPS/css/epubs.css';

/** The EPUB's page for a document. */
export const getEpubPage = (mepsDocumentId: number) =>
  `OEBPS/${mepsDocumentId}.xhtml`;

type ProgramSection = 'ayfm' | 'lac' | 'tgw';

const SECTION_BY_COLOR: Record<string, ProgramSection> = {
  gold: 'ayfm',
  maroon: 'lac',
  teal: 'tgw',
};

const TREASURES_PARTS: BuiltInMeetingPart[] = [
  'treasures',
  'gems',
  'bible-reading',
];

/** The Congregation Bible Study's length, which tells it from other parts. */
const CBS_MINUTES = 30;

const SECTION_COLOR = /\bdu-color--(teal|gold|maroon)-\d/;
const PART_NUMBER = /^\p{Nd}+\P{L}/u;
// "(10 min.)", "（10分）" or "(١٠ دق)", at the start of a part's text.
const DURATION =
  /^[(（][^\p{Nd}()（）]{0,20}(\p{Nd}{1,3})[^\p{Nd}()（）]{0,30}[)）]/u;
const DIRECTION_MARKS = /[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g;
const DIGIT = /^\p{Nd}$/u;

/** The value of a digit of any script: how far it is from its script's 0. */
const getDigitValue = (digit: string) => {
  const code = digit.codePointAt(0) ?? 0;
  let value = 0;
  while (value < 9 && DIGIT.test(String.fromCodePoint(code - value - 1))) {
    value++;
  }
  return value;
};

/** The minutes a part's text starts with, in any script. */
export const parsePartMinutes = (text: string): null | number => {
  const digits = DURATION.exec(
    text.replaceAll(DIRECTION_MARKS, '').trim(),
  )?.[1];
  if (!digits) return null;
  return [...digits].reduce(
    (total, digit) => total * 10 + getDigitValue(digit),
    0,
  );
};

const parsePage = (html: string) => {
  const page = new DOMParser().parseFromString(html, 'text/html');
  // The text of the scriptures and publications cited, and pronunciations.
  page.querySelectorAll('.groupExt, rt, rp').forEach((el) => el.remove());
  return page;
};

const getText = (element: Element) =>
  (element.textContent ?? '').replaceAll(/\s+/g, ' ').trim();

const getParagraph = (element: HTMLElement) => Number(element.dataset.pid);

interface PagePart {
  begin: number;
  end: number;
  minutes: null | number;
  section: ProgramSection;
  title: string;
}

const readPageParts = (html: string): PagePart[] => {
  const parts: PagePart[] = [];
  let current: null | PagePart = null;
  for (const element of parsePage(html).querySelectorAll<HTMLElement>(
    'h2[data-pid], h3[data-pid], p[data-pid]',
  )) {
    const paragraph = getParagraph(element);
    if (element.tagName.toLowerCase() === 'p') {
      if (!current) continue;
      current.end = Math.max(current.end, paragraph);
      current.minutes ??= parsePartMinutes(getText(element));
      continue;
    }

    // A heading: another part, a section, or the end of the program.
    current = null;
    const color = SECTION_COLOR.exec(element.className)?.[1];
    const section = color ? SECTION_BY_COLOR[color] : undefined;
    const title = getText(element).replaceAll(DIRECTION_MARKS, '');
    if (!section || !PART_NUMBER.test(title)) continue;
    current = {
      begin: paragraph,
      end: paragraph,
      minutes: null,
      section,
      title,
    };
    parts.push(current);
  }
  return parts;
};

const getPartIds = (parts: PagePart[]): BuiltInMeetingPart[] | null => {
  const inSection = (section: ProgramSection) =>
    parts.filter((part) => part.section === section);
  const treasures = inSection('tgw').length;
  const ayfm = inSection('ayfm').length;
  const living = inSection('lac');
  const lac = living.length - 1;

  if (treasures !== TREASURES_PARTS.length) return null;
  if (ayfm < 1 || ayfm > MAX_AYFM_PARTS) return null;
  if (lac < 1 || lac > MAX_LAC_PARTS) return null;
  if (living.at(-1)?.minutes !== CBS_MINUTES) return null;
  // No part is longer than the study: another length was misread.
  if (parts.some(({ minutes }) => !minutes || minutes > CBS_MINUTES)) {
    return null;
  }

  return [
    ...TREASURES_PARTS,
    ...Array.from(
      { length: ayfm },
      (_, i) => `ayfm-${i + 1}` as BuiltInMeetingPart,
    ),
    ...Array.from(
      { length: lac },
      (_, i) => `lac-${i + 1}` as BuiltInMeetingPart,
    ),
    'cbs',
  ];
};

/**
 * Reads the numbered parts of a workbook week.
 * @param html The week's page of the workbook's EPUB.
 * @returns The parts, or what was found instead when they don't make a
 * midweek meeting M³ knows: then its usual parts are the safer choice.
 */
export const parseMidweekParts = (
  html: string,
): { found: string } | { parts: MeetingProgramPart[] } => {
  const pageParts = readPageParts(html);
  const ids = getPartIds(pageParts);
  if (!ids) {
    const found = pageParts
      .map(({ minutes, section, title }) => `${section} "${title}" ${minutes}`)
      .join('; ');
    return { found: found || `no parts in ${html.length} characters` }; // NOSONAR: '' means none
  }
  return {
    parts: pageParts.flatMap(({ begin, end, minutes, title }, index) => {
      const part = ids[index];
      return part && minutes ? [{ begin, end, minutes, part, title }] : [];
    }),
  };
};

const COLOR_CLASS = /\bdu-bgColor--([A-Za-z]+-\d+)\b/;
const BACKGROUND = /^[^}]*background-color:\s*(#[\da-f]{6})\b/i;

/**
 * Reads the color of a study article: its page names the color of the banner
 * at the top, and the style sheet gives it.
 * @param html The article's page of the Watchtower's EPUB.
 * @param styles The EPUB's style sheet.
 * @returns The color as '#rrggbb', or what was found instead.
 */
export const parseArticleColor = (
  html: string,
  styles: string,
): { color: string } | { found: string } => {
  const classes = [
    ...parsePage(html).querySelectorAll('header [class*="du-bgColor--"]'),
  ].map((element) => element.className);
  const name = classes
    .map((className) => COLOR_CLASS.exec(className)?.[1])
    .find((match) => !!match);
  if (!name) return { found: `banner classes: ${classes.join(' | ')}` };

  const rule = `.du-bgColor--${name}{`;
  const start = styles.indexOf(rule);
  const color =
    start === -1
      ? undefined
      : BACKGROUND.exec(
          styles.slice(start + rule.length, start + rule.length + 200),
        )?.[1];
  if (!color) return { found: `no color for ${name}` };
  return { color: color.toLowerCase() };
};

/**
 * The language a language's publications are written in: itself, unless it's
 * a sign language.
 */
export const getWrittenLanguage = (lang: JwLangCode): JwLangCode =>
  SIGN_LANGUAGE_WRITTEN_LANGUAGES[lang] ?? lang;

/**
 * The languages to look for a publication's EPUB in, best first. The parts'
 * lengths and the colors are the same in all of them, so English does as a
 * last resort, without its titles.
 * @param langs The profile's languages, best first.
 */
export const getProgramLanguages = (
  langs: ('' | JwLangCode | null | undefined)[],
): { lang: JwLangCode; useTitles: boolean }[] => {
  const written = new Set(
    langs.filter((lang) => !!lang).map((lang) => getWrittenLanguage(lang)),
  );
  const languages = [...written].map((lang) => ({ lang, useTitles: true }));
  return written.has('E')
    ? languages
    : [...languages, { lang: 'E', useTitles: false }];
};

/** The number of parts the workbook gives each section, if it was read. */
export const getProgramPartCounts = (
  program: MeetingProgram | undefined,
): TimerPartCounts | undefined => {
  if (!program?.parts) return undefined;
  const count = (prefix: 'ayfm' | 'lac') =>
    program.parts?.filter(({ part }) => part.startsWith(`${prefix}-`)).length ??
    0;
  return { ayfm: count('ayfm'), lac: count('lac') };
};

/**
 * A day's number of Apply Yourself and Living as Christians parts, when known:
 * the user's choice, else the workbook's.
 */
export const getDayPartCounts = (
  day: null | Pick<DateInfo, 'program' | 'timerPartCounts'> | undefined,
): TimerPartCounts | undefined =>
  day?.timerPartCounts ?? getProgramPartCounts(day?.program);

/**
 * What the workbook says of a part. Nothing for the parts of a section that
 * the user gave another number of parts: they aren't the workbook's anymore.
 */
export const getProgramPart = (
  day: null | Pick<DateInfo, 'program' | 'timerPartCounts'> | undefined,
  part: MeetingPart,
): MeetingProgramPart | undefined => {
  const programPart = day?.program?.parts?.find((p) => p.part === part);
  const prefix = (['ayfm', 'lac'] as const).find((p) =>
    part.startsWith(`${p}-`),
  );
  if (!prefix || !programPart) return programPart;
  const counts = getProgramPartCounts(day?.program);
  return getDayPartCounts(day)?.[prefix] === counts?.[prefix]
    ? programPart
    : undefined;
};

/**
 * The part of the midweek meeting a media item goes with, by the paragraph of
 * the workbook it comes from, or that the user added it to. None for the songs
 * between the parts, or for other media the user added.
 */
export const getMediaProgramPart = (
  day: DateInfo | null | undefined,
  item: MediaItem,
): MeetingProgramPart | undefined => {
  const paragraph =
    item.partParagraph ??
    (item.source === 'dynamic' ? item.sortOrderOriginal : undefined);
  if (typeof paragraph !== 'number') return undefined;
  const programPart = day?.program?.parts?.find(
    ({ begin, end }) => paragraph >= begin && paragraph <= end,
  );
  if (!programPart) return undefined;
  // The study makes way for the circuit overseer's talk.
  if (programPart.part === 'cbs' && isCoWeek(day?.date)) return undefined;
  return programPart;
};

/** The media section of a numbered part. */
export const getPartSection = (
  part: BuiltInMeetingPart,
): MediaSectionIdentifier => {
  if (part.startsWith('ayfm-')) return 'ayfm';
  return part === 'cbs' || part.startsWith('lac-') ? 'lac' : 'tgw';
};

/**
 * Where an item of the media list is among the neighbors of its part of the
 * midweek meeting, or of its paragraphs of the Watchtower Study.
 */
export interface MediaPartPlace {
  first: boolean;
  last: boolean;
  /** Media of the study article that goes with no paragraph, such as a box's. */
  other?: boolean;
  /** The paragraphs of the study article: 6, "11-12", "5, 8, 12". */
  paragraphs?: string;
  part?: MeetingProgramPart;
}

/** What a band of neighbors has in common, and the key that tells it. */
type MediaBand = Pick<MediaPartPlace, 'other' | 'paragraphs' | 'part'> & {
  key: string;
};

const isHiddenFromList = (item: MediaItem) =>
  !!item.hidden ||
  (!!item.children && item.children.every((child) => child.hidden));

/**
 * What the user put between two items of a part is shown with the part: their
 * own media, but not a song or a divider.
 */
const canBeInsidePart = (item: MediaItem) =>
  item.type !== 'divider' &&
  item.tag?.type !== 'song' &&
  item.source !== 'dynamic';

const getPartBand = (
  day: DateInfo | null | undefined,
  item: MediaItem,
  sectionId?: MediaSectionIdentifier,
): MediaBand | undefined => {
  const part = getMediaProgramPart(day, item);
  if (!part?.title) return undefined;
  // The user's own media, moved to another section, left its part.
  const hasLeft =
    item.partParagraph !== undefined &&
    !!sectionId &&
    getPartSection(part.part) !== sectionId;
  return hasLeft ? undefined : { key: part.part, part };
};

/**
 * The bands of the workbook's parts. The user's own media goes with the part
 * it was added to, unless it was moved in the middle of another one's media.
 */
const getPartBands = (
  day: DateInfo | null | undefined,
  items: MediaItem[],
  sectionId?: MediaSectionIdentifier,
) => {
  const bands = items.map((item) => getPartBand(day, item, sectionId));
  const isOwn = (index: number) => items[index]?.partParagraph !== undefined;
  const fetchedBands = bands.map((band, index) =>
    isOwn(index) ? undefined : band,
  );
  const placed = new Map(
    items.map((item, index) => {
      const band = bands[index];
      if (!band || !isOwn(index)) return [item, band];
      const before = fetchedBands.slice(0, index).findLast((other) => !!other);
      const after = fetchedBands.slice(index + 1).find((other) => !!other);
      return [item, before && before.key === after?.key ? before : band];
    }),
  );
  return (item: MediaItem) => placed.get(item);
};

const getParagraphBand = (item: MediaItem): MediaBand | undefined => {
  if (item.tag?.type !== 'paragraph' || !item.tag.value) return undefined;
  const paragraphs = String(item.tag.value);
  return { key: paragraphs, paragraphs };
};

/**
 * The study article's media, by paragraph. What goes with none, such as a
 * box's pictures, has a band of its own, when the article's other media does
 * have paragraphs: otherwise they couldn't be read, and it says nothing.
 */
const getStudyBand = (items: MediaItem[]) => {
  const hasParagraphs = items.some((item) => getParagraphBand(item));
  return (item: MediaItem): MediaBand | undefined => {
    const band = getParagraphBand(item);
    if (band || !hasParagraphs) return band;
    if (item.source !== 'dynamic' || item.tag?.type === 'song') {
      return undefined;
    }
    return { key: 'other', other: true };
  };
};

/** The bands of neighbors in a list, in its order. */
const getMediaBands = (
  items: MediaItem[],
  getBand: (item: MediaItem) => MediaBand | undefined,
) => {
  const runs: { band: MediaBand; items: MediaItem[] }[] = [];
  let run: (typeof runs)[number] | undefined;
  // Kept aside until the part goes on after them.
  let between: MediaItem[] = [];
  for (const item of items) {
    const band = getBand(item);
    if (!band) {
      if (canBeInsidePart(item)) between.push(item);
      else run = undefined;
      continue;
    }
    if (run?.band.key === band.key) {
      run.items.push(...between, item);
    } else {
      run = { band, items: [item] };
      runs.push(run);
    }
    between = [];
  }
  return runs;
};

/**
 * Groups a section's media by the part of the midweek meeting it goes with,
 * or by its paragraphs in the Watchtower Study, for the list to show each
 * title once. Nothing is moved: a part whose items aren't next to each other
 * anymore comes back after what separates them.
 * @returns The places of the items that go with a part, by uniqueId.
 */
export const getMediaPartPlaces = (
  day: DateInfo | null | undefined,
  items: MediaItem[],
  sectionId?: MediaSectionIdentifier,
): Record<string, MediaPartPlace> => {
  const shownItems = items.filter((item) => !isHiddenFromList(item));
  const runs = getMediaBands(
    shownItems,
    sectionId === 'wt'
      ? getStudyBand(shownItems)
      : getPartBands(day, shownItems, sectionId),
  );
  const places: Record<string, MediaPartPlace> = {};
  for (const { band, items: runItems } of runs) {
    runItems.forEach((item, index) => {
      places[item.uniqueId] = {
        first: index === 0,
        last: index === runItems.length - 1,
        other: band.other,
        paragraphs: band.paragraphs,
        part: band.part,
      };
    });
  }
  return places;
};
