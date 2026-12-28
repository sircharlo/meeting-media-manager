import type {
  ZoomCommand,
  ZoomCommandResult,
  ZoomParticipantRowSeen,
} from 'src/types';
import type {
  MediaPlayingState,
  MediaPlayingStateAction,
} from 'stores/current-state';

import { MEDIA_WINDOW_TITLE } from 'src/constants/zoom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { effectScope, nextTick, reactive } from 'vue';

import type { HostMicPlayback } from '../zoom';

const currentSettings = {
  obsEnable: false,
  zoomEnable: false,
  zoomHandButtonTitle: null as null | string,
  zoomHandRaisedPhrase: null as null | string,
  zoomJoinAudioTitle: null as null | string,
  zoomLearnedVersion: null as null | string,
  zoomMeetingManagerAutoLaunchMeeting: false,
  zoomMeetingManagerAutomateMeetingAudioSettings: false,
  zoomMeetingManagerAutomatePostMeetingAudioSettings: false,
  zoomMeetingManagerEnable: true,
  zoomMeetingManagerMeetingId: '123 456 7890' as null | string,
  zoomMeetingManagerMuteHostMicDuringMedia: false,
  zoomMeetingManagerPostMeetingAskToUnmute: true,
  zoomMicOffTitle: 'Unmute' as null | string,
  zoomMicOnTitle: 'Mute' as null | string,
  zoomMuteAllTitle: null as null | string,
  zoomParticipantsButtonTitle: null as null | string,
  zoomParticipantsPanelTitle: null as null | string,
  zoomReactButtonTitle: null as null | string,
  zoomShareButtonTitle: 'Share' as null | string,
  zoomStopShareTitle: null as null | string,
  zoomVideoOffTitle: 'Start Video' as null | string,
  zoomVideoOnTitle: 'Stop Video' as null | string,
};

const { dateMocks, notifyMock, sentryMocks, updateChecklistMock } = vi.hoisted(
  () => ({
    dateMocks: {
      getMeetingStartToday: vi.fn((): Date | null => null),
      isMemorialDay: vi.fn(() => false),
    },
    notifyMock: vi.fn(),
    sentryMocks: {
      addBreadcrumb: vi.fn(),
      captureMessage: vi.fn(),
    },
    updateChecklistMock: vi.fn(),
  }),
);

vi.mock('src/helpers/date', () => dateMocks);

vi.mock('@sentry/vue', () => sentryMocks);

const AT_REST = {
  action: '' as MediaPlayingStateAction,
  currentPosition: 0,
  duration: 0,
  playbackConfirmedToken: 0,
  playbackRate: 1,
  playToken: 0,
  shouldLoop: false,
  url: '',
};

const mediaPlaying = reactive({ ...AT_REST });

vi.mock('stores/app-settings', () => ({
  useAppSettingsStore: () => ({
    screenPreferences: { preferWindowed: false },
  }),
}));

vi.mock('stores/current-state', () => ({
  useCurrentStateStore: () => ({ currentSettings, mediaPlaying }),
}));

const zoomState = {
  abortRun: vi.fn(() => {
    zoomState.runDepth = 0;
    zoomState.runLabel = null;
    zoomState.cancelRequested = false;
  }),
  automationsPaused: false,
  beginRun: vi.fn((label: string) => {
    if (zoomState.runDepth === 0) zoomState.runLabel = label;
    zoomState.runDepth++;
  }),
  cancelRequested: false,
  endRun: vi.fn(() => {
    zoomState.runDepth = Math.max(0, zoomState.runDepth - 1);
    if (zoomState.runDepth === 0) {
      zoomState.runLabel = null;
      zoomState.cancelRequested = false;
    }
  }),
  meeting: null as unknown,
  relearnNeeded: false,
  requestCancel: vi.fn(() => {
    zoomState.cancelRequested = true;
  }),
  get runActive() {
    return zoomState.runDepth > 0;
  },
  runDepth: 0,
  runLabel: null as null | string,
  setMeeting: vi.fn((meeting: unknown) => {
    zoomState.meeting = meeting;
  }),
  setRunStep: vi.fn(),
};

vi.mock('stores/zoom-state', () => ({
  useZoomStateStore: () => zoomState,
}));

const { platformIs } = vi.hoisted(() => ({ platformIs: { mac: false } }));
vi.mock('quasar', () => ({
  Dialog: { create: vi.fn(() => ({ onOk: vi.fn() })) },
  Platform: { is: platformIs },
}));

vi.mock('src/helpers/error-catcher', () => ({ errorCatcher: vi.fn() }));

vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: notifyMock,
}));

vi.mock('src/helpers/keyboard-shortcuts', () => ({
  sendKeyboardShortcut: vi.fn(),
}));

vi.mock('src/helpers/meeting-quick-actions', () => ({
  updateChecklistFromZoom: updateChecklistMock,
}));

const zoomCommandMock =
  vi.fn<(command: ZoomCommand) => Promise<ZoomCommandResult>>();
const launchZoomMeetingMock = vi.fn();
const restartZoomHelperMock = vi.fn(async () => ({ ok: true }));
const getInstalledZoomVersionMock = vi.fn(
  async (): Promise<null | string> => null,
);

let meetingFound = true;
let zoomSharing = false;
let failing: Partial<Record<ZoomCommand['type'], string>> = {};

const commandTypes = () => zoomCommandMock.mock.calls.map(([c]) => c.type);

beforeEach(() => {
  vi.clearAllMocks();
  // The media-share bookkeeping lives in the module: start each test afresh.
  vi.resetModules();
  meetingFound = true;
  zoomSharing = false;
  failing = {};
  dateMocks.getMeetingStartToday.mockReturnValue(null);
  dateMocks.isMemorialDay.mockReturnValue(false);
  zoomState.meeting = null;
  zoomState.automationsPaused = false;
  zoomState.relearnNeeded = false;
  zoomState.cancelRequested = false;
  zoomState.runDepth = 0;
  zoomState.runLabel = null;
  Object.assign(mediaPlaying, AT_REST);
  Object.assign(currentSettings, {
    zoomAutoFocusMediaWindow: false,
    zoomEnable: false,
    zoomMeetingManagerAutoLaunchMeeting: false,
    zoomMeetingManagerAutomateMediaSharing: false,
    zoomMeetingManagerAutomateMeetingAudioSettings: false,
    zoomMeetingManagerAutomatePostMeetingAudioSettings: false,
    zoomMeetingManagerMuteHostMicDuringMedia: false,
    zoomMeetingManagerPostMeetingAskToUnmute: true,
    zoomMicOffTitle: 'Unmute',
    zoomMicOnTitle: 'Mute',
    zoomScreenShareShortcut: null,
    zoomVideoOffTitle: 'Start Video',
    zoomVideoOnTitle: 'Stop Video',
  });
  zoomCommandMock.mockImplementation(async (command) => {
    if (command.type === 'meeting') {
      return {
        meeting: { found: meetingFound, sharing: zoomSharing },
        ok: true,
      };
    }
    const error = failing[command.type];
    if (error) return { error, ok: false };
    if (command.type === 'start-share') zoomSharing = true;
    if (command.type === 'stop-share') zoomSharing = false;
    return { changed: true, ok: true };
  });
  getInstalledZoomVersionMock.mockResolvedValue(null);
  vi.stubGlobal('electronApi', {
    focusMediaWindow: vi.fn(),
    getInstalledZoomVersion: getInstalledZoomVersionMock,
    launchZoomMeeting: launchZoomMeetingMock,
    restartZoomHelper: restartZoomHelperMock,
    zoomCommand: zoomCommandMock,
  });
});

describe('Zoom meeting automation', () => {
  it('applies the in-meeting settings in order, when enabled', async () => {
    currentSettings.zoomMeetingManagerAutomateMeetingAudioSettings = true;
    const { automateZoomMeetingSettings } = await import('../zoom');

    await automateZoomMeetingSettings();

    expect(commandTypes()).toEqual([
      'meeting',
      'join-audio',
      'set-mic',
      'set-video',
      'mute-all',
    ]);
    expect(zoomCommandMock).toHaveBeenCalledWith({
      offTitle: 'Unmute',
      on: true,
      onTitle: 'Mute',
      titles: expect.any(Object),
      type: 'set-mic',
    });
    expect(zoomCommandMock).toHaveBeenCalledWith({
      offTitle: 'Start Video',
      on: true,
      onTitle: 'Stop Video',
      titles: expect.any(Object),
      type: 'set-video',
    });
    expect(zoomCommandMock).toHaveBeenCalledWith({
      allowSelfUnmute: false,
      titles: expect.any(Object),
      type: 'mute-all',
    });
  });

  it('applies the before/after-meeting settings in order, when enabled', async () => {
    currentSettings.zoomMeetingManagerAutomatePostMeetingAudioSettings = true;
    const { automateZoomPostMeetingSettings } = await import('../zoom');

    await automateZoomPostMeetingSettings();

    expect(commandTypes()).toEqual([
      'meeting',
      'leave-audio',
      'set-video',
      'mute-all',
      'ask-all-to-unmute',
    ]);
    expect(zoomCommandMock).toHaveBeenCalledWith({
      allowSelfUnmute: true,
      titles: expect.any(Object),
      type: 'mute-all',
    });
  });

  it('lets everyone unmute without asking them to, when that is turned off', async () => {
    currentSettings.zoomMeetingManagerAutomatePostMeetingAudioSettings = true;
    currentSettings.zoomMeetingManagerPostMeetingAskToUnmute = false;
    const { automateZoomPostMeetingSettings } = await import('../zoom');

    await automateZoomPostMeetingSettings();

    expect(commandTypes()).toEqual([
      'meeting',
      'leave-audio',
      'set-video',
      'mute-all',
    ]);
    expect(zoomCommandMock).toHaveBeenCalledWith({
      allowSelfUnmute: true,
      titles: expect.any(Object),
      type: 'mute-all',
    });
    expect(updateChecklistMock).not.toHaveBeenCalledWith({
      participantsMuted: false,
    });
  });

  it('asks everyone to unmute when told to, whatever the setting', async () => {
    currentSettings.zoomMeetingManagerPostMeetingAskToUnmute = false;
    const { runZoomPostMeetingSequence } = await import('../zoom');

    await runZoomPostMeetingSequence(undefined, true);

    expect(commandTypes()).toContain('ask-all-to-unmute');
  });

  it('does nothing when the matching setting is off', async () => {
    currentSettings.zoomMeetingManagerAutomateMeetingAudioSettings = true;
    const { automateZoomPostMeetingSettings } = await import('../zoom');

    await automateZoomPostMeetingSettings();

    expect(zoomCommandMock).not.toHaveBeenCalled();
  });

  it.each([
    ['after the meeting has started', -60, true],
    ['on a day without a meeting', null, true],
    // Its own schedule applies them then, after the startup check.
    ['before the meeting', 60, false],
  ])(
    'music starting %s (meeting in %s min) applies the before/after-meeting settings: %s',
    async (_when, minutesToStart, applied) => {
      currentSettings.zoomMeetingManagerAutomatePostMeetingAudioSettings = true;
      const now = new Date(2026, 9, 15, 19, 30);
      dateMocks.getMeetingStartToday.mockReturnValue(
        minutesToStart === null
          ? null
          : new Date(now.getTime() + minutesToStart * 60_000),
      );
      const { automateZoomSettingsOnMusicStart } = await import('../zoom');

      await automateZoomSettingsOnMusicStart(now);

      expect(commandTypes().includes('leave-audio')).toBe(applied);
    },
  );

  it('skips every step when no Zoom meeting is open', async () => {
    meetingFound = false;
    const { runZoomMeetingSequence } = await import('../zoom');

    const result = await runZoomMeetingSequence();

    expect(result).toEqual({ failedSteps: ['meeting'], ok: false });
    expect(commandTypes()).toEqual(['meeting']);
  });

  it('carries on past a failed step and reports it', async () => {
    failing = { 'join-audio': 'audio-not-joined' };
    const { runZoomMeetingSequence } = await import('../zoom');

    const result = await runZoomMeetingSequence();

    expect(result).toEqual({ failedSteps: ['join-audio'], ok: false });
    expect(commandTypes()).toContain('mute-all');
    // Something is left to do in Zoom by hand: it stays until closed.
    expect(notifyMock).toHaveBeenCalledWith(
      expect.objectContaining({
        group: 'zoom-automation',
        timeout: 0,
        type: 'negative',
      }),
    );
  });

  it('leaves the video alone, without failing, when its titles were never captured', async () => {
    failing = { 'set-video': 'video-titles-not-captured' };
    const { runZoomPostMeetingSequence } = await import('../zoom');

    const result = await runZoomPostMeetingSequence();

    expect(result).toEqual({ failedSteps: [], ok: true });
  });

  it('leaves the microphone alone, without failing, when its titles were never captured', async () => {
    failing = { 'set-mic': 'mic-titles-not-captured' };
    const { runZoomMeetingSequence } = await import('../zoom');

    const result = await runZoomMeetingSequence();

    expect(result).toEqual({ failedSteps: [], ok: true });
  });
});

