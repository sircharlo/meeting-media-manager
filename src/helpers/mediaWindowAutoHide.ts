import { i18n } from 'boot/i18n';
import { errorCatcher } from 'src/helpers/error-catcher';
import { log } from 'src/shared/vanilla';
import { useCurrentStateStore } from 'stores/current-state';
import { useZoomOnTvStore } from 'stores/zoom-on-tv';

import { toggleMediaWindowVisibility } from './mediaPlayback';
import { createTemporaryNotification } from './notifications';

let shouldAutoHideAfterPlayback = false;

const showAutoHiddenNotification = () => {
  createTemporaryNotification({
    actions: [
      {
        color: 'white',
        handler: () => {
          toggleMediaWindowVisibility(true);
        },
        label: i18n.global.t('show-media-display'),
      },
    ],
    caption: i18n.global.t('media-window-auto-hidden-caption'),
    group: 'mediaWindowAutoHide',
    message: i18n.global.t('media-window-auto-hidden-message'),
    timeout: 10_000,
    type: 'info',
  });
};

/** The media window stays shown once playback stops: it's shown for good. */
export const cancelMediaWindowAutoHide = () => {
  shouldAutoHideAfterPlayback = false;
};

/**
 * Tracks whether playback temporarily showed a hidden media window and restores
 * that hidden state when playback fully stops.
 * @param startPlayback Whether playback starts or stops.
 * @param keepShown Whether the media window stays shown after this playback,
 * even if it was hidden (the part presented from Zoom was over).
 */
export const triggerMediaWindowAutoHide = (
  startPlayback: boolean,
  keepShown = false,
) => {
  try {
    const currentState = useCurrentStateStore();

    if (startPlayback) {
      shouldAutoHideAfterPlayback =
        !currentState.mediaWindowVisible && !keepShown;
      log(
        ` [Media window] Auto-hide ${shouldAutoHideAfterPlayback ? 'armed' : 'skipped'} for playback`,
        'mediaPlayback',
        'log',
      );
      return;
    }

    if (!shouldAutoHideAfterPlayback) return;

    shouldAutoHideAfterPlayback = false;

    if (!currentState.mediaWindowVisible) return;

    toggleMediaWindowVisibility(false);
    // The bar about the part on Zoom says so, with the same button.
    if (!useZoomOnTvStore().live) showAutoHiddenNotification();
  } catch (error) {
    shouldAutoHideAfterPlayback = false;
    errorCatcher(error, {
      contexts: {
        fn: { name: 'triggerMediaWindowAutoHide', startPlayback },
      },
    });
  }
};
