import type {
  ImageTypeSizes,
  MediaItemsMediatorItem,
  MediaLink,
  Publication,
} from 'src/types';

import { log } from 'src/shared/vanilla';
import { isCalendarDate } from 'src/utils/date';

// The lists M³ downloads aren't its own, and have had broken entries. These
// checks run where a list arrives, and again where a saved one is loaded, so
// that what reads them can rely on their types.

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const toText = (value: unknown) => (typeof value === 'string' ? value : '');

// Only logged: every computer that gets the same list would report it.
const logIgnored = (ignored: unknown[], total: number, what: string) => {
  if (!ignored.length) return;
  log(
    `Ignored ${ignored.length} of ${total} ${what}`,
    'jw',
    'warn',
    ignored.slice(0, 5),
  );
};

const isValidMediaLink = (link: unknown): link is MediaLink =>
  isRecord(link) && isRecord(link.file) && !!toText(link.file.url);

/**
 * Drops the files of a publication that have no address, and gives those
 * without a title an empty one.
 * @param links The files to check, as downloaded or as saved.
 * @returns The files that can be downloaded, none if there's no list.
 */
export const keepValidMediaLinks = (links: unknown): MediaLink[] => {
  if (!Array.isArray(links)) return [];
  const valid = links.filter(isValidMediaLink);
  logIgnored(
    links.filter((link) => !isValidMediaLink(link)),
    links.length,
    'files without an address',
  );
  return valid.map((link) =>
    typeof link.title === 'string' ? link : { ...link, title: '' },
  );
};

/**
 * Checks every list of files of a publication.
 * @param publication The publication, as downloaded.
 * @returns The publication with the files that can be downloaded.
 */
export const keepValidPublicationFiles = (
  publication: Publication,
): Publication => {
  if (!isRecord(publication.files)) return publication;
  const files = Object.entries(publication.files).map(([lang, formats]) => [
    lang,
    Object.fromEntries(
      Object.entries(formats ?? {}).map(([format, links]) => [
        format,
        keepValidMediaLinks(links),
      ]),
    ),
  ]);
  return { ...publication, files: Object.fromEntries(files) };
};

const isValidVideo = (video: unknown): video is MediaItemsMediatorItem =>
  isRecord(video) &&
  !!toText(video.guid) &&
  !!toText(video.title) &&
  Array.isArray(video.files);

/**
 * Drops the website's videos that have no ID, title or files. Missing images,
 * or a missing category or publication date, become empty ones.
 * @param videos The videos to check, as downloaded.
 * @returns The videos that can be listed, none if there's no list.
 */
export const keepValidVideos = (videos: unknown): MediaItemsMediatorItem[] => {
  if (!Array.isArray(videos)) return [];
  logIgnored(
    videos.filter((video) => !isValidVideo(video)),
    videos.length,
    'videos without an ID, title or files',
  );
  return videos.filter(isValidVideo).map((video) => ({
    ...video,
    firstPublished: toText(video.firstPublished),
    images: isRecord(video.images) ? video.images : ({} as ImageTypeSizes),
    primaryCategory: toText(video.primaryCategory),
  }));
};

type Memorials = Record<number, `${number}/${number}/${number}`>;

/**
 * Drops the Memorial dates that aren't a date of the year they're listed
 * under: one that can't be read would otherwise count as today.
 * @param memorials The dates by year, as downloaded or as saved.
 * @returns The valid dates by year.
 */
export const keepValidMemorials = (memorials: unknown): Memorials => {
  if (!isRecord(memorials)) return {};
  const valid: Memorials = {};
  for (const [year, date] of Object.entries(memorials)) {
    if (isCalendarDate(date) && date.startsWith(`${year}/`)) {
      valid[Number(year)] = date;
    } else if (/^\d+$/.test(year)) {
      log(`Ignored the Memorial date of ${year}`, 'jw', 'warn', date);
    }
  }
  return valid;
};

/**
 * Whether some HTML has any text to show.
 * @param html The HTML to check.
 */
export const hasText = (html: string) =>
  !!new DOMParser().parseFromString(html, 'text/html').body.textContent?.trim();
