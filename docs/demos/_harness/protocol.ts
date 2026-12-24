// What a demo and the docs page around it (it's in an iframe there) say to
// each other, and the demo's URL parameters, which make it linkable: shared
// by the demos, the docs theme's components and the smoke test, so neither
// side can drift. No imports: the docs theme type-checks this file too.

export const DEMO_MESSAGES = {
  /** Docs page → demo: the page's theme changed. */
  dark: 'm3-demo-dark',
  /** Demo → docs page: the media display shows, or is hidden (the TV). */
  mediaWindow: 'm3-demo-media-window',
} as const;

export interface DemoDarkMessage {
  dark: boolean;
  type: typeof DEMO_MESSAGES.dark;
}

export interface DemoMediaWindowMessage {
  type: typeof DEMO_MESSAGES.mediaWindow;
  visible: boolean;
}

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

/** A demo's options, from its URL's (or the docs page's) query string. */
export const readDemoOptions = (search: string): DemoOptions => {
  const params = new URLSearchParams(search);
  const lang = params.get('lang') ?? '';
  return {
    dark: params.get('dark') === '1',
    lang: LANGUAGE.test(lang) ? lang : DEFAULT_DEMO_OPTIONS.lang,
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
  T extends DemoDarkMessage | DemoMediaWindowMessage,
>(
  data: unknown,
  type: T['type'],
): data is T =>
  typeof data === 'object' &&
  data !== null &&
  (data as { type?: unknown }).type === type;