describe('Zoom actions and the meeting checklist', () => {
  const checklistUpdates = () =>
    updateChecklistMock.mock.calls.map(([state]) => state);

  it('reports what the in-meeting settings did, step by step', async () => {
    const { runZoomMeetingSequence } = await import('../zoom');

    await runZoomMeetingSequence();

    expect(checklistUpdates()).toEqual([
      { audioJoined: true },
      { hostMicOn: true },
      { hostVideoOn: true },
      { participantsCanUnmute: false, participantsMuted: true },
    ]);
  });

  it('reports what the before/after-meeting settings did, step by step', async () => {
    const { runZoomPostMeetingSequence } = await import('../zoom');

    await runZoomPostMeetingSequence();

    expect(checklistUpdates()).toEqual([
      { audioJoined: false, hostMicOn: false },
      { hostVideoOn: false },
      { participantsCanUnmute: true, participantsMuted: true },
      { participantsMuted: false },
    ]);
  });

  it('reports nothing for a step that failed', async () => {
    failing = {
      'join-audio': 'audio-not-joined',
      'set-mic': 'audio-not-joined',
      'set-video': 'video-titles-not-captured',
    };
    const { runZoomMeetingSequence } = await import('../zoom');

    await runZoomMeetingSequence();

    expect(checklistUpdates()).toEqual([
      { participantsCanUnmute: false, participantsMuted: true },
    ]);
  });

  it('leaves the checklist alone during a self-test', async () => {
    const { runZoomMeetingSequence, withoutZoomFeedback } =
      await import('../zoom');

    await withoutZoomFeedback(() => runZoomMeetingSequence());

    expect(updateChecklistMock).not.toHaveBeenCalled();
    expect(notifyMock).not.toHaveBeenCalled();
  });
});

describe('Zoom media sharing', () => {
  it('shares the media window using the captured Share entry', async () => {
    const { startSharingMediaInZoom } = await import('../zoom');

    expect(await startSharingMediaInZoom()).toBe(true);
    expect(zoomCommandMock).toHaveBeenCalledWith({
      shareButtonTitle: 'Share',
      titles: expect.any(Object),
      type: 'start-share',
      windowTitle: MEDIA_WINDOW_TITLE,
    });
  });

  it('reports a share that did not start', async () => {
    failing = { 'start-share': 'share-picker-not-found' };
    const { startSharingMediaInZoom } = await import('../zoom');

    expect(await startSharingMediaInZoom()).toBe(false);
    expect(notifyMock).toHaveBeenCalledWith(
      expect.objectContaining({ group: 'zoom-sharing', type: 'negative' }),
    );
  });

  it('names the Share entry M³ looked for when sharing fails', async () => {
    failing = { 'start-share': 'share-picker-not-found' };
    const { startSharingMediaInZoom } = await import('../zoom');

    expect(await startSharingMediaInZoom()).toBe(false);

    // MMM-V2-3PQ: what M³ looked for, escaped, so it can be compared with
    // the names Zoom showed, which every Zoom report now carries.
    await vi.waitFor(() =>
      expect(sentryMocks.addBreadcrumb).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ expectedTitle: '"Share"' }),
          message: 'Zoom action failed: start-share',
        }),
      ),
    );
  });

  it('does not report a cancelled share as failed', async () => {
    failing = { 'start-share': 'cancelled' };
    const { startSharingMediaInZoom } = await import('../zoom');

    expect(await startSharingMediaInZoom()).toBe(false);
    expect(notifyMock).not.toHaveBeenCalled();
  });
});

describe('automated media sharing', () => {
  const minutesFromNow = (minutes: number) =>
    new Date(Date.now() + minutes * 60 * 1000);

  it('does not touch Zoom, nor say so, without a meeting open outside meeting time', async () => {
    meetingFound = false;
    const { automateZoomMediaSharing } = await import('../zoom');

    expect(await automateZoomMediaSharing(true)).toBe(false);

    expect(commandTypes()).toEqual(['meeting']);
    expect(zoomState.beginRun).not.toHaveBeenCalled();
    expect(notifyMock).not.toHaveBeenCalled();
  });

  it('warns that nothing was shared without a meeting open at meeting time', async () => {
    meetingFound = false;
    dateMocks.getMeetingStartToday.mockReturnValue(minutesFromNow(10));
    const { automateZoomMediaSharing } = await import('../zoom');

    expect(await automateZoomMediaSharing(true)).toBe(false);

    expect(commandTypes()).toEqual(['meeting']);
    expect(zoomState.beginRun).not.toHaveBeenCalled();
    expect(notifyMock).toHaveBeenCalledWith(
      expect.objectContaining({ group: 'zoom-sharing', type: 'warning' }),
    );
  });

  it("reports Zoom's helper not answering at meeting time as a failure", async () => {
    dateMocks.getMeetingStartToday.mockReturnValue(minutesFromNow(-30));
    zoomCommandMock.mockImplementation(async () => ({
      error: 'helper-not-running',
      ok: false,
    }));
    const { automateZoomMediaSharing } = await import('../zoom');

    expect(await automateZoomMediaSharing(true)).toBe(false);

    expect(zoomState.beginRun).not.toHaveBeenCalled();
    expect(notifyMock).toHaveBeenCalledWith(
      expect.objectContaining({
        group: 'zoom-sharing',
        timeout: 0,
        type: 'negative',
      }),
    );
  });

  it('shares under the overlay once a meeting is found', async () => {
    const labels: (null | string)[] = [];
    const respond = zoomCommandMock.getMockImplementation();
    zoomCommandMock.mockImplementation(async (command) => {
      labels.push(zoomState.runLabel);
      return respond?.(command) ?? { ok: false };
    });
    const { automateZoomMediaSharing } = await import('../zoom');

    expect(await automateZoomMediaSharing(true)).toBe(true);

    expect(commandTypes()).toEqual(['meeting', 'start-share']);
    expect(labels).toEqual([null, 'zoom-run-media-sharing-start']);
  });

  it('stops the share it started once the media stops', async () => {
    const { automateZoomMediaSharing } = await import('../zoom');

    await automateZoomMediaSharing(true);
    expect(await automateZoomMediaSharing(false)).toBe(true);

    expect(commandTypes()).toEqual([
      'meeting',
      'start-share',
      'meeting',
      'stop-share',
    ]);
  });

  it('waits for a share being started before stopping it', async () => {
    const { automateZoomMediaSharing } = await import('../zoom');

    const starting = automateZoomMediaSharing(true);
    const stopping = automateZoomMediaSharing(false);
    await Promise.all([starting, stopping]);

    expect(commandTypes()).toContain('stop-share');
    expect(zoomSharing).toBe(false);
  });

  it('starts sharing again after a stop that is still under way', async () => {
    const { automateZoomMediaSharing } = await import('../zoom');
    await automateZoomMediaSharing(true);

    const respond = zoomCommandMock.getMockImplementation();
    if (!respond) throw new Error('Missing Zoom command mock');
    let releaseStop!: () => void;
    const stopGate = new Promise<void>((resolve) => {
      releaseStop = resolve;
    });
    zoomCommandMock.mockImplementation(async (command) => {
      if (command.type === 'stop-share') await stopGate;
      return respond(command);
    });

    const stopping = automateZoomMediaSharing(false);
    await vi.waitFor(() => expect(commandTypes()).toContain('stop-share'));
    const restarting = automateZoomMediaSharing(true);
    releaseStop();
    await Promise.all([stopping, restarting]);

    expect(zoomSharing).toBe(true);
    expect(
      commandTypes().filter((type) => type === 'start-share'),
    ).toHaveLength(2);
  });

  it('leaves a share the user started alone, then and after the media', async () => {
    zoomSharing = true;
    const { automateZoomMediaSharing } = await import('../zoom');

    expect(await automateZoomMediaSharing(true)).toBe(true);
    expect(await automateZoomMediaSharing(false)).toBe(true);

    expect(commandTypes()).toEqual(['meeting']);
    expect(zoomState.beginRun).not.toHaveBeenCalled();
  });

  it('does not stop anything when nothing was shared', async () => {
    meetingFound = false;
    const { automateZoomMediaSharing } = await import('../zoom');

    await automateZoomMediaSharing(true);
    expect(await automateZoomMediaSharing(false)).toBe(true);

    expect(commandTypes()).toEqual(['meeting']);
    expect(zoomState.beginRun).not.toHaveBeenCalled();
  });

  it('skips stopping a share already stopped in Zoom', async () => {
    const { automateZoomMediaSharing } = await import('../zoom');

    await automateZoomMediaSharing(true);
    zoomSharing = false;
    await automateZoomMediaSharing(false);

    expect(commandTypes()).not.toContain('stop-share');
  });

  // Zoom moves its second window while sharing, for M³ to put back then
  // (see keepZoomSecondWindowOnTv).
  it.each([
    ['M³ stops it', false],
    ['it was stopped in Zoom already', true],
  ])('says when the share it started is over: %s', async (_, stoppedInZoom) => {
    const over = vi.fn();
    const { automateZoomMediaSharing, ZOOM_MEDIA_SHARE_STOPPED_EVENT } =
      await import('../zoom');
    globalThis.addEventListener(ZOOM_MEDIA_SHARE_STOPPED_EVENT, over);
    try {
      await automateZoomMediaSharing(true);
      expect(over).not.toHaveBeenCalled();
      if (stoppedInZoom) zoomSharing = false;

      await automateZoomMediaSharing(false);
      expect(over).toHaveBeenCalledTimes(1);

      // Nothing left to stop.
      await automateZoomMediaSharing(false);
      expect(over).toHaveBeenCalledTimes(1);
    } finally {
      globalThis.removeEventListener(ZOOM_MEDIA_SHARE_STOPPED_EVENT, over);
    }
  });

  it('never says so of a share the user started', async () => {
    zoomSharing = true;
    const over = vi.fn();
    const { automateZoomMediaSharing, ZOOM_MEDIA_SHARE_STOPPED_EVENT } =
      await import('../zoom');
    globalThis.addEventListener(ZOOM_MEDIA_SHARE_STOPPED_EVENT, over);
    try {
      await automateZoomMediaSharing(true);
      await automateZoomMediaSharing(false);
      expect(over).not.toHaveBeenCalled();
    } finally {
      globalThis.removeEventListener(ZOOM_MEDIA_SHARE_STOPPED_EVENT, over);
    }
  });
});

describe("Zoom's second window on the TV", () => {
  const TV = { height: 1080, width: 1920, x: 1920, y: 0 };

  it('goes under the overlay, the mouse allowed, from the setup', async () => {
    const { putZoomSecondWindowFullScreen } = await import('../zoom');

    await putZoomSecondWindowFullScreen(TV);

    expect(zoomState.beginRun).toHaveBeenCalled();
    expect(zoomCommandMock).toHaveBeenCalledWith(
      expect.not.objectContaining({ postedOnly: true }),
    );
  });

  // Put back during the meeting, unasked: through window messages only.
  it('goes quietly, without the mouse, when put back', async () => {
    const { putZoomSecondWindowFullScreen } = await import('../zoom');

    await putZoomSecondWindowFullScreen(TV, { quiet: true });

    expect(zoomState.beginRun).not.toHaveBeenCalled();
    expect(zoomCommandMock).toHaveBeenCalledWith(
      expect.objectContaining({
        postedOnly: true,
        screen: TV,
        type: 'second-window-full-screen',
      }),
    );
  });
});

