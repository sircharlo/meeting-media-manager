import type { ChildProcess } from 'node:child_process';
import type { ZoomCommand, ZoomMeetingState } from 'src/types';

import { MEDIA_WINDOW_TITLE } from 'src/constants/zoom';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import {
  canRunLive,
  createHelper,
  ensureMeeting,
  openFakeMediaWindow,
  print,
  sleep,
  titles,
  videoCommand,
} from './support';
import {
  findWindowByTitle,
  focusWindow,
  getCursor,
  getForegroundWindow,
  getScreens,
  getVisibleWindowRects,
  getWindowRect,
  hideWindows,
  isMinimized,
  minimizeWindow,
  moveWindow,
  pressMinimize,
  restoreWindow,
  setCursor,
  toggleZoomAlwaysShowControls,
  toggleZoomParticipants,
  watchCursor,
} from './windows';

// The situations a real computer throws at the Zoom helper beyond the happy
// path: Zoom's toolbar auto-hidden, its window minimized or on another
// monitor, actions with nothing to do, and side effects the helper must not
// have. Needs only the host in the meeting.

const TOOLBAR_HIDE_TIMEOUT_MS = 12_000;
// Zoom hides its share toolbar 15 to 20 seconds after the mouse leaves it,
// though not every time.
const SHARE_TOOLBAR_HIDE_TIMEOUT_MS = 40_000;
const SHARE_TOOLBAR_CLASS = 'ZPFloatToolbarClass';
// Windows used after the media window, which push it down Zoom's share
// picker: past the nine windows Zoom 7.3 lists before its "Show more"
// button, and far below what any picker shows, where a turn of the wheel
// scrolls only 35 pixels (Zoom 7.2.5).
const DECOY_WINDOWS = 24;

