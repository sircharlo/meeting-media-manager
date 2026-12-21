import type { SettingsValues } from 'src/types';

import { i18n } from 'boot/i18n';
import { createTemporaryNotification } from 'src/helpers/notifications';
import {
  startZoomSharingForMedia,
  stopZoomSharingAfterMedia,
} from 'src/helpers/zoom';
import { log } from 'src/shared/vanilla';
import {
  getZoomMediaSharingInConflict,
  getZoomShareChange,
} from 'src/utils/media-sharing';
import { useCurrentStateStore } from 'stores/current-state';

type PartialSettings = null | Partial<SettingsValues> | undefined;
type WatcherValue = boolean | string | undefined;

/**
 * Turns Zoom's media sharing off, and says so, when the option to share
 * images via OBS Studio and videos via Zoom goes off while both still share
 * media: OBS Studio's media scene shows all media in Zoom again, as before
 * the option, so Zoom mustn't share it too (see obsMediaScene's
 * disableWhen, and the setup wizard, which does the same). Does nothing
 * otherwise, so it can run whenever the option changes.
 */
export const keepMediaInOneIntegration = () => {
  const settings = useCurrentStateStore().currentSettings;
  const conflicting = getZoomMediaSharingInConflict(settings);
  if (!settings || !conflicting.length) return;
  for (const setting of conflicting) settings[setting] = false;
  log('Zoom media sharing turned off for OBS Studio', 'zoom', 'info', {
    settings: conflicting,
  });
  createTemporaryNotification({
    message: i18n.global.t('zoom-media-sharing-off-for-obs'),
    type: 'info',
  });
};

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
