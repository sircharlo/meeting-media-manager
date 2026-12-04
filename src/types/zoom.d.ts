/**
 * One complete Zoom action, performed by the UI Automation helper
 * (uia_helper.py) that the Zoom Meeting Manager runs alongside M³.
 */
export type ZoomCommand = ZoomCommandBody & {
  /** Names learned so far (see ZoomKnownTitles); added to every command. */
  titles?: ZoomKnownTitles;
};

export interface ZoomCommandResult {
  admitted?: string[];
  /** `toggle-mic`/`toggle-video`: the button's name after switching. */
  after?: string;
  /** `set-participant-mic`: the "Ask to unmute" button's name, when first seen. */
  askToUnmuteTitle?: null | string;
  /**
   * `join-audio`: M³ couldn't tell "Join audio" from a microphone button
   * without a shortcut, and pressed nothing for good: the user is asked.
   */
  audioStateUnknown?: boolean;
  /** `toggle-mic`/`toggle-video`: the button's name before switching. */
  before?: string;
  /** `set-participant-mic`: what the row's microphone button said. */
  buttonTitle?: string;
  /** Whether the action changed anything (false: already in that state). */
  changed?: boolean;
  /**
   * Technical detail for logs, when the helper couldn't start: see
   * ZoomHelperStartResult.
   */
  detail?: string;
  diagnosis?: ZoomDiagnosis;
  /** The `ping` command's echo, to check the helper's text encoding. */
  echo?: null | string;
  /** `share-entries`, `panel-entries`, `share-toolbar-entries`: the buttons to pick from. */
  entries?: string[];
  /** A short machine-readable reason, e.g. `meeting-not-found`. */
  error?: string;
  /**
   * `learn-hand-raised`: Zoom's plain Raise hand button's name (in the
   * toolbar or its "More" menu), on accounts where reactions are turned off
   * and Zoom shows that button instead of its React button.
   */
  handButtonTitle?: null | string;
  /** `test-mute-all-entry`: whether the entry picked asked to confirm muting everyone. */
  isMuteAll?: boolean;
  /** `window-layout`: where Zoom's meeting windows are. */
  layout?: ZoomWindowLayout;
  /** Names of Zoom's controls the action saw for the first time. */
  learned?: ZoomKnownTitles;
  /** `set-participant-mic`/`lower-participant-hand`: the "Lower hand" button's name, seen on that row. */
  lowerHandTitle?: null | string;
  meeting?: ZoomMeetingState;
  /** `share-entries`: Share candidates from the toolbar's "More" menu. */
  moreEntries?: string[];
  ok: boolean;
  /** `test-share-picker`: whether Zoom's share picker opened. */
  opened?: boolean;
  /** `original-sound-probe`: what Zoom shows that could be its Original sound control. */
  originalSound?: ZoomOriginalSoundProbe;
  participants?: ZoomParticipantRow[];
  /** `learn-hand-raised`: how Zoom marks a raised hand, in its language. */
  phrase?: null | string;
  /** `test-share-picker`: why Zoom's share picker didn't open. */
  pickerError?: string;
  /** `place-windows`: where each window ended up. */
  placed?: ZoomPlacedWindows;
  /** `set-participant-mic`: whether the button was pressed at all. */
  pressed?: boolean;
  /**
   * `test-share-picker`, when the picker didn't open: how Share was pressed
   * (`toolbar`, `more`, `shortcut`), or `open` for a picker already open.
   */
  pressedVia?: null | string;
  /** `test-share-picker`, when the picker didn't open: how many times Share was pressed. */
  presses?: number;
  /** `raised-hands`: who in the meeting has their hand raised. */
  raisedHands?: string[];
  /** `learn-hand-raised`: the Reactions button's name, when seen. */
  reactButtonTitle?: null | string;
  /**
   * `second-window-full-screen`: where Zoom's second window was, and
   * whether it now fills the screen asked for.
   */
  secondWindow?: ZoomSecondWindowResult;
  /**
   * On failure, and from the `snapshot` command: what Zoom showed, for error
   * reports (nothing personal).
   */
  snapshot?: ZoomFailureSnapshot;
  /** `test-stop-share-entry`: whether the entry picked stopped sharing. */
  stopped?: boolean;
  title?: null | string;
  version?: number;
  /** `test-share-picker`: whether M³'s media window was offered. */
  windowListed?: boolean;
  /** `test-share-picker`: whether sharing would select M³'s media window. */
  windowSelected?: boolean;
  /**
   * `test-share-picker`, when the picker didn't open: classes of the Zoom
   * windows the press left open that couldn't be closed (in the user's way).
   */
  windowsLeft?: string[];
  /** `test-share-picker`, when the picker didn't open: classes of the Zoom windows the press opened. */
  windowsOpened?: string[];
}

