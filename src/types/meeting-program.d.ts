import type { JwLangCode } from './jw/lang';
import type { BuiltInMeetingPart } from './timer';

/**
 * What a meeting day's publication says about its program: the workbook
 * week's parts, or the color of the week's Watchtower study article. Read
 * from the publication's EPUB (see src/helpers/meeting-program.ts).
 */
export interface MeetingProgram {
  /** The profile's media language it was read for. */
  lang: JwLangCode;
  meeting: 'mw' | 'we';
  /** The midweek meeting's numbered parts, in program order. */
  parts?: MeetingProgramPart[];
  /** The color of the study article, as '#rrggbb'. */
  wtColor?: string;
}

/** A numbered part of the midweek meeting, as the workbook gives it. */
export interface MeetingProgramPart {
  /**
   * Its first and last paragraphs in the workbook week, numbered like
   * BeginParagraphOrdinal in the JWPUB's database.
   */
  begin: number;
  end: number;
  minutes: number;
  part: BuiltInMeetingPart;
  /**
   * Its title with its number ("4. Starting a Conversation"). Empty when the
   * workbook could only be read in a language that isn't the profile's.
   */
  title: string;
}
