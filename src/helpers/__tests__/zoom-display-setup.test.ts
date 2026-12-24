import type { ZoomCommandResult } from 'src/types';

import { createPinia, setActivePinia } from 'pinia';
import { useZoomDisplaySetupStore } from 'stores/zoom-display-setup';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  __testables,
  askZoomDisplaySetup,
  canPlaceZoomForDisplaySetup,
  confirmZoomOnTv,
  finishZoomDisplaySetup,
  getDueZoomDisplaySetup,
  getZoomDisplaySetupToRunAgain,
  hasMeetingStarted,
  hasZoomSecondWindow,
  isMediaOnItsOwnScreen,
  keepZoomSecondWindowOnTv,
  restoreMediaAfterZoomDisplaySetup,
  retryZoomDisplayPlacement,
  revealZoomForDisplaySetup,
  runZoomDisplaySetupAgain,
  turnOffZoomDisplaySetup,
} from '../zoom-display-setup';

const state = vi.hoisted(() => ({
  currentState: {
    currentCongregation: 'cong-1' as null | string,
    currentSettings: {
      disableMediaFetching: false,
      enableMediaDisplayButton: true,
      zoomDisplaySetupHelp: true,
      zoomMeetingManagerEnable: false,
    },
    mediaWindowVisible: true,
  },
  // What happened to the media window and to Zoom, in order.
  events: [] as string[],
  platform: 'win32',
  zoomState: { automationsPaused: false },
}));

const mocks = vi.hoisted(() => ({
  getMediaScreenForZoom: vi.fn(),
  getMeetingStartToday: vi.fn<(now?: Date) => Date | null>(),
  getZoomWindowLayout: vi.fn(),
  isMwMeetingDay: vi.fn<(now?: Date) => boolean>(),
  isPresentationScreen: vi.fn(),
  putZoomSecondWindowFullScreen: vi.fn(),
  toggleMediaWindowVisibility: vi.fn(),
}));

vi.mock('stores/current-state', () => ({
  useCurrentStateStore: () => state.currentState,
}));
vi.mock('stores/zoom-state', () => ({
  useZoomStateStore: () => state.zoomState,
}));
vi.mock('src/helpers/date', () => ({
  getMeetingStartToday: mocks.getMeetingStartToday,
  isMwMeetingDay: mocks.isMwMeetingDay,
}));
vi.mock('src/helpers/fs', () => ({
  getRendererPlatform: () => state.platform,
}));
vi.mock('src/helpers/mediaPlayback', () => ({
  toggleMediaWindowVisibility: mocks.toggleMediaWindowVisibility,
}));
vi.mock('src/helpers/zoom', () => ({
  getZoomWindowLayout: mocks.getZoomWindowLayout,
  putZoomSecondWindowFullScreen: mocks.putZoomSecondWindowFullScreen,
}));
vi.mock('src/helpers/zoom-layout', () => ({
  getMediaScreenForZoom: mocks.getMediaScreenForZoom,
  isPresentationScreen: mocks.isPresentationScreen,
}));

const MINUTE = 60 * 1000;
// Thursday's meeting, at 19:30.
const MEETING_START = new Date(2026, 9, 15, 19, 30);
const TV = { height: 1080, width: 1920, x: 1920, y: 0 };

const at = (minutesBeforeMeeting: number) =>
  new Date(MEETING_START.getTime() - minutesBeforeMeeting * MINUTE);

const settings = () => state.currentState.currentSettings;

const fullScreenResult: ZoomCommandResult = {
  ok: true,
  secondWindow: {
    before: 'windowed',
    frame: TV,
    fullScreen: true,
    via: 'posted',
  },
};

/** Reveals Zoom, letting the media window's fade-out wait go by. */
const reveal = async () => {
  const revealing = revealZoomForDisplaySetup();
  await vi.advanceTimersByTimeAsync(2000);
  return revealing;
};

