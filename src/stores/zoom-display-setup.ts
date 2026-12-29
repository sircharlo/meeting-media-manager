import { defineStore } from 'pinia';

// The Zoom display setup for this M³ session (not persisted): the meeting
// it's open for, if any, and how far the user is in the short tour of the
// media display button that follows it (see DialogZoomDisplaySetup and
// ZoomDisplaySetupTour).

/** Which meeting the setup is for: its question differs. */
export type ZoomDisplaySetupMeeting = 'mw' | 'we';

interface Store {
  /**
   * Whether the user opened the setup again, from a menu: it starts at the
   * parts then, without its question.
   */
  again: boolean;
  /** The meeting the setup is open for; null while it's closed. */
  meeting: null | ZoomDisplaySetupMeeting;
  /**
   * The part whose button in the media list the tour points at. Without one
   * (no part was picked), it points at the media display's own buttons.
   */
  tourPart: null | string;
  /**
   * The tour's step (see ZoomDisplaySetupTour): with a part, its button to
   * show Zoom, then the media display again. Without one, 0 points at the
   * action island's media display button, the next ones at the Hide (or
   * Show) button in its menu. Null while the tour isn't running.
   */
  tourStep: null | number;
}

export const useZoomDisplaySetupStore = defineStore('zoom-display-setup', {
  actions: {
    close() {
      this.meeting = null;
    },
    endTour() {
      this.tourStep = null;
    },
    open(meeting: ZoomDisplaySetupMeeting, { again = false } = {}) {
      this.again = again;
      this.meeting = meeting;
    },
    startTour(part: null | string = null) {
      this.tourPart = part;
      this.tourStep = 0;
    },
  },
  getters: {
    tourActive: (state) => state.tourStep !== null,
  },
  state: (): Store => ({
    again: false,
    meeting: null,
    tourPart: null,
    tourStep: null,
  }),
});
