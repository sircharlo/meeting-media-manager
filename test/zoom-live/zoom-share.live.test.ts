import type { ChildProcess } from 'node:child_process';
import type { ZoomScreenRect } from 'src/types';

import { MEDIA_WINDOW_TITLE } from 'src/constants/zoom';
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  canRunLive,
  createHelper,
  ensureMeeting,
  openFakeMediaWindow,
  print,
  sleep,
  titles,
} from './support';
import {
  findWindowByTitle,
  getScreens,
  getVisibleWindowRects,
  getWindowRect,
  hideWindows,
  type ScreenBounds,
  watchCursor,
} from './windows';

// Only the share part of the Zoom helper, live: what happens between
// pressing Share in Zoom's picker and M³ saying "Sharing started". The
// notification waits for the helper's answer, so how long the answer takes
// is what the user feels; and Zoom's annotation layer, read apart from the
// helper, tells whether the media window really is what Zoom shares.
// Needs only the host in the meeting (`yarn test:zoom-share`).

// The helper's own timing line (see StartShare in ZoomHelper.cs).
const TIMING_LINE =
  /start-share clicked at (\d+) ms, sharing at (\d+) ms, window (\w+) at (\d+) ms$/;

// How long the window check may take once Zoom shares. It gets about a
// second to watch the annotation layer move over what's shared
// (ShareWindowGraceMs), then stops waiting for it rather than waiting out
// the whole timeout, as it used to for four seconds. With Zoom's "Dual
// window" on, Zoom itself takes longer to settle the share: 2.5 to 4.6 s
// after the click (Zoom 7.2.5, 2026-11-29).
const MAX_AFTER_CLICK_MS = 5000;

// Zoom's windows that show while it shares: its share toolbar, and with
// annotation on, the annotation layer and the annotate button.
const SHARE_WINDOW_CLASSES = [
  'ZPFloatToolbarClass',
  'ZoomAnnoWindowWndClass',
  'ZPAnnotateEntryPointClass',
];

/** Turns the host's microphone on or off, with the titles from .env.zoom-test. */
const micCommand = (on: boolean) => ({
  offTitle: titles.micOffTitle,
  on,
  onTitle: titles.micOnTitle,
  type: 'set-mic' as const,
});

type Rect = ReturnType<typeof getWindowRect>;

/** Whether the middle of a window is on a screen. */
const holdsMiddleOf = (screen: ScreenBounds, window: ZoomScreenRect) => {
  const x = window.x + window.width / 2;
  const y = window.y + window.height / 2;
  return (
    x >= screen.x &&
    x < screen.x + screen.width &&
    y >= screen.y &&
    y < screen.y + screen.height
  );
};

/** Whether a window sits over another one, within a few pixels. */
const covers = (window: Rect, other: Rect) =>
  Math.abs(window.x - other.x) < 20 &&
  Math.abs(window.y - other.y) < 20 &&
  Math.abs(window.width - other.width) < 30 &&
  Math.abs(window.height - other.height) < 30;

