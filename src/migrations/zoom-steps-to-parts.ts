import type { DateInfo, MediaItem, ZoomPartChoice } from 'src/types';

import { errorCatcher } from 'src/helpers/error-catcher';
import { useJwStore } from 'stores/jw';

import type { MigrationFunction } from './types';

/**
 * Up to 26.12.5, each part presented from Zoom had two steps among the day's
 * media, "Hide media display" and "Show media display".
 */
type OldZoomStep = MediaItem & {
  zoomStep?: Pick<ZoomPartChoice, 'part' | 'partName'>;
};

const convertDay = (day: DateInfo) => {
  const parts = new Map(day.zoomParts?.map((part) => [part.part, part]));
  for (const { config, items } of day.mediaSections ?? []) {
    for (const { zoomStep } of (items ?? []) as OldZoomStep[]) {
      if (!zoomStep?.part || parts.has(zoomStep.part)) continue;
      const { part, partName } = zoomStep;
      parts.set(part, {
        part,
        ...(partName ? { partName } : {}),
        section: config.uniqueId,
      });
    }
  }
  if (!parts.size) return;
  day.zoomParts = [...parts.values()];
  for (const section of day.mediaSections ?? []) {
    section.items = section.items?.filter(
      (item: OldZoomStep) => !item.zoomStep,
    );
  }
};

/** Keeps the parts picked, as the day's parts, and takes their steps out. */
export const zoomStepsToParts: MigrationFunction = () => {
  try {
    for (const days of Object.values(useJwStore().lookupPeriod ?? {})) {
      for (const day of days ?? []) if (day) convertDay(day);
    }
    return true;
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'zoomStepsToParts' } } });
    return false;
  }
};
