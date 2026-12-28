import type {
  ZoomCommandResult,
  ZoomTestParticipant,
  ZoomTestParticipantAction,
} from 'src/types';

import {
  admitZoomParticipants,
  askAllZoomParticipantsToUnmute,
  getZoomMeetingState,
  joinZoomAudio,
  leaveZoomAudio,
  muteAllZoomParticipants,
  runZoomMeetingSequence,
  runZoomPostMeetingSequence,
  setZoomHostMic,
  setZoomHostVideo,
  startSharingMediaInZoom,
  stopSharingMediaInZoom,
  withoutZoomFeedback,
  withZoomRun,
  type ZoomTitles,
} from 'src/helpers/zoom';
import { describeForReport } from 'src/shared/vanilla';

// An end-to-end check of the Zoom Meeting Manager against a real Zoom
// meeting: every step performs one action through the same code M³ uses,
// then verifies the result from the host's Zoom window and, when test
// participants are connected, from the participants' side as well.
// Used by the developer "Test Zoom integration" tool in the Zoom popup and
// by the local live test (yarn test:zoom-live).

export const ZOOM_SELF_TEST_STEPS = [
  'meeting',
  'participants-join',
  'leave-audio',
  'join-audio',
  'mic-off',
  'mic-on',
  'video-off',
  'video-on',
  'mute-all-locked',
  'mute-all-unlocked',
  'ask-all-to-unmute',
  'meeting-sequence',
  'post-meeting-sequence',
  'share-start',
  'share-stop',
  'restore',
] as const;

export interface ZoomSelfTestOptions {
  onProgress?: (steps: ZoomSelfTestStep[]) => void;
  participants?: ZoomTestParticipantsProbe;
  /**
   * Makes a window titled MEDIA_WINDOW_TITLE visible for the share steps,
   * returning how to put things back.
   */
  prepareMediaWindow?: () => Promise<() => Promise<void> | void>;
  signal?: AbortSignal;
  /** Only these steps (in the usual order); all of them by default. */
  steps?: readonly ZoomSelfTestStepId[];
  timeouts?: Partial<typeof DEFAULT_TIMEOUTS>;
  titles: ZoomTitles;
}

export type ZoomSelfTestStatus =
  'failed' | 'passed' | 'pending' | 'running' | 'skipped';

export interface ZoomSelfTestStep {
  detail?: string;
  id: ZoomSelfTestStepId;
  status: ZoomSelfTestStatus;
}

export type ZoomSelfTestStepId = (typeof ZOOM_SELF_TEST_STEPS)[number];

/** i18n keys for the steps' names in reports. */
export const ZOOM_SELF_TEST_STEP_LABELS: Record<ZoomSelfTestStepId, string> = {
  'ask-all-to-unmute': 'zoom-self-test-step-ask-all-to-unmute',
  'join-audio': 'zoom-self-test-step-join-audio',
  'leave-audio': 'zoom-self-test-step-leave-audio',
  meeting: 'zoom-self-test-step-meeting',
  'meeting-sequence': 'zoom-self-test-step-meeting-sequence',
  'mic-off': 'zoom-self-test-step-mic-off',
  'mic-on': 'zoom-self-test-step-mic-on',
  'mute-all-locked': 'zoom-self-test-step-mute-all-locked',
  'mute-all-unlocked': 'zoom-self-test-step-mute-all-unlocked',
  'participants-join': 'zoom-self-test-step-participants-join',
  'post-meeting-sequence': 'zoom-self-test-step-post-meeting-sequence',
  restore: 'zoom-self-test-step-restore',
  'share-start': 'zoom-self-test-step-share-start',
  'share-stop': 'zoom-self-test-step-share-stop',
  'video-off': 'zoom-self-test-step-video-off',
  'video-on': 'zoom-self-test-step-video-on',
};

/** Controls the test participants (scripts/zoom-live/participants.mjs). */
export interface ZoomTestParticipantsProbe {
  act: (action: ZoomTestParticipantAction) => Promise<void>;
  list: () => Promise<ZoomTestParticipant[]>;
}

const DEFAULT_TIMEOUTS = {
  participantsJoinMs: 240_000,
  // For Zoom to tell the participants who may unmute: being muted, they can
  // learn before.
  permissionMs: 1500,
  pollMs: 500,
  stateChangeMs: 12_000,
};

class StepFailed extends Error {}
class StepSkipped extends Error {}

