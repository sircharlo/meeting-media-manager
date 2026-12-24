// What a demo and the docs page around it (it's in an iframe there) say to
// each other, and the demo's URL parameters, which make it linkable: shared
// by the demos, the docs theme's components and the smoke test, so neither
// side can drift. No imports: the docs theme type-checks this file too.

export const DEMO_MESSAGES = {
  /** Docs page → demo: the page's theme changed. */
  dark: 'm3-demo-dark',
  /** Demo → docs page: what the media display shows (on the TV). */
  mediaDisplay: 'm3-demo-media-display',
  /** Demo → docs page: the media display shows, or is hidden (the TV). */
  mediaWindow: 'm3-demo-media-window',
} as const;

export interface DemoDarkMessage {
  dark: boolean;
  type: typeof DEMO_MESSAGES.dark;
}

/**
 * What the media display shows: a picture, a video (its picture: the demos'
 * videos have no file), or neither (the yeartext).
 */
export interface DemoMediaDisplay {
  kind: 'image' | 'none' | 'video';
  /** The picture, a data: URL (the demos' media are); '' with none. */
  picture: string;
  /** Whether its video plays (or is paused). */
  playing: boolean;
}

export interface DemoMediaDisplayMessage extends DemoMediaDisplay {
  type: typeof DEMO_MESSAGES.mediaDisplay;
}

export interface DemoMediaWindowMessage {
  type: typeof DEMO_MESSAGES.mediaWindow;
  visible: boolean;
}

/** The media display with nothing playing: the yeartext. */
export const NO_MEDIA_DISPLAYED: Readonly<DemoMediaDisplay> = {
  kind: 'none',
  picture: '',
  playing: false,
};

/**
 * What the TV shows, said for screen readers: the key of a docs string
 * (docs/locales). Zoom's window, while the media display is hidden.
 */
export const describeTv = (showsZoom: boolean, display: DemoMediaDisplay) => {
  if (showsZoom) return 'demoTvShowsZoom';
  if (display.kind === 'image') return 'demoTvShowsPicture';
  if (display.kind === 'video') return 'demoTvShowsVideo';
  return 'demoTvShowsMedia';
};

export type DemoMeeting = 'mw' | 'we';

export interface DemoOptions {
  dark: boolean;
  /** As the docs name languages (pages' folders): en, fr, pt-pt, cmn-hans… */
  lang: string;
  meeting: DemoMeeting;
  start: DemoStart;
}

/** Where the setup starts: its question, or (as opened again) its parts. */
export type DemoStart = 'ask' | 'parts';

export const DEFAULT_DEMO_OPTIONS: DemoOptions = {
  dark: false,
  lang: 'en',
  meeting: 'mw',
  start: 'ask',
};

const LANGUAGE = /^[a-z]{2,3}(-[a-z]{2,4})?$/;

/**
 * The language a query string asks for (?lang=, as the docs name
 * languages), if it's one's name at all.
 */
export const readDemoLanguage = (search: string) => {
  const lang = new URLSearchParams(search).get('lang') ?? '';
  return LANGUAGE.test(lang) ? lang : undefined;
};

/** A demo's options, from its URL's (or the docs page's) query string. */
export const readDemoOptions = (search: string): DemoOptions => {
  const params = new URLSearchParams(search);
  return {
    dark: params.get('dark') === '1',
    lang: readDemoLanguage(search) ?? DEFAULT_DEMO_OPTIONS.lang,
    meeting: params.get('meeting') === 'we' ? 'we' : 'mw',
    start: params.get('start') === 'parts' ? 'parts' : 'ask',
  };
};

/** A demo's query string, for its URL. */
export const writeDemoOptions = (options: DemoOptions) =>
  new URLSearchParams({
    dark: options.dark ? '1' : '0',
    lang: options.lang,
    meeting: options.meeting,
    start: options.start,
  }).toString();

export const isDemoMessage = <
  T extends DemoDarkMessage | DemoMediaDisplayMessage | DemoMediaWindowMessage,
>(
  data: unknown,
  type: T['type'],
): data is T =>
  typeof data === 'object' &&
  data !== null &&
  (data as { type?: unknown }).type === type;
