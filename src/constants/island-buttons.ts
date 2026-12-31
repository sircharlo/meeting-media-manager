import type { MessageSchema } from 'boot/i18n';

export type IslandButtonId =
  | 'display'
  | 'download'
  | 'music'
  | 'obs'
  | 'recording'
  | 'remoteView'
  | 'subtitles'
  | 'timer'
  | 'zoom';

/** The action island's buttons as the "More" menu lists them, in order. */
export const ISLAND_BUTTONS: readonly {
  icon: string;
  id: IslandButtonId;
  label: keyof MessageSchema;
}[] = [
  { icon: 'mmm-cloud-done', id: 'download', label: 'download-status' },
  { icon: 'mmm-music-note', id: 'music', label: 'setupWizard.backgroundMusic' },
  { icon: 'mmm-subtitles', id: 'subtitles', label: 'subtitles' },
  { icon: 'mmm-obs-studio', id: 'obs', label: 'obsStudio' },
  { icon: 'mmm-record', id: 'recording', label: 'meetingRecording' },
  { icon: 'mmm-time', id: 'timer', label: 'timer' },
  { icon: 'mmm-lectern', id: 'remoteView', label: 'remoteView' },
  { icon: 'mmm-media-display-active', id: 'display', label: 'media-display' },
  {
    icon: 'mmm-video-meeting',
    id: 'zoom',
    label: 'zoomMeetingManagerControls',
  },
];

/** Which buttons get the room until some have been used. */
export const DEFAULT_ISLAND_BUTTON_ORDER: readonly IslandButtonId[] = [
  'display',
  'music',
  'zoom',
  'timer',
  'obs',
  'download',
  'subtitles',
  'recording',
  'remoteView',
];
