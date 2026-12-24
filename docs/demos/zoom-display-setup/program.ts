import type { DateInfo, MediaItem, SettingsValues } from 'src/types';

import { seedDemoData } from 'src/helpers/demo-mode';
import { createMeetingSections } from 'src/helpers/media-sections';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';

import type { DemoMeeting } from '../_harness/protocol';

import { type DocsKey, docsText } from '../_harness/messages';
import { demoThumbnail, type ThumbnailScene } from '../_harness/thumbnails';

// Today's sample meeting, as M³ would have fetched it: the app's demo-mode
// congregation, meeting today, a little later than now (so the setup, which
// makes way for a meeting that has started, never closes by itself), with a
// realistic program of generic media whose titles Crowdin translates (see
// docs/locales). The week's part counts are set, as in the meeting timer, so
// the parts get their numbers from the printed program.

interface SampleMedia {
  /** For the Congregation Bible Study's media. */
  cbs?: boolean;
  /** A video's length, in seconds; none for a picture. */
  duration?: number;
  hue: number;
  scene: ThumbnailScene;
  /** A song's number: its title is "Song {number}". */
  song?: number;
  title?: DocsKey;
}

const song = (number: number, hue: number, duration = 190): SampleMedia => ({
  duration,
  hue,
  scene: 'song',
  song: number,
});

const PROGRAMS: Record<DemoMeeting, Record<string, SampleMedia[]>> = {
  mw: {
    ayfm: [
      {
        duration: 151,
        hue: 200,
        scene: 'talk',
        title: 'demoVideoConversation',
      },
      { duration: 185, hue: 30, scene: 'house', title: 'demoVideoFollowingUp' },
      { hue: 260, scene: 'book', title: 'demoPictureBibleStudy' },
    ],
    lac: [
      song(101, 340),
      { duration: 252, hue: 150, scene: 'family', title: 'demoVideoHelping' },
      { cbs: true, hue: 40, scene: 'book', title: 'demoPictureScrolls' },
      { cbs: true, hue: 90, scene: 'hills', title: 'demoPictureHills' },
      song(150, 280, 172),
    ],
    // The Treasures talk's two pictures (the Spiritual Gems and the Bible
    // reading have none, as often).
    tgw: [
      song(37, 220),
      { hue: 25, scene: 'city', title: 'demoPictureCityGate' },
      { hue: 110, scene: 'hills', title: 'demoPictureHills' },
    ],
  },
  we: {
    pt: [
      song(22, 200),
      { hue: 120, scene: 'hills', title: 'demoPictureHills' },
    ],
    wt: [
      song(77, 320),
      { hue: 180, scene: 'family', title: 'demoPictureFamily' },
      { hue: 35, scene: 'house', title: 'demoPictureMinistry' },
      { hue: 250, scene: 'book', title: 'demoPictureScrolls' },
      song(128, 30, 168),
    ],
  },
};

/** The week's number of student and Living as Christians parts. */
const PART_COUNTS = { ayfm: 3, lac: 2 };

let lastId = 0;
const nextId = () => `demo-${++lastId}`;

/**
 * A sample file, as a data: URL (nothing to download), named in its
 * #fragment, which a browser leaves out of the data and the app reads the
 * type from, as from a file's name. A picture is its drawing, named .png:
 * the app shows an SVG only once it has made a PNG of it. A video has no
 * data: the demos' media window shows its thumbnail (see media-window.ts).
 */
const sampleFileUrl = (id: string, picture?: string) =>
  picture ? `${picture}#${id}.png` : `data:video/mp4,#${id}.mp4`;

const toMediaItem = (media: SampleMedia): MediaItem => {
  const id = nextId();
  const thumbnail = demoThumbnail(media.scene, media.hue);
  // Pictures show the file itself; videos have a thumbnail and a length.
  const isImage = media.duration === undefined;
  const title = media.song
    ? docsText('demoSong', { number: media.song })
    : docsText(media.title ?? 'demoPictureHills');
  return {
    cbs: media.cbs,
    duration: media.duration,
    fileUrl: sampleFileUrl(id, isImage ? thumbnail : undefined),
    isImage,
    isVideo: !isImage,
    tag: media.song ? { type: 'song', value: media.song } : undefined,
    thumbnailUrl: isImage ? undefined : thumbnail,
    title,
    type: 'media',
    uniqueId: id,
  };
};

/** Today's weekday as the settings count them: Monday is 0. */
const weekday = (offset = 0) => {
  const day = (new Date().getDay() + 6) % 7;
  return String((day + offset) % 7) as SettingsValues['mwDay'];
};

/** An hour from now, or a minute to midnight, as "HH:MM". */
const startTime = () => {
  const now = new Date();
  const start = new Date(now.getTime() + 60 * 60 * 1000);
  const time =
    start.getDate() === now.getDate()
      ? start.toTimeString().slice(0, 5)
      : '23:59';
  return time as SettingsValues['mwStartTime'];
};

/** Sets up today's sample meeting, midweek or weekend. */
export const seedSampleMeeting = (meeting: DemoMeeting) => {
  seedDemoData();
  const currentState = useCurrentStateStore();
  const settings = currentState.currentSettings;
  const congregation = currentState.currentCongregation;
  if (!settings || !congregation) return;

  settings.mwDay = meeting === 'mw' ? weekday() : weekday(3);
  settings.weDay = meeting === 'we' ? weekday() : weekday(4);
  settings.mwStartTime = startTime();
  settings.weStartTime = startTime();

  const today: DateInfo = {
    date: new Date(),
    mediaSections: [],
    status: 'complete',
    timerPartCounts: { ...PART_COUNTS },
  };
  // The day is looked up there to tell its meeting (see seedDemoData).
  useJwStore().lookupPeriod[congregation] = [today];
  createMeetingSections(today);
  for (const section of today.mediaSections) {
    const media = PROGRAMS[meeting][section.config.uniqueId] ?? [];
    section.items = media.map(toMediaItem);
  }
};