export type ZoomCommandType = ZoomCommand['type'];

/** What the setup assistant checks in Zoom (the `diagnose` command). */
export interface ZoomDiagnosis {
  audioJoined?: boolean;
  /** The mute-everyone button: only for the meeting's host and co-hosts. */
  hostControls?: boolean;
  meeting: boolean;
  /** The panel is open but "Mute all" wasn't found: the user can point M³ to it (if host). */
  muteAllButtonMissing?: boolean;
  /** Whether the Participants button couldn't be found: the user can point M³ to it. */
  participantsButtonMissing?: boolean;
  participantsPanel?: boolean;
  toolbar?: boolean;
  videoButton?: boolean;
  videoTitle?: null | string;
}

/**
 * What the helper saw in Zoom when an action failed (or when asked, with the
 * `snapshot` command), attached to error reports so breakage in any Zoom
 * version or language can be understood. Zoom's own labels only: no window
 * titles, no participant names.
 */
export interface ZoomFailureSnapshot {
  /**
   * Zoom's other windows (dialogs in the way), keyed by class and size, with
   * the names of their buttons, menu entries, checkboxes and tabs.
   */
  dialogs?: Record<string, string[]>;
  error?: string;
  meeting?: boolean;
  /** Names of the buttons under the participants list. */
  panelRow?: string[];
  participantsPanelOpen?: boolean;
  /** While sharing: names of the share toolbar's controls. */
  shareToolbar?: string[];
  sharing?: boolean;
  titles?: ZoomKnownTitles;
  /** Names of the meeting toolbar's buttons. */
  toolbar?: string[];
  toolbarMenus?: string[];
  toolbarVisible?: boolean;
  /** Classes of Zoom's visible windows. */
  windows?: string[];
  zoomVersion?: null | string;
}

export interface ZoomHelperStartResult {
  /**
   * Technical detail for logs, e.g. a compiler error, or the exit code and
   * what PowerShell printed before it stopped.
   */
  detail?: string;
  /**
   * Why the helper couldn't start: `windows-only`, `powershell-not-found`,
   * `powershell-restricted`, `powershell-broken` (PowerShell itself fails
   * to start), `helper-blocked` (Windows App Control refuses the files the
   * helper generates), `helper-not-compiled`, `helper-start-timeout`,
   * `helper-exited`.
   */
  error?: string;
  ok: boolean;
}

/**
 * Names of Zoom's controls in the user's Zoom language, as learned so far.
 * Sent with every command, so the helper finds controls by name rather than
 * by Zoom's keyboard shortcuts (which the user may have changed); what a
 * command learns anew comes back in its result's `learned`.
 */
export interface ZoomKnownTitles {
  /** The first toolbar button while not joined to computer audio. */
  joinAudio?: null | string;
  micOff?: null | string;
  micOn?: null | string;
  /** The participants panel's "Mute all" button. */
  muteAll?: null | string;
  /** The Participants button, in the toolbar or Zoom's "More" menu. */
  participants?: null | string;
  /**
   * The participants panel's title, which is also its entry's in Zoom's
   * "More" menu, where the toolbar's button can read otherwise.
   */
  participantsPanel?: null | string;
  /** The share toolbar's "Stop share" button. */
  stopShare?: null | string;
}

export interface ZoomLayoutDisplay {
  bounds: { height: number; width: number; x: number; y: number };
  id: number;
}

/**
 * How M³ arranges its main window and Zoom's meeting window (set in the
 * Zoom setup assistant; kept per computer, since it's about its screens).
 */
