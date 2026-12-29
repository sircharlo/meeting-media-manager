import type { DateInfo, ZoomPartChoice } from 'src/types';

import { defineStore } from 'pinia';
import { formatDate } from 'src/utils/date';

// The part presented from Zoom that the TV shows now, and those already done,
// for this M³ session (not persisted): see src/helpers/zoom-on-tv.ts.

/** The part the TV shows Zoom for, even while media is on it for now. */
export interface ZoomPartOnTv extends ZoomPartChoice {
  /** The day it's on, as getZoomDayKey gives it. */
  day: string;
  since: number;
}

interface Store {
  /** When each part was last done, by its day and itself. */
  doneAt: Map<string, number>;
  live: null | ZoomPartOnTv;
}

export const getZoomDayKey = (day: Pick<DateInfo, 'date'>) =>
  formatDate(day.date, 'YYYYMMDD');

const getPartKey = (day: string, part: string) => `${day}:${part}`;

export const useZoomOnTvStore = defineStore('zoom-on-tv', {
  actions: {
    /** The part on Zoom, if any, is over. */
    finish() {
      if (!this.live) return;
      this.doneAt.set(getPartKey(this.live.day, this.live.part), Date.now());
      this.live = null;
    },
    /** A part shown only to try it out isn't done, nor on the TV. */
    forget(day: Pick<DateInfo, 'date'>, part: string) {
      if (this.isLive(day, part)) this.live = null;
      this.doneAt.delete(getPartKey(getZoomDayKey(day), part));
    },
    /** Another profile's parts have nothing to do with this one's. */
    reset() {
      this.doneAt.clear();
      this.live = null;
    },
    start(day: Pick<DateInfo, 'date'>, choice: ZoomPartChoice) {
      this.finish();
      const { part, partName, section } = choice;
      const key = getZoomDayKey(day);
      this.doneAt.delete(getPartKey(key, part));
      this.live = { day: key, part, partName, section, since: Date.now() };
    },
  },
  getters: {
    getDoneAt: (state) => (day: Pick<DateInfo, 'date'>, part: string) =>
      state.doneAt.get(getPartKey(getZoomDayKey(day), part)),
    isLive: (state) => (day: Pick<DateInfo, 'date'>, part: string) =>
      state.live?.part === part && state.live.day === getZoomDayKey(day),
  },
  state: (): Store => ({ doneAt: new Map(), live: null }),
});
