import type { SettingsValues } from 'src/types';

import {
  startZoomSharingForMedia,
  stopZoomSharingAfterMedia,
} from 'src/helpers/zoom';
import { log } from 'src/shared/vanilla';
import { getZoomShareChange } from 'src/utils/media-sharing';

type PartialSettings = null | Partial<SettingsValues> | undefined;
type WatcherValue = boolean | string | undefined;

/**
 * Starts or stops Zoom's media sharing as the playing media changes, when
 * images go through OBS Studio and other media through Zoom: a video after
 * an image starts it, and an image or stopping after a video stops it. Does
 * nothing otherwise. Called from the media calendar page's media state
 * watcher with the old and new media URLs.
 */
export const handleSplitZoomSharing = (
  settings: PartialSettings,
  oldMediaPlayingUrl: WatcherValue,
  newMediaPlayingUrl: WatcherValue,
  uniqueId = '',
) => {
  if (typeof newMediaPlayingUrl !== 'string') return;
  const change = getZoomShareChange(
    settings,
    typeof oldMediaPlayingUrl === 'string' ? oldMediaPlayingUrl : undefined,
    newMediaPlayingUrl,
  );
  if (change === 'stop') {
    stopZoomSharingAfterMedia();
    return;
  }
  if (change !== 'start') return;
  void startZoomSharingForMedia().then((started) => {
    if (!started) {
      log('Zoom media sharing did not start', 'zoom', 'warn', { uniqueId });
    }
  });
};