export interface ZoomLayoutPreferences {
  /** Zoom on a screen of its own (when it's not M³'s). */
  alone: boolean;
  /**
   * Zoom's screen: Electron's display id, and its bounds (in DIPs) to find
   * it again should the id change. Null: M³'s screen.
   */
  display: null | ZoomLayoutDisplay;
  /** Whether M³ arranges the windows at all. */
  enabled: boolean;
  /** Put Zoom back when it moves or changes size on its own. */
  keepInPlace: boolean;
  /** With Zoom on its own screen: M³ fills its own (else it stays put). */
  m3Fills: boolean;
  /** M³ on the left (on top, on a portrait screen). */
  m3First: boolean;
  /** M³'s share of the screen when they share one, from 0 to 1. */
  m3Share: number;
  /** Open Zoom's participants list when the meeting starts, then arrange. */
  openParticipants: boolean;
  /** Snap them side by side with Windows' own snapping, as a user would. */
  /**
   * While sharing (Zoom then hides its meeting window), open Zoom's
   * participants list in a window of its own, at Zoom's spot.
   */
  showParticipantsWhileSharing: boolean;
  snapWithWindows: boolean;
}

/**
 * The screens M³'s presentation windows take, as M³ is set up (by Electron
 * display id): never Zoom's nor M³'s; Zoom's second window goes over the
 * media window's.
 */
export interface ZoomLayoutScreens {
  media: null | number;
  presentation: number[];
}

/**
 * Where the windows go, worked out by the main process from the layout
 * preferences and the screens connected now (physical pixels).
 */
export interface ZoomLayoutTargets {
  /** The screen Zoom goes on, after any fallback. */
  displayId: number;
  /**
   * The screen chosen for Zoom isn't usable now (not connected, or the media
   * window fills it): Zoom shares M³'s screen instead.
   */
  fallback: boolean;
  m3?: ZoomScreenRect;
  m3Handle?: number;
  /** Zoom's second window: over the media window's screen, full screen. */
  second?: ZoomScreenRect;
  /** Side by side, for Windows' own snapping (null: not asked, or top/bottom). */
  snap: 'zoom-left' | 'zoom-right' | null;
  zoom: ZoomScreenRect;
}

export interface ZoomMeetingState {
  /** Unknown (null) when Zoom's toolbar can't be read (in its mini view). */
  audioJoined?: boolean | null;
  /** Classes of Zoom's other open windows: dialogs that may be in the way. */
  dialogs?: string[];
  found: boolean;
  handle?: number;
  /**
   * The microphone button's name, in the user's Zoom language (null until
   * computer audio is joined, or when Zoom's toolbar can't be read).
   */
  micTitle?: null | string;
  /** Zoom's mini view: a thumbnail in place of the meeting window (actions bring it back). */
  miniView?: boolean;
  participantsPanelOpen?: boolean;
  sharing: boolean;
  title?: string;
  /**
   * Whether Zoom shows its toolbar, which it hides a few seconds after the
   * mouse leaves it (M³ reads it either way).
   */
  toolbarVisible?: boolean;
  /** The video button's name, in the user's Zoom language. */
  videoTitle?: null | string;
  /** Zoom's version: a change means Zoom was updated since the names were learned. */
  zoomVersion?: null | string;
}

/**
 * What Zoom shows that could be its "Original sound for musicians" control
 * (the `original-sound-probe` command), reported once a session to learn
 * where each Zoom version offers it before M³ can keep it on. Zoom's own
 * labels only: no device names, nothing in a video tile or a list, no name
 * with a participant's in it, nothing from the meeting details.
 */
export interface ZoomOriginalSoundProbe {
  audioMenu?: ZoomProbedAudioMenu;
  /**
   * Whether Zoom showed its meeting bars: Zoom 6.5's Original sound button,
   * in its top bar, is only listed then.
   */
  barsShown?: boolean;
  error?: string;
  /** Names of the meeting window's controls and texts, shown or hidden. */
  meetingControls?: string[];
  /** While sharing: names of the share toolbar's controls. */
  shareToolbar?: string[];
  sharing?: boolean;
  zoomVersion?: null | string;
}

export interface ZoomParticipantRow {
  /** Everything Zoom says about the row, in the user's Zoom language. */
  details: string;
  name: string;
  section: 'meeting' | 'waiting';
}

/**
 * Where `place-windows` put each window (what's visible of it, in physical
 * pixels): it may differ from what was asked, as Zoom keeps a minimum size.
 */
export interface ZoomPlacedWindows {
  m3?: ZoomScreenRect;
  participants?: ZoomScreenRect;
  second?: ZoomScreenRect;
  /** Whether Windows' own snapping put Zoom and M³ side by side. */
  snapped: boolean;
  zoom?: ZoomScreenRect;
}

/**
 * Zoom's audio menu, opened by the probe and closed again: how many entries
 * each group has (microphones, speakers, then Zoom's own), and the names of
 * all but the first two groups, whole: Zoom puts an option's state at the
 * end of its name (Zoom 7.2.1: "Original sound for musicians, Unchecked").
 */