describe('meeting time', () => {
  const at = (hours: number, minutes = 0) => {
    const date = new Date(2026, 9, 15);
    date.setHours(hours, minutes, 0, 0);
    return date;
  };

  it('runs from the music window before the meeting until a while after its end', async () => {
    dateMocks.getMeetingStartToday.mockImplementation(() => at(19));
    const { isAroundMeetingTime } = await import('../zoom');

    expect(isAroundMeetingTime(at(17, 44))).toBe(false);
    expect(isAroundMeetingTime(at(17, 45))).toBe(true);
    expect(isAroundMeetingTime(at(20, 30))).toBe(true);
    // A 1h45 meeting, then half an hour.
    expect(isAroundMeetingTime(at(21, 15))).toBe(true);
    expect(isAroundMeetingTime(at(21, 16))).toBe(false);
  });

  it('is never without a meeting today', async () => {
    const { isAroundMeetingTime } = await import('../zoom');
    expect(isAroundMeetingTime(at(19))).toBe(false);
  });

  it('is all day on the Memorial, which has no start time', async () => {
    dateMocks.isMemorialDay.mockReturnValue(true);
    const { isAroundMeetingTime } = await import('../zoom');
    expect(isAroundMeetingTime(at(10))).toBe(true);
  });
});

describe('what the action island shows', () => {
  it('remembers what the last look at Zoom found', async () => {
    const { getZoomMeetingState } = await import('../zoom');

    await getZoomMeetingState();
    expect(zoomState.meeting).toEqual({ found: true, sharing: false });

    meetingFound = false;
    await getZoomMeetingState();
    expect(zoomState.meeting).toEqual({ found: false, sharing: false });
  });
});

describe('Zoom meeting auto-launch', () => {
  it('launches the meeting when no Zoom meeting is open yet', async () => {
    currentSettings.zoomMeetingManagerAutoLaunchMeeting = true;
    meetingFound = false;
    const { autoLaunchZoomMeetingIfNeeded } = await import('../zoom');

    await autoLaunchZoomMeetingIfNeeded();

    // Its digits only: Zoom, given the spaces, says the ID is invalid.
    expect(launchZoomMeetingMock).toHaveBeenCalledWith('1234567890');
  });

  it('launches nothing when no meeting ID is in what was typed (MMM-V2-3MW)', async () => {
    Object.assign(currentSettings, {
      zoomMeetingManagerAutoLaunchMeeting: true,
      zoomMeetingManagerMeetingId: 'https://zoom.us/my/kingdom-hall',
    });
    meetingFound = false;
    const { autoLaunchZoomMeetingIfNeeded } = await import('../zoom');

    try {
      await autoLaunchZoomMeetingIfNeeded();
    } finally {
      currentSettings.zoomMeetingManagerMeetingId = '123 456 7890';
    }

    // Zoom, given a link that way, would keep its Join button greyed out.
    expect(launchZoomMeetingMock).not.toHaveBeenCalled();
  });

  it('does not launch a second meeting', async () => {
    currentSettings.zoomMeetingManagerAutoLaunchMeeting = true;
    const { autoLaunchZoomMeetingIfNeeded } = await import('../zoom');

    await autoLaunchZoomMeetingIfNeeded();

    expect(launchZoomMeetingMock).not.toHaveBeenCalled();
  });
});

describe('Zoom automations and the startup check', () => {
  it('do nothing while a failed check has paused them', async () => {
    const {
      autoLaunchZoomMeetingIfNeeded,
      automateZoomMediaSharing,
      automateZoomMeetingSettings,
    } = await import('../zoom');
    Object.assign(currentSettings, {
      zoomMeetingManagerAutoLaunchMeeting: true,
      zoomMeetingManagerAutomateMeetingAudioSettings: true,
    });
    zoomState.automationsPaused = true;
    meetingFound = false;

    await automateZoomMeetingSettings();
    expect(await automateZoomMediaSharing(true)).toBe(false);
    await autoLaunchZoomMeetingIfNeeded();

    expect(zoomCommandMock).not.toHaveBeenCalled();
    expect(launchZoomMeetingMock).not.toHaveBeenCalled();
  });

  // The check's own "automations paused" notice may have been closed by
  // the time media is shown: the media not reaching Zoom is said each time.
  // Like the check's own notice, it offers to test Zoom again, or the setup
  // assistant once Zoom's buttons no longer read as learned.
  it.each([
    { event: 'testZoomAgain', label: 'Test again', relearnNeeded: false },
    {
      event: 'openZoomSetupAssistant',
      label: 'Open setup assistant',
      relearnNeeded: true,
    },
  ])(
    'say the media was not shared in Zoom while paused, at meeting time, with "$label"',
    async ({ event, label, relearnNeeded }) => {
      const { automateZoomMediaSharing } = await import('../zoom');
      zoomState.automationsPaused = true;
      zoomState.relearnNeeded = relearnNeeded;
      dateMocks.getMeetingStartToday.mockReturnValue(
        new Date(Date.now() + 10 * 60 * 1000),
      );
      const dispatched: string[] = [];
      const dispatch = vi
        .spyOn(globalThis, 'dispatchEvent')
        .mockImplementation((sent) => {
          dispatched.push(sent.type);
          return true;
        });

      expect(await automateZoomMediaSharing(true)).toBe(false);

      expect(zoomCommandMock).not.toHaveBeenCalled();
      expect(notifyMock).toHaveBeenCalledWith(
        expect.objectContaining({
          caption: 'Share the media window from Zoom yourself.',
          group: 'zoom-sharing',
          message:
            "Zoom automations are paused, so the media wasn't shared in Zoom",
          // Red, like the other "not shared in Zoom" failure with this caption.
          type: 'negative',
        }),
      );
      const [{ actions }] = notifyMock.mock.calls[0] as [
        { actions: { handler: () => void; label: string }[] },
      ];
      expect(actions.map((action) => action.label)).toEqual([label, undefined]);
      // Its own actions replace the default close button: it gets one again.
      expect(actions[1]).toEqual({
        color: 'white',
        icon: 'close',
        round: true,
      });
      actions[0]?.handler();
      expect(dispatched).toEqual([event]);
      dispatch.mockRestore();
    },
  );

  it('say nothing of it while paused outside meeting time', async () => {
    const { automateZoomMediaSharing } = await import('../zoom');
    zoomState.automationsPaused = true;

    expect(await automateZoomMediaSharing(true)).toBe(false);

    expect(notifyMock).not.toHaveBeenCalled();
  });

  // A profile set up on Windows, brought over to a Mac.
  it('run on macOS too', async () => {
    const { automateZoomMeetingSettings, automateZoomPostMeetingSettings } =
      await import('../zoom');
    currentSettings.zoomMeetingManagerAutomateMeetingAudioSettings = true;
    currentSettings.zoomMeetingManagerAutomatePostMeetingAudioSettings = true;
    platformIs.mac = true;
    try {
      await automateZoomMeetingSettings();
      expect(commandTypes()).toContain('join-audio');
      await automateZoomPostMeetingSettings();
      expect(commandTypes()).toContain('leave-audio');
    } finally {
      platformIs.mac = false;
    }
  });

  it('wait for a check in progress, which uses Zoom too', async () => {
    const { automateZoomMeetingSettings, runWhileHoldingZoomAutomations } =
      await import('../zoom');
    currentSettings.zoomMeetingManagerAutomateMeetingAudioSettings = true;
    let finishCheck: () => void = () => undefined;
    const check = runWhileHoldingZoomAutomations(
      () =>
        new Promise<void>((resolve) => {
          finishCheck = resolve;
        }),
    );

    const automation = automateZoomMeetingSettings();
    await new Promise((resolve) => {
      setTimeout(resolve, 20);
    });
    expect(zoomCommandMock).not.toHaveBeenCalled();

    finishCheck();
    await check;
    await automation;
    expect(commandTypes()).toEqual([
      'meeting',
      'join-audio',
      'set-mic',
      'set-video',
      'mute-all',
    ]);
  });
});

// MMM-V2-3NC: the helper said which windows the Share press left open, but
// that never reached the check's report.
describe('testing the share window', () => {
  it("passes on how Share was pressed and what Zoom showed when the share window didn't open", async () => {
    zoomCommandMock.mockResolvedValue({
      ok: true,
      opened: false,
      pickerError: 'share-picker-not-found',
      pressedVia: 'more',
      presses: 2,
      snapshot: { windows: ['ZPContentViewWndClass'] },
      windowListed: false,
      windowsLeft: ['zBubbleBaseClass'],
      windowsOpened: ['zBubbleBaseClass', 'ZPMoreMenuClass'],
    });
    const { testZoomShareEntry } = await import('../zoom');

    expect(await testZoomShareEntry('Share')).toEqual({
      entryCount: undefined,
      error: undefined,
      mediaWindowFound: undefined,
      opened: false,
      pickerError: 'share-picker-not-found',
      pressedVia: 'more',
      presses: 2,
      snapshot: { windows: ['ZPContentViewWndClass'] },
      windowListed: false,
      windowSelected: false,
      windowsLeft: ['zBubbleBaseClass'],
      windowsOpened: ['zBubbleBaseClass', 'ZPMoreMenuClass'],
    });
  });

  it('passes on the picker diagnostics when the picker opened', async () => {
    zoomCommandMock.mockResolvedValue({
      entryCount: 12,
      mediaWindowFound: true,
      moreWindowsHidden: true,
      ok: true,
      opened: true,
      windowListed: false,
      windowSelected: false,
    });
    const { testZoomShareEntry } = await import('../zoom');

    expect(await testZoomShareEntry('Share')).toEqual({
      entryCount: 12,
      error: undefined,
      mediaWindowFound: true,
      moreWindowsHidden: true,
      opened: true,
      pickerError: undefined,
      pressedVia: undefined,
      presses: undefined,
      snapshot: undefined,
      windowListed: false,
      windowSelected: false,
      windowsLeft: undefined,
      windowsOpened: undefined,
    });
  });
});