describe.skipIf(!canRunLive)('Zoom helper, live share', () => {
  const logs: string[] = [];
  const helper = createHelper({ onLog: (line) => logs.push(line) });
  let fakeMediaWindow: ChildProcess | undefined;

  const sharing = async () => {
    const result = await helper.request({ type: 'meeting' });
    expect(result.ok).toBe(true);
    return result.meeting?.sharing === true;
  };

  const startShare = () =>
    helper.request({
      shareButtonTitle: titles.shareButtonTitle,
      type: 'start-share',
      windowTitle: MEDIA_WINDOW_TITLE,
    });

  const stopShare = () => helper.request({ type: 'stop-share' });

  /** How the helper timed the share started last, in its own words. */
  const lastShareTiming = () => {
    const line = [...logs].reverse().find((entry) => TIMING_LINE.test(entry));
    expect(line, 'the helper logs how long the share took').toBeTruthy();
    const [, clicked, sharingAt, verdict, total] =
      (line ?? '').match(TIMING_LINE) ?? [];
    return {
      afterClickMs: Number(total) - Number(clicked),
      sharingMs: Number(sharingAt) - Number(clicked),
      verdict,
    };
  };

  /** Zoom's annotation layer over the media window, found apart from the helper. */
  const annotationOverMedia = async () => {
    const media = getWindowRect(findWindowByTitle('Media Player - M'));
    for (let attempt = 0; attempt < 10; attempt++) {
      const layer = getVisibleWindowRects('ZoomAnnoWindowWndClass').find(
        (rect) => rect.width > 50 && covers(rect, media),
      );
      if (layer) return layer;
      await sleep(500);
    }
    return null;
  };

  beforeAll(async () => {
    expect(await helper.start()).toEqual({ ok: true });
    await ensureMeeting(helper);
    // Whatever the previous test left behind, and no share before the first.
    await stopShare();
    fakeMediaWindow = openFakeMediaWindow();
    // PowerShell can take several seconds to open it on a busy runner.
    await vi.waitFor(
      () =>
        expect(
          findWindowByTitle('Media Player - M'),
          'the stand-in media window',
        ).not.toBe(0),
      { interval: 250, timeout: 20_000 },
    );
  });

  // A test that fails while sharing would otherwise leave the share on, and
  // every later one, starting its own share, would fail too.
  afterEach(async () => {
    await stopShare();
  });

  afterAll(async () => {
    await stopShare();
    fakeMediaWindow?.kill();
    helper.stop();
  });

  it('shares the media window, and answers as soon as Zoom shares it', async () => {
    const startedAt = Date.now();
    const started = await startShare();
    const requestMs = Date.now() - startedAt;
    expect(started).toMatchObject({ changed: true, ok: true });

    const timing = lastShareTiming();
    print(
      `    start-share: ${requestMs} ms in all, sharing after ${timing.sharingMs} ms, ` +
        `"${timing.verdict}" ${timing.afterClickMs} ms after the click`,
    );
    expect(timing.afterClickMs).toBeLessThanOrEqual(MAX_AFTER_CLICK_MS);
    expect(await sharing()).toBe(true);

    // Checked apart from the helper: Zoom lays its annotation layer over
    // whatever it shares, so this is the media window and not another one.
    expect(
      await annotationOverMedia(),
      'the annotation layer covers the media window',
    ).not.toBeNull();

    expect(await stopShare()).toMatchObject({ changed: true, ok: true });
    await sleep(1000);
    expect(await sharing()).toBe(false);
  });

  it('starts again as quickly as the first time', async () => {
    expect(await startShare()).toMatchObject({ changed: true, ok: true });
    const timing = lastShareTiming();
    print(
      `    start-share again: "${timing.verdict}" ${timing.afterClickMs} ms after the click`,
    );
    expect(timing.afterClickMs).toBeLessThanOrEqual(MAX_AFTER_CLICK_MS);

    expect(await stopShare()).toMatchObject({ changed: true, ok: true });
    await sleep(1000);
    expect(await sharing()).toBe(false);
  });

  // M³ mutes the host microphone while a shared video or audio file plays,
  // and unmutes it after; a picture shown during the same share unmutes it
  // too. While sharing hides the meeting window (Zoom's single window), the
  // share toolbar's own button does it (see SetMic in ZoomHelper.cs), without
  // bringing the meeting window back over the share or stopping it.
  it.runIf(titles.micOnTitle && titles.micOffTitle)(
    "mutes and unmutes the host microphone while sharing, with the share toolbar's button",
    async () => {
      const meetingWindowShown = async () =>
        (await helper.request({ type: 'snapshot' })).snapshot?.meeting;

      // Unmuted, as during a meeting.
      expect((await helper.request(micCommand(true))).ok).toBe(true);
      expect(await startShare()).toMatchObject({ changed: true, ok: true });
      const shownWhileSharing = await meetingWindowShown();
      const toolbar = (await helper.request({ type: 'snapshot' })).snapshot
        ?.shareToolbar;
      print(
        `    while sharing: meeting window shown ${shownWhileSharing}, share toolbar ${JSON.stringify(toolbar)}`,
      );

      expect(await helper.request(micCommand(false))).toMatchObject({
        changed: true,
        ok: true,
      });
      expect(await helper.request(micCommand(false))).toMatchObject({
        changed: false,
        ok: true,
      });
      expect(await sharing()).toBe(true);
      expect(await meetingWindowShown()).toBe(shownWhileSharing);

      expect(await helper.request(micCommand(true))).toMatchObject({
        changed: true,
        ok: true,
      });
      expect(await sharing()).toBe(true);
      expect(await meetingWindowShown()).toBe(shownWhileSharing);

      expect(await stopShare()).toMatchObject({ changed: true, ok: true });
      await sleep(1000);
      // And with the meeting window back, its own toolbar does it again.
      expect(await helper.request(micCommand(false))).toMatchObject({
        changed: true,
        ok: true,
      });
      expect(await helper.request(micCommand(true))).toMatchObject({
        changed: true,
        ok: true,
      });
    },
  );

  // Zoom hides its share toolbar a few seconds after the mouse leaves it
  // ("Always show meeting controls" off) or when the user hides its floating
  // controls (Ctrl+Alt+Shift+H), and shows no annotation layer with
  // annotation turned off, nor while the share is paused. With none of the
  // share's windows showing, the meeting window, hidden as sharing hides it,
  // is what tells the share from no meeting at all: taken for none, the
  // microphone muted for media stayed muted after it (MMM-V2-3PS). Hidden
  // here as Zoom hides them, before each press (pressing the share toolbar's
  // microphone shows the toolbar again).
  it.runIf(titles.micOnTitle && titles.micOffTitle)(
    'keeps the meeting, its microphone and its share with every share window hidden',
    async () => {
      const hideShareWindows = () => {
        for (const className of SHARE_WINDOW_CLASSES) hideWindows(className);
        for (const className of SHARE_WINDOW_CLASSES) {
          expect(getVisibleWindowRects(className), className).toHaveLength(0);
        }
      };
      const meeting = async () =>
        (await helper.request({ type: 'meeting' })).meeting;

      expect((await helper.request(micCommand(true))).ok).toBe(true);
      expect(await startShare()).toMatchObject({ changed: true, ok: true });
      let stopped;
      try {
        hideShareWindows();
        expect(await meeting()).toMatchObject({ found: true, sharing: true });
        expect(await helper.request(micCommand(false))).toMatchObject({
          changed: true,
          ok: true,
        });
        hideShareWindows();
        expect(await helper.request(micCommand(true))).toMatchObject({
          changed: true,
          ok: true,
        });
        hideShareWindows();
      } finally {
        stopped = await stopShare();
      }
      expect(stopped).toMatchObject({ changed: true, ok: true });
      await sleep(1000);
      expect(await meeting()).toMatchObject({ found: true, sharing: false });
    },
  );

  // With Zoom's "Dual window" on, sharing hides the meeting window but leaves
  // the second one up (Zoom 7.2.5). It has no toolbar of its own, so it isn't
  // taken for the meeting window: the microphone then goes through the share
  // toolbar (the test above), and the window layout doesn't move the second
  // window to the meeting window's spot.
  it('never takes the second window for the meeting window while sharing', async (context) => {
    const layout = async () =>
      (await helper.request({ type: 'window-layout' })).layout;
    const before = await layout();
    if (!before?.second) {
      print('    no second window: Zoom\'s "Dual window" is off');
      context.skip();
    }

    expect(await startShare()).toMatchObject({ changed: true, ok: true });
    const during = await layout();
    print(`    while sharing: ${JSON.stringify(during)}`);
    expect(during?.meeting).toBeNull();
    expect(during?.second?.handle).toBe(before?.second?.handle);

    expect(await stopShare()).toMatchObject({ changed: true, ok: true });
    await sleep(1000);
    const after = await layout();
    expect(after?.meeting?.handle).toBe(before?.meeting?.handle);
    expect(after?.second?.handle).toBe(before?.second?.handle);
  });

  // With the second window full screen on another screen (the TV, behind
  // M³'s media window), sharing moves it off the TV (to the meeting window's
  // place, or full screen on the main screen), where Zoom leaves it once
  // sharing stops (Zoom 7.2.5): M³ then puts it back (see
  // keepZoomSecondWindowOnTv), through window messages only.
  it('puts the second window back full screen on the TV after a share, without the mouse', async (context) => {
    const before = (await helper.request({ type: 'window-layout' })).layout;
    const meeting = before?.meeting?.frame;
    const tv =
      meeting && getScreens().find((screen) => !holdsMiddleOf(screen, meeting));
    if (!before?.second || !tv) {
      print('    needs Zoom\'s "Dual window" on and a second screen');
      context.skip();
    }
    const fullScreenOnTv = (postedOnly: boolean) =>
      helper.request({
        postedOnly,
        screen: tv as ScreenBounds,
        type: 'second-window-full-screen',
      });
    expect((await fullScreenOnTv(false)).secondWindow?.fullScreen).toBe(true);

    expect(await startShare()).toMatchObject({ changed: true, ok: true });
    expect(await stopShare()).toMatchObject({ changed: true, ok: true });
    await sleep(1500);
    const moved = (await helper.request({ type: 'window-layout' })).layout;
    print(`    after the share: ${JSON.stringify(moved?.second?.frame)}`);

    const watch = await watchCursor();
    const putBack = await fullScreenOnTv(true);
    const positions = watch.stop();
    print(`    put back: ${JSON.stringify(putBack.secondWindow)}`);
    expect(putBack.secondWindow?.fullScreen).toBe(true);
    expect(positions, 'the mouse never moved').toHaveLength(1);
  });

  it('reports nothing to do when it is already sharing, or not sharing at all', async () => {
    expect(await startShare()).toMatchObject({ changed: true, ok: true });

    const startedAt = Date.now();
    expect(await startShare()).toMatchObject({ changed: false, ok: true });
    print(`    start-share while sharing: ${Date.now() - startedAt} ms`);
    expect(Date.now() - startedAt).toBeLessThan(3000);

    expect(await stopShare()).toMatchObject({ changed: true, ok: true });
    await sleep(1000);
    expect(await stopShare()).toMatchObject({ changed: false, ok: true });
  });
});
