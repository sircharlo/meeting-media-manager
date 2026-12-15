import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { ZoomStartupCheckOutcome } from '../zoom-startup-check';

const currentState = vi.hoisted(() => ({
  currentCongregation: 'cong-1',
  currentSettings: {
    meetingStopBufferSeconds: 60,
    zoomMeetingManagerAutoLaunchMeeting: false,
    zoomMeetingManagerAutomateMediaSharing: false,
    zoomMeetingManagerAutomateMeetingAudioSettings: true,
    zoomMeetingManagerAutomatePostMeetingAudioSettings: true,
    zoomMeetingManagerEnable: true,
  },
}));

const zoom = vi.hoisted(() => {
  // What M³ did to Zoom, in order.
  const calls: string[] = [];
  const world = { helperAnswers: true, meetingOpen: true };
  return {
    autoLaunchZoomMeetingIfNeeded: vi.fn(async () => {
      calls.push('launch');
    }),
    automateZoomMeetingSettings: vi.fn(async () => {
      calls.push('meeting settings');
    }),
    automateZoomPostMeetingSettings: vi.fn(async () => {
      calls.push('before-meeting settings');
    }),
    calls,
    getMeetingStartToday: vi.fn<(now?: Date) => Date | null>(),
    getZoomMeetingIdToOpen: vi.fn<() => null | string>(() => '1234567890'),
    getZoomMeetingState: vi.fn(async () =>
      world.helperAnswers ? { found: world.meetingOpen, sharing: false } : null,
    ),
    runZoomStartupCheck: vi.fn<() => Promise<ZoomStartupCheckOutcome>>(),
    world,
  };
});

vi.mock('stores/current-state', () => ({
  useCurrentStateStore: () => currentState,
}));

vi.mock('src/helpers/date', () => ({
  getMeetingStartToday: zoom.getMeetingStartToday,
}));

vi.mock('src/helpers/zoom', () => ({
  autoLaunchZoomMeetingIfNeeded: zoom.autoLaunchZoomMeetingIfNeeded,
  automateZoomMeetingSettings: zoom.automateZoomMeetingSettings,
  automateZoomPostMeetingSettings: zoom.automateZoomPostMeetingSettings,
  getZoomMeetingIdToOpen: zoom.getZoomMeetingIdToOpen,
  getZoomMeetingState: zoom.getZoomMeetingState,
}));

vi.mock('src/helpers/zoom-startup-check', () => ({
  runZoomStartupCheck: zoom.runZoomStartupCheck,
}));

const errors = vi.hoisted(() => ({ errorCatcher: vi.fn() }));
vi.mock('src/helpers/error-catcher', () => errors);

const SECOND = 1000;
const MINUTE = 60 * SECOND;
// Thursday's meeting, at 19:30.
const MEETING_START = new Date(2026, 9, 15, 19, 30);

/** Starts the clock this long before the meeting. */
const startAt = (beforeMeetingMs: number) => {
  vi.setSystemTime(MEETING_START.getTime() - beforeMeetingMs);
};

/** What M³ did to Zoom, apart from checking it. */
const actions = () => zoom.calls.filter((call) => call !== 'check');

/** A check that takes this long. */
const checkTaking = (ms: number, outcome: ZoomStartupCheckOutcome) => {
  zoom.runZoomStartupCheck.mockImplementationOnce(async () => {
    zoom.calls.push('check started');
    await new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
    zoom.calls.push('check done');
    return outcome;
  });
};

const setup = async () => {
  const { createPinia, setActivePinia } = await import('pinia');
  setActivePinia(createPinia());
  const meetingDay = await import('../zoom-meeting-day');
  const { useZoomStateStore } = await import('stores/zoom-state');
  const { useDialogStateStore } = await import('stores/dialog-state');
  return {
    ...meetingDay,
    dialogState: useDialogStateStore(),
    zoomState: useZoomStateStore(),
  };
};

/** M³ starts: what's due runs once things have settled. */
const startM3 = async () => {
  const context = await setup();
  context.scheduleZoomAutomations();
  await vi.advanceTimersByTimeAsync(10 * SECOND);
  return context;
};