beforeEach(() => {
  vi.useFakeTimers();
  setActivePinia(createPinia());
  __testables.reset();
  state.events.length = 0;
  state.platform = 'win32';
  state.zoomState.automationsPaused = false;
  state.currentState.currentCongregation = 'cong-1';
  state.currentState.mediaWindowVisible = true;
  Object.assign(settings(), {
    disableMediaFetching: false,
    enableMediaDisplayButton: true,
    zoomDisplaySetupHelp: true,
    zoomMeetingManagerEnable: false,
  });
  mocks.getMeetingStartToday.mockReturnValue(MEETING_START);
  mocks.isMwMeetingDay.mockReturnValue(true);
  mocks.getMediaScreenForZoom.mockImplementation(async () => {
    state.events.push(
      `screen worked out (media ${state.currentState.mediaWindowVisible ? 'shown' : 'hidden'})`,
    );
    return TV;
  });
  mocks.toggleMediaWindowVisibility.mockImplementation((visible: boolean) => {
    state.currentState.mediaWindowVisible = visible;
    state.events.push(visible ? 'media shown' : 'media hidden');
  });
  mocks.putZoomSecondWindowFullScreen.mockImplementation(async () => {
    state.events.push('zoom placed');
    return fullScreenResult;
  });
});

afterEach(() => {
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe('getDueZoomDisplaySetup', () => {
  it('is due for the midweek meeting from when music may start until it starts', () => {
    expect(getDueZoomDisplaySetup(at(80))).toBeNull();
    expect(getDueZoomDisplaySetup(at(75))).toEqual({
      key: `cong-1:${MEETING_START.toDateString()}`,
      meeting: 'mw',
    });
    expect(getDueZoomDisplaySetup(at(1))?.meeting).toBe('mw');
    expect(getDueZoomDisplaySetup(at(0))).toBeNull();
    expect(getDueZoomDisplaySetup(at(-10))).toBeNull();
  });

  it('asks about the speaker on a weekend meeting day', () => {
    mocks.isMwMeetingDay.mockReturnValue(false);
    expect(getDueZoomDisplaySetup(at(30))?.meeting).toBe('we');
  });

  it('is asked once per meeting, whatever the answer', () => {
    const due = getDueZoomDisplaySetup(at(30));
    expect(due).not.toBeNull();
    if (!due) return;

    askZoomDisplaySetup(due);

    expect(useZoomDisplaySetupStore().meeting).toBe('mw');
    expect(getDueZoomDisplaySetup(at(20))).toBeNull();
  });

  it.each([
    ['the question is turned off', { zoomDisplaySetupHelp: false }],
    ['media playback is off', { enableMediaDisplayButton: false }],
    ['media fetching is off', { disableMediaFetching: true }],
  ])('is never due when %s', (_, changed) => {
    Object.assign(settings(), changed);
    expect(getDueZoomDisplaySetup(at(30))).toBeNull();
  });

  it('is never due without a meeting start time today (or the Memorial)', () => {
    mocks.getMeetingStartToday.mockReturnValue(null);
    expect(getDueZoomDisplaySetup(at(30))).toBeNull();
    expect(hasMeetingStarted(at(30))).toBe(true);
  });

  it('is never due without a congregation', () => {
    state.currentState.currentCongregation = null;
    expect(getDueZoomDisplaySetup(at(30))).toBeNull();
  });
});

describe('going through the setup again', () => {
  it('is possible any time on a meeting day, asked or turned off', () => {
    const due = getDueZoomDisplaySetup(at(30));
    if (!due) throw new Error('Not due');
    askZoomDisplaySetup(due);
    settings().zoomDisplaySetupHelp = false;

    expect(getZoomDisplaySetupToRunAgain(at(-30))).toEqual(due);
    expect(getZoomDisplaySetupToRunAgain(at(600))?.meeting).toBe('mw');
  });

  it.each([
    [
      'without a meeting today',
      () => mocks.getMeetingStartToday.mockReturnValue(null),
    ],
    [
      'without the media display button',
      () => (settings().enableMediaDisplayButton = false),
    ],
  ])('is not possible %s', (_, change) => {
    change();
    expect(getZoomDisplaySetupToRunAgain(at(30))).toBeNull();
    vi.setSystemTime(at(30));
    expect(runZoomDisplaySetupAgain()).toBe(false);
    expect(useZoomDisplaySetupStore().meeting).toBeNull();
  });

  it('opens the setup without its question, once the meeting has started too', () => {
    mocks.isMwMeetingDay.mockReturnValue(false);
    vi.setSystemTime(at(-10));

    expect(runZoomDisplaySetupAgain()).toBe(true);

    const store = useZoomDisplaySetupStore();
    expect(store.meeting).toBe('we');
    expect(store.again).toBe(true);

    // Asked the usual way, it has its question again.
    store.close();
    askZoomDisplaySetup({ key: 'cong-1:another day', meeting: 'mw' });
    expect(store.again).toBe(false);
  });
});

describe('hasMeetingStarted', () => {
  it('tells before from after the start', () => {
    expect(hasMeetingStarted(at(1))).toBe(false);
    expect(hasMeetingStarted(at(0))).toBe(true);
  });
});

describe('isMediaOnItsOwnScreen', () => {
  it('only counts the media window filling a screen of its own', async () => {
    const screens = [
      { id: 1, mainWindow: true },
      { id: 2, mediaWindow: true },
    ];
    vi.spyOn(globalThis.electronApi, 'getAllScreens').mockResolvedValue(
      screens as never,
    );
    mocks.isPresentationScreen.mockReturnValue(true);
    expect(await isMediaOnItsOwnScreen()).toBe(true);
    // Asked about the media window's screen only.
    expect(mocks.isPresentationScreen).toHaveBeenCalledWith(
      screens[1],
      screens,
    );
    expect(mocks.isPresentationScreen).toHaveBeenCalledTimes(1);

    mocks.isPresentationScreen.mockReturnValue(false);
    expect(await isMediaOnItsOwnScreen()).toBe(false);
  });
});

describe('hasZoomSecondWindow', () => {
  const zoomWindow = {
    arranged: false,
    frame: { height: 1032, width: 1193, x: 100, y: 100 },
    fullScreen: false,
    handle: 1,
    maximized: false,
    minimized: false,
  };
  const layout = (more: object) => ({
    meeting: zoomWindow,
    miniView: false,
    participants: null,
    second: null,
    sharing: false,
    userMovedListMsAgo: null,
    userMovedMsAgo: null,
    userMoving: false,
    ...more,
  });

  it("tells Zoom's Dual window from its single window", async () => {
    mocks.getZoomWindowLayout.mockResolvedValue(
      layout({ second: { ...zoomWindow, handle: 2 } }),
    );
    expect(await hasZoomSecondWindow()).toBe(true);

    mocks.getZoomWindowLayout.mockResolvedValue(layout({}));
    expect(await hasZoomSecondWindow()).toBe(false);
  });

  it.each([
    ['without an answer', null],
    ['without a meeting window', layout({ meeting: null })],
    ['while sharing', layout({ meeting: null, sharing: true })],
  ])("can't tell %s", async (_, answer) => {
    mocks.getZoomWindowLayout.mockResolvedValue(answer);
    expect(await hasZoomSecondWindow()).toBeNull();
  });
});

describe('canPlaceZoomForDisplaySetup', () => {
  it('needs the Zoom Meeting Manager, on Windows, with its automations running', () => {
    expect(canPlaceZoomForDisplaySetup()).toBe(false);
    settings().zoomMeetingManagerEnable = true;
    expect(canPlaceZoomForDisplaySetup()).toBe(true);
    state.zoomState.automationsPaused = true;
    expect(canPlaceZoomForDisplaySetup()).toBe(false);
    state.zoomState.automationsPaused = false;
    state.platform = 'darwin';
    expect(canPlaceZoomForDisplaySetup()).toBe(false);
  });
});

describe('revealZoomForDisplaySetup', () => {
  it('only hides the media display without the Zoom Meeting Manager', async () => {
    expect(await reveal()).toBeNull();
    expect(state.events).toEqual(['media hidden']);
    expect(mocks.putZoomSecondWindowFullScreen).not.toHaveBeenCalled();
  });

  it('puts Zoom full screen on the TV, worked out before the media display hides', async () => {
    settings().zoomMeetingManagerEnable = true;

    expect(await reveal()).toBe('full-screen');

    expect(state.events).toEqual([
      'screen worked out (media shown)',
      'media hidden',
      'zoom placed',
    ]);
    expect(mocks.putZoomSecondWindowFullScreen).toHaveBeenCalledWith(TV);
  });

  it.each<[string, ZoomCommandResult]>([
    [
      'not-full-screen',
      {
        ok: true,
        secondWindow: {
          before: 'windowed',
          frame: { ...TV, height: 800 },
          fullScreen: false,
          via: null,
        },
      },
    ],
    ['no-meeting', { error: 'meeting-not-found', ok: false }],
    ['no-second-window', { error: 'second-window-not-found', ok: false }],
    ['failed', { error: 'sharing', ok: false }],
    ['failed', { error: 'cancelled', ok: false }],
  ])('says %s from what the helper answered', async (placement, result) => {
    settings().zoomMeetingManagerEnable = true;
    mocks.putZoomSecondWindowFullScreen.mockResolvedValue(result);
    expect(await reveal()).toBe(placement);
  });

  // The user chose to go on without Zoom's Dual window.
  it('only hides the media display when told not to place Zoom', async () => {
    settings().zoomMeetingManagerEnable = true;
    const revealing = revealZoomForDisplaySetup({ place: false });
    await vi.advanceTimersByTimeAsync(2000);

    expect(await revealing).toBeNull();
    expect(state.events).toEqual(['media hidden']);
    expect(mocks.putZoomSecondWindowFullScreen).not.toHaveBeenCalled();
  });

  it('fails without asking Zoom when the TV is not found', async () => {
    settings().zoomMeetingManagerEnable = true;
    mocks.getMediaScreenForZoom.mockResolvedValue(null);
    expect(await reveal()).toBe('failed');
    expect(mocks.putZoomSecondWindowFullScreen).not.toHaveBeenCalled();
  });

  it('tries again on the screen worked out the first time', async () => {
    settings().zoomMeetingManagerEnable = true;
    mocks.putZoomSecondWindowFullScreen.mockResolvedValueOnce({
      error: 'second-window-not-found',
      ok: false,
    });
    expect(await reveal()).toBe('no-second-window');

    expect(await retryZoomDisplayPlacement()).toBe('full-screen');

    expect(mocks.getMediaScreenForZoom).toHaveBeenCalledTimes(1);
    expect(mocks.putZoomSecondWindowFullScreen).toHaveBeenCalledTimes(2);
    expect(mocks.putZoomSecondWindowFullScreen).toHaveBeenLastCalledWith(TV);
  });
});

describe('finishing', () => {
  it('shows the media display again only if the setup hid it', async () => {
    restoreMediaAfterZoomDisplaySetup();
    expect(mocks.toggleMediaWindowVisibility).not.toHaveBeenCalled();

    await reveal();
    restoreMediaAfterZoomDisplaySetup();
    restoreMediaAfterZoomDisplaySetup();

    expect(state.events).toEqual(['media hidden', 'media shown']);
  });

  it('leaves a media display hidden beforehand as it was', async () => {
    state.currentState.mediaWindowVisible = false;
    await reveal();
    finishZoomDisplaySetup({ tour: false });
    expect(mocks.toggleMediaWindowVisibility).not.toHaveBeenCalled();
  });

  it('closes, then starts the tour when asked', () => {
    const store = useZoomDisplaySetupStore();
    store.open('we');

    finishZoomDisplaySetup({ tour: true });

    expect(store.meeting).toBeNull();
    expect(store.tourStep).toBe(0);
  });

  it('turns the question off for good on "Don\'t ask me again"', () => {
    const store = useZoomDisplaySetupStore();
    store.open('mw');

    turnOffZoomDisplaySetup();

    expect(settings().zoomDisplaySetupHelp).toBe(false);
    expect(store.meeting).toBeNull();
    expect(store.tourActive).toBe(false);
  });
});

describe('keepZoomSecondWindowOnTv', () => {
  /**
   * Today's setup, half an hour before the meeting: "Yes", then the media
   * display hidden and (with the Zoom Meeting Manager) Zoom put on the TV,
   * which the user confirms there.
   */
  const goThroughSetup = async () => {
    vi.setSystemTime(at(30));
    const due = getDueZoomDisplaySetup(at(30));
    if (!due) throw new Error('the setup is not due');
    askZoomDisplaySetup(due);
    await reveal();
    confirmZoomOnTv();
    finishZoomDisplaySetup({ tour: false });
    mocks.putZoomSecondWindowFullScreen.mockClear();
  };

  beforeEach(() => {
    settings().zoomMeetingManagerEnable = true;
  });

  it('puts it back on the TV, quietly, as the media display hides', async () => {
    await goThroughSetup();

    await keepZoomSecondWindowOnTv('media-hidden');

    expect(mocks.putZoomSecondWindowFullScreen).toHaveBeenCalledWith(TV, {
      quiet: true,
    });
  });

  // Zoom shows its meeting window again as sharing stops.
  it('lets Zoom settle once a share stops', async () => {
    await goThroughSetup();

    const keeping = keepZoomSecondWindowOnTv('share-stopped');
    await vi.advanceTimersByTimeAsync(1000);
    expect(mocks.putZoomSecondWindowFullScreen).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(1000);
    await keeping;

    expect(mocks.putZoomSecondWindowFullScreen).toHaveBeenCalledTimes(1);
  });

  it('looks once at a time', async () => {
    await goThroughSetup();

    const first = keepZoomSecondWindowOnTv('share-stopped');
    await keepZoomSecondWindowOnTv('media-hidden');
    await vi.advanceTimersByTimeAsync(2000);
    await first;

    expect(mocks.putZoomSecondWindowFullScreen).toHaveBeenCalledTimes(1);
  });

  it.each<[string, () => void]>([
    // The user put it there by hand: M³ doesn't take over.
    [
      'placed by the user',
      () => {
        settings().zoomMeetingManagerEnable = false;
      },
    ],
    [
      'M³ could not put it full screen',
      () => {
        mocks.putZoomSecondWindowFullScreen.mockResolvedValue({
          error: 'second-window-not-found',
          ok: false,
        });
      },
    ],
  ])('leaves it alone when %s in the setup', async (_, during) => {
    during();
    await goThroughSetup();
    settings().zoomMeetingManagerEnable = true;

    await keepZoomSecondWindowOnTv('media-hidden');

    expect(mocks.putZoomSecondWindowFullScreen).not.toHaveBeenCalled();
  });

  it.each<[string, () => void]>([
    ['without a setup today', () => __testables.reset()],
    [
      'for another meeting',
      () => {
        mocks.getMeetingStartToday.mockReturnValue(
          new Date(MEETING_START.getTime() + 7 * 24 * 60 * MINUTE),
        );
      },
    ],
    [
      'for another congregation',
      () => {
        state.currentState.currentCongregation = 'cong-2';
      },
    ],
    [
      'with the automations paused',
      () => {
        state.zoomState.automationsPaused = true;
      },
    ],
    // The setup itself hides the media display, and places Zoom itself.
    ['while the setup is open', () => useZoomDisplaySetupStore().open('mw')],
  ])('leaves it alone %s', async (_, change) => {
    await goThroughSetup();
    change();

    await keepZoomSecondWindowOnTv('media-hidden');

    expect(mocks.putZoomSecondWindowFullScreen).not.toHaveBeenCalled();
  });
});
