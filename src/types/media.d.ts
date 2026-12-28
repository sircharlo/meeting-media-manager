import type { JwLangCode } from './jw/lang';
import type { PublicationFetcher } from './jw/publications';
import type { VideoMarker } from './jw/sqlite';

export interface CacheAnalysis {
  allCacheFilesSize: number;
  cacheFiles: CacheFile[];
  frequentlyUsedDirectories: Set<string>;
  untouchableDirectories: Set<string>;
  unusedCacheFoldersSize: number;
  unusedParentDirectories: Record<string, number>;
  usedParentDirectories: Record<string, number>;
}

export interface CacheFile {
  orphaned: boolean;
  parentPath: string;
  path: string;
  size: number;
}

/**
 * Standardized payload that all media import dialogs emit.
 * Dialogs process all data and emit fully-formed MediaItems with final titles.
 * Parent component (HeaderCalendar) only handles section assignment.
 */
export interface DialogImportPayload {
  items: MediaItem[]; // Fully processed MediaItems with final titles
  metadata?: {
    // Optional metadata for special handling
    customPrefix?: string;
    includeNumbering?: boolean;
    // Add other dialog-specific metadata as needed
  };
}

export interface DownloadedFile {
  error?: boolean;
  new?: boolean;
  path: string;
}

export interface DownloadProgressItem {
  complete?: boolean;
  error?: boolean;
  filename: string;
  loaded?: number;
  meetingDate?: null | string;
  progressCategory?: 'publication-media' | 'study-bible';
  total?: number;
}

export type DownloadProgressItems = Record<string, DownloadProgressItem>;

export interface FileDownloader {
  dir: string;
  filename?: string;
  lowPriority?: boolean;
  meetingDate?: string;
  notify?: boolean;
  progressCategory?: NonNullable<DownloadProgressItem['progressCategory']>;
  size?: number;
  url: string;
}

export interface JwMediaInfo {
  duration: number;
  subtitles: string;
  thumbnail: string;
  title: string;
}

export interface MediaCitation {
  /** The group it's in there (extractCaption), if any. */
  caption?: string;
  /** The paragraph, numbered like BeginParagraphOrdinal in the database. */
  paragraph: number;
}

export interface MediaDivider {
  bgColor?: string;
  section: MediaSectionIdentifier;
  sortOrderOriginal: number | string;
  textColor?: string;
  title: string;
  uniqueId: string;
}

export interface MediaItem {
  bgColor?: string;
  cbs?: boolean;
  children?: MediaItem[];
  /**
   * The other places of the meeting's publication that cite this media, which
   * is only listed where it first comes: see src/helpers/part-repeats.ts.
   */
  citedAt?: MediaCitation[];
  customDuration?: { max: number; min: number };
  duration?: number;
  extractCaption?: string;
  filesize?: number;
  fileUrl?: string;
  footnote?: boolean;
  hidden?: boolean;
  isAudio?: boolean;
  isImage?: boolean;
  isVideo?: boolean;
  markers?: VideoMarker[];
  /**
   * The operator's own note on the item (e.g. the speaker's cue for showing
   * it), shown under its title in M³ only, when the enableMediaItemNotes
   * setting is on. Never part of the title, and never sent anywhere: not to
   * the media window, the remote view, exported files or error reports.
   */
  note?: string;
  originalSection?: MediaSectionIdentifier;
  parentUniqueId?: string;
  pubMediaId?: string;
  repeat?: boolean;
  /** The uniqueId of the media this repeats, for another part citing it. */
  repeatOf?: string;
  sortOrderOriginal?: number | string;
  source?: 'additional' | 'dynamic' | 'watched';
  streamUrl?: string;
  subtitlesUrl?: string;
  tag?: Tag;
  textColor?: string;
  thumbnailStreamUrl?: string;
  thumbnailUrl?: string;
  title: string;
  type: 'divider' | 'media';
  uniqueId: string;
  /**
   * A video that the website also has in the profile's local language
   * variant, such as Canadian French: both versions, and the one in use.
   */
  versions?: MediaVersions;
  /**
   * One of the two steps of a meeting part presented from Zoom (an item of
   * type 'divider', so it's never played, selected or exported like media):
   * see zoom-part-steps.ts.
   */
  zoomStep?: ZoomPartStep;
}

/**
 * The media window telling the main window where its media is: `time` (in
 * seconds), read at `at` (Date.now() in the media window, the same clock).
 */