describe('Zoom setup assistant', () => {
  it('is only needed once the Manager is on and a button is unknown', async () => {
    const { isZoomSetupNeeded } = await import('../zoom');

    currentSettings.zoomMeetingManagerEnable = true;
    currentSettings.zoomVideoOnTitle = null;
    expect(isZoomSetupNeeded()).toBe(true);

    currentSettings.zoomVideoOnTitle = 'Stop Video';
    currentSettings.zoomVideoOffTitle = 'Start Video';
    expect(isZoomSetupNeeded()).toBe(false);

    currentSettings.zoomMicOnTitle = null;
    expect(isZoomSetupNeeded()).toBe(true);
    currentSettings.zoomMicOnTitle = 'Mute';

    currentSettings.zoomMeetingManagerEnable = false;
    currentSettings.zoomVideoOnTitle = null;
    expect(isZoomSetupNeeded()).toBe(false);
    currentSettings.zoomMeetingManagerEnable = true;
  });

  it('opens itself once per profile loaded with the Manager on but never set up', async () => {
    const { openZoomSetupIfNotDone } = await import('../zoom');
    const opened = vi.fn();
    globalThis.addEventListener('openZoomSetupAssistant', opened);
    try {
      Object.assign(currentSettings, {
        zoomMeetingManagerEnable: true,
        zoomMicOffTitle: 'Unmute',
        zoomMicOnTitle: null,
        zoomVideoOffTitle: 'Start Video',
        zoomVideoOnTitle: 'Stop Video',
      });
      expect(openZoomSetupIfNotDone('profile-1')).toBe(true);
      // Closed without finishing it: not again for that profile until M³
      // restarts, but for another profile, yes.
      expect(openZoomSetupIfNotDone('profile-1')).toBe(false);
      expect(openZoomSetupIfNotDone('profile-2')).toBe(true);
      expect(opened).toHaveBeenCalledTimes(2);

      // Set up, or turned off: nothing to open.
      currentSettings.zoomMicOnTitle = 'Mute';
      expect(openZoomSetupIfNotDone('profile-3')).toBe(false);
      currentSettings.zoomMicOnTitle = null;
      currentSettings.zoomMeetingManagerEnable = false;
      expect(openZoomSetupIfNotDone('profile-4')).toBe(false);
      expect(openZoomSetupIfNotDone('')).toBe(false);
      expect(opened).toHaveBeenCalledTimes(2);
    } finally {
      globalThis.removeEventListener('openZoomSetupAssistant', opened);
      Object.assign(currentSettings, {
        zoomMeetingManagerEnable: true,
        zoomMicOnTitle: 'Mute',
      });
    }
  });

  it('learns the microphone button by switching it once and back', async () => {
    currentSettings.zoomMicOnTitle = null;
    currentSettings.zoomMicOffTitle = null;
    const toggles = [
      { after: 'Unmute', before: 'Mute', ok: true },
      { after: 'Mute', before: 'Unmute', ok: true },
    ];
    zoomCommandMock.mockImplementation(
      async () => toggles.shift() ?? { ok: false },
    );
    const { learnZoomMicTitles } = await import('../zoom');

    expect(await learnZoomMicTitles(true)).toEqual({ ok: true });

    expect(commandTypes()).toEqual(['toggle-mic', 'toggle-mic']);
    expect(currentSettings.zoomMicOnTitle).toBe('Mute');
    expect(currentSettings.zoomMicOffTitle).toBe('Unmute');
  });

  it("learns raised hands through Zoom's Reactions button, remembering its name", async () => {
    Object.assign(currentSettings, {
      zoomHandButtonTitle: null,
      zoomHandRaisedPhrase: null,
      zoomReactButtonTitle: 'React',
    });
    zoomCommandMock.mockResolvedValue({
      ok: true,
      phrase: 'Hand raised',
      reactButtonTitle: 'Reactions',
    });
    const { learnZoomHandRaisedPhrase } = await import('../zoom');

    await learnZoomHandRaisedPhrase();

    expect(zoomCommandMock).toHaveBeenCalledWith({
      handRaiseTitle: null,
      reactButtonTitle: 'React',
      titles: expect.any(Object),
      type: 'learn-hand-raised',
    });
    expect(currentSettings).toMatchObject({
      zoomHandButtonTitle: null,
      zoomHandRaisedPhrase: 'Hand raised',
      zoomReactButtonTitle: 'Reactions',
    });
  });

  it("learns raised hands through Zoom's plain Raise hand button", async () => {
    Object.assign(currentSettings, {
      zoomHandButtonTitle: null,
      zoomHandRaisedPhrase: null,
      zoomReactButtonTitle: 'React',
    });
    zoomCommandMock.mockResolvedValue({
      handButtonTitle: 'Raise hand',
      ok: true,
      phrase: 'Hand raised',
      reactButtonTitle: null,
    });
    const { learnZoomHandRaisedPhrase } = await import('../zoom');

    await learnZoomHandRaisedPhrase('Raise hand');

    expect(zoomCommandMock).toHaveBeenCalledWith({
      handRaiseTitle: null,
      reactButtonTitle: 'Raise hand',
      titles: expect.any(Object),
      type: 'learn-hand-raised',
    });
    // Zoom has no React button for this account: none is looked for again.
    expect(currentSettings).toMatchObject({
      zoomHandButtonTitle: 'Raise hand',
      zoomHandRaisedPhrase: 'Hand raised',
      zoomReactButtonTitle: null,
    });

    // Learning again goes by the button learned, whatever Zoom shows first.
    zoomCommandMock.mockClear();
    await learnZoomHandRaisedPhrase();
    expect(zoomCommandMock).toHaveBeenCalledWith({
      handRaiseTitle: 'Raise hand',
      reactButtonTitle: null,
      titles: expect.any(Object),
      type: 'learn-hand-raised',
    });
  });

  it('keeps the Reactions button name when learning raised hands fails', async () => {
    Object.assign(currentSettings, {
      zoomHandRaisedPhrase: null,
      zoomReactButtonTitle: 'React',
    });
    zoomCommandMock.mockResolvedValue({
      error: 'reaction-panel-not-found',
      ok: false,
    });
    const { learnZoomHandRaisedPhrase } = await import('../zoom');

    await learnZoomHandRaisedPhrase();

    expect(currentSettings).toMatchObject({
      zoomHandRaisedPhrase: null,
      zoomReactButtonTitle: 'React',
    });
  });

  it('sends the names learned so far with every action and keeps what the helper learns', async () => {
    Object.assign(currentSettings, {
      zoomAskToUnmuteTitle: 'Ask to unmute',
      zoomJoinAudioTitle: null,
      zoomLowerHandTitle: null,
      zoomMuteAllTitle: null,
      zoomParticipantMuteTitle: null,
      zoomParticipantsButtonTitle: 'Participants',
      zoomParticipantsPanelTitle: null,
      zoomStopShareTitle: null,
    });
    zoomCommandMock.mockResolvedValue({
      diagnosis: { meeting: true },
      learned: {
        joinAudio: 'Join audio',
        lowerHand: 'Lower hand',
        muteAll: 'Mute all',
        participantMute: 'Mute',
        participantsPanel: 'Participants',
      },
      ok: true,
    });
    const { diagnoseZoom } = await import('../zoom');

    await diagnoseZoom();

    expect(zoomCommandMock).toHaveBeenCalledWith({
      titles: {
        askToUnmute: 'Ask to unmute',
        joinAudio: null,
        lowerHand: null,
        micOff: 'Unmute',
        micOn: 'Mute',
        muteAll: null,
        participantMute: null,
        participants: 'Participants',
        participantsPanel: null,
        stopShare: null,
      },
      type: 'diagnose',
    });
    expect(currentSettings).toMatchObject({
      zoomJoinAudioTitle: 'Join audio',
      zoomLowerHandTitle: 'Lower hand',
      zoomMuteAllTitle: 'Mute all',
      zoomParticipantMuteTitle: 'Mute',
      zoomParticipantsButtonTitle: 'Participants',
      zoomParticipantsPanelTitle: 'Participants',
    });
  });

  it("keeps the participants panel's title apart from the Participants button's name", async () => {
    // French Zoom 7.2: "Participants" in "More", "Participant·es" in the
    // toolbar. Learning the toolbar's must not lose the one "More" goes by.
    Object.assign(currentSettings, {
      zoomParticipantsButtonTitle: 'Participants',
      zoomParticipantsPanelTitle: 'Participants',
    });
    zoomCommandMock.mockResolvedValue({
      diagnosis: { meeting: true },
      learned: { participants: 'Participant·es' },
      ok: true,
    });
    const { diagnoseZoom } = await import('../zoom');

    await diagnoseZoom();
    await diagnoseZoom();

    expect(zoomCommandMock).toHaveBeenLastCalledWith({
      titles: expect.objectContaining({
        participants: 'Participant·es',
        participantsPanel: 'Participants',
      }),
      type: 'diagnose',
    });
  });

  it('keeps a Participants entry the user picked only once it opened the panel', async () => {
    currentSettings.zoomParticipantsButtonTitle = null;
    zoomCommandMock.mockResolvedValueOnce({
      error: 'participants-button-not-found',
      ok: false,
    });
    const { tryZoomParticipantsEntry } = await import('../zoom');

    expect(await tryZoomParticipantsEntry('Enregistrer')).toBe(false);
    expect(currentSettings.zoomParticipantsButtonTitle).toBeNull();

    expect(await tryZoomParticipantsEntry('Participants')).toBe(true);
    // Through the entry even if the panel was open: closed, then opened.
    expect(zoomCommandMock).toHaveBeenLastCalledWith({
      reopen: true,
      titles: expect.objectContaining({ participants: 'Participants' }),
      type: 'participants',
    });
    expect(currentSettings.zoomParticipantsButtonTitle).toBe('Participants');
  });

  it("has the setup assistant's checks open the participants panel through its button, even when it's open", async () => {
    zoomCommandMock.mockResolvedValue({
      diagnosis: { meeting: true },
      ok: true,
    });
    const { diagnoseZoom } = await import('../zoom');

    await diagnoseZoom({ reopenParticipants: true });
    expect(zoomCommandMock).toHaveBeenLastCalledWith(
      expect.objectContaining({ reopenParticipants: true, type: 'diagnose' }),
    );

    // The check before a meeting leaves an open panel as it is.
    await diagnoseZoom();
    expect(zoomCommandMock).toHaveBeenLastCalledWith(
      expect.not.objectContaining({ reopenParticipants: true }),
    );
  });

  it('keeps a "Mute all" or "Stop share" pick only once Zoom confirmed it', async () => {
    zoomCommandMock.mockImplementation(async (command) => {
      if (command.type === 'panel-entries') {
        return { entries: ['Invite', 'Mute all'], ok: true };
      }
      if (command.type === 'test-mute-all-entry') {
        return { isMuteAll: command.title === 'Mute all', ok: true };
      }
      if (command.type === 'share-toolbar-entries') {
        return { entries: ['Pause share', 'Stop share'], ok: true };
      }
      if (command.type === 'test-stop-share-entry') {
        return { ok: true, stopped: command.title === 'Stop share' };
      }
      return { ok: true };
    });
    const {
      getZoomPanelEntries,
      getZoomShareToolbarEntries,
      tryZoomMuteAllEntry,
      tryZoomStopShareEntry,
    } = await import('../zoom');

    expect(await getZoomPanelEntries()).toEqual(['Invite', 'Mute all']);
    expect(await tryZoomMuteAllEntry('Invite')).toBe(false);
    expect(await tryZoomMuteAllEntry('Mute all')).toBe(true);
    expect(await getZoomShareToolbarEntries()).toEqual([
      'Pause share',
      'Stop share',
    ]);
    expect(await tryZoomStopShareEntry('Pause share')).toBe(false);
    expect(await tryZoomStopShareEntry('Stop share')).toBe(true);
  });

  it('leaves what Zoom showed on the Sentry trail when an action fails', async () => {
    zoomCommandMock.mockResolvedValue({
      error: 'participants-panel-not-opened',
      ok: false,
      snapshot: { toolbar: ['Mute, Alt+A'], zoomVersion: '7.2.1' },
    });
    const { muteAllZoomParticipants } = await import('../zoom');

    await muteAllZoomParticipants(false);

    await vi.waitFor(() =>
      expect(sentryMocks.addBreadcrumb).toHaveBeenCalledWith(
        expect.objectContaining({
          category: 'zoom',
          data: {
            error: 'participants-panel-not-opened',
            toolbar: ['Mute, Alt+A'],
            zoomVersion: '7.2.1',
          },
          message: 'Zoom action failed: mute-all',
        }),
      ),
    );
  });

  it('keeps the latest failed actions for the startup check to report', async () => {
    zoomCommandMock.mockResolvedValue({
      elapsedMs: 840,
      error: 'participants-panel-not-opened',
      ok: false,
      snapshot: { toolbar: ['Mute, Alt+A'] },
    });
    const {
      getZoomMeetingState,
      muteAllZoomParticipants,
      takeZoomActionFailures,
    } = await import('../zoom');

    await muteAllZoomParticipants(false);

    expect(takeZoomActionFailures()).toContainEqual({
      action: 'mute-all',
      elapsedMs: 840,
      error: 'participants-panel-not-opened',
      snapshot: { toolbar: ['Mute, Alt+A'] },
    });
    // Taken: the next report starts afresh.
    expect(takeZoomActionFailures()).toEqual([]);

    // Only the latest ones are kept.
    for (let i = 0; i < 25; i++) await getZoomMeetingState(); // NOSONAR: sequential - one failure each
    expect(takeZoomActionFailures()).toHaveLength(20);
  });

  it('leaves the names M³ looked for with a failed action, escaped', async () => {
    zoomCommandMock.mockResolvedValue({
      error: 'share-toolbar-mic-button-not-found',
      ok: false,
      snapshot: { shareToolbar: ['Mute\u00a0mic', 'Stop share'] },
    });
    const { setZoomHostMic, takeZoomActionFailures } = await import('../zoom');

    await setZoomHostMic(true, { micOffTitle: 'Unmute', micOnTitle: 'Mute' });

    // MMM-V2-3PQ: the name M³ expected, its other state's, and the names
    // Zoom showed, all escaped: a lookalike character then shows up.
    await vi.waitFor(() =>
      expect(sentryMocks.addBreadcrumb).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            expectedTitle: '"Mute"',
            otherTitle: '"Unmute"',
            shareToolbarTitles: ['"Mute\\u00a0mic"', '"Stop share"'],
          }),
          message: 'Zoom action failed: set-mic',
        }),
      ),
    );
    // Kept for the check's own report, with the same names.
    expect(takeZoomActionFailures()).toContainEqual(
      expect.objectContaining({
        action: 'set-mic',
        expectedTitle: '"Mute"',
        otherTitle: '"Unmute"',
      }),
    );
  });

  it("leaves what a participant's row showed when its buttons couldn't be told apart, escaped", async () => {
    // #11760: Unmute pressed nothing, and the report didn't say what the
    // row's buttons were. The helper masks the person's name.
    const participantRow: ZoomParticipantRowSeen = {
      buttons: [
        { kind: 'button', name: 'Spusti roko\u00a0[participant]' },
        { kind: 'split', name: 'Več' },
      ],
      handRaised: true,
      hovered: false,
      lookedFor: {
        askToUnmute: '',
        lowerHand: '',
        micOff: 'Vklopi zvok',
        micOn: 'Izklopi zvok',
      },
    };
    zoomCommandMock.mockResolvedValue({
      error: 'participant-mic-button-not-found',
      ok: false,
      snapshot: { participantRow, zoomVersion: '7.3.0' },
    });
    const { describeSnapshotTitles, unmuteZoomParticipant } =
      await import('../zoom');

    await unmuteZoomParticipant('Ann');

    await vi.waitFor(() =>
      expect(sentryMocks.addBreadcrumb).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            error: 'participant-mic-button-not-found',
            participantRow,
            participantRowTitles: [
              '"Spusti roko\\u00a0[participant]"',
              '"Več"',
            ],
          }),
          message: 'Zoom action failed: set-participant-mic',
        }),
      ),
    );
    // The startup check's report gets the same names.
    expect(describeSnapshotTitles({ participantRow })).toEqual({
      participantRowTitles: ['"Spusti roko\\u00a0[participant]"', '"Več"'],
    });
  });

  it('keeps which state of a camera button it looked for, escaped', async () => {
    failing = { 'set-video': 'video-not-changed' };
    const { setZoomHostVideo, takeZoomActionFailures } =
      await import('../zoom');

    await setZoomHostVideo(true, {
      videoOffTitle: 'Start Video',
      videoOnTitle: 'Stop Video',
    });

    expect(takeZoomActionFailures()).toContainEqual(
      expect.objectContaining({
        action: 'set-video',
        expectedTitle: '"Stop Video"',
        otherTitle: '"Start Video"',
      }),
    );
  });

  it('joins computer audio for the microphone step without telling the checklist', async () => {
    const { joinZoomAudioForSetup } = await import('../zoom');

    expect(await joinZoomAudioForSetup()).toBe('joined');

    expect(commandTypes()).toEqual(['join-audio']);
    expect(updateChecklistMock).not.toHaveBeenCalled();
    expect(notifyMock).not.toHaveBeenCalled();
  });

  it("says when M³ can't tell whether computer audio is joined, and learns the microphone on the user's word", async () => {
    zoomCommandMock.mockResolvedValueOnce({
      audioStateUnknown: true,
      changed: false,
      ok: true,
    });
    const { joinZoomAudioForSetup, learnZoomMicTitles } =
      await import('../zoom');

    expect(await joinZoomAudioForSetup()).toBe('unknown');

    const toggles = [
      { after: 'Unmute', before: 'Mute', ok: true },
      { after: 'Mute', before: 'Unmute', ok: true },
    ];
    zoomCommandMock.mockImplementation(
      async () => toggles.shift() ?? { ok: false },
    );
    expect(await learnZoomMicTitles(true, true)).toEqual({ ok: true });
    expect(zoomCommandMock).toHaveBeenLastCalledWith(
      expect.objectContaining({ assumeAudioJoined: true, type: 'toggle-mic' }),
    );
    expect(currentSettings.zoomMicOnTitle).toBe('Mute');
  });

  it('notices Zoom changing (updated, or buttons no longer reading as learned) once each', async () => {
    Object.assign(currentSettings, {
      zoomLearnedVersion: '7.2.1',
      zoomVideoOffTitle: 'Start Video',
      zoomVideoOnTitle: 'Stop Video',
    });
    const changed = vi.fn();
    globalThis.addEventListener('zoomChanged', changed);
    const states = [
      { found: true, sharing: false, zoomVersion: '7.2.1' },
      { found: true, sharing: false, zoomVersion: '7.3.0' },
      { found: true, sharing: false, zoomVersion: '7.3.0' },
      { found: true, sharing: false, videoTitle: 'Stop Video' },
      { found: true, sharing: false, videoTitle: 'Vidéo' },
      { found: true, sharing: false, videoTitle: 'Vidéo' },
    ];
    zoomCommandMock.mockImplementation(async () => ({
      meeting: states.shift(),
      ok: true,
    }));
    const { getZoomMeetingState, rememberZoomVersion } =
      await import('../zoom');

    for (let i = 0; i < 6; i++) await getZoomMeetingState(); // NOSONAR: sequential, in order

    expect(changed).toHaveBeenCalledTimes(2);
    expect(changed.mock.calls.map(([e]) => (e as CustomEvent).detail)).toEqual([
      { reason: 'version' },
      { reason: 'names' },
    ]);
    globalThis.removeEventListener('zoomChanged', changed);

    // A passing check keeps the version the names work with.
    zoomState.meeting = { found: true, sharing: false, zoomVersion: '7.3.0' };
    rememberZoomVersion();
    expect(currentSettings.zoomLearnedVersion).toBe('7.3.0');
  });

  it.each([
    ['Start my video', true],
    ['Start Video', false],
    ['Stop Video', false],
    // Zoom's toolbar hidden: can't be told.
    [null, false],
  ])(
    'tells whether the camera button reading "%s" means Zoom\'s names changed',
    async (videoTitle, changed) => {
      const { zoomNamesChanged } = await import('../zoom');

      expect(
        zoomNamesChanged({ found: true, sharing: false, videoTitle }),
      ).toBe(changed);
    },
  );
});