const fail = (detail: string): never => {
  throw new StepFailed(detail);
};
const skip = (detail: string): never => {
  throw new StepSkipped(detail);
};

const sleep = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const expectOk = (result: ZoomCommandResult, what: string) => {
  if (!result.ok) fail(`${what}: ${result.error ?? 'failed'}`);
  return result;
};

const meetingState = async () =>
  (await getZoomMeetingState(true)) ?? fail('The Zoom helper did not answer');

const hasEvent = (
  participant: ZoomTestParticipant,
  type: ZoomTestParticipant['events'][number]['type'],
) => participant.events.some((event) => event.type === type);

/** A step's result as its report detail: only a non-empty text counts. */
const toStepDetail = (result: unknown) =>
  typeof result === 'string' && result ? result : undefined;

/**
 * Marks a step skipped or failed, depending on what it threw.
 * @returns The step's new status.
 */
const recordStepError = (
  step: ZoomSelfTestStep,
  error: unknown,
): ZoomSelfTestStatus => {
  if (error instanceof StepSkipped) {
    step.status = 'skipped';
    step.detail = error.message;
  } else {
    step.status = 'failed';
    step.detail = error instanceof Error ? error.message : String(error);
  }
  return step.status;
};

/** Runs the self-test; it reports each step itself, without notifications. */
export const runZoomSelfTest = (
  options: ZoomSelfTestOptions,
): Promise<ZoomSelfTestStep[]> =>
  withZoomRun('zoom-run-self-test', () =>
    withoutZoomFeedback(() => runSteps(options)),
  );

