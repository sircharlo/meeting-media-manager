import type {
  MediaItem,
  MediaMovedPlace,
  MediaSection,
  MediaSectionIdentifier,
} from './media';
import type { MeetingProgram } from './meeting-program';
import type {
  CustomTimerPart,
  MeetingPart,
  MeetingPartTimings,
  TimerPartCounts,
} from './timer';

/**
 * How a day is shown in the header's date picker: `ready` once its meeting
 * media was fetched, `pending` before that, `error` if fetching failed,
 * `added` for a day that only has media the user added, and the week's kind
 * for a meeting day of the circuit overseer's visit or the Memorial week.
 */
export type CalendarDayStatus =
  'added' | 'error' | 'pending' | 'ready' | SpecialWeekKind;

export interface DateInfo {
  date: Date;
  /**
   * The notes on this day's media items that M³ took off the list to fetch
   * or read them again (refreshing the meeting media, the watched folder
   * read again), until the items that replace them get them back (see
   * src/helpers/media-item-notes.ts).
   */
  keptMediaNotes?: KeptMediaNote[];
  /**
   * The order its sections had before M³ took the meeting media off the list
   * to fetch it again, until it's back (see src/helpers/media-order.ts).
   */
  keptMediaOrder?: KeptMediaOrder[];
  mediaSections: MediaSectionWithConfig[];
  /** What the meeting's publication says of its program, once read. */
  program?: MeetingProgram;
  /**
   * The song check's problems the user said were fine for this day ("It's on
   * purpose"), by songProblemKey (src/helpers/meeting-song-check.ts).
   */
  songCheckOkays?: string[];
  status: 'complete' | 'error' | null;
  /** The meeting timer's number of Apply Yourself and Living as Christians parts. */
  timerPartCounts?: TimerPartCounts;
  /** The meeting timer's part durations the user changed, in minutes. */
  timerPartDurations?: Partial<Record<MeetingPart, number>>;
  /** The meeting timer's custom parts. */
  timerParts?: CustomTimerPart[];
  /** When each part was actually started and stopped with the meeting timer. */
  timerPartTimings?: Partial<Record<MeetingPart, MeetingPartTimings>>;
  /** The parts the user picked as presented from Zoom (see zoom-parts.ts). */
  zoomParts?: ZoomPartChoice[];
}

/** A media item's note, kept while M³ rebuilds the item (see DateInfo). */
export interface KeptMediaNote {
  /** The item's pubMediaId, or its uniqueId when it has none. */
  mediaId: string;
  note: string;
}

/** The order of a section's media, kept while M³ fetches some of it again. */
export interface KeptMediaOrder {
  /** What tells its items from each other once fetched again, in order. */
  ids: string[];
  /** Whether the user moved some of the fetched media. */
  moved: boolean;
  /** The parts or paragraphs the user moved some to, by their ids. */
  places?: Record<string, MediaMovedPlace>;
  section: MediaSectionIdentifier;
}

export interface MediaSectionWithConfig {
  config: MediaSection;
  items?: MediaItem[];
}

/**
 * What a day of a special week is:
 * - `co-midweek`: the CO's Tuesday, where the midweek meeting moved.
 * - `co-weekend`: the weekend meeting during the visit.
 * - `co-moved`: the usual midweek day, whose meeting moved to the Tuesday.
 * - `memorial`: the Memorial.
 * - `memorial-replaced`: the usual meeting day the Memorial replaces.
 * - `co-other` / `memorial-other`: any other day of the week.
 */
export type SpecialDayRole =
  | 'co-midweek'
  | 'co-moved'
  | 'co-other'
  | 'co-weekend'
  | 'memorial'
  | 'memorial-other'
  | 'memorial-replaced';

/** The circuit overseer's visit or the Memorial week. */
export interface SpecialWeek {
  /** The day that makes the week special: the CO's Tuesday, or the Memorial. */
  keyDate: Date;
  kind: SpecialWeekKind;
  /** The week's Monday. */
  monday: Date;
  /** For the Memorial: the meeting it replaces, in its own half of the week. */
  replacedMeeting?: 'mw' | 'we';
}

/** A week whose meetings differ from the usual schedule. */
export type SpecialWeekKind = 'co' | 'memorial';

/** A meeting part the user picked as presented from Zoom. */
export interface ZoomPartChoice {
  /**
   * The part, as the meeting timer names it ('treasures', 'ayfm-2',
   * 'public-talk'…), or a part the user added, with its `partName`.
   */
  part: string;
  /** The name the user gave a part of their own. */
  partName?: string;
  section: MediaSectionIdentifier;
}