export interface ZoomProbedAudioMenu {
  /** Whether Zoom closed the menu itself before the probe did. */
  closedByZoom?: boolean;
  groups?: number[];
  /** Whether the menu was still open after the probe's Escape. */
  leftOpen?: boolean;
  names?: string[];
  /** How long the menu took to open, from the share toolbar. */
  openedAfterMs?: number;
  /** Why the menu wasn't read, e.g. `audio not joined`. */
  unread?: string;
  via?: 'meeting-toolbar' | 'share-toolbar';
}

/** A rectangle on screen, in physical pixels (not Electron's DIPs). */
export interface ZoomScreenRect {
  height: number;
  width: number;
  x: number;
  y: number;
}

/**
 * What `second-window-full-screen` found and did with Zoom's second window
 * (with Zoom's "Dual window" meeting view on, "Use dual monitors" in older
 * versions).
 */
export interface ZoomSecondWindowResult {
  /**
   * Where it was: full screen on the screen asked for already, full
   * screen on another screen, or in a window (sized to a screen, maybe).
   */
  before: 'elsewhere' | 'full-screen' | 'windowed';
  /** What's visible of it now (physical pixels). */
  frame: ZoomScreenRect;
  /**
   * Whether it's now full screen on the screen asked for: covering it,
   * taskbar included, without its title bar.
   */
  fullScreen: boolean;
  /**
   * How it was put full screen: it already was, a double-click sent to it,
   * or a real one (the mouse moved there and back); null if it wasn't.
   */
  via: 'already' | 'click' | 'posted' | null;
}

/** Test participants joined by scripts/zoom-live/participants.mjs. */
export interface ZoomTestParticipant {
  audioConnected?: boolean;
  error?: string;
  events: ZoomTestParticipantEvent[];
  micMuted?: boolean | null;
  name: string;
  phase:
    'blocked' | 'error' | 'in-meeting' | 'joining' | 'left' | 'waiting-room';
  unmuteRequestPolicy?: 'accept' | 'ignore';
}

export type ZoomTestParticipantAction =
  | 'accept-unmute-requests'
  | 'ignore-unmute-requests'
  | 'leave'
  | 'lower-hand'
  | 'mute'
  | 'raise-hand'
  | 'reset-events'
  | 'try-unmute';

export interface ZoomTestParticipantEvent {
  at: number;
  type:
    | 'audio-rejoined'
    | 'hand-lowered'
    | 'hand-raised'
    | 'unmute-blocked'
    | 'unmute-request-accepted'
    | 'unmute-requested';
}

export type ZoomTestParticipantsRequest =
  | { action: ZoomTestParticipantAction; index?: number; type: 'action' }
  | { count: number; type: 'start' }
  | { type: 'state' }
  | { type: 'stop' };

export interface ZoomTestParticipantsResponse {
  error?: string;
  /** The meeting the participants join (from .env.zoom-test). */
  meetingId?: string;
  ok: boolean;
  participants?: ZoomTestParticipant[];
}

/** Where Zoom's meeting windows are, from the `window-layout` command. */
export interface ZoomWindowLayout {
  /** The meeting window (with the toolbar); null when hidden or closed. */
  meeting: null | ZoomWindowState;
  miniView: boolean;
  /**
   * Zoom's participants list in a window of its own: opened by M³ while
   * sharing (`share-participants`), or popped out by the user for good.
   */
  participants: null | ZoomWindowState;
  /** Zoom's second window, with its "Use dual monitors" setting on. */
  second: null | ZoomWindowState;
  sharing: boolean;
  /** How long ago the user last moved or resized that participants list. */
  userMovedListMsAgo: null | number;
  /** How long ago the user last moved or resized a meeting window themselves. */
  userMovedMsAgo: null | number;
  /** Whether the user is moving or resizing a meeting window right now. */
  userMoving: boolean;
}

export interface ZoomWindowState {
  /** Whether Windows counts it as snapped. */
  arranged: boolean;
  /** What's visible of the window, without its invisible resize border. */
  frame: ZoomScreenRect;
  /** Whether it covers its whole screen, taskbar included. */
  fullScreen: boolean;
  handle: number;
  maximized: boolean;
  minimized: boolean;
}