// Shared videos sounded muffled or choppy to Zoom participants in a hall
// whose sound desk sends the media computer's own output back to it as
// Zoom's microphone: Zoom got the media's sound twice.
describe('the host microphone while media plays', () => {
  const VIDEO = 'file:///C:/Media/video.mp4';
  const SONG = 'file:///C:/Media/song.mp3';
  const PICTURE = 'file:///C:/Media/picture.jpg';

  const micCommands = () =>
    zoomCommandMock.mock.calls
      .map(([command]) => command)
      .filter((command) => command.type === 'set-mic')
      .map((command) => ('on' in command ? command.on : null));

  // A minute-long video or audio file, playing at `position` seconds.
  const playing = (
    url: string,
    position: number,
    more: Partial<HostMicPlayback> = {},
  ): HostMicPlayback => ({
    action: 'play',
    confirmed: true,
    end: 60,
    loops: false,
    position,
    rate: 1,
    url,
    ...more,
  });

  const STOPPED: HostMicPlayback = {
    action: '',
    confirmed: false,
    end: 0,
    loops: false,
    position: 0,
    rate: 1,
    url: '',
  };

  const loadZoom = async () => {
    const zoom = await import('../zoom');
    return {
      ...zoom,
      // Plays `url` through each of `positions`, in turn.
      play: async (
        url: string,
        positions: number[],
        more: Partial<HostMicPlayback> = {},
      ) => {
        for (const position of positions) {
          await zoom.followZoomHostMicWithMedia(playing(url, position, more));
        }
      },
    };
  };

  beforeEach(() => {
    Object.assign(currentSettings, {
      zoomMeetingManagerAutomateMediaSharing: true,
      zoomMeetingManagerMuteHostMicDuringMedia: true,
    });
  });

  it.each([VIDEO, SONG])(
    'mutes it 5 seconds into media with sound, and unmutes it 10 seconds before its end (%s)',
    async (url) => {
      const { automateZoomMediaSharing, play } = await loadZoom();

      expect(await automateZoomMediaSharing(true)).toBe(true);
      await play(url, [0, 0.3, 4.9]);
      expect(micCommands()).toEqual([]);

      await play(url, [5, 20, 49.9]);
      expect(micCommands()).toEqual([false]);

      await play(url, [50, 59.9]);
      expect(micCommands()).toEqual([false, true]);

      // Already unmuted as the media ends.
      expect(await automateZoomMediaSharing(false)).toBe(true);
      expect(commandTypes()).toEqual([
        'meeting',
        'start-share',
        'set-mic',
        'set-mic',
        'meeting',
        'stop-share',
      ]);
      // Only for the media's time: the meeting checklist stays as it was.
      expect(updateChecklistMock).not.toHaveBeenCalled();
      expect(notifyMock).toHaveBeenCalledWith(
        expect.objectContaining({
          group: 'zoom-host',
          message: 'Host microphone muted while the media plays',
        }),
      );
    },
  );

  it('counts the 5 seconds from where the media started playing', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);

    // A trimmed or cued video, which starts a minute in.
    await play(VIDEO, [60, 64.9], { end: 120 });
    expect(micCommands()).toEqual([]);

    await play(VIDEO, [65], { end: 120 });
    expect(micCommands()).toEqual([false]);
  });

  it('waits for the media window to report the new media before counting', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);

    // Still the media before's position.
    await play(VIDEO, [45], { confirmed: false });
    await play(VIDEO, [0.5, 5.4]);
    expect(micCommands()).toEqual([]);

    await play(VIDEO, [5.5]);
    expect(micCommands()).toEqual([false]);
  });

  it('unmutes it while the media is paused, and mutes it again as it resumes', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);

    await play(VIDEO, [0, 6]);
    await play(VIDEO, [20], { action: 'pause' });
    expect(micCommands()).toEqual([false, true]);

    await play(VIDEO, [20]);
    expect(micCommands()).toEqual([false, true, false]);
  });

  it('still waits out the first 5 seconds when paused before them', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);

    await play(VIDEO, [0, 3]);
    await play(VIDEO, [3], { action: 'pause' });
    await play(VIDEO, [3, 4.9]);
    expect(micCommands()).toEqual([]);

    await play(VIDEO, [5]);
    expect(micCommands()).toEqual([false]);
  });

  it('mutes it again when the user goes back from its last 10 seconds', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);

    await play(VIDEO, [0, 6, 55, 30]);

    expect(micCommands()).toEqual([false, true, false]);
  });

  it('keeps it muted through media that starts over at its end', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);

    await play(VIDEO, [0, 6, 55, 59.9, 0, 3], { loops: true });

    expect(micCommands()).toEqual([false]);
  });

  it("keeps it muted until the media stops when its end isn't known", async () => {
    const { automateZoomMediaSharing, followZoomHostMicWithMedia, play } =
      await loadZoom();
    await automateZoomMediaSharing(true);

    await play(VIDEO, [0, 6, 3600], { end: 0 });
    expect(micCommands()).toEqual([false]);

    await followZoomHostMicWithMedia(STOPPED);
    expect(micCommands()).toEqual([false, true]);
  });

  it('leaves it on for media that plays less than 30 seconds', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);

    await play(VIDEO, [0, 5, 10, 19.9, 29.8], { end: 29.9 });
    // A clip trimmed (or cued) out of a longer file: what plays is short.
    await play(SONG, [100, 106, 115], { end: 120 });

    expect(micCommands()).toEqual([]);
  });

  it('mutes it for media that plays 30 seconds', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);

    await play(VIDEO, [0, 5, 20], { end: 30 });

    expect(micCommands()).toEqual([false, true]);
  });

  it('mutes it for short media that starts over at its end', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);

    await play(VIDEO, [0, 5, 9, 0, 3], { end: 10, loops: true });

    expect(micCommands()).toEqual([false]);
  });

  it('counts in seconds of playback at another speed', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);

    await play(VIDEO, [0, 9.9], { rate: 2 });
    expect(micCommands()).toEqual([]);

    await play(VIDEO, [10, 39.9], { rate: 2 });
    expect(micCommands()).toEqual([false]);

    await play(VIDEO, [40], { rate: 2 });
    expect(micCommands()).toEqual([false, true]);
  });

  it('unmutes it as soon as the media is stopped, before the share stops', async () => {
    const { automateZoomMediaSharing, followZoomHostMicWithMedia, play } =
      await loadZoom();
    await automateZoomMediaSharing(true);
    await play(VIDEO, [0, 6]);

    await followZoomHostMicWithMedia(STOPPED);
    await automateZoomMediaSharing(false);

    expect(commandTypes()).toEqual([
      'meeting',
      'start-share',
      'set-mic',
      'set-mic',
      'meeting',
      'stop-share',
    ]);
    expect(micCommands()).toEqual([false, true]);
  });

  it('unmutes it once the share stops, if the media stopping did not', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);
    await play(VIDEO, [0, 6]);

    expect(await automateZoomMediaSharing(false)).toBe(true);

    expect(commandTypes()).toEqual([
      'meeting',
      'start-share',
      'set-mic',
      'meeting',
      'stop-share',
      'set-mic',
    ]);
    expect(micCommands()).toEqual([false, true]);
  });

  it('mutes it as the share starts when the first 5 seconds played meanwhile', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();

    await play(VIDEO, [0, 6]);
    expect(micCommands()).toEqual([]);

    await automateZoomMediaSharing(true);
    await vi.waitFor(() => expect(micCommands()).toEqual([false]));
    expect(commandTypes()).toEqual(['meeting', 'start-share', 'set-mic']);
  });

  it('leaves it alone for a picture', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();

    await automateZoomMediaSharing(true);
    await play(PICTURE, [0, 30]);
    await automateZoomMediaSharing(false);

    expect(micCommands()).toEqual([]);
  });

  it('follows the media while the share goes on: a picture unmutes it, the next video mutes it 5 seconds in', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();

    await automateZoomMediaSharing(true);
    await play(VIDEO, [0, 6]);
    await play(PICTURE, [0]);
    await play(SONG, [0, 4]);
    expect(micCommands()).toEqual([false, true]);

    await play(SONG, [5]);
    expect(micCommands()).toEqual([false, true, false]);
  });

  it("doesn't unmute a microphone the host had muted already", async () => {
    const respond = zoomCommandMock.getMockImplementation();
    zoomCommandMock.mockImplementation(async (command) =>
      command.type === 'set-mic'
        ? { changed: false, ok: true }
        : (respond?.(command) ?? { ok: false }),
    );
    const { automateZoomMediaSharing, play } = await loadZoom();

    await automateZoomMediaSharing(true);
    await play(VIDEO, [0, 6, 50]);
    await automateZoomMediaSharing(false);

    expect(micCommands()).toEqual([false]);
  });

  it("does nothing when the share doesn't start", async () => {
    failing = { 'start-share': 'share-picker-not-found' };
    const { automateZoomMediaSharing, play } = await loadZoom();

    expect(await automateZoomMediaSharing(true)).toBe(false);
    await play(VIDEO, [0, 6]);

    expect(micCommands()).toEqual([]);
  });

  it('does nothing with a share the user started', async () => {
    zoomSharing = true;
    const { automateZoomMediaSharing, play } = await loadZoom();

    await automateZoomMediaSharing(true);
    await play(VIDEO, [0, 6]);
    await automateZoomMediaSharing(false);

    expect(micCommands()).toEqual([]);
  });

  it("does nothing once M³'s share has stopped", async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();

    await automateZoomMediaSharing(true);
    await automateZoomMediaSharing(false);
    await play(VIDEO, [0, 6]);

    expect(micCommands()).toEqual([]);
  });

  it('does nothing with the setting off', async () => {
    currentSettings.zoomMeetingManagerMuteHostMicDuringMedia = false;
    const { automateZoomMediaSharing, play } = await loadZoom();

    await automateZoomMediaSharing(true);
    await play(SONG, [0, 6]);
    await automateZoomMediaSharing(false);

    expect(micCommands()).toEqual([]);
  });

  it("doesn't mute it while the Zoom automations are paused", async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);
    zoomState.automationsPaused = true;

    await play(VIDEO, [0, 6]);

    expect(micCommands()).toEqual([]);
  });

  it('makes one change at a time, skipping one undone before its turn', async () => {
    let release: (() => void) | undefined;
    const respond = zoomCommandMock.getMockImplementation();
    zoomCommandMock.mockImplementation(async (command) => {
      if (command.type === 'set-mic') {
        await new Promise<void>((resolve) => {
          release = resolve;
        });
      }
      return respond?.(command) ?? { ok: false };
    });
    const { automateZoomMediaSharing, followZoomHostMicWithMedia: follow } =
      await loadZoom();
    await automateZoomMediaSharing(true);
    await follow(playing(VIDEO, 0));

    // Paused while it's being muted: unmuting waits for the mute.
    void follow(playing(VIDEO, 6));
    await vi.waitFor(() => expect(micCommands()).toEqual([false]));
    const unmuting = follow(playing(VIDEO, 7, { action: 'pause' }));
    await new Promise((resolve) => {
      setTimeout(resolve, 20);
    });
    expect(micCommands()).toEqual([false]);
    release?.();
    await vi.waitFor(() => expect(micCommands()).toEqual([false, true]));
    release?.();
    await unmuting;

    // Paused and resumed while it's being muted: no unmute, nor a second mute.
    void follow(playing(VIDEO, 8));
    await vi.waitFor(() => expect(micCommands()).toEqual([false, true, false]));
    void follow(playing(VIDEO, 9, { action: 'pause' }));
    const resumed = follow(playing(VIDEO, 9));
    release?.();
    await resumed;
    expect(micCommands()).toEqual([false, true, false]);
  });

  it("says so when it can't mute it, and shares all the same", async () => {
    failing = { 'set-mic': 'share-toolbar-mic-button-not-found' };
    const { automateZoomMediaSharing, play } = await loadZoom();

    expect(await automateZoomMediaSharing(true)).toBe(true);
    await play(VIDEO, [0, 6]);

    expect(commandTypes()).toContain('start-share');
    expect(notifyMock).toHaveBeenCalledWith(
      expect.objectContaining({
        group: 'zoom-host',
        message: expect.stringContaining('couldn’t mute the host microphone'),
        timeout: 15_000,
        type: 'warning',
      }),
    );
  });

  // The notification goes nowhere else: Sentry hears of it too, with what
  // Zoom showed then, once per way and error in a session.
  it("tells Sentry what Zoom showed when it can't mute it, once", async () => {
    const snapshot = {
      shareToolbar: ['Mute, currently unmuted, Alt+A', 'Stop Share'],
      sharing: true,
      windows: ['ZPFloatToolbarClass', 'ConfMultiTabContentWndClass'],
      zoomVersion: '7.2.5.51704',
    };
    const respond = zoomCommandMock.getMockImplementation();
    zoomCommandMock.mockImplementation(async (command) =>
      command.type === 'set-mic'
        ? {
            elapsedMs: 320,
            error: 'meeting-toolbar-not-found',
            ok: false,
            snapshot,
          }
        : (respond?.(command) ?? { ok: true }),
    );
    const { automateZoomMediaSharing, play } = await loadZoom();

    await automateZoomMediaSharing(true);
    await play(VIDEO, [0, 6]);
    // The next media fails the same way.
    await play(SONG, [0, 6]);

    expect(micCommands()).toEqual([false, false]);
    await vi.waitFor(() =>
      expect(sentryMocks.captureMessage).toHaveBeenCalled(),
    );
    expect(sentryMocks.captureMessage).toHaveBeenCalledTimes(1);
    expect(sentryMocks.captureMessage).toHaveBeenCalledWith(
      'Zoom host microphone not switched for media',
      expect.objectContaining({
        extra: expect.objectContaining({
          ...snapshot,
          elapsedMs: 320,
          error: 'meeting-toolbar-not-found',
          wanted: 'mute',
        }),
        fingerprint: ['zoom-host-mic-for-media', 'meeting-toolbar-not-found'],
        level: 'warning',
        tags: { feature: 'zoom-meeting-manager', zoomVersion: '7.2.5.51704' },
      }),
    );
  });

  it.each(['audio-not-joined', 'cancelled'])(
    'says nothing when it could not mute it for %s',
    async (error) => {
      failing = { 'set-mic': error };
      const { automateZoomMediaSharing, play } = await loadZoom();

      await automateZoomMediaSharing(true);
      await play(VIDEO, [0, 6]);

      expect(micCommands()).toEqual([false]);
      expect(notifyMock).not.toHaveBeenCalledWith(
        expect.objectContaining({ group: 'zoom-host' }),
      );
      expect(sentryMocks.captureMessage).not.toHaveBeenCalled();
    },
  );

  it("says so when it can't unmute it after the media", async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);
    await play(VIDEO, [0, 6]);
    failing = { 'set-mic': 'share-toolbar-mic-button-not-found' };

    await automateZoomMediaSharing(false);

    expect(notifyMock).toHaveBeenCalledWith(
      expect.objectContaining({
        group: 'zoom-host',
        message: expect.stringContaining('couldn’t unmute the host microphone'),
        // The hall can't be heard in Zoom until someone unmutes it.
        timeout: 0,
        type: 'negative',
      }),
    );
    await vi.waitFor(() =>
      expect(sentryMocks.captureMessage).toHaveBeenCalledWith(
        'Zoom host microphone not switched for media',
        expect.objectContaining({
          extra: expect.objectContaining({
            error: 'share-toolbar-mic-button-not-found',
            // MMM-V2-3PQ: the name M³ looked for, so it can be compared with
            // the toolbar names reported alongside it.
            expectedTitle: '"Mute"',
            wanted: 'unmute',
          }),
        }),
      ),
    );
  });

  // MMM-V2-3PQ: the share toolbar's button can only be found by those names.
  it('leaves it as it is, quietly, while its names are not learned', async () => {
    Object.assign(currentSettings, {
      zoomMicOffTitle: null,
      zoomMicOnTitle: null,
    });
    const { automateZoomMediaSharing, play } = await loadZoom();

    expect(await automateZoomMediaSharing(true)).toBe(true);
    await play(VIDEO, [0, 6, 55]);
    await automateZoomMediaSharing(false);

    expect(micCommands()).toEqual([]);
    expect(notifyMock).not.toHaveBeenCalledWith(
      expect.objectContaining({ group: 'zoom-host' }),
    );
    expect(sentryMocks.captureMessage).not.toHaveBeenCalled();
  });

  // MMM-V2-3PS: Zoom closed, or the meeting ended, during the media.
  it('says the meeting closed, once, when it is gone by the media end', async () => {
    const { automateZoomMediaSharing, followZoomHostMicWithMedia, play } =
      await loadZoom();
    await automateZoomMediaSharing(true);
    await play(VIDEO, [0, 6]);
    meetingFound = false;
    zoomSharing = false;
    failing = { 'set-mic': 'meeting-not-found' };

    await followZoomHostMicWithMedia(STOPPED);
    expect(await automateZoomMediaSharing(false)).toBe(true);

    expect(micCommands()).toEqual([false, true]);
    const lost = notifyMock.mock.calls.filter(
      ([notice]) => notice.group === 'zoom-meeting-lost',
    );
    expect(lost).toEqual([
      [
        expect.objectContaining({
          caption: expect.stringContaining('rejoin it in Zoom'),
          message: expect.stringContaining('meeting closed'),
          type: 'negative',
        }),
      ],
    ]);
    // Not to unmute it in Zoom: there's no meeting to unmute it in.
    expect(notifyMock).not.toHaveBeenCalledWith(
      expect.objectContaining({ group: 'zoom-host', type: 'negative' }),
    );
    expect(commandTypes()).not.toContain('stop-share');
    expect(sentryMocks.captureMessage).not.toHaveBeenCalled();
  });

  it('says the meeting closed when it is gone as the media mutes it', async () => {
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);
    failing = { 'set-mic': 'meeting-not-found' };

    await play(VIDEO, [0, 6]);

    expect(notifyMock).toHaveBeenCalledWith(
      expect.objectContaining({ group: 'zoom-meeting-lost' }),
    );
    expect(notifyMock).not.toHaveBeenCalledWith(
      expect.objectContaining({ group: 'zoom-host' }),
    );
    expect(sentryMocks.captureMessage).not.toHaveBeenCalled();
  });

  // MMM-V2-3PT: Zoom ignored both presses of the share toolbar's button.
  it('unmutes it once more as the share ends, when Zoom ignored that during the share', async () => {
    const { automateZoomMediaSharing, followZoomHostMicWithMedia, play } =
      await loadZoom();
    await automateZoomMediaSharing(true);
    await play(VIDEO, [0, 6]);
    failing = { 'set-mic': 'share-toolbar-mic-not-changed' };

    await followZoomHostMicWithMedia(STOPPED);
    expect(micCommands()).toEqual([false, true]);
    expect(notifyMock).toHaveBeenLastCalledWith(
      expect.objectContaining({
        message: expect.stringContaining('couldn’t unmute the host microphone'),
      }),
    );

    failing = {};
    expect(await automateZoomMediaSharing(false)).toBe(true);

    expect(commandTypes().slice(-2)).toEqual(['stop-share', 'set-mic']);
    expect(micCommands()).toEqual([false, true, true]);
    // In the same group: it takes the failure's place.
    expect(notifyMock).toHaveBeenLastCalledWith(
      expect.objectContaining({
        group: 'zoom-host',
        message: 'Host microphone unmuted',
      }),
    );
  });

  it("unmutes it after the next media, when still muted from media it couldn't unmute after", async () => {
    const respond = zoomCommandMock.getMockImplementation();
    let micMuted = false;
    let ignoreUnmute = false;
    zoomCommandMock.mockImplementation(async (command) => {
      if (command.type !== 'set-mic') return respond?.(command) ?? { ok: true };
      if (command.on && ignoreUnmute) {
        return { error: 'share-toolbar-mic-not-changed', ok: false };
      }
      const changed = micMuted === command.on;
      micMuted = !command.on;
      return { changed, ok: true };
    });
    const { automateZoomMediaSharing, play } = await loadZoom();
    await automateZoomMediaSharing(true);
    await play(VIDEO, [0, 6]);
    ignoreUnmute = true;
    await play(VIDEO, [55]);
    ignoreUnmute = false;

    // Muted already: M³'s to unmute all the same.
    await play(SONG, [0, 6, 55]);

    expect(micCommands()).toEqual([false, true, false, true]);
    expect(micMuted).toBe(false);
    // Nothing left to retry as the share ends.
    await automateZoomMediaSharing(false);
    expect(micCommands()).toEqual([false, true, false, true]);
  });

  it('follows the media playing once started', async () => {
    const { automateZoomMediaSharing, startZoomHostMicMediaSync } =
      await loadZoom();
    await automateZoomMediaSharing(true);
    // Stops the watcher with the test (each test loads the module afresh).
    const scope = effectScope();
    try {
      // Trimmed to its first 45 seconds.
      const item = { customDuration: { max: 45, min: 0 }, duration: 60 };
      scope.run(() => startZoomHostMicMediaSync(() => item));

      Object.assign(mediaPlaying, {
        action: 'play',
        currentPosition: 0.5,
        playbackConfirmedToken: 1,
        playToken: 1,
        url: VIDEO,
      });
      await nextTick();
      mediaPlaying.currentPosition = 6;
      await vi.waitFor(() => expect(micCommands()).toEqual([false]));

      mediaPlaying.currentPosition = 35;
      await vi.waitFor(() => expect(micCommands()).toEqual([false, true]));
    } finally {
      scope.stop();
    }
  });
});

