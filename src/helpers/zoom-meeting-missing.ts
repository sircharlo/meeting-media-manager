import { correctNow } from 'src/utils/correct-time';
import { SCREEN_PRIORITY, useAttentionStore } from 'stores/attention';
import { useCurrentStateStore } from 'stores/current-state';
import { useZoomStateStore } from 'stores/zoom-state';

// Saying, shortly before the meeting, that no Zoom meeting is open while M³
// has things to do in it (see warnIfMeetingMissing in zoom-meeting-day.ts):
// nobody may have opened it, or Zoom didn't when M³ launched it. Shown by
// DialogZoomMeetingMissing, once it's its turn (see the attention store).

const SCREEN_REQUEST = 'zoom-meeting-missing';

let closeTimer: ReturnType<typeof setTimeout> | undefined;

/** Closes the warning, showing or waiting for its turn. */
export const closeMissingMeetingWarning = () => {
  clearTimeout(closeTimer);
  useAttentionStore().withdraw(SCREEN_REQUEST);
  useZoomStateStore().closeMissingMeeting();
};

/**
 * Shows the warning, until it's answered, the Zoom meeting opens (see
 * DialogZoomMeetingMissing) or the meeting starts: a dialog holds back M³'s
 * shortcuts, which are needed from then on.
 * @param meetingStart When the meeting starts (ms since the epoch)
 */
export const showMissingMeetingWarning = (meetingStart: number) => {
  const congregation = useCurrentStateStore().currentCongregation;
  useAttentionStore().request(SCREEN_REQUEST, {
    open: () => {
      const zoomState = useZoomStateStore();
      const untilStart = meetingStart - correctNow();
      // Its turn can take a while to come: the Zoom meeting may be open by
      // now, this one started, or another profile opened.
      if (
        untilStart <= 0 ||
        zoomState.meeting?.found ||
        useCurrentStateStore().currentCongregation !== congregation
      ) {
        return false;
      }
      zoomState.showMissingMeeting();
      clearTimeout(closeTimer);
      closeTimer = setTimeout(closeMissingMeetingWarning, untilStart);
    },
    priority: SCREEN_PRIORITY.zoomMeetingMissing,
  });
};
