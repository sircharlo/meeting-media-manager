import type { ZoomMeetingState } from 'src/types';

import { defineStore } from 'pinia';
import { useCurrentStateStore } from 'stores/current-state';

// The Zoom Meeting Manager's state for this M³ session (not persisted): the
// startup check's progress, and whether a failed check paused the Zoom
// automations, which then stay paused until M³ restarts or a check passes
// (or the setup assistant's checks and test do).

export interface ZoomAutomationPause {
  congregationId: string;
  /**
   * The user chose not to have Zoom tested before the meeting: M³ leaves
   * Zoom alone for it, until they ask for a check (Test again) or the day is
   * over (see endDeclinedPause).
   */
  declined?: boolean;
  /**
   * Zoom's buttons no longer read as M³ learned them (its language was
   * changed, or it was updated): only the setup assistant, learning them
   * again, fixes it.
   */
  namesChanged: boolean;
  /** i18n keys of what failed, to show the user. */
  problems: string[];
}

/** What a failed check found, as DialogZoomCheckResult shows it. */
export interface ZoomFailedCheck {
  /** What didn't work, and that M³ won't operate Zoom until a check passes. */
  caption: string;
  /** Zoom's buttons no longer read as learned: the setup assistant fixes it. */
  relearn: boolean;
}

interface Store {
  /**
   * How many times the user stopped an automation this session: a run can
   * tell it was stopped even once it's over (abortRun clears cancelRequested).
   */
  cancellations: number;
  /** The user asked for the running automation to stop. */
  cancelRequested: boolean;
  /** Congregations whose Zoom was checked today. */
  checkedCongregations: string[];
  /** A check waits for the user's go-ahead (see DialogZoomCheckPrompt). */
  checkPrompt: boolean;
  /**
   * After a question nobody answered, automatic checks don't ask again
   * before this time (ms since the epoch; 0: whenever).
   */
  checkPromptSnoozedUntil: number;
  /**
   * A check is under way, from its first look at Zoom to its result,
   * including while it waits for the user's go-ahead (see checkingZoom).
   */
  checkRunning: boolean;
  /**
   * The last failed check's result, shown over the whole window (see
   * DialogZoomCheckResult) until closed; null: none showing.
   */
  failedCheck: null | ZoomFailedCheck;
  /**
   * What the last look at Zoom found (null: not looked yet, or Zoom's
   * helper couldn't tell), for the action island's Zoom button.
   */
  meeting: null | ZoomMeetingState;
  /**
   * The meeting starts soon and no Zoom meeting is open (see
   * DialogZoomMeetingMissing).
   */
  meetingMissing: boolean;
  pause: null | ZoomAutomationPause;
  /** How many nested automation runs are going (0: none). */
  runDepth: number;
  /** i18n key of the outermost run going, shown on the overlay. */
  runLabel: null | string;
  /** i18n key of the Zoom action running right now. */
  runStep: null | string;
}

// A run that outlives this is force-ended: whatever it was doing, the
// overlay must never stay up for good.
const RUN_WATCHDOG_MS = 5 * 60 * 1000;
let runWatchdog: ReturnType<typeof setTimeout> | undefined;

export const useZoomStateStore = defineStore('zoom-state', {
  actions: {
    /** Force-ends the run (and whatever nested runs it holds). */
    abortRun() {
      clearTimeout(runWatchdog);
      runWatchdog = undefined;
      this.runDepth = 0;
      this.runLabel = null;
      this.runStep = null;
      this.cancelRequested = false;
    },
    /** A Zoom automation that moves the mouse or focus starts. */
    beginRun(labelKey: string) {
      if (this.runDepth === 0) {
        this.runLabel = labelKey;
        this.cancelRequested = false;
        clearTimeout(runWatchdog);
        runWatchdog = setTimeout(() => {
          this.abortRun();
        }, RUN_WATCHDOG_MS);
      }
      this.runDepth++;
    },
    /** The user's answer came back: nothing left to ask (see askForCheck). */
    closeCheckPrompt() {
      this.checkPrompt = false;
    },
    closeFailedCheck() {
      this.failedCheck = null;
    },
    closeMissingMeeting() {
      this.meetingMissing = false;
    },
    /**
     * A new day: the automations the user turned off for a meeting, by
     * skipping its check, come back on for the next one. Paused by a failed
     * check, they stay paused until a check passes.
     */
    endDeclinedPause() {
      if (this.pause?.declined) this.pause = null;
    },
    endRun() {
      if (this.runDepth === 0) return;
      this.runDepth--;
      if (this.runDepth === 0) this.abortRun();
    },
    pauseAutomations(
      congregationId: string,
      problems: string[],
      namesChanged = false,
      declined = false,
    ) {
      this.pause = declined
        ? { congregationId, declined, namesChanged, problems }
        : { congregationId, namesChanged, problems };
    },
    /** Asks the user whether M³ may test Zoom now (see askForCheck). */
    promptForCheck() {
      this.checkPrompt = true;
    },
    requestCancel() {
      if (this.runDepth === 0) return;
      this.cancelRequested = true;
      this.cancellations++;
    },
    resumeAutomations() {
      this.pause = null;
    },
    setMeeting(meeting: null | ZoomMeetingState) {
      this.meeting = meeting;
    },
    setRunStep(stepKey: null | string) {
      if (this.runDepth > 0) this.runStep = stepKey;
    },
    /** Shows a failed check's result (see DialogZoomCheckResult). */
    showFailedCheck(result: ZoomFailedCheck) {
      this.failedCheck = result;
    },
    /** Says that no Zoom meeting is open (see DialogZoomMeetingMissing). */
    showMissingMeeting() {
      this.meetingMissing = true;
    },
  },
  getters: {
    /** Whether a failed check paused the current congregation's automations. */
    automationsPaused: (state) =>
      !!state.pause &&
      state.pause.congregationId === useCurrentStateStore().currentCongregation,
    /** Whether the user turned the automations off for this meeting. */
    checkDeclined(): boolean {
      return this.automationsPaused && !!this.pause?.declined;
    },
    /**
     * Whether a check is looking at or testing Zoom: not while it only waits
     * for the user's go-ahead.
     */
    checkingZoom: (state) => state.checkRunning && !state.checkPrompt,
    /** Whether they're paused until the setup assistant relearns Zoom's names. */
    relearnNeeded(): boolean {
      return this.automationsPaused && !!this.pause?.namesChanged;
    },
    runActive: (state) => state.runDepth > 0,
  },
  state: (): Store => ({
    cancellations: 0,
    cancelRequested: false,
    checkedCongregations: [],
    checkPrompt: false,
    checkPromptSnoozedUntil: 0,
    checkRunning: false,
    failedCheck: null,
    meeting: null,
    meetingMissing: false,
    pause: null,
    runDepth: 0,
    runLabel: null,
    runStep: null,
  }),
});