type ZoomCommandBody =
  | {
      /**
       * Never uses the mouse, should Zoom ignore the double-clicks sent to
       * its window: for M³ putting it back unasked (nothing on screen says
       * M³ is operating Zoom then).
       */
      postedOnly?: boolean;
      /** The screen it goes full screen on: the media window's (physical pixels). */
      screen: ZoomScreenRect;
      type: 'second-window-full-screen';
    }
  | {
      /**
       * Only reads the participants panel if it's open already, pressing
       * and bringing back nothing (no `participants` while it's closed).
       */
      peek?: boolean;
      /**
       * Opens the panel through its button even if it's open: closed
       * through it first (the setup assistant's test of a picked entry).
       */
      reopen?: boolean;
      type: 'participants';
    }
  | {
      /**
       * Opens the participants panel through its button even if it's open:
       * closed through it first (the setup assistant's own checks).
       */
      reopenParticipants?: boolean;
      type: 'diagnose';
    }
  | {
      /**
       * Zoom's plain Raise hand button's name, once learned (accounts without
       * reactions, where Zoom shows that button instead of React).
       */
      handRaiseTitle: null | string;
      reactButtonTitle: null | string;
      type: 'learn-hand-raised';
    }
  | {
      /** The "Ask to unmute" button name once learned. */
      askToUnmuteTitle: null | string;
      /** The "Lower hand" button name once learned. */
      lowerHandTitle: null | string;
      micOffTitle: null | string;
      micOnTitle: null | string;
      name: string;
      /** How Zoom marks a raised hand (learned); skips rows without one. */
      phrase: null | string;
      type: 'lower-participant-hand';
    }
  | {
      /** The "Ask to unmute" button name once learned. */
      askToUnmuteTitle: null | string;
      /** The learned "Lower hand" button name, never to be pressed here. */
      lowerHandTitle: null | string;
      /** The host's own "Unmute" button name. */
      micOffTitle: null | string;
      /** The host's own "Mute" button name, to tell muted from unmuted. */
      micOnTitle: null | string;
      name: string;
      on: boolean;
      /** How Zoom marks a raised hand (learned): a raised-hand row is only
       * read when the "Lower hand" button's name is known too. */
      phrase: null | string;
      type: 'set-participant-mic';
    }
  | {
      /** Where M³'s main window goes, and its window handle. */
      m3?: ZoomScreenRect;
      m3Handle?: number;
      /** Where Zoom's participants list goes, in a window of its own while sharing. */
      participants?: ZoomScreenRect;
      /** Where Zoom's second window goes (with "Use dual monitors" on). */
      second?: ZoomScreenRect;
      /** Snap Zoom and M³ side by side with Windows first. */
      snap?: 'zoom-left' | 'zoom-right' | null;
      type: 'place-windows';
      zoom?: ZoomScreenRect;
    }
  | { allowSelfUnmute: boolean; type: 'mute-all' }
  | { assumeAudioJoined?: boolean; type: 'toggle-mic' }
  | { echo?: string; type: 'ping' }
  | { name: string; type: 'inspect-participant' }
  | { names: string[]; type: 'admit' }
  | {
      offTitle: null | string;
      on: boolean;
      onTitle: null | string;
      type: 'set-mic';
    }
  | {
      offTitle: null | string;
      on: boolean;
      onTitle: null | string;
      type: 'set-video';
    }
  | { phrase: null | string; type: 'raised-hands' }
  | { reveal?: boolean; type: 'meeting' }
  | {
      shareButtonTitle: null | string;
      type: 'start-share';
      windowTitle: string;
    }
  | {
      shareButtonTitle: null | string;
      type: 'test-share-picker';
      windowTitle: string;
    }
  | { title: string; type: 'test-mute-all-entry' }
  | { title: string; type: 'test-stop-share-entry' }
  | { type: 'ask-all-to-unmute' }
  /**
   * `reveal` brings the meeting window back from Zoom's mini view to read
   * the audio and video states (Zoom's toolbar is read even while hidden);
   * without it, nothing on screen changes.
   */
  | { type: 'join-audio' }
  | { type: 'leave-audio' }
  | { type: 'mic-title' }
  | { type: 'original-sound-probe' }
  | { type: 'panel-entries' }
  | { type: 'share-entries' }
  | { type: 'share-participants' }
  | { type: 'share-toolbar-entries' }
  | { type: 'snapshot' }
  | { type: 'stop-share' }
  | { type: 'toggle-video' }
  | { type: 'video-title' }
  | { type: 'window-layout' };