beforeEach(() => {
  vi.useFakeTimers();
  vi.resetModules();
  vi.clearAllMocks();
  zoom.calls.length = 0;
  zoom.world.helperAnswers = true;
  zoom.world.meetingOpen = true;
  currentState.currentCongregation = 'cong-1';
  Object.assign(currentState.currentSettings, {
    meetingStopBufferSeconds: 60,
    zoomMeetingManagerAutoLaunchMeeting: false,
    zoomMeetingManagerAutomateMediaSharing: false,
    zoomMeetingManagerAutomateMeetingAudioSettings: true,
    zoomMeetingManagerAutomatePostMeetingAudioSettings: true,
    zoomMeetingManagerEnable: true,
  });
  zoom.getMeetingStartToday.mockImplementation((now = new Date()) =>
    now.toDateString() === MEETING_START.toDateString()
      ? new Date(MEETING_START)
      : null,
  );
  zoom.runZoomStartupCheck.mockImplementation(async () => {
    zoom.calls.push('check');
    return 'passed';
  });
  // A test may have the launch open the meeting; by default, Zoom doesn't.
  zoom.autoLaunchZoomMeetingIfNeeded.mockImplementation(async () => {
    zoom.calls.push('launch');
  });
});

afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
});

describe('The warning that no Zoom meeting is open', () => {
  it('shows 10 minutes before the meeting, until it starts', async () => {
    startAt(30 * MINUTE);
    zoom.world.meetingOpen = false;

    const { zoomState } = await startM3();
    await vi.advanceTimersByTimeAsync(19 * MINUTE);
    expect(zoomState.meetingMissing).toBe(false);
    await vi.advanceTimersByTimeAsync(MINUTE);
    expect(zoomState.meetingMissing).toBe(true);

    await vi.advanceTimersByTimeAsync(10 * MINUTE);
    expect(zoomState.meetingMissing).toBe(false);
  });

  it("shows 10 minutes before the meeting when the computer's clock is slow", async () => {
    startAt(30 * MINUTE);
    zoom.world.meetingOpen = false;

    // It shows 19:00, but it's 19:04.
    const { zoomState } = await startM3();
    const { clockState } = await import('src/utils/correct-time');
    clockState.value = { correctionMs: 4 * MINUTE, tooFarOff: false };
    await vi.advanceTimersByTimeAsync(15 * MINUTE);
    expect(zoomState.meetingMissing).toBe(false);
    await vi.advanceTimersByTimeAsync(MINUTE);
    expect(zoomState.meetingMissing).toBe(true);

    await vi.advanceTimersByTimeAsync(10 * MINUTE);
    expect(zoomState.meetingMissing).toBe(false);
  });

  it('shows once, when closed', async () => {
    startAt(30 * MINUTE);
    zoom.world.meetingOpen = false;

    const { zoomState } = await startM3();
    await vi.advanceTimersByTimeAsync(20 * MINUTE);
    expect(zoomState.meetingMissing).toBe(true);
    const { closeMissingMeetingWarning } =
      await import('../zoom-meeting-missing');
    closeMissingMeetingWarning();

    for (let minute = 0; minute < 15; minute++) {
      await vi.advanceTimersByTimeAsync(MINUTE);
      expect(zoomState.meetingMissing).toBe(false);
    }
  });

  it('shows with media sharing as the only automation', async () => {
    startAt(30 * MINUTE);
    Object.assign(currentState.currentSettings, {
      zoomMeetingManagerAutomateMediaSharing: true,
      zoomMeetingManagerAutomateMeetingAudioSettings: false,
      zoomMeetingManagerAutomatePostMeetingAudioSettings: false,
    });
    zoom.world.meetingOpen = false;

    const { zoomState } = await startM3();
    await vi.advanceTimersByTimeAsync(20 * MINUTE);
    expect(zoomState.meetingMissing).toBe(true);
  });

  it.each([
    ['the meeting is open', () => (zoom.world.meetingOpen = true)],
    [
      "Zoom's helper cannot tell",
      () => {
        zoom.world.helperAnswers = false;
      },
    ],
    [
      'no automation needs it',
      () =>
        Object.assign(currentState.currentSettings, {
          zoomMeetingManagerAutomateMeetingAudioSettings: false,
          zoomMeetingManagerAutomatePostMeetingAudioSettings: false,
        }),
    ],
    [
      'the automations are paused',
      ({ zoomState }: Awaited<ReturnType<typeof setup>>) =>
        zoomState.pauseAutomations('cong-1', [], false, true),
    ],
  ])('does not show when %s', async (_reason, prepare) => {
    startAt(30 * MINUTE);
    zoom.world.meetingOpen = false;
    const context = await setup();
    prepare(context);

    context.scheduleZoomAutomations();
    for (let minute = 0; minute < 35; minute++) {
      await vi.advanceTimersByTimeAsync(MINUTE);
      expect(context.zoomState.meetingMissing).toBe(false);
    }
  });

  it('gives a meeting M³ just launched time to open first', async () => {
    startAt(6 * MINUTE);
    currentState.currentSettings.zoomMeetingManagerAutoLaunchMeeting = true;
    zoom.world.meetingOpen = false;

    const { zoomState } = await startM3();
    expect(actions()).toEqual(['launch']);
    await vi.advanceTimersByTimeAsync(MINUTE);
    expect(zoomState.meetingMissing).toBe(false);
    await vi.advanceTimersByTimeAsync(MINUTE);
    expect(zoomState.meetingMissing).toBe(true);
  });

  it('opens the meeting when asked to, and shows again if Zoom did not', async () => {
    startAt(30 * MINUTE);
    zoom.world.meetingOpen = false;
    const launch = vi
      .spyOn(globalThis.electronApi, 'launchZoomMeeting')
      .mockImplementation(() => undefined);

    const { openMissingZoomMeeting, zoomState } = await startM3();
    await vi.advanceTimersByTimeAsync(20 * MINUTE);
    openMissingZoomMeeting();
    expect(launch).toHaveBeenCalledExactlyOnceWith('1234567890');
    expect(zoomState.meetingMissing).toBe(false);

    await vi.advanceTimersByTimeAsync(MINUTE);
    expect(zoomState.meetingMissing).toBe(false);
    await vi.advanceTimersByTimeAsync(MINUTE);
    expect(zoomState.meetingMissing).toBe(true);

    // This time it opens.
    openMissingZoomMeeting();
    zoom.world.meetingOpen = true;
    await vi.advanceTimersByTimeAsync(3 * MINUTE);
    expect(zoomState.meetingMissing).toBe(false);
    expect(launch).toHaveBeenCalledTimes(2);
  });

  it.each<
    [string, (context: Awaited<ReturnType<typeof setup>>) => void, boolean]
  >([
    ['shows then', () => undefined, true],
    [
      'not once the meeting started',
      () => vi.setSystemTime(MEETING_START.getTime()),
      false,
    ],
    [
      'not once the Zoom meeting is open',
      ({ zoomState }) => zoomState.setMeeting({ found: true, sharing: false }),
      false,
    ],
    [
      'not in another profile',
      () => {
        currentState.currentCongregation = 'cong-2';
      },
      false,
    ],
  ])('waits for its turn: %s', async (_case, meanwhile, shows) => {
    startAt(30 * MINUTE);
    zoom.world.meetingOpen = false;
    const context = await startM3();
    const show = vi.spyOn(context.zoomState, 'showMissingMeeting');
    context.dialogState.openDialog('other', 'OtherDialog');

    await vi.advanceTimersByTimeAsync(25 * MINUTE);
    expect(context.zoomState.meetingMissing).toBe(false);
    meanwhile(context);
    context.dialogState.closeDialog('other');
    await vi.advanceTimersByTimeAsync(0);
    expect(context.zoomState.meetingMissing).toBe(shows);
    expect(show).toHaveBeenCalledTimes(shows ? 1 : 0);
  });

  it("shows later if Zoom's helper could not tell at first", async () => {
    startAt(30 * MINUTE);
    zoom.world.helperAnswers = false;
    zoom.world.meetingOpen = false;

    const { zoomState } = await startM3();
    await vi.advanceTimersByTimeAsync(22 * MINUTE);
    expect(zoomState.meetingMissing).toBe(false);
    zoom.world.helperAnswers = true;
    await vi.advanceTimersByTimeAsync(MINUTE);
    expect(zoomState.meetingMissing).toBe(true);
    expect(errors.errorCatcher).not.toHaveBeenCalled();
  });
});