export interface MediaPositionReport {
  at: number;
  time: number;
}

/** What the Prepare view (MediaPrepareDialog) shows a media item as. */
export type MediaPrepareKind = 'audio' | 'image' | 'video';

export interface MediaSection {
  bgColor?: string;
  documentTitle?: string;
  jwIconKeyword?: string;
  label?: string;
  repeat?: boolean; // Whether the section should repeat
  repeatInterval?: number; // Interval in seconds for images (default 10)
  uniqueId: MediaSectionIdentifier;
}

// The built-in sections, plus any other id (custom sections get generated
// ones). `Record<never, never> & string` rather than plain `string`, which
// would swallow the literals (and their editor completions) into `string`.
export type MediaSectionIdentifier =
  | 'ayfm'
  | 'circuit-overseer'
  | 'imported-media'
  | 'lac'
  | 'pt'
  | 'tgw'
  | 'wt'
  | (Record<never, never> & string);

/** A video as the website has it in one language. */
export interface MediaVersion {
  duration: number;
  filesize?: number;
  lang: JwLangCode;
  /** When the website last changed its file. */
  modified?: string;
  /** A small copy, for comparing the pictures. */
  previewUrl: string;
  subtitled: boolean;
  thumbnailUrl?: string;
  title: string;
  /** The file M³ plays, at the profile's resolution. */
  url: string;
}

/** Which version of a video: the media language's, or the local variant's. */
export type MediaVersionKind = 'local' | 'standard';

/** A video's two versions: see MediaItem.versions. */
export interface MediaVersions {
  /** The website's ID for the video, the same in every language. */
  key: string;
  local: MediaVersion;
  /** What it's fetched as, for a video from the meeting's publications. */
  publication?: Omit<PublicationFetcher, 'langwritten'>;
  /** Whether they run for as long: the same film, with its own soundtrack. */
  sameFilm: boolean;
  /**
   * The start, end and clips that only fit the version not in use, when they
   * aren't the same film.
   */
  setAside?: Pick<MediaItem, 'customDuration' | 'markers'>;
  standard: MediaVersion;
  using: MediaVersionKind;
}

export type MeetingCheckStatus = 'checking' | 'complete' | 'error';

export type MeetingCheckStatuses = Record<string, MeetingCheckStatus>;

/**
 * An image's zoom, and its pan as a fraction of the width and height of the
 * frame it's shown in, which holds at any size (the thumbnail's own pan is
 * in its pixels).
 */
export interface RelativeZoomPan {
  pan: { x: number; y: number };
  zoom: number;
}

/** What M³ keeps of a video's two versions, to know them offline too. */
export interface SavedMediaVersions {
  /** The version picked by hand, if any. */
  chosen?: MediaVersionKind;
  versions: Pick<
    MediaVersions,
    'key' | 'local' | 'publication' | 'sameFilm' | 'standard'
  >;
}

/**
 * The main window asking the media window to move the media to `position`
 * (in seconds). `requestedAt` makes every request a new message, so the
 * same position twice, or the start (0), still moves it.
 */
export interface SeekRequest {
  position: number;
  requestedAt: number;
}

export interface SongItem {
  duration?: number; // or the correct type for duration
  filesize?: number;
  isMeetingSong?: boolean;
  path: string;
  remoteUrl?: string;
  title?: string;
  track?: number;
}

export interface SortableMediaList {
  items: Ref<MediaItem[]>;
  jwIconKeyword?: string;
  label: string;
  type: MediaSectionIdentifier;
}
export type SortableMediaLists = SortableMediaList[];

export interface Tag {
  type: string | undefined;
  value: number | string | undefined;
}

export interface VideoDuration {
  duration: number;
  ms: number;
  seconds: number;
  timeScale: number;
}

/**
 * A step of a meeting part presented from Zoom, in the day's media list:
 * `hide` hides the media display, so the TV shows Zoom's window and the
 * presenter in it; `show` shows the media display again once the part is
 * over. A part's two steps share a `pairId`, and its show step always comes
 * after its hide step in the list.
 */
export interface ZoomPartStep {
  action: 'hide' | 'show';
  pairId: string;
  /**
   * The part, as the meeting timer names it ('treasures', 'ayfm-2',
   * 'public-talk'…), or a part the user added, with its `partName`.
   */
  part: string;
  /** The name the user gave a part of their own. */
  partName?: string;
}