const runSteps = async (
  options: ZoomSelfTestOptions,
): Promise<ZoomSelfTestStep[]> => {
  const { onProgress, participants, prepareMediaWindow, signal, titles } =
    options;
  const timeouts = { ...DEFAULT_TIMEOUTS, ...options.timeouts };
  const steps: ZoomSelfTestStep[] = ZOOM_SELF_TEST_STEPS.filter(
    (id) => !options.steps || options.steps.includes(id),
  ).map((id) => ({ id, status: 'pending' }));
  const report = () => onProgress?.(steps.map((step) => ({ ...step })));

  const waitFor = async <T>(
    read: () => Promise<T>,
    isDone: (value: T) => boolean,
    timeoutMs = timeouts.stateChangeMs,
  ): Promise<{ done: boolean; value: T }> => {
    const deadline = Date.now() + timeoutMs;
    let value = await read();
    while (!isDone(value) && Date.now() < deadline && !signal?.aborted) {
      await sleep(timeouts.pollMs); // NOSONAR: sequential - polls until ready
      value = await read(); // NOSONAR: sequential - polls until ready
    }
    return { done: isDone(value), value };
  };

  let participantsReady = false;

  const connectedParticipants = (): ZoomTestParticipantsProbe =>
    participants ?? skip('No test participants connected');

  const readyParticipants = (): ZoomTestParticipantsProbe => {
    const probe = connectedParticipants();
    if (!participantsReady) skip('Test participants did not join');
    return probe;
  };

  const tryUnmute = async (probe: ZoomTestParticipantsProbe) => {
    await sleep(timeouts.permissionMs);
    await probe.act('try-unmute');
  };

  const inMeeting = async () =>
    (await connectedParticipants().list()).filter(
      (p) => p.phase === 'in-meeting',
    );

  /** Waits until every participant in the meeting matches `check`. */
  const expectParticipants = async (
    description: string,
    check: (participant: ZoomTestParticipant) => boolean,
  ) => {
    const { done, value } = await waitFor(
      inMeeting,
      (list) =>
        list.length > 0 && list.every((participant) => check(participant)),
    );
    if (!done) {
      const offenders = value.filter((p) => !check(p)).map((p) => p.name);
      fail(`${description}: not true for ${offenders.join(', ') || 'anyone'}`);
    }
    return `${description} (${value.length} participant${value.length === 1 ? '' : 's'})`;
  };

  let restoreMediaWindow: (() => Promise<void> | void) | undefined;
  let initialAudioJoined: boolean | null | undefined;
  let initialMicTitle: null | string | undefined;
  let initialVideoTitle: null | string | undefined;

  const requireMicTitles = () => {
    if (!titles.micOnTitle || !titles.micOffTitle) {
      skip('Capture both microphone button titles in Settings first');
    }
  };

  const requireVideoTitles = () => {
    if (!titles.videoOnTitle || !titles.videoOffTitle) {
      skip('Capture both video button titles in Settings first');
    }
  };

  const expectHostAudio = async (joined: boolean) => {
    const { done } = await waitFor(
      meetingState,
      (state) => state.audioJoined === joined,
    );
    if (!done) fail(`Zoom still shows audio ${joined ? 'left' : 'joined'}`);
  };

  const expectHostMic = async (title: null | string) => {
    const { done, value } = await waitFor(
      meetingState,
      (state) => state.micTitle === title,
    );
    if (!done) {
      // Escaped, with what was expected: a name that looks the same can
      // differ by a character that doesn't show (MMM-V2-3PN).
      fail(
        `Microphone button reads ${describeForReport(value.micTitle)}, expected ${describeForReport(title)}`,
      );
    }
  };

  const expectHostVideo = async (title: null | string) => {
    const { done, value } = await waitFor(
      meetingState,
      (state) => state.videoTitle === title,
    );
    if (!done) {
      fail(
        `Video button reads ${describeForReport(value.videoTitle)}, expected ${describeForReport(title)}`,
      );
    }
  };

  // Each step resolves to an optional detail line for the report.
  const run: Record<ZoomSelfTestStepId, () => Promise<unknown>> = {
    'ask-all-to-unmute': async () => {
      const probe = readyParticipants();
      await probe.act('mute');
      await probe.act('reset-events');
      await probe.act('accept-unmute-requests');
      expectOk(await askAllZoomParticipantsToUnmute(), 'Ask all to unmute');
      return expectParticipants(
        'Everyone was asked to unmute and did',
        (p) => hasEvent(p, 'unmute-requested') && p.micMuted === false,
      );
    },
    'join-audio': async () => {
      expectOk(await joinZoomAudio(), 'Join audio');
      await expectHostAudio(true);
    },
    'leave-audio': async () => {
      expectOk(await leaveZoomAudio(), 'Leave audio');
      await expectHostAudio(false);
    },
    meeting: async () => {
      const state = await meetingState();
      if (!state.found) fail('No Zoom meeting window found');
      initialAudioJoined = state.audioJoined;
      initialMicTitle = state.micTitle;
      initialVideoTitle = state.videoTitle;
      return state.title;
    },
    'meeting-sequence': async () => {
      const result = await runZoomMeetingSequence(titles);
      if (!result.ok) fail(`Failed steps: ${result.failedSteps.join(', ')}`);
      await expectHostAudio(true);
      if (titles.micOnTitle) await expectHostMic(titles.micOnTitle);
      if (titles.videoOnTitle) await expectHostVideo(titles.videoOnTitle);
      if (!participants || !participantsReady) return 'Host side only';
      await participants.act('reset-events');
      await expectParticipants('Everyone is muted', (p) => p.micMuted === true);
      await tryUnmute(participants);
      return expectParticipants(
        'Nobody can unmute themselves',
        (p) => hasEvent(p, 'unmute-blocked') && p.micMuted === true,
      );
    },
    'mic-off': async () => {
      requireMicTitles();
      expectOk(await setZoomHostMic(false, titles), 'Mute the microphone');
      await expectHostMic(titles.micOffTitle);
    },
    'mic-on': async () => {
      requireMicTitles();
      expectOk(await setZoomHostMic(true, titles), 'Unmute the microphone');
      await expectHostMic(titles.micOnTitle);
    },
    'mute-all-locked': async () => {
      const probe = readyParticipants();
      await probe.act('reset-events');
      expectOk(await muteAllZoomParticipants(false), 'Mute everyone');
      await expectParticipants('Everyone is muted', (p) => p.micMuted === true);
      await tryUnmute(probe);
      return expectParticipants(
        'Nobody can unmute themselves',
        (p) => hasEvent(p, 'unmute-blocked') && p.micMuted === true,
      );
    },
    'mute-all-unlocked': async () => {
      const probe = readyParticipants();
      await probe.act('reset-events');
      expectOk(await muteAllZoomParticipants(true), 'Mute everyone');
      await expectParticipants('Everyone is muted', (p) => p.micMuted === true);
      await tryUnmute(probe);
      return expectParticipants(
        'Everyone could unmute themselves',
        (p) => p.micMuted === false,
      );
    },
    'participants-join': async () => {
      const probe = connectedParticipants();
      const admitted = new Set<string>();
      const { value } = await waitFor(
        async () => {
          const list = await probe.list();
          const waiting = list
            .filter((p) => p.phase === 'waiting-room')
            .map((p) => p.name);
          if (waiting.some((name) => !admitted.has(name))) {
            const result = await admitZoomParticipants(waiting);
            result.admitted?.forEach((name) => admitted.add(name));
          }
          return list;
        },
        (list) =>
          list.length > 0 &&
          list.every((p) => p.phase === 'in-meeting' || p.phase === 'blocked'),
        timeouts.participantsJoinMs,
      );
      const joined = value.filter((p) => p.phase === 'in-meeting');
      const blocked = value.filter((p) => p.phase === 'blocked');
      participantsReady = joined.length > 0;
      if (!participantsReady) {
        fail(
          blocked.length
            ? 'Zoom turned the test participants away'
            : 'No test participant reached the meeting',
        );
      }
      const turnedAway = blocked.length
        ? ` (${blocked.length} turned away by Zoom)`
        : '';
      return `${joined.length}/${value.length} in the meeting${turnedAway}`;
    },
    'post-meeting-sequence': async () => {
      if (participants && participantsReady) {
        await participants.act('mute');
        await participants.act('reset-events');
        await participants.act('accept-unmute-requests');
      }
      // Asking everyone to unmute is what this checks, whatever the setting.
      const result = await runZoomPostMeetingSequence(titles, true);
      if (!result.ok) fail(`Failed steps: ${result.failedSteps.join(', ')}`);
      await expectHostAudio(false);
      if (titles.videoOffTitle) await expectHostVideo(titles.videoOffTitle);
      if (!participants || !participantsReady) return 'Host side only';
      return expectParticipants(
        'Everyone was asked to unmute and did',
        (p) => hasEvent(p, 'unmute-requested') && p.micMuted === false,
      );
    },
    restore: async () => {
      if (initialAudioJoined) await joinZoomAudio();
      if (
        initialAudioJoined &&
        initialMicTitle &&
        titles.micOnTitle &&
        titles.micOffTitle
      ) {
        await setZoomHostMic(initialMicTitle === titles.micOnTitle, titles);
      }
      if (initialVideoTitle && titles.videoOnTitle && titles.videoOffTitle) {
        await setZoomHostVideo(
          initialVideoTitle === titles.videoOnTitle,
          titles,
        );
      }
      // A meeting waiting to start, with computer audio left by the
      // before/after-meeting settings, mustn't be left with the Kingdom
      // Hall's microphone live in it.
      if (initialAudioJoined === false) await leaveZoomAudio();
    },
    'share-start': async () => {
      const prepare = prepareMediaWindow ?? skip('No media window to share');
      restoreMediaWindow = await prepare();
      if (!(await startSharingMediaInZoom(titles.shareButtonTitle))) {
        // The Share entry M³ went by, escaped, so it can be compared with
        // the names Zoom showed in the report (MMM-V2-3PQ).
        fail(
          `Sharing did not start (Share entry ${describeForReport(titles.shareButtonTitle)})`,
        );
      }
      const { done } = await waitFor(meetingState, (state) => state.sharing);
      if (!done) fail('Zoom does not show a share in progress');
    },
    'share-stop': async () => {
      if (!restoreMediaWindow) skip('Sharing was not started');
      try {
        if (!(await stopSharingMediaInZoom())) fail('Sharing did not stop');
        const { done } = await waitFor(meetingState, (state) => !state.sharing);
        if (!done) fail('Zoom still shows a share in progress');
      } finally {
        await restoreMediaWindow?.();
        restoreMediaWindow = undefined;
      }
    },
    'video-off': async () => {
      requireVideoTitles();
      expectOk(await setZoomHostVideo(false, titles), 'Turn video off');
      await expectHostVideo(titles.videoOffTitle);
    },
    'video-on': async () => {
      requireVideoTitles();
      expectOk(await setZoomHostVideo(true, titles), 'Turn video on');
      await expectHostVideo(titles.videoOnTitle);
    },
  };

  let meetingFound = true;

  for (const step of steps) {
    if (signal?.aborted || !meetingFound) {
      step.status = 'skipped';
      step.detail = signal?.aborted ? 'Stopped' : 'No Zoom meeting';
      continue;
    }
    step.status = 'running';
    report();
    try {
      const detail = await run[step.id](); // NOSONAR: sequential - Zoom UI automation must not overlap
      step.status = 'passed';
      step.detail = toStepDetail(detail);
    } catch (error) {
      const status = recordStepError(step, error);
      if (step.id === 'meeting' && status === 'failed') {
        meetingFound = false;
      }
    }
    report();
  }

  await restoreMediaWindow?.();
  return steps;
};