describe('Zoom meeting day', () => {
  // The song check and the rest wait, rather than opening between two steps.
  it('keeps its place on screen from startup until the Zoom steps are done', async () => {
    startAt(30 * MINUTE);
    checkTaking(2 * MINUTE, 'passed');
    const context = await setup();
    const { SCREEN_PRIORITY, useAttentionStore } =
      await import('stores/attention');
    const attention = useAttentionStore();
    const opened: string[] = [];
    context.scheduleZoomAutomations();
    attention.request('meeting-song-check', {
      open: () => {
        opened.push('song check');
      },
      priority: SCREEN_PRIORITY.meetingSongCheck,
    });

    await vi.advanceTimersByTimeAsync(10 * SECOND + MINUTE);
    expect(zoom.calls).toEqual(['check started']);
    expect(opened).toEqual([]);

    await vi.advanceTimersByTimeAsync(MINUTE);
    expect(zoom.calls).toEqual([
      'check started',
      'check done',
      'before-meeting settings',
    ]);
    expect(attention.isPlaceKept('zoom-meeting-day')).toBe(false);
    expect(opened).toEqual(['song check']);
  });

  it('keeps no place with the Zoom Meeting Manager off', async () => {
    currentState.currentSettings.zoomMeetingManagerEnable = false;
    const context = await setup();
    const { useAttentionStore } = await import('stores/attention');

    context.scheduleZoomAutomations();

    expect(useAttentionStore().isPlaceKept('zoom-meeting-day')).toBe(false);
  });

  it('checks Zoom, then applies the before-meeting settings, then the meeting settings when the music would stop', async () => {
    startAt(30 * MINUTE);
    checkTaking(30 * SECOND, 'passed');

    await startM3();
    // The before-meeting settings wait for the check to be over.
    expect(zoom.calls).toEqual(['check started']);
    await vi.advanceTimersByTimeAsync(30 * SECOND);
    expect(zoom.calls).toEqual([
      'check started',
      'check done',
      'before-meeting settings',
    ]);

    // 19:29, a minute before the meeting.
    await vi.advanceTimersByTimeAsync(28 * MINUTE + 19 * SECOND);
    expect(actions()).toEqual([
      'check started',
      'check done',
      'before-meeting settings',
    ]);
    await vi.advanceTimersByTimeAsync(2 * SECOND);
    expect(actions()).toEqual([
      'check started',
      'check done',
      'before-meeting settings',
      'meeting settings',
    ]);

    // Nothing more, for the rest of the day.
    await vi.advanceTimersByTimeAsync(3 * 60 * MINUTE);
    expect(zoom.automateZoomPostMeetingSettings).toHaveBeenCalledOnce();
    expect(zoom.automateZoomMeetingSettings).toHaveBeenCalledOnce();
    expect(errors.errorCatcher).not.toHaveBeenCalled();
  });

  it.each([
    ['known from the start', 0],
    ['learned while waiting for the next step', 10 * MINUTE],
  ])(
    "applies the meeting settings on time with the computer's clock 4 minutes slow, %s",
    async (_, learnedAfter) => {
      startAt(30 * MINUTE + 3 * SECOND);
      const { scheduleNextZoomStep, scheduleZoomAutomations } = await setup();
      const { clockState } = await import('src/utils/correct-time');
      const learn = () => {
        clockState.value = { correctionMs: 4 * MINUTE, tooFarOff: false };
        scheduleNextZoomStep();
      };
      if (!learnedAfter) learn();
      scheduleZoomAutomations();
      await vi.advanceTimersByTimeAsync(10 * MINUTE);
      if (learnedAfter) learn();

      // It's 19:28:59, then 19:29:01: the meeting starts at 19:30.
      await vi.advanceTimersByTimeAsync(15 * MINUTE + 2 * SECOND);
      expect(actions()).toEqual(['before-meeting settings']);
      await vi.advanceTimersByTimeAsync(2 * SECOND);
      expect(actions()).toEqual([
        'before-meeting settings',
        'meeting settings',
      ]);
    },
  );

  it('waits until an hour and a quarter before the meeting', async () => {
    startAt(3 * 60 * MINUTE);

    await startM3();
    expect(actions()).toEqual([]);

    // 18:15.
    await vi.advanceTimersByTimeAsync(104 * MINUTE + 49 * SECOND);
    expect(actions()).toEqual([]);
    await vi.advanceTimersByTimeAsync(2 * SECOND);
    expect(actions()).toEqual(['before-meeting settings']);
  });

  it("skips the before-meeting settings in the meeting's last moments, then applies the meeting settings on time", async () => {
    // 80 s before the meeting: the music wouldn't start either.
    startAt(80 * SECOND);

    await startM3();
    expect(actions()).toEqual([]);

    await vi.advanceTimersByTimeAsync(10 * SECOND);
    expect(actions()).toEqual(['meeting settings']);
    expect(zoom.automateZoomPostMeetingSettings).not.toHaveBeenCalled();
  });

  it('applies the meeting settings right away when M³ starts after the music would have stopped', async () => {
    startAt(40 * SECOND);

    await startM3();
    expect(actions()).toEqual(['meeting settings']);
  });

  it('leaves Zoom alone once the meeting has started', async () => {
    startAt(-MINUTE);

    await startM3();
    await vi.advanceTimersByTimeAsync(10 * MINUTE);
    expect(actions()).toEqual([]);
  });

  it("still applies the meeting settings when the check runs into the meeting's start", async () => {
    startAt(55 * SECOND);
    checkTaking(2 * MINUTE, 'passed');

    await startM3();
    await vi.advanceTimersByTimeAsync(2 * MINUTE);
    expect(actions()).toEqual([
      'check started',
      'check done',
      'meeting settings',
    ]);
  });

  it('leaves the next step out when the user stops the check', async () => {
    startAt(30 * MINUTE);
    zoom.runZoomStartupCheck.mockResolvedValueOnce('cancelled');

    await startM3();
    await vi.advanceTimersByTimeAsync(MINUTE);
    expect(actions()).toEqual([]);

    // The meeting settings are a step of their own.
    await vi.advanceTimersByTimeAsync(29 * MINUTE);
    expect(actions()).toEqual(['meeting settings']);
  });

  it('launches the meeting once, then applies the settings when it opens', async () => {
    startAt(30 * MINUTE);
    currentState.currentSettings.zoomMeetingManagerAutoLaunchMeeting = true;
    zoom.world.meetingOpen = false;
    zoom.autoLaunchZoomMeetingIfNeeded.mockImplementation(async () => {
      zoom.calls.push('launch');
      zoom.world.meetingOpen = true;
    });

    await startM3();
    expect(actions()).toEqual(['launch']);

    // Tried again shortly, once the new meeting had time to settle.
    await vi.advanceTimersByTimeAsync(20 * SECOND);
    expect(actions()).toEqual(['launch', 'before-meeting settings']);

    // Closed by the user: never launched again.
    zoom.world.meetingOpen = false;
    await vi.advanceTimersByTimeAsync(30 * MINUTE);
    expect(zoom.autoLaunchZoomMeetingIfNeeded).toHaveBeenCalledOnce();
    expect(zoom.automateZoomMeetingSettings).not.toHaveBeenCalled();
  });

  it('launches the meeting even with no settings to apply', async () => {
    startAt(30 * MINUTE);
    Object.assign(currentState.currentSettings, {
      zoomMeetingManagerAutoLaunchMeeting: true,
      zoomMeetingManagerAutomateMeetingAudioSettings: false,
      zoomMeetingManagerAutomatePostMeetingAudioSettings: false,
    });
    zoom.world.meetingOpen = false;
    zoom.autoLaunchZoomMeetingIfNeeded.mockImplementationOnce(async () => {
      zoom.calls.push('launch');
      zoom.world.meetingOpen = true;
    });

    await startM3();
    await vi.advanceTimersByTimeAsync(5 * MINUTE);
    zoom.world.meetingOpen = false;
    await vi.advanceTimersByTimeAsync(60 * MINUTE);
    expect(actions()).toEqual(['launch']);
  });

  it.each([
    ['with settings to apply', true],
    ['with none', false],
  ])(
    'launches a meeting Zoom did not open again, three times at most, %s',
    async (_case, applies) => {
      startAt(40 * MINUTE);
      Object.assign(currentState.currentSettings, {
        zoomMeetingManagerAutoLaunchMeeting: true,
        zoomMeetingManagerAutomateMeetingAudioSettings: applies,
        zoomMeetingManagerAutomatePostMeetingAudioSettings: applies,
      });
      zoom.world.meetingOpen = false;

      await startM3();
      expect(actions()).toEqual(['launch']);
      await vi.advanceTimersByTimeAsync(4 * MINUTE);
      expect(actions()).toEqual(['launch']);
      await vi.advanceTimersByTimeAsync(2 * MINUTE);
      expect(actions()).toEqual(['launch', 'launch']);
      await vi.advanceTimersByTimeAsync(60 * MINUTE);
      expect(actions()).toEqual(['launch', 'launch', 'launch']);
    },
  );

  it('does not launch the meeting again while it cannot tell if it is open', async () => {
    startAt(40 * MINUTE);
    currentState.currentSettings.zoomMeetingManagerAutoLaunchMeeting = true;
    zoom.world.helperAnswers = false;

    await startM3();
    await vi.advanceTimersByTimeAsync(60 * MINUTE);
    expect(actions()).toEqual(['launch']);
  });

  it('never launches the meeting once it has started', async () => {
    startAt(2 * MINUTE);
    currentState.currentSettings.zoomMeetingManagerAutoLaunchMeeting = true;
    zoom.world.meetingOpen = false;

    await startM3();
    await vi.advanceTimersByTimeAsync(30 * MINUTE);
    expect(actions()).toEqual(['launch']);
  });

  it('applies the meeting settings when Zoom opens in the first minutes', async () => {
    startAt(30 * MINUTE);
    zoom.world.meetingOpen = false;

    await startM3();
    await vi.advanceTimersByTimeAsync(32 * MINUTE);
    expect(actions()).toEqual([]);

    zoom.world.meetingOpen = true;
    await vi.advanceTimersByTimeAsync(MINUTE);
    expect(actions()).toEqual(['meeting settings']);
    await vi.advanceTimersByTimeAsync(30 * MINUTE);
    expect(actions()).toEqual(['meeting settings']);
  });

  it('leaves Zoom alone when it opens later than that', async () => {
    startAt(30 * MINUTE);
    zoom.world.meetingOpen = false;

    await startM3();
    await vi.advanceTimersByTimeAsync(36 * MINUTE);
    zoom.world.meetingOpen = true;
    await vi.advanceTimersByTimeAsync(30 * MINUTE);
    expect(actions()).toEqual([]);
  });

  it('waits for the user to open the meeting when M³ is not to launch it', async () => {
    startAt(30 * MINUTE);
    zoom.world.meetingOpen = false;

    await startM3();
    await vi.advanceTimersByTimeAsync(5 * MINUTE);
    expect(actions()).toEqual([]);

    zoom.world.meetingOpen = true;
    await vi.advanceTimersByTimeAsync(20 * SECOND);
    expect(actions()).toEqual(['before-meeting settings']);
  });

  it.each([
    [
      'another automation is operating Zoom',
      ({ zoomState }: Awaited<ReturnType<typeof setup>>) => {
        zoomState.beginRun('zoom-run-media-sharing-start');
        return () => zoomState.endRun();
      },
    ],
    [
      'a failed check paused the automations',
      ({ zoomState }: Awaited<ReturnType<typeof setup>>) => {
        zoomState.pauseAutomations('cong-1', ['zoom-check-problem-meeting']);
        return () => zoomState.resumeAutomations();
      },
    ],
    [
      'the setup assistant is open',
      ({ dialogState }: Awaited<ReturnType<typeof setup>>) => {
        dialogState.openDialog(
          'zoom-setup-assistant',
          'DialogZoomSetupAssistant',
        );
        return () => dialogState.closeDialog('zoom-setup-assistant');
      },
    ],
  ])('waits while %s', async (_reason, block) => {
    startAt(30 * MINUTE);
    const context = await setup();
    const unblock = block(context);

    context.scheduleZoomAutomations();
    // Not quite 5 minutes: the run's watchdog would end it then.
    await vi.advanceTimersByTimeAsync(4 * MINUTE);
    expect(actions()).toEqual([]);

    unblock();
    await vi.advanceTimersByTimeAsync(15 * SECOND);
    expect(actions()).toEqual(['before-meeting settings']);
  });

  it('runs each step once, however often it is asked to', async () => {
    startAt(30 * MINUTE);
    const { runDueZoomAutomations } = await setup();

    await Promise.all([runDueZoomAutomations(), runDueZoomAutomations()]);
    await runDueZoomAutomations();
    expect(actions()).toEqual(['before-meeting settings']);
  });

  it('does nothing while the Zoom Meeting Manager is off', async () => {
    startAt(30 * MINUTE);
    currentState.currentSettings.zoomMeetingManagerEnable = false;

    await startM3();
    await vi.advanceTimersByTimeAsync(60 * MINUTE);
    expect(zoom.calls).toEqual([]);
  });

  it('starts again each day while M³ stays open', async () => {
    // Wednesday evening; the meeting is on Thursday at 19:30.
    vi.setSystemTime(new Date(2026, 9, 14, 20, 0));
    const { zoomState } = await startM3();
    zoomState.checkedCongregations = ['cong-1'];

    // Thursday, 18:14:59: today's check is to do again, and the meeting's
    // steps are not due yet.
    await vi.advanceTimersByTimeAsync((22 * 60 + 14) * MINUTE + 49 * SECOND);
    expect(zoomState.checkedCongregations).toEqual([]);
    expect(actions()).toEqual([]);

    // 18:15.
    await vi.advanceTimersByTimeAsync(2 * SECOND);
    expect(actions()).toEqual(['before-meeting settings']);
  });

  it('turns the automations back on the day after the user skipped a check', async () => {
    // Wednesday evening, after skipping the check before the meeting.
    vi.setSystemTime(new Date(2026, 9, 14, 20, 0));
    const { zoomState } = await startM3();
    zoomState.pauseAutomations('cong-1', [], false, true);

    // Off for the rest of that day...
    await vi.advanceTimersByTimeAsync(3 * 60 * MINUTE + 55 * MINUTE);
    expect(zoomState.checkDeclined).toBe(true);
    // ...and back on for Thursday's meeting.
    await vi.advanceTimersByTimeAsync(10 * MINUTE);
    expect(zoomState.pause).toBeNull();
  });

  it('keeps the automations a failed check paused, the next day too', async () => {
    vi.setSystemTime(new Date(2026, 9, 14, 20, 0));
    const { zoomState } = await startM3();
    zoomState.pauseAutomations('cong-1', ['zoom-check-problem-meeting']);

    await vi.advanceTimersByTimeAsync(5 * 60 * MINUTE);
    // Until a check passes (here, the mocked check doesn't resume them).
    expect(zoomState.automationsPaused).toBe(true);
  });
});