describe('what the host microphone goes by of the media playing', () => {
  const mediaPlayingState = (
    more: Partial<MediaPlayingState> = {},
  ): MediaPlayingState => ({
    action: 'play',
    currentPosition: 12,
    currentPositionUpdatedAt: 0,
    duration: 90,
    pan: {},
    playbackConfirmedToken: 1,
    playbackRate: 1,
    playToken: 1,
    seekTo: 0,
    shouldLoop: false,
    slideshowAudioUrl: '',
    subtitlesUrl: '',
    uniqueId: 'video',
    url: 'file:///C:/Media/video.mp4',
    zoom: 1,
    ...more,
  });

  it("reads the media window's report", async () => {
    const { getHostMicPlayback } = await import('../zoom');

    expect(
      getHostMicPlayback(mediaPlayingState({ playbackRate: 1.5 })),
    ).toEqual({
      action: 'play',
      confirmed: true,
      end: 90,
      loops: false,
      position: 12,
      rate: 1.5,
      url: 'file:///C:/Media/video.mp4',
    });
  });

  it('ends where the trim ends, or else where the file does', async () => {
    const { getHostMicPlayback } = await import('../zoom');
    const playing = mediaPlayingState();

    expect(
      getHostMicPlayback(playing, { customDuration: { max: 45, min: 10 } }).end,
    ).toBe(45);
    // A trim's end of 0 means to the end.
    expect(
      getHostMicPlayback(playing, { customDuration: { max: 0, min: 10 } }).end,
    ).toBe(90);
    // The media window hasn't said (or didn't say again, for media just as
    // long as the one before).
    expect(
      getHostMicPlayback(mediaPlayingState({ duration: 0 }), { duration: 75 })
        .end,
    ).toBe(75);
    expect(getHostMicPlayback(mediaPlayingState({ duration: 0 })).end).toBe(0);
  });

  it('starts over at its end when it repeats, or for a slideshow', async () => {
    const { getHostMicPlayback } = await import('../zoom');

    expect(
      getHostMicPlayback(mediaPlayingState(), { repeat: true }).loops,
    ).toBe(true);
    expect(
      getHostMicPlayback(mediaPlayingState({ shouldLoop: true })).loops,
    ).toBe(true);
  });

  it('is confirmed once the media window reported this play request moving', async () => {
    const { getHostMicPlayback } = await import('../zoom');

    // Not issued yet: media was just set.
    expect(
      getHostMicPlayback(
        mediaPlayingState({ playbackConfirmedToken: 0, playToken: 0 }),
      ).confirmed,
    ).toBe(false);
    expect(
      getHostMicPlayback(
        mediaPlayingState({ playbackConfirmedToken: 1, playToken: 2 }),
      ).confirmed,
    ).toBe(false);
  });
});

