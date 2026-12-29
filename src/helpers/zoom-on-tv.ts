import type { DateInfo, MediaItem, ZoomPartChoice } from 'src/types';

import { toggleMediaWindowVisibility } from 'src/helpers/mediaPlayback';
import {
  cancelMediaWindowAutoHide,
  triggerMediaWindowAutoHide,
} from 'src/helpers/mediaWindowAutoHide';
import { getMediaProgramPart } from 'src/helpers/meeting-program';
import {
  getDayMeeting,
  getDayZoomParts,
  type ZoomPartEntry,
} from 'src/helpers/zoom-parts';
import { log } from 'src/shared/vanilla';
import { correctDate } from 'src/utils/correct-time';
import { datesAreSame } from 'src/utils/date';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { getZoomDayKey, useZoomOnTvStore } from 'stores/zoom-on-tv';

// Showing a part presented from Zoom on the TV, and the media display again
// after it. Media played during the part shows on the TV, then the TV goes
// back to Zoom (see mediaWindowAutoHide.ts); once other media is played, such
// as the next song, the part is over.

/** Whether Zoom is set up in M³, in one of its two integrations. */
export const isZoomSetUp = () => {
  const settings = useCurrentStateStore().currentSettings;
  return !!settings?.zoomEnable || !!settings?.zoomMeetingManagerEnable;
};

/**
 * Whether a day's parts have a button to show them from Zoom: on a meeting
 * day with the media display on, once a part of the day was picked, or on
 * every day with Zoom set up in M³ and "Help set up Zoom for remote
 * participants" on. A congregation that never has parts from Zoom turns that
 * off, and has no buttons to click by mistake.
 */
export const canShowZoomParts = (
  day: DateInfo | null | undefined,
): day is DateInfo => {
  const settings = useCurrentStateStore().currentSettings;
  if (!settings?.enableMediaDisplayButton || !getDayMeeting(day)) return false;
  return (
    !!day?.zoomParts?.length || (settings.zoomDisplaySetupHelp && isZoomSetUp())
  );
};

/** The day of the part on the TV, if it's still there. */
export const getLiveZoomDay = (): DateInfo | undefined => {
  const { live } = useZoomOnTvStore();
  if (!live) return undefined;
  const { currentCongregation } = useCurrentStateStore();
  return useJwStore().lookupPeriod[currentCongregation]?.find(
    (day) => getZoomDayKey(day) === live.day,
  );
};

/** Shows Zoom on the TV for a part: any other part on Zoom is over. */
export const showZoomPart = (
  day: Pick<DateInfo, 'date'>,
  choice: ZoomPartChoice,
) => {
  log('Showing Zoom on the TV for a part', 'zoom', 'info', {
    part: choice.part,
  });
  useZoomOnTvStore().start(day, choice);
  toggleMediaWindowVisibility(false);
};

/** Shows the media display again, for good: the part on Zoom is over. */
export const showMediaDisplayAgain = () => {
  useZoomOnTvStore().finish();
  cancelMediaWindowAutoHide();
  toggleMediaWindowVisibility(true);
};

const findMedia = (day: DateInfo, uniqueId: string) => {
  const isMedia = (item: MediaItem) =>
    item.uniqueId === uniqueId ||
    !!item.children?.some((child) => child.uniqueId === uniqueId);
  for (const { config, items } of day.mediaSections) {
    const item = items?.find(isMedia);
    if (item) return { item, section: config.uniqueId };
  }
  return undefined;
};

/** Whether media goes with something else than the part on the TV. */
const isOtherMedia = (day: DateInfo, part: ZoomPartChoice, id: string) => {
  const media = findMedia(day, id);
  if (!media) return false;
  const { item, section } = media;
  if (item.tag?.type === 'song' || section !== part.section) return true;
  const itemPart =
    getMediaProgramPart(day, item)?.part ?? (item.cbs ? 'cbs' : undefined);
  return !!itemPart && itemPart !== part.part;
};

/**
 * Media starts playing: if it's a song or goes with another part, the part on
 * Zoom is over, and the TV won't go back to Zoom after it. After the part's
 * own media, it does.
 * @returns Whether the part is over.
 */
export const updateZoomPartForMedia = (uniqueId: string) => {
  const store = useZoomOnTvStore();
  if (!store.live) return false;
  const day = getLiveZoomDay();
  if (!day || !isOtherMedia(day, store.live, uniqueId)) {
    // Even if other media was left on, behind Zoom.
    if (!useCurrentStateStore().mediaWindowVisible) {
      triggerMediaWindowAutoHide(true);
    }
    return false;
  }
  log('Other media played: the part on Zoom is over', 'zoom', 'info', {
    part: store.live.part,
  });
  store.finish();
  cancelMediaWindowAutoHide();
  return true;
};

const isStillToCome = (day: DateInfo, { part, picked }: ZoomPartEntry) =>
  picked && !useZoomOnTvStore().getDoneAt(day, part);

/** Today's next part picked as presented from Zoom, with none on the TV. */
export const getNextZoomPart = (day: DateInfo): undefined | ZoomPartEntry => {
  if (useZoomOnTvStore().live || !datesAreSame(day.date, correctDate())) {
    return undefined;
  }
  return getDayZoomParts(day).find((entry) => isStillToCome(day, entry));
};

/** The part right after the one on the TV, if it's from Zoom too. */
export const getZoomPartAfterLive = (): undefined | ZoomPartEntry => {
  const day = getLiveZoomDay();
  if (!day) return undefined;
  const { live } = useZoomOnTvStore();
  const entries = getDayZoomParts(day);
  const index = entries.findIndex(({ part }) => part === live?.part);
  const after = index === -1 ? undefined : entries[index + 1];
  return after && isStillToCome(day, after) ? after : undefined;
};