describe.skipIf(!canRunLive)('Zoom helper, live edge cases', () => {
  const helper = createHelper();
  let fakeMediaWindow: ChildProcess | undefined;
  let meetingHandle = 0;
  let originalBounds: ReturnType<typeof getWindowRect> | undefined;
  /** Whether this test switched Zoom's toolbar to auto-hide (to undo it). */
  let switchedToAutoHide = false;

  const meeting = async (reveal = false): Promise<ZoomMeetingState> => {
    const result = await helper.request({ reveal, type: 'meeting' });
    expect(result.ok).toBe(true);
    return result.meeting as ZoomMeetingState;
  };

  /** Puts another window in front and moves the mouse away from Zoom. */
  const lookAway = () => {
    const other = findWindowByTitle('Media Player - M');
    if (other) focusWindow(other);
    const [screen] = getScreens();
    setCursor((screen?.x ?? 0) + 5, (screen?.y ?? 0) + 5);
  };

  /** Whether Zoom's toolbar hides itself once nobody's looking at it. */
  const toolbarAutoHides = async () => {
    lookAway();
    const deadline = Date.now() + TOOLBAR_HIDE_TIMEOUT_MS;
    while (Date.now() < deadline) {
      if (!(await meeting()).toolbarVisible) return true;
      await sleep(1000);
    }
    return false;
  };

  const waitForHiddenToolbar = async () => {
    expect(await toolbarAutoHides(), 'Zoom hides its toolbar').toBe(true);
  };

  beforeAll(async () => {
    expect(await helper.start()).toEqual({ ok: true });
    await ensureMeeting(helper);
    meetingHandle = (await meeting()).handle ?? 0;
    originalBounds = getWindowRect(meetingHandle);
    fakeMediaWindow = openFakeMediaWindow();
    await sleep(2000);

    // The hidden-toolbar cases need Zoom's default auto-hiding toolbar.
    if (!(await toolbarAutoHides())) {
      print('  Switching Zoom to its auto-hiding toolbar for these tests');
      toggleZoomAlwaysShowControls(meetingHandle);
      switchedToAutoHide = true;
    }
  });

  afterAll(async () => {
    if (originalBounds) moveWindow(meetingHandle, originalBounds);
    // Leave the host as found by every test: in the meeting audio, video on.
    await helper.request({ type: 'join-audio' });
    if (titles.videoOnTitle) await helper.request(videoCommand(true));
    if (switchedToAutoHide) {
      toggleZoomAlwaysShowControls(meetingHandle);
      print('  Put Zoom\'s "Always show meeting controls" back on');
    }
    fakeMediaWindow?.kill();
    helper.stop();
  });

  it('reads the meeting while Zoom has hidden its toolbar, without touching the screen', async () => {
    await waitForHiddenToolbar();
    const cursor = getCursor();
    const foreground = getForegroundWindow();

    const state = await meeting();

    expect(state.found).toBe(true);
    // Read through the toolbar's own window, which stays hidden.
    expect(state.toolbarVisible).toBe(false);
    expect(typeof state.audioJoined).toBe('boolean');
    expect(state.videoTitle).toBeTruthy();
    expect(getCursor()).toEqual(cursor);
    expect(getForegroundWindow()).toBe(foreground);
  });

  it('reads the meeting when asked to reveal it, still leaving the toolbar hidden', async () => {
    await waitForHiddenToolbar();
    const cursor = getCursor();

    const state = await meeting(true);

    expect(state.toolbarVisible).toBe(false);
    expect(typeof state.audioJoined).toBe('boolean');
    expect(state.videoTitle).toBeTruthy();
    expect(getCursor()).toEqual(cursor);
  });

  it('leaves and rejoins computer audio starting from a hidden toolbar', async () => {
    await waitForHiddenToolbar();
    expect(await helper.request({ type: 'leave-audio' })).toMatchObject({
      changed: true,
      ok: true,
    });
    expect((await meeting(true)).audioJoined).toBe(false);

    await waitForHiddenToolbar();
    expect(await helper.request({ type: 'join-audio' })).toMatchObject({
      changed: true,
      ok: true,
    });
    expect((await meeting(true)).audioJoined).toBe(true);
  });

  it('never changes Zoom\'s "Always show meeting controls" setting', async () => {
    expect(await toolbarAutoHides()).toBe(true);

    await helper.request({ type: 'leave-audio' });
    await helper.request({ type: 'join-audio' });
    await helper.request({ type: 'video-title' });
    await helper.request({ type: 'share-entries' });
    await helper.request({ reveal: true, type: 'meeting' });

    expect(await toolbarAutoHides(), 'the toolbar still auto-hides').toBe(true);
  });

  it('offers Share candidates from the toolbar and its "More" menu apart', async () => {
    const result = await helper.request({ type: 'share-entries' });
    expect(result.ok).toBe(true);
    const toolbar = result.entries ?? [];
    const more = result.moreEntries ?? [];
    print(`    toolbar: ${toolbar.join(' | ')}`);
    print(`    more: ${more.join(' | ')}`);

    // A narrow meeting window can leave every candidate in "More".
    expect(toolbar.length + more.length).toBeGreaterThan(0);
    expect(toolbar.filter((entry) => more.includes(entry))).toEqual([]);
    if (titles.shareButtonTitle) {
      expect([...toolbar, ...more]).toContain(titles.shareButtonTitle);
    }
    expect((await meeting()).sharing).toBe(false);
  });

  it('shares the media window wherever Zoom lists it, even out of sight or covered', async () => {
    // Zoom's share picker lists the most recently used windows first: the
    // newer windows push the media window below what it shows without
    // scrolling, where a click at its listed position lands elsewhere. They
    // sit beside the media window, so it stays visible to share. An
    // always-on-top window (like M³'s media window on a single screen)
    // covers the middle of the screen, where Zoom opens its share picker.
    const [screen] = getScreens();
    const decoys = [
      ...Array.from({ length: DECOY_WINDOWS }, (_, i) =>
        openFakeMediaWindow({
          title: `Decoy window ${i + 1}`,
          x: 760 + i * 25,
          y: 60 + i * 25,
        }),
      ),
      openFakeMediaWindow({
        title: 'Always-on-top decoy',
        topMost: true,
        x: Math.max(700, (screen?.x ?? 0) + (screen?.width ?? 1920) / 2 - 320),
        y: (screen?.y ?? 0) + (screen?.height ?? 1080) / 2 - 180,
      }),
    ];
    let stopped;
    try {
      await sleep(5000);
      focusWindow(findWindowByTitle('Media Player - M'));
      for (let i = 1; i <= DECOY_WINDOWS; i++) {
        focusWindow(findWindowByTitle(`Decoy window ${i}`));
      }

      expect(
        await helper.request({
          shareButtonTitle: titles.shareButtonTitle,
          type: 'start-share',
          windowTitle: MEDIA_WINDOW_TITLE,
        }),
      ).toMatchObject({ changed: true, ok: true });

      // Checked apart from the helper: Zoom lays its annotation layer over
      // whatever it shares.
      const media = getWindowRect(findWindowByTitle('Media Player - M'));
      let layers: ReturnType<typeof getVisibleWindowRects> = [];
      for (let i = 0; i < 10 && !layers.some((l) => l.width > 50); i++) {
        await sleep(500);
        layers = getVisibleWindowRects('ZoomAnnoWindowWndClass');
      }
      const overMedia = layers.some(
        (layer) =>
          Math.abs(layer.x - media.x) < 20 &&
          Math.abs(layer.y - media.y) < 20 &&
          Math.abs(layer.width - media.width) < 30 &&
          Math.abs(layer.height - media.height) < 30,
      );
      expect(
        overMedia,
        `shared ${JSON.stringify(layers)}, media ${JSON.stringify(media)}`,
      ).toBe(true);
    } finally {
      stopped = await helper.request({ type: 'stop-share' });
      decoys.forEach((decoy) => decoy.kill());
    }
    // A share left running would fail the next tests instead.
    expect(stopped).toMatchObject({ changed: true, ok: true });
  });

  it('puts the mouse and the focused window back after acting', async () => {
    lookAway();
    const [screen] = getScreens();
    const spot = { x: (screen?.x ?? 0) + 120, y: (screen?.y ?? 0) + 140 };
    setCursor(spot.x, spot.y);
    const foreground = getForegroundWindow();

    expect(await helper.request({ type: 'leave-audio' })).toMatchObject({
      ok: true,
    });
    expect(await helper.request({ type: 'join-audio' })).toMatchObject({
      ok: true,
    });

    expect(getCursor()).toEqual(spot);
    expect(getForegroundWindow()).toBe(foreground);
  });

  it('acts on a minimized Zoom window', async () => {
    minimizeWindow(meetingHandle);
    await sleep(1000);
    expect(isMinimized(meetingHandle)).toBe(true);
    expect((await meeting()).found).toBe(true);

    expect(await helper.request({ type: 'leave-audio' })).toMatchObject({
      changed: true,
      ok: true,
    });
    minimizeWindow(meetingHandle);
    await sleep(1000);
    expect(await helper.request({ type: 'join-audio' })).toMatchObject({
      changed: true,
      ok: true,
    });
    restoreWindow(meetingHandle);
  });

  // M³ reads raised hands every second (issue #11992).
  it('leaves Zoom minimized and its participants list closed when reading raised hands', async () => {
    const readHands = () =>
      helper.request({ phrase: 'M3 no such mark', type: 'raised-hands' });
    /** Reads as M³ does, for a while. */
    const keepReading = async (times: number) => {
      let last = await readHands();
      for (let i = 1; i < times; i++) {
        await sleep(1000); // NOSONAR: sequential - reads as time passes
        last = await readHands(); // NOSONAR: sequential - reads as time passes
      }
      return last;
    };
    const outOfSight = async () => {
      const { layout } = await helper.request({ type: 'window-layout' });
      return !!layout && (layout.miniView || !!layout.meeting?.minimized);
    };

    expect((await helper.request({ type: 'participants' })).ok).toBe(true);
    expect(await readHands()).toMatchObject({ ok: true, raisedHands: [] });

    minimizeWindow(meetingHandle);
    await sleep(1000);
    const minimized = await keepReading(3);
    print(
      `    Minimized: ${minimized.handsUnseen ?? 'the list is still read'}`,
    );
    expect(minimized.ok).toBe(true);
    expect(isMinimized(meetingHandle)).toBe(true);
    restoreWindow(meetingHandle);
    await sleep(1000);

    pressMinimize(meetingHandle);
    await sleep(2000);
    const pressed = await keepReading(3);
    print(
      `    Minimize button: ${pressed.handsUnseen ?? 'the list is still read'}`,
    );
    expect(pressed.ok).toBe(true);
    expect(await outOfSight()).toBe(true);
    expect((await meeting(true)).found).toBe(true);
    restoreWindow(meetingHandle);
    await sleep(1000);
    expect(await readHands()).toMatchObject({ ok: true, raisedHands: [] });

    toggleZoomParticipants(meetingHandle);
    await sleep(1000);
    expect(await keepReading(6)).toMatchObject({
      handsUnseen: 'panel-closed',
      ok: true,
    });
    const peeked = await helper.request({ peek: true, type: 'participants' });
    expect(peeked.participants).toBeUndefined();

    // Opened again, by the user or for another of M³'s actions: read again.
    const reopened = await helper.request({ type: 'participants' });
    expect(reopened.error).toBeUndefined();
    expect(reopened.ok).toBe(true);
    expect(await readHands()).toMatchObject({ ok: true, raisedHands: [] });
  });

  it('reports nothing to do when Zoom is already in the requested state', async () => {
    await helper.request({ type: 'join-audio' });
    expect(await helper.request({ type: 'join-audio' })).toMatchObject({
      changed: false,
      ok: true,
    });
    expect(await helper.request({ type: 'stop-share' })).toMatchObject({
      changed: false,
      ok: true,
    });
    if (titles.videoOnTitle && titles.videoOffTitle) {
      await helper.request(videoCommand(true));
      expect(await helper.request(videoCommand(true))).toMatchObject({
        changed: false,
        ok: true,
      });
    }
  });

  it('refuses video titles that do not match Zoom, instead of guessing', async () => {
    const result = await helper.request({
      offTitle: 'Not a real title',
      on: false,
      onTitle: 'Another made-up title',
      type: 'set-video',
    });

    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/^video-title-unrecognized:/);
  });

  it('mutes everyone without anyone else in the meeting, without hanging', async () => {
    const startedAt = Date.now();
    const result = await helper.request({
      allowSelfUnmute: true,
      type: 'mute-all',
    });

    print(`    mute everyone, alone: ${JSON.stringify(result)}`);
    expect(Date.now() - startedAt).toBeLessThan(20_000);
    expect(result).toMatchObject({ changed: true, ok: true });
  });

  it('shares the media window and stops, on every monitor', async () => {
    const screens = getScreens();
    print(`    ${screens.length} monitor(s)`);
    for (const screen of screens) {
      moveWindow(meetingHandle, {
        height: Math.min(900, screen.height - 80),
        width: Math.min(1100, screen.width - 80),
        x: screen.x + 40,
        y: screen.y + 40,
      });
      focusWindow(meetingHandle);
      await sleep(1500);

      const started = await helper.request({
        shareButtonTitle: titles.shareButtonTitle,
        type: 'start-share',
        windowTitle: 'Media Player - M³',
      });
      expect(started, `start sharing on ${screen.name}`).toMatchObject({
        changed: true,
        ok: true,
      });
      expect((await meeting()).sharing).toBe(true);

      const stopped = await helper.request({ type: 'stop-share' });
      expect(stopped, `stop sharing on ${screen.name}`).toMatchObject({
        changed: true,
        ok: true,
      });
      await sleep(1000);
      expect((await meeting()).sharing).toBe(false);
    }
  });

  it('keeps the meeting, reads its participants and stops sharing once Zoom hides its share toolbar', async () => {
    const started = await helper.request({
      shareButtonTitle: titles.shareButtonTitle,
      type: 'start-share',
      windowTitle: MEDIA_WINDOW_TITLE,
    });
    expect(started).toMatchObject({ changed: true, ok: true });
    let stopped;
    try {
      // The participants list in a window of its own, as the window layout
      // opens it while the share toolbar still shows.
      expect(
        await helper.request({ type: 'share-participants' }),
      ).toMatchObject({ ok: true });
      lookAway();
      const deadline = Date.now() + SHARE_TOOLBAR_HIDE_TIMEOUT_MS;
      while (
        getVisibleWindowRects(SHARE_TOOLBAR_CLASS).length > 0 &&
        Date.now() < deadline
      ) {
        await sleep(1000);
      }
      if (getVisibleWindowRects(SHARE_TOOLBAR_CLASS).length > 0) {
        print(
          '  Zoom kept its share toolbar showing: hidden here as Zoom does',
        );
        hideWindows(SHARE_TOOLBAR_CLASS);
      }
      expect(getVisibleWindowRects(SHARE_TOOLBAR_CLASS)).toHaveLength(0);

      // The meeting window is hidden too, in Zoom's single window.
      expect(await meeting()).toMatchObject({ found: true, sharing: true });
      const participants = await helper.request({ type: 'participants' });
      expect(participants.ok).toBe(true);
      expect(participants.participants?.length).toBeGreaterThan(0);
    } finally {
      stopped = await helper.request({ type: 'stop-share' });
    }
    expect(stopped).toMatchObject({ changed: true, ok: true });
    await sleep(1000);
    expect((await meeting()).sharing).toBe(false);
  });

  // Last: diagnose leaves the participants panel open, which narrows Zoom's
  // toolbar (Share and React then move into "More").
  it("runs the startup check's actions without ever moving the mouse", async () => {
    await waitForHiddenToolbar();
    const watch = await watchCursor();
    let positions: string[];
    try {
      const commands: ZoomCommand[] = [
        { reveal: true, type: 'meeting' },
        { type: 'leave-audio' },
        { type: 'join-audio' },
        { type: 'share-entries' },
        { type: 'diagnose' },
      ];
      if (titles.videoOnTitle && titles.videoOffTitle) {
        commands.push(videoCommand(false), videoCommand(true));
      }
      if (titles.shareButtonTitle) {
        commands.push(
          {
            shareButtonTitle: titles.shareButtonTitle,
            type: 'start-share',
            windowTitle: MEDIA_WINDOW_TITLE,
          },
          { type: 'stop-share' },
        );
      }
      for (const command of commands) {
        expect(await helper.request(command), command.type).toMatchObject({
          ok: true,
        });
      }
    } finally {
      positions = watch.stop();
    }

    expect(positions, 'every position the mouse took').toHaveLength(1);
  });
});
