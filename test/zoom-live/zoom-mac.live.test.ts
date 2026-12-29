import type { ChildProcess } from 'node:child_process';

import { MEDIA_WINDOW_TITLE } from 'src/constants/zoom';
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
} from 'vitest';

import {
  getCursor,
  getFrontApp,
  isZoomMinimized,
  minimizeZoom,
  openMacWindow,
  restoreZoom,
  toggleZoomParticipants,
} from './mac';
import {
  canRunLive,
  createHelper,
  ensureMeeting,
  onMac,
  openFakeMediaWindow,
  print,
  sleep,
  titles,
} from './support';

// Sharing and edge cases on macOS: the counterpart of zoom-share.live.test.ts
// and zoom-edge.live.test.ts, which work Windows' own windows. Needs only the
// host in the meeting.

// How long M³ may take from its request to Zoom sharing.
const MAX_SHARE_MS = 8000;
// Far more windows than Zoom's share picker shows without scrolling.
const DECOY_WINDOWS = 24;

const micCommand = (on: boolean) => ({
  offTitle: titles.micOffTitle,
  on,
  onTitle: titles.micOnTitle,
  type: 'set-mic' as const,
});

const CHANGED = { changed: true, ok: true };
const NOTHING_TO_DO = { changed: false, ok: true };