// The meeting checklist asks the user first when they tick a task the
// meeting settings are still to do (see zoom-checklist.ts).
describe('when the meeting settings are still to come', () => {
  const MUSIC_STOPS = MEETING_START.getTime() - MINUTE;

  it('is when the music stops, until they are applied', async () => {
    startAt(30 * MINUTE);
    const { getPendingMeetingSettingsTime } = await startM3();
    expect(getPendingMeetingSettingsTime()).toBe(MUSIC_STOPS);

    await vi.advanceTimersByTimeAsync(29 * MINUTE + 10 * SECOND);
    expect(actions()).toContain('meeting settings');
    expect(getPendingMeetingSettingsTime()).toBeNull();
  });

  it('stays due while they wait for Zoom, and is over once the meeting started', async () => {
    startAt(30 * MINUTE);
    const context = await setup();
    context.dialogState.openDialog(
      'zoom-setup-assistant',
      'DialogZoomSetupAssistant',
    );
    context.scheduleZoomAutomations();

    await vi.advanceTimersByTimeAsync(29 * MINUTE + 30 * SECOND);
    expect(actions()).not.toContain('meeting settings');
    expect(context.getPendingMeetingSettingsTime()).toBe(MUSIC_STOPS);

    await vi.advanceTimersByTimeAsync(30 * SECOND);
    expect(context.getPendingMeetingSettingsTime()).toBeNull();
  });

  it('is never on a day without a meeting', async () => {
    vi.setSystemTime(new Date(2026, 9, 14, 19, 0));
    const { getPendingMeetingSettingsTime } = await setup();

    expect(getPendingMeetingSettingsTime()).toBeNull();
  });
});