describe('stopping Zoom sharing after media', () => {
  it("stops the Zoom Meeting Manager's share when its media sharing is automated", async () => {
    Object.assign(currentSettings, {
      zoomMeetingManagerAutomateMediaSharing: true,
    });
    const { automateZoomMediaSharing, stopZoomSharingAfterMedia } =
      await import('../zoom');
    await automateZoomMediaSharing(true);

    stopZoomSharingAfterMedia();
    await vi.waitFor(() => expect(commandTypes()).toContain('stop-share'));
  });

  it('falls back to the keyboard-shortcut integration otherwise', async () => {
    Object.assign(currentSettings, {
      zoomMeetingManagerAutomateMediaSharing: false,
    });
    const { stopZoomSharingAfterMedia } = await import('../zoom');

    stopZoomSharingAfterMedia();
    await Promise.resolve();
    expect(commandTypes()).not.toContain('stop-share');
  });

  it('sends the stop shortcut only for a share M³ started', async () => {
    vi.useFakeTimers();
    try {
      Object.assign(currentSettings, {
        zoomEnable: true,
        zoomMeetingManagerAutomateMediaSharing: false,
        zoomScreenShareShortcut: 'Ctrl+Alt+S',
      });
      const { sendKeyboardShortcut } =
        await import('src/helpers/keyboard-shortcuts');
      const sendShortcut = vi.mocked(sendKeyboardShortcut);
      const { stopZoomSharingAfterMedia, triggerZoomScreenShare } =
        await import('../zoom');

      // Nothing was shared by M³ (an image, say): the toggle stays untouched.
      stopZoomSharingAfterMedia();
      expect(sendShortcut).not.toHaveBeenCalled();

      // A start still on its way is called off, not toggled off.
      triggerZoomScreenShare(true);
      vi.advanceTimersByTime(200);
      stopZoomSharingAfterMedia();
      vi.advanceTimersByTime(500);
      expect(sendShortcut).not.toHaveBeenCalled();

      // A share M³ started is stopped, once.
      triggerZoomScreenShare(true);
      vi.advanceTimersByTime(500);
      expect(sendShortcut).toHaveBeenCalledTimes(1);
      stopZoomSharingAfterMedia();
      expect(sendShortcut).toHaveBeenCalledTimes(2);
      stopZoomSharingAfterMedia();
      expect(sendShortcut).toHaveBeenCalledTimes(2);
      expect(sendShortcut).toHaveBeenLastCalledWith('Ctrl+Alt+S', 'Zoom');
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('starting Zoom sharing for media', () => {
  it('uses the keyboard shortcut when the Meeting Manager does not automate media sharing', async () => {
    vi.useFakeTimers();
    try {
      Object.assign(currentSettings, {
        zoomEnable: true,
        zoomMeetingManagerAutomateMediaSharing: false,
        zoomScreenShareShortcut: 'Ctrl+Alt+S',
      });
      const { sendKeyboardShortcut } =
        await import('src/helpers/keyboard-shortcuts');
      const sendShortcut = vi.mocked(sendKeyboardShortcut);
      const { startZoomSharingForMedia } = await import('../zoom');

      expect(await startZoomSharingForMedia()).toBe(true);
      expect(sendShortcut).not.toHaveBeenCalled();
      vi.advanceTimersByTime(500);
      expect(sendShortcut).toHaveBeenCalledWith('Ctrl+Alt+S', 'Zoom');
    } finally {
      vi.useRealTimers();
    }
  });

  it('shares through the Meeting Manager when its media sharing is automated', async () => {
    Object.assign(currentSettings, {
      zoomEnable: true,
      zoomMeetingManagerAutomateMediaSharing: true,
      zoomScreenShareShortcut: 'Ctrl+Alt+S',
    });
    const { sendKeyboardShortcut } =
      await import('src/helpers/keyboard-shortcuts');
    const sendShortcut = vi.mocked(sendKeyboardShortcut);
    const { startZoomSharingForMedia } = await import('../zoom');

    expect(await startZoomSharingForMedia()).toBe(true);
    expect(commandTypes()).toEqual(['meeting', 'start-share']);
    expect(sendShortcut).not.toHaveBeenCalled();
  });
});

describe("acting on a raised hand's participant", () => {
  const participantNotices = () =>
    notifyMock.mock.calls
      .map(([options]) => options as { group?: string; type?: string })
      .filter((options) => options.group === 'zoom-participants');

  it('says it unmuted them (or asked them to) as done, and an already unmuted one as information', async () => {
    const { unmuteZoomParticipant } = await import('../zoom');

    zoomCommandMock.mockResolvedValueOnce({ ok: true, pressed: true });
    await unmuteZoomParticipant('Ann');
    zoomCommandMock.mockResolvedValueOnce({ ok: true, pressed: false });
    await unmuteZoomParticipant('Ann');

    expect(participantNotices().map(({ type }) => type)).toEqual([
      'positive',
      'info',
    ]);
  });

  it('says it muted them and lowered their hand as done', async () => {
    const { muteZoomParticipantAndLowerHand } = await import('../zoom');

    await muteZoomParticipantAndLowerHand('Ann');

    expect(participantNotices().map(({ type }) => type)).toEqual(['positive']);
  });
});

describe('telling the user while M³ operates Zoom', () => {
  it('runs a whole sequence under one label and clears it afterwards', async () => {
    const labels: (null | string)[] = [];
    zoomCommandMock.mockImplementation(async (command) => {
      labels.push(zoomState.runLabel);
      if (command.type === 'meeting') {
        return { meeting: { found: true, sharing: false }, ok: true };
      }
      return { changed: true, ok: true };
    });
    const { runZoomMeetingSequence } = await import('../zoom');

    await runZoomMeetingSequence();

    // The read-only meeting lookup shows nothing; every action after it runs
    // under the sequence's label, not its own.
    expect(labels[0]).toBeNull();
    expect(new Set(labels.slice(1))).toEqual(
      new Set(['zoom-run-meeting-sequence']),
    );
    expect(zoomState.runActive).toBe(false);
  });

  it('shows nothing for read-only lookups', async () => {
    const { getZoomRaisedHands } = await import('../zoom');
    await getZoomRaisedHands();
    expect(zoomState.beginRun).not.toHaveBeenCalled();
  });

  it('counts the people in the meeting from a participants panel already open, when only peeking', async () => {
    zoomCommandMock
      .mockResolvedValueOnce({
        ok: true,
        participants: [
          { details: 'Host, me', name: 'Host', section: 'meeting' },
          { details: 'Waiting', name: 'Visitor', section: 'waiting' },
          { details: 'Guest', name: 'Guest', section: 'meeting' },
        ],
      })
      // The panel is closed: nothing to read without pressing anything.
      .mockResolvedValueOnce({ ok: true });
    const { countZoomMeetingParticipants } = await import('../zoom');

    expect(await countZoomMeetingParticipants({ peek: true })).toBe(2);
    expect(await countZoomMeetingParticipants({ peek: true })).toBeNull();
    expect(zoomCommandMock).toHaveBeenCalledWith(
      expect.objectContaining({ peek: true, type: 'participants' }),
    );
    expect(zoomState.beginRun).not.toHaveBeenCalled();
  });

  it('sends nothing more to Zoom once cancelled', async () => {
    const { cancelZoomRun, runZoomMeetingSequence } = await import('../zoom');
    zoomCommandMock.mockImplementation(async (command) => {
      if (command.type === 'meeting') {
        return { meeting: { found: true, sharing: false }, ok: true };
      }
      if (command.type === 'join-audio') await cancelZoomRun();
      return { changed: true, ok: true };
    });

    const result = await runZoomMeetingSequence();

    expect(result.ok).toBe(false);
    expect(commandTypes()).toEqual(['meeting', 'join-audio']);
    expect(restartZoomHelperMock).toHaveBeenCalled();
    expect(zoomState.runActive).toBe(false);
  });
});

describe('warning about an older Zoom', () => {
  /** Has the helper say this Zoom version for the meeting it finds. */
  const zoomSays = (zoomVersion: string) => {
    zoomCommandMock.mockImplementation(async () => ({
      meeting: { found: true, sharing: false, zoomVersion },
      ok: true,
    }));
  };

  const versionWarnings = () =>
    notifyMock.mock.calls.filter(
      ([props]) => props.group === 'zoom-outdated-version',
    );

  it('warns once a session that an older Zoom may be less reliable, and suggests updating it', async () => {
    zoomSays('6.5.12.14128');
    const { getZoomMeetingState } = await import('../zoom');

    await getZoomMeetingState();
    await getZoomMeetingState();

    expect(versionWarnings()).toEqual([
      [
        {
          caption:
            'Some features may be less reliable with it. Update Zoom at your earliest convenience.',
          deferWhileDialogOpen: true,
          group: 'zoom-outdated-version',
          icon: 'mmm-warning',
          message:
            'Zoom 6.5.12 is older than Zoom 7.0.0, the version M³ is tested with',
          timeout: 15_000,
          type: 'warning',
        },
      ],
    ]);
  });

  it('warns again for another older version, such as after an update that still falls short', async () => {
    const { getZoomMeetingState } = await import('../zoom');

    zoomSays('6.5.12.14128');
    await getZoomMeetingState();
    zoomSays('6.7.8.32670');
    await getZoomMeetingState();

    expect(versionWarnings()).toHaveLength(2);
  });

  it.each(['7.0.0.30000', '7.0.5.38856', '7.2.1.48556', '7.3.0.100'])(
    'says nothing about Zoom %s',
    async (version) => {
      zoomSays(version);
      const { getZoomMeetingState } = await import('../zoom');

      await getZoomMeetingState();

      expect(versionWarnings()).toEqual([]);
    },
  );

  it('says nothing while no integration that involves Zoom is on', async () => {
    currentSettings.zoomMeetingManagerEnable = false;
    zoomSays('6.5.12.14128');
    getInstalledZoomVersionMock.mockResolvedValue('6.5.12.14128');
    const { getZoomMeetingState, warnIfInstalledZoomOutdated } =
      await import('../zoom');

    try {
      await getZoomMeetingState();
      await warnIfInstalledZoomOutdated();
    } finally {
      currentSettings.zoomMeetingManagerEnable = true;
    }

    expect(versionWarnings()).toEqual([]);
    expect(getInstalledZoomVersionMock).not.toHaveBeenCalled();
  });

  describe("from the installed Zoom's files", () => {
    const integrations = [
      'obsEnable',
      'zoomEnable',
      'zoomMeetingManagerEnable',
    ] as const;

    /** Only `on` among the integrations that involve Zoom. */
    const onlyOn = (on: (typeof integrations)[number]) => {
      for (const key of integrations) currentSettings[key] = key === on;
    };

    afterEach(() => {
      onlyOn('zoomMeetingManagerEnable');
    });

    it.each(integrations)(
      'warns with only %s on, whether or not Zoom runs',
      async (on) => {
        onlyOn(on);
        getInstalledZoomVersionMock.mockResolvedValue('6.5.12.14128');
        const { warnIfInstalledZoomOutdated } = await import('../zoom');

        await warnIfInstalledZoomOutdated();

        expect(versionWarnings()).toHaveLength(1);
        expect(versionWarnings()[0]?.[0]).toMatchObject({
          message:
            'Zoom 6.5.12 is older than Zoom 7.0.0, the version M³ is tested with',
        });
        expect(commandTypes()).toEqual([]);
      },
    );

    it('takes a macOS version as Zoom gives it', async () => {
      getInstalledZoomVersionMock.mockResolvedValue('6.5.12 (63187)');
      const { warnIfInstalledZoomOutdated } = await import('../zoom');

      await warnIfInstalledZoomOutdated();

      expect(versionWarnings()[0]?.[0]).toMatchObject({
        message:
          'Zoom 6.5.12 is older than Zoom 7.0.0, the version M³ is tested with',
      });
    });

    it("doesn't warn twice when the meeting shows the same Zoom", async () => {
      getInstalledZoomVersionMock.mockResolvedValue('6.5.12.14128');
      zoomSays('6.5.12.14128');
      const { getZoomMeetingState, warnIfInstalledZoomOutdated } =
        await import('../zoom');

      await warnIfInstalledZoomOutdated();
      await warnIfInstalledZoomOutdated();
      await getZoomMeetingState();

      expect(versionWarnings()).toHaveLength(1);
    });

    it.each([
      ['Zoom not found', async () => null],
      [
        'reading it failed',
        async () => {
          throw new Error('IPC failed');
        },
      ],
    ])('stays silent when %s', async (_why, answer) => {
      getInstalledZoomVersionMock.mockImplementation(answer);
      const { warnIfInstalledZoomOutdated } = await import('../zoom');

      await expect(warnIfInstalledZoomOutdated()).resolves.toBeUndefined();

      expect(versionWarnings()).toEqual([]);
    });
  });
});

describe('describing Zoom for error reports', () => {
  it('reads what Zoom shows, without the overlay', async () => {
    const snapshot = {
      meeting: false,
      sharing: false,
      windowControls: {
        'SomeZoomDialog 420x240 shown, dialog': [
          'button: Join',
          'button: Cancel',
        ],
      },
      windows: ['SomeZoomDialog'],
      zoomVersion: '7.2.5.51704',
    };
    zoomCommandMock.mockResolvedValueOnce({ ok: true, snapshot });
    const { getZoomSnapshot } = await import('../zoom');

    expect(await getZoomSnapshot()).toEqual(snapshot);
    expect(commandTypes()).toEqual(['snapshot']);
    expect(zoomState.beginRun).not.toHaveBeenCalled();
  });

  it("gives null when the helper can't tell", async () => {
    zoomCommandMock.mockResolvedValueOnce({
      error: 'helper-not-running',
      ok: false,
    });
    const { getZoomSnapshot } = await import('../zoom');

    expect(await getZoomSnapshot()).toBeNull();
  });
});

describe('cancelling also stops the read-only lookups', () => {
  it('answers "cancelled" to a meeting lookup while a cancel is pending', async () => {
    zoomState.runDepth = 1;
    zoomState.cancelRequested = true;
    const { getZoomMeetingState } = await import('../zoom');

    expect(await getZoomMeetingState()).toBeNull();
    expect(zoomCommandMock).not.toHaveBeenCalled();
  });
});

// The meeting checklist goes by these to tell the user what M³ will do in
// Zoom, so they must match what the sequences themselves tick.
describe('what the Zoom sequences leave Zoom in', () => {
  /** Every checklist update the sequence made, merged in order. */
  const reportedState = () =>
    Object.assign(
      {},
      ...updateChecklistMock.mock.calls.map(([state]) => state as object),
    );

  const forgetButtonNames = () => {
    Object.assign(currentSettings, {
      zoomMicOffTitle: null,
      zoomMicOnTitle: null,
      zoomVideoOffTitle: null,
      zoomVideoOnTitle: null,
    });
    failing = {
      'set-mic': 'mic-titles-not-captured',
      'set-video': 'video-titles-not-captured',
    };
  };

  it.each([true, false])(
    'the meeting settings, with the button names learned: %s',
    async (learned) => {
      if (!learned) forgetButtonNames();
      const { getZoomMeetingSequenceOutcome, runZoomMeetingSequence } =
        await import('../zoom');

      await runZoomMeetingSequence();

      expect(getZoomMeetingSequenceOutcome()).toEqual(reportedState());
    },
  );

  it.each([
    [true, true],
    [true, false],
    [false, true],
  ])(
    'the before/after-meeting settings, with the button names learned: %s, asking everyone to unmute: %s',
    async (learned, askAllToUnmute) => {
      if (!learned) forgetButtonNames();
      currentSettings.zoomMeetingManagerPostMeetingAskToUnmute = askAllToUnmute;
      const { getZoomPostMeetingSequenceOutcome, runZoomPostMeetingSequence } =
        await import('../zoom');

      await runZoomPostMeetingSequence();

      expect(getZoomPostMeetingSequenceOutcome()).toEqual(reportedState());
    },
  );

  it('remembers when music asked for the before/after-meeting settings once the meeting started', async () => {
    const start = new Date(2026, 9, 15, 19, 30);
    dateMocks.getMeetingStartToday.mockReturnValue(start);
    const { automateZoomSettingsOnMusicStart, getAfterMeetingSettingsAskedAt } =
      await import('../zoom');
    expect(getAfterMeetingSettingsAskedAt()).toBeNull();

    // Before the meeting, the meeting's own schedule applies them.
    await automateZoomSettingsOnMusicStart(new Date(2026, 9, 15, 19, 0));
    expect(getAfterMeetingSettingsAskedAt()).toBeNull();

    const after = new Date(2026, 9, 15, 21, 20);
    await automateZoomSettingsOnMusicStart(after);
    expect(getAfterMeetingSettingsAskedAt()).toBe(after.getTime());
  });
});