describe.skipIf(!canRunLive || !onMac)('Zoom helper on macOS, live', () => {
  const helper = createHelper();
  let fakeMediaWindow: ChildProcess | undefined;

  const meeting = async () => {
    const result = await helper.request({ type: 'meeting' });
    expect(result.ok).toBe(true);
    return result.meeting;
  };

  const startShare = () =>
    helper.request({
      shareButtonTitle: null,
      type: 'start-share',
      windowTitle: MEDIA_WINDOW_TITLE,
    });

  const stopShare = () => helper.request({ type: 'stop-share' });

  beforeAll(async () => {
    expect(await helper.start()).toEqual({ ok: true });
    await ensureMeeting(helper);
    await stopShare();
    await helper.request({ type: 'join-audio' });
    fakeMediaWindow = openFakeMediaWindow();
    await sleep(3000);
  });

  beforeEach(async () => {
    expect((await meeting())?.found).toBe(true);
  });

  // A share left on would fail every later test too.
  afterEach(async () => {
    await stopShare();
  });

  afterAll(() => {
    fakeMediaWindow?.kill();
    helper.stop();
  });

  it('shares the media window and stops, again and again', async () => {
    for (let round = 1; round <= 3; round++) {
      const startedAt = Date.now();
      expect(await startShare()).toMatchObject(CHANGED);
      const took = Date.now() - startedAt;
      print(`    start-share, round ${round}: ${took} ms`);
      expect(took).toBeLessThan(MAX_SHARE_MS);
      expect((await meeting())?.sharing).toBe(true);
      expect(await startShare()).toMatchObject(NOTHING_TO_DO);

      expect(await stopShare()).toMatchObject(CHANGED);
      expect((await meeting())?.sharing).toBe(false);
    }
  });

  it('shares the media window wherever Zoom lists it, even out of sight or covered', async () => {
    const decoys = [
      openMacWindow({ count: DECOY_WINDOWS, title: 'Decoy', x: 700, y: 60 }),
      openMacWindow({ title: 'On top', topMost: true, x: 500, y: 300 }),
    ];
    try {
      await sleep(4000);
      expect(await startShare()).toMatchObject(CHANGED);
      expect(await stopShare()).toMatchObject(CHANGED);
    } finally {
      decoys.forEach((decoy) => decoy.kill());
    }
  });

  it('shares nothing when the media window is not there', async () => {
    const result = await helper.request({
      shareButtonTitle: null,
      type: 'start-share',
      windowTitle: 'A window nobody has',
    });
    expect(result).toMatchObject({
      error: 'window-to-share-not-found',
      ok: false,
    });
    expect((await meeting())?.sharing).toBe(false);
    // Its picker is closed again: the next share works.
    expect(await startShare()).toMatchObject(CHANGED);
  });

  it('switches the microphone while sharing, without stopping the share', async () => {
    expect((await helper.request(micCommand(true))).ok).toBe(true);
    expect(await startShare()).toMatchObject(CHANGED);
    expect(await helper.request(micCommand(false))).toMatchObject(CHANGED);
    expect(await helper.request(micCommand(false))).toMatchObject(
      NOTHING_TO_DO,
    );
    expect(await helper.request(micCommand(true))).toMatchObject(CHANGED);
    expect((await meeting())?.sharing).toBe(true);
    expect(await stopShare()).toMatchObject(CHANGED);
  });

  it('reads the participants while sharing, and with their list closed', async () => {
    expect(await startShare()).toMatchObject(CHANGED);
    const { ok, participants } = await helper.request({ type: 'participants' });
    expect(ok).toBe(true);
    expect(participants?.length).toBeGreaterThan(0);
    expect(await helper.request({ type: 'diagnose' })).toMatchObject({
      diagnosis: {
        hostControls: true,
        meeting: true,
        participantsPanel: true,
        toolbar: true,
      },
      ok: true,
    });
  });

  it('acts on a minimized Zoom window', async () => {
    minimizeZoom();
    try {
      await sleep(1500);
      expect((await meeting())?.found).toBe(true);
      expect(await helper.request(micCommand(false))).toMatchObject(CHANGED);
      expect(await helper.request(micCommand(true))).toMatchObject(CHANGED);
      expect(await startShare()).toMatchObject(CHANGED);
      expect(await stopShare()).toMatchObject(CHANGED);
    } finally {
      restoreZoom();
    }
  });

  // M³ reads raised hands every second (issue #11992).
  it('leaves Zoom minimized and its participants list closed when reading raised hands', async () => {
    const readHands = () =>
      helper.request({ phrase: 'M3 no such mark', type: 'raised-hands' });
    const keepReading = async (times: number) => {
      let last = await readHands();
      for (let i = 1; i < times; i++) {
        await sleep(1000); // NOSONAR: sequential - reads as time passes
        last = await readHands(); // NOSONAR: sequential - reads as time passes
      }
      return last;
    };

    expect(await readHands()).toMatchObject({ ok: true, raisedHands: [] });
    minimizeZoom();
    try {
      await sleep(1500);
      const minimized = await keepReading(3);
      print(
        `    Minimized: ${minimized.handsUnseen ?? 'the list is still read'}`,
      );
      expect(minimized.ok).toBe(true);
      expect(isZoomMinimized()).toBe(true);
    } finally {
      restoreZoom();
    }
    await sleep(1500);
    expect(await readHands()).toMatchObject({ ok: true, raisedHands: [] });

    // A share that just stopped may still have taken the list away.
    await sleep(10_000);
    toggleZoomParticipants();
    await sleep(1000);
    expect(await keepReading(6)).toMatchObject({
      handsUnseen: 'panel-closed',
      ok: true,
    });

    expect((await helper.request({ type: 'participants' })).ok).toBe(true);
    expect(await readHands()).toMatchObject({ ok: true, raisedHands: [] });
  });

  it('leaves and rejoins computer audio, and says when there is nothing to do', async () => {
    expect(await helper.request({ type: 'leave-audio' })).toMatchObject(
      CHANGED,
    );
    expect(await helper.request(micCommand(false))).toMatchObject({
      ok: false,
    });
    expect(await helper.request({ type: 'join-audio' })).toMatchObject(CHANGED);
    expect(await stopShare()).toMatchObject(NOTHING_TO_DO);
  });

  it('puts the app in front back, and never moves the mouse', async () => {
    const front = getFrontApp();
    const cursor = getCursor();
    expect(await startShare()).toMatchObject(CHANGED);
    expect(await stopShare()).toMatchObject(CHANGED);
    await helper.request({ type: 'leave-audio' });
    await helper.request({ type: 'join-audio' });
    await sleep(1000);
    expect(getFrontApp()).toBe(front);
    expect(getCursor()).toBe(cursor);
  });

  it('refuses names that do not match Zoom, instead of guessing', async () => {
    const result = await helper.request({
      ...micCommand(false),
      offTitle: 'Not a real title',
      onTitle: 'Another made-up title',
    });
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/^mic-title-unrecognized:/);
  });

  it('mutes everyone without anyone else in the meeting', async () => {
    expect(
      await helper.request({ allowSelfUnmute: true, type: 'mute-all' }),
    ).toMatchObject(CHANGED);
  });
});
