import type * as ZoomDisplaySetup from 'src/helpers/zoom-display-setup';
import type { DateInfo, MediaItem, SettingsValues } from 'src/types';

import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { ZOOM_MEDIA_SHARE_STOPPED_EVENT } from 'src/helpers/zoom';
import { __testables } from 'src/helpers/zoom-display-setup';
import { isZoomStep } from 'src/helpers/zoom-part-steps';
import { SCREEN_PRIORITY, useAttentionStore } from 'stores/attention';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useDialogStateStore } from 'stores/dialog-state';
import { useJwStore } from 'stores/jw';
import { useZoomDisplaySetupStore } from 'stores/zoom-display-setup';
import { useZoomStateStore } from 'stores/zoom-state';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, h } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';

import ZoomDisplaySetupTour from '../../ui/ZoomDisplaySetupTour.vue';
import DialogZoomDisplaySetup from '../DialogZoomDisplaySetup.vue';

const meeting = vi.hoisted(() => ({
  midweek: true,
  start: null as Date | null,
}));

const zoom = vi.hoisted(() => ({
  canPlace: false,
  // When the user confirmed Zoom on the TV.
  confirmOnTv: vi.fn(),
  // What the setup did to the media window and to Zoom, in order.
  events: [] as string[],
  // When M³ looked again at whether Zoom is still on the TV.
  keepOnTv: vi.fn(),
  mediaOnItsOwnScreen: true,
  placements: [] as string[],
  // Whether Zoom shows a second window ("Dual window"); null: can't tell.
  secondWindow: true as boolean | null,
}));

vi.mock('src/helpers/date', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getMeetingStartToday: () => meeting.start,
  isMwMeetingDay: () => meeting.midweek,
}));

vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: vi.fn(),
}));

vi.mock('src/helpers/mediaPlayback', () => ({
  toggleMediaWindowVisibility: (visible: boolean) => {
    zoom.events.push(visible ? 'media shown' : 'media hidden');
  },
}));

// Zoom itself is the helper's business (see zoom-display-setup.test.ts):
// here, what M³ found there is scripted.
vi.mock('src/helpers/zoom-display-setup', async (importOriginal) => {
  const original = await importOriginal<typeof ZoomDisplaySetup>();
  const nextPlacement = () => {
    zoom.events.push('zoom placed');
    return zoom.placements.shift() ?? 'full-screen';
  };
  return {
    ...original,
    canPlaceZoomForDisplaySetup: () => zoom.canPlace,
    confirmZoomOnTv: zoom.confirmOnTv,
    hasZoomSecondWindow: async () => zoom.secondWindow,
    isMediaOnItsOwnScreen: async () => zoom.mediaOnItsOwnScreen,
    keepZoomSecondWindowOnTv: zoom.keepOnTv,
    retryZoomDisplayPlacement: async () => nextPlacement(),
    revealZoomForDisplaySetup: async (
      options?: Parameters<typeof original.revealZoomForDisplaySetup>[0],
    ) => {
      // Hides the media display (the Zoom Meeting Manager is off here).
      await original.revealZoomForDisplaySetup(options);
      return zoom.canPlace && options?.place !== false ? nextPlacement() : null;
    },
  };
});

installQuasarPlugin();
installPinia({ stubActions: false });

const CONGREGATION_ID = 'zoom-display-cong';
const FIRST_TRY_MS = 15 * 1000;
const TRY_INTERVAL_MS = 30 * 1000;
// How long the last screen stays, and the fade that takes it away.
const FINALE_MS = 5000;
const TRANSITION_MS = 500;
const READY = "Everything's ready!";
const LATER = "That's it for now";
// Thursday's meeting, at 19:30.
const MEETING_START = new Date(2026, 9, 15, 19, 30);

let wrapper: undefined | VueWrapper;

interface MountOptions {
  route?: string;
  settings?: Partial<SettingsValues>;
  /** With the tour next to it, as in the main layout (in its order). */
  withTour?: boolean;
}

// The dialog and its tour, side by side as in the main layout.
const SetupWithTour = defineComponent({
  setup: () => () => [h(DialogZoomDisplaySetup), h(ZoomDisplaySetupTour)],
});

const mountSetup = async ({
  route = '/media-calendar',
  settings = {},
  withTour = false,
}: MountOptions = {}) => {
  const congregationSettings = useCongregationSettingsStore();
  congregationSettings.congregations = {
    [CONGREGATION_ID]: {
      ...defaultSettings,
      enableMediaDisplayButton: true,
      ...settings,
    },
  };
  congregationSettings.quickStartTourSeen = { [CONGREGATION_ID]: true };
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      {
        component: { template: '<div />' },
        name: 'media-calendar',
        path: '/media-calendar',
      },
      {
        component: { template: '<div />' },
        name: 'settings',
        path: '/settings',
      },
    ],
  });
  await router.push(route);
  useCurrentStateStore().currentCongregation = CONGREGATION_ID;
  wrapper = mount(withTour ? SetupWithTour : DialogZoomDisplaySetup, {
    attachTo: document.body,
    global: { plugins: [router] },
  });
  await flushPromises();
};

const wait = async (ms: number) => {
  await vi.advanceTimersByTimeAsync(ms);
  await flushPromises();
};

const text = () => document.body.textContent ?? '';

// By the button's label alone: an icon's name is in its text too.
const click = async (label: string) => {
  const button = Array.from(document.querySelectorAll('button')).find(
    (el) => el.querySelector('.block')?.textContent?.trim() === label,
  );
  if (!button) throw new Error(`No button labelled "${label}"`);
  button.click();
  await wait(1000); // lets the dialog finish its transitions
};

/** Mounts the dialog and waits for its question. */
const askQuestion = async (options: MountOptions = {}) => {
  await mountSetup(options);
  await wait(FIRST_TRY_MS);
};

const store = () => useZoomDisplaySetupStore();

/** Answers yes up to the setup's last step, Zoom being full screen. */
const reachTheEnd = async (options: MountOptions = {}) => {
  await askQuestion(options);
  await click('Yes');
  await click('Hide the media display');
  await click('Yes');
};

// However the tour ends (its last step, "Skip tour", the Show button).
const endTour = async () => {
  store().endTour();
  await flushPromises();
};

const questionTurnedOn = () =>
  useCongregationSettingsStore().congregations[CONGREGATION_ID]
    ?.zoomDisplaySetupHelp;

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: false });
  // Half an hour before the meeting.
  vi.setSystemTime(MEETING_START.getTime() - 30 * 60 * 1000);
  meeting.start = MEETING_START;
  meeting.midweek = true;
  zoom.canPlace = false;
  zoom.events.length = 0;
  zoom.mediaOnItsOwnScreen = true;
  zoom.placements.length = 0;
  zoom.secondWindow = true;
  __testables.reset();
  store().close();
  store().endTour();
  useDialogStateStore().closeAllDialogs();
  useAttentionStore().claims.clear();
  useAttentionStore().keptPlaces.clear();
  useAttentionStore().waiting.clear();
  useZoomStateStore().checkRunning = false;
  useCurrentStateStore().congregationSwitcherOpen = false;
  useCurrentStateStore().currentCongregation = '';
  useCurrentStateStore().mediaWindowVisible = true;
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = '';
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe('DialogZoomDisplaySetup: when it asks', () => {
  it('asks about the midweek meeting once startup has settled', async () => {
    await mountSetup();
    await wait(FIRST_TRY_MS - 1000);
    expect(text()).not.toContain('on Zoom');

    await wait(1000);
    expect(text()).toContain(
      "Will any of today's parts be presented by someone on Zoom?",
    );
  });

  it('asks about the speaker before a weekend meeting', async () => {
    meeting.midweek = false;
    await askQuestion();
    expect(text()).toContain('Will the speaker be on Zoom today?');
  });

  it('waits for another dialog to close', async () => {
    useDialogStateStore().openDialog('something-else', 'BaseDialog');
    await mountSetup();
    await wait(FIRST_TRY_MS);
    expect(store().meeting).toBeNull();

    useDialogStateStore().closeDialog('something-else');
    await wait(TRY_INTERVAL_MS);
    expect(store().meeting).toBe('mw');
  });

  // A tour or the setup wizard, which aren't dialogs (see the attention store).
  it('waits while something else holds the screen', async () => {
    useAttentionStore().claim('quick-start-tour');
    await mountSetup();
    await wait(FIRST_TRY_MS);
    expect(store().meeting).toBeNull();

    useAttentionStore().release('quick-start-tour');
    await wait(TRY_INTERVAL_MS);
    expect(store().meeting).toBe('mw');
  });

  it.each([
    ['away from the media calendar', { route: '/settings' }],
    ['when it is turned off', { settings: { zoomDisplaySetupHelp: false } }],
  ])('never asks %s', async (_, options) => {
    await mountSetup(options);
    await wait(FIRST_TRY_MS + TRY_INTERVAL_MS);
    expect(store().meeting).toBeNull();
  });

  // Today's song check, and what else comes after it, waits for it.
  it('keeps its place from the start until it asks', async () => {
    const attention = useAttentionStore();
    await mountSetup();
    expect(attention.isPlaceKept('zoom-display-question')).toBe(true);
    const opened: string[] = [];
    attention.request('meeting-song-check', {
      open: () => {
        opened.push('song check');
        return false;
      },
      priority: SCREEN_PRIORITY.meetingSongCheck,
    });
    expect(opened).toEqual([]);

    await wait(FIRST_TRY_MS);

    expect(store().meeting).toBe('mw');
    expect(attention.isPlaceKept('zoom-display-question')).toBe(false);
  });

  it('keeps no place without a TV for the media window', async () => {
    zoom.mediaOnItsOwnScreen = false;
    await askQuestion();

    expect(useAttentionStore().isPlaceKept('zoom-display-question')).toBe(
      false,
    );
  });

  it('asks as soon as the Zoom check is over, not at its next try', async () => {
    useZoomStateStore().checkRunning = true;
    await mountSetup();
    await wait(FIRST_TRY_MS);
    expect(store().meeting).toBeNull();
    expect(useAttentionStore().isPlaceKept('zoom-display-question')).toBe(true);

    useZoomStateStore().checkRunning = false;
    await wait(0);

    expect(store().meeting).toBe('mw');
  });

  it('never asks without a TV for the media window', async () => {
    zoom.mediaOnItsOwnScreen = false;
    await askQuestion();
    expect(store().meeting).toBeNull();

    // Asked once the media window fills a screen of its own.
    zoom.mediaOnItsOwnScreen = true;
    await wait(TRY_INTERVAL_MS);
    expect(store().meeting).toBe('mw');
  });

  it('makes way for the meeting when nobody answered by then', async () => {
    await askQuestion();
    expect(store().meeting).toBe('mw');

    await wait(30 * 60 * 1000);

    expect(store().meeting).toBeNull();
    expect(zoom.events).toEqual([]);
    expect(text()).not.toContain(READY);
  });
});

describe('DialogZoomDisplaySetup: the answers', () => {
  it('closes on "No", leaving everything as it was', async () => {
    await askQuestion();
    await click('No');

    expect(store().meeting).toBeNull();
    expect(store().tourActive).toBe(false);
    expect(zoom.events).toEqual([]);
    // Nothing was set up, so there's nothing to confirm.
    expect(text()).not.toContain(READY);
  });

  it('turns the question off on "Don\'t ask me again", once confirmed', async () => {
    await askQuestion();
    await click("Don't ask me again");
    expect(text()).toContain('Turn off this question permanently?');
    expect(questionTurnedOn()).toBe(true);

    await click('Turn it off');

    expect(questionTurnedOn()).toBe(false);
    expect(store().meeting).toBeNull();
    expect(text()).not.toContain('Turn off this question permanently?');
  });

  it('keeps asking when the user changes their mind', async () => {
    await askQuestion();
    await click("Don't ask me again");

    await click('Keep asking');

    expect(questionTurnedOn()).toBe(true);
    expect(store().meeting).toBe('mw');
    expect(text()).not.toContain('Turn off this question permanently?');
    expect(text()).toContain(
      "Will any of today's parts be presented by someone on Zoom?",
    );
  });

  it('closes the confirmation along with the question at meeting time', async () => {
    await askQuestion();
    await click("Don't ask me again");

    await wait(30 * 60 * 1000);

    expect(store().meeting).toBeNull();
    expect(text()).not.toContain('Turn off this question permanently?');
    expect(questionTurnedOn()).toBe(true);
  });

  it('walks through setting up Zoom by hand, then starts the tour', async () => {
    await askQuestion();
    await click('Yes');
    expect(text()).toContain("Let's check the TV");
    expect(text()).toContain('make sure Zoom');

    await click('Hide the media display');
    expect(zoom.events).toEqual(['media hidden']);
    expect(text()).toContain("Is Zoom's window full screen on the TV?");
    expect(text()).toContain('Have a look at the TV');

    await click('No');
    expect(text()).toContain('Double-click the middle');
    expect(text()).not.toContain('Let M³ try again');

    await click('Done');
    expect(zoom.events).toEqual(['media hidden', 'media shown']);
    expect(text()).toContain("Great, you're all set!");

    await click('Show me');
    expect(store().meeting).toBeNull();
    expect(store().tourStep).toBe(0);
  });

  it('goes back to the question from the explanation', async () => {
    await askQuestion();
    await click('Yes');
    await click('Back');
    expect(text()).toContain(
      "Will any of today's parts be presented by someone on Zoom?",
    );
  });

  it('starts the tour after "Skip for now" too, then says what is left', async () => {
    await askQuestion();
    await click('Yes');
    await click('Hide the media display');
    await click('No');

    await click('Skip for now');

    expect(store().meeting).toBeNull();
    expect(store().tourStep).toBe(0);
    expect(zoom.events).toEqual(['media hidden', 'media shown']);

    await endTour();
    expect(text()).toContain(LATER);
    expect(text()).toContain('Remember to make the Zoom window full screen');
    expect(text()).not.toContain(READY);
  });

  it('says everything is ready once the tour is over, then goes by itself', async () => {
    await reachTheEnd();
    await click('Show me');
    expect(text()).not.toContain(READY);

    await endTour();
    expect(text()).toContain(READY);
    expect(text()).toContain('Enjoy the meeting!');

    await wait(FINALE_MS - 1000);
    expect(text()).toContain(READY);

    await wait(1000 + TRANSITION_MS);
    expect(text()).not.toContain(READY);
    expect(store().meeting).toBeNull();
  });

  it('closes the last screen sooner on "Close"', async () => {
    await reachTheEnd();
    await click('Show me');
    await endTour();

    await click('Close');

    expect(text()).not.toContain(READY);
  });

  it('says everything is ready right away when the tour is declined', async () => {
    await reachTheEnd();
    await click('Close');

    expect(store().meeting).toBeNull();
    expect(store().tourActive).toBe(false);
    expect(text()).toContain(READY);

    await wait(FINALE_MS + TRANSITION_MS);
    expect(text()).not.toContain(READY);
  });

  it('starts over from the question the next time it opens', async () => {
    await reachTheEnd();
    await click('Close');
    await wait(FINALE_MS + TRANSITION_MS);

    store().open('we');
    await wait(1000);

    expect(text()).toContain('Will the speaker be on Zoom today?');
    expect(text()).not.toContain("Great, you're all set!");
  });
});

describe('DialogZoomDisplaySetup: Zoom kept on the TV', () => {
  it.each([
    ['"Yes" (Zoom full screen on the TV)', [], 'Yes'],
    ['"Done" after fixing it', ['No'], 'Done'],
  ])(
    'counts Zoom as on the TV after %s',
    async (_, before: string[], answer) => {
      zoom.canPlace = true;
      await askQuestion();
      await click('Yes');
      await click('Hide the media display');
      for (const label of before) await click(label);
      expect(zoom.confirmOnTv).not.toHaveBeenCalled();

      await click(answer);

      expect(zoom.confirmOnTv).toHaveBeenCalledTimes(1);
    },
  );

  it('never counts it as on the TV after "Skip for now"', async () => {
    zoom.canPlace = true;
    await askQuestion();
    await click('Yes');
    await click('Hide the media display');
    await click('No');

    await click('Skip for now');

    expect(zoom.confirmOnTv).not.toHaveBeenCalled();
  });

  // Zoom moves its second window while sharing: whether it's still on the
  // TV is up to keepZoomSecondWindowOnTv.
  it('looks again as the media display hides, and once M³ stops sharing', async () => {
    await mountSetup();

    useCurrentStateStore().mediaWindowVisible = false;
    await flushPromises();
    expect(zoom.keepOnTv).toHaveBeenCalledExactlyOnceWith('media-hidden');

    useCurrentStateStore().mediaWindowVisible = true;
    await flushPromises();
    expect(zoom.keepOnTv).toHaveBeenCalledTimes(1);

    globalThis.dispatchEvent(new Event(ZOOM_MEDIA_SHARE_STOPPED_EVENT));
    expect(zoom.keepOnTv).toHaveBeenLastCalledWith('share-stopped');
  });
});

describe('DialogZoomDisplaySetup: what waits for it', () => {
  // Today's song check (or a feature tip) asked for its turn while the setup
  // showed: going from the setup to its tour isn't a moment for it to open
  // in, under the tour.
  it.each([
    ['"Show me"', () => reachTheEnd({ withTour: true }), 'Show me', READY],
    [
      '"Skip for now"',
      async () => {
        await askQuestion({ withTour: true });
        await click('Yes');
        await click('Hide the media display');
        await click('No');
      },
      'Skip for now',
      LATER,
    ],
  ])(
    'waits for the tour after %s, then for the last screen',
    async (_, reachTourButton, tourButton, finale) => {
      await reachTourButton();
      const opened: string[] = [];
      useAttentionStore().request('meeting-song-check', {
        open: (): undefined => {
          opened.push('song check');
          useDialogStateStore().openDialog('meeting-song-check', 'BaseDialog');
        },
        priority: SCREEN_PRIORITY.meetingSongCheck,
      });
      expect(opened).toEqual([]);

      await click(tourButton);
      expect(store().tourStep).toBe(0);
      expect(opened).toEqual([]);

      await endTour();
      expect(text()).toContain(finale);
      expect(opened).toEqual([]);

      await wait(FINALE_MS + TRANSITION_MS);
      expect(opened).toEqual(['song check']);
    },
  );
});

describe("DialogZoomDisplaySetup: Zoom's Dual window", () => {
  const DUAL_WINDOW_OFF = "Zoom's Dual window doesn't seem to be on";
  const STILL_OFF = 'Zoom still shows the meeting in a single window.';
  const ON_YOUR_OWN =
    "OK, you'll have to move Zoom's meeting window onto the TV yourself";

  beforeEach(() => {
    zoom.canPlace = true;
    zoom.secondWindow = false;
  });

  it('says how to turn it on, then goes on once it is', async () => {
    await askQuestion();
    await click('Yes');
    expect(text()).toContain(DUAL_WINDOW_OFF);
    expect(text()).toContain('"Meeting window view" to "Dual window"');

    await click('Check again');
    expect(text()).toContain(DUAL_WINDOW_OFF);
    expect(text()).toContain(STILL_OFF);

    zoom.secondWindow = true;
    await click('Check again');
    expect(text()).toContain("Let's check the TV");
    expect(text()).toContain("put Zoom's second window full screen on the TV");
  });

  it('goes on without it, the user putting Zoom on the TV', async () => {
    await askQuestion();
    await click('Yes');

    await click("We won't use Dual window for now");
    expect(text()).toContain(ON_YOUR_OWN);
    expect(text()).toContain("This isn't the recommended setup");

    await click('Continue');
    expect(text()).toContain("Let's check the TV");
    expect(text()).toContain('make sure Zoom');
    // It was just turned down.
    expect(text()).not.toContain('Tip: with');

    await click('Hide the media display');
    expect(zoom.events).toEqual(['media hidden']);
    expect(text()).toContain("Is Zoom's window full screen on the TV?");
  });

  it('goes back from going on without it', async () => {
    await askQuestion();
    await click('Yes');
    await click("We won't use Dual window for now");

    await click('Back');

    expect(text()).toContain(DUAL_WINDOW_OFF);
  });

  it.each([
    [
      'without the Zoom Meeting Manager',
      () => {
        zoom.canPlace = false;
      },
    ],
    [
      "when M³ can't tell (no meeting open yet, say)",
      () => {
        zoom.secondWindow = null;
      },
    ],
  ])('goes straight on %s', async (_, change) => {
    change();
    await askQuestion();

    await click('Yes');

    expect(text()).not.toContain(DUAL_WINDOW_OFF);
    expect(text()).toContain("Let's check the TV");
  });

  it('asks again the next time it opens, even after going on without it', async () => {
    await askQuestion();
    await click('Yes');
    await click("We won't use Dual window for now");
    await click('Continue');
    await click('Hide the media display');
    await click('Yes');
    await click('Close');
    await wait(FINALE_MS + TRANSITION_MS);

    store().open('we');
    await wait(1000);
    await click('Yes');

    expect(text()).toContain(DUAL_WINDOW_OFF);
  });
});

describe('DialogZoomDisplaySetup: with the Zoom Meeting Manager', () => {
  it('says what M³ did, and tries again once Zoom is ready', async () => {
    zoom.canPlace = true;
    zoom.placements.push('no-second-window', 'full-screen');
    await askQuestion();
    await click('Yes');
    expect(text()).toContain("put Zoom's second window full screen on the TV");

    await click('Hide the media display');
    expect(text()).toContain('Zoom shows the meeting in a single window');

    await click('Try again');
    expect(zoom.events).toEqual(['media hidden', 'zoom placed', 'zoom placed']);
    expect(text()).toContain(
      "M³ made sure Zoom's second window is full screen on the TV",
    );
    expect(text()).not.toContain('Try again');

    await click('Yes');
    expect(text()).toContain("Great, you're all set!");
  });

  it('lets M³ try again when Zoom is not full screen', async () => {
    zoom.canPlace = true;
    await askQuestion();
    await click('Yes');
    await click('Hide the media display');
    await click('No');

    await click('Let M³ try again');

    expect(zoom.events).toEqual(['media hidden', 'zoom placed', 'zoom placed']);
    expect(text()).toContain("Is Zoom's window full screen on the TV?");
  });
});

describe('DialogZoomDisplaySetup: the parts presented from Zoom', () => {
  const PARTS_MW = 'Which parts will be presented from Zoom?';
  const PARTS_WE = 'What will be presented from Zoom?';
  const TV_CHECK = "Let's check the TV";

  const media = (uniqueId: string, extra: Partial<MediaItem> = {}) => ({
    sortOrderOriginal: 1,
    title: `Video ${uniqueId}`,
    type: 'media' as const,
    uniqueId,
    ...extra,
  });
  const song = (uniqueId: string) =>
    media(uniqueId, { tag: { type: 'song', value: '1' } });

  /** A section of today's list, steps written as `hide:<part>`. */
  const layout = (sectionId: string) =>
    useJwStore()
      .lookupPeriod[CONGREGATION_ID]?.[0]?.mediaSections.find(
        (section) => section.config.uniqueId === sectionId,
      )
      ?.items?.map((item) =>
        isZoomStep(item)
          ? `${item.zoomStep.action}:${item.zoomStep.part}`
          : item.uniqueId,
      ) ?? [];

  // A part or a media item to pick, by its name.
  const pick = async (name: string) => {
    const toggle = Array.from(
      document.querySelectorAll<HTMLButtonElement>('button.zoom-part-toggle'),
    ).find(
      (el) =>
        el.querySelector('.zoom-part-toggle__name')?.textContent?.trim() ===
        name,
    );
    if (!toggle) throw new Error(`Nothing to pick named "${name}"`);
    toggle.click();
    await flushPromises();
    return toggle;
  };

  beforeEach(() => {
    useJwStore().lookupPeriod = {
      [CONGREGATION_ID]: [
        {
          date: new Date(MEETING_START),
          mediaSections: [
            {
              config: { uniqueId: 'tgw' },
              items: [song('opening'), media('talk'), media('gem')],
            },
            {
              config: { uniqueId: 'ayfm' },
              items: [media('student-1'), media('student-2')],
            },
            { config: { uniqueId: 'pt' }, items: [] },
            {
              config: { uniqueId: 'lac' },
              items: [
                song('middle'),
                media('local'),
                media('study', { cbs: true }),
                song('closing'),
              ],
            },
          ],
          status: 'complete',
        } as DateInfo,
      ],
    };
  });

  afterEach(() => {
    useJwStore().lookupPeriod = {};
  });

  it('asks which media go with a student part, and puts its steps around them', async () => {
    await askQuestion();
    await click('Yes');
    expect(text()).toContain(PARTS_MW);
    expect(text()).toContain('Pick at least one part');

    await pick('5. Student part');
    expect(text()).toContain('1 part picked · M³ will add 2 steps');
    await click('Continue');
    expect(text()).toContain('5. Student partWhich media go with this part?');

    await pick('Video student-2');
    await click('Continue');
    expect(text()).toContain(TV_CHECK);
    expect(layout('ayfm')).toEqual([
      'student-1',
      'hide:ayfm-2',
      'student-2',
      'show:ayfm-2',
    ]);
  });

  it("doesn't offer media an earlier part took, and ends a part without media in its section", async () => {
    await askQuestion();
    await click('Yes');
    await pick('1. Treasures Talk');
    await pick('2. Gems');
    await click('Continue');
    expect(text()).toContain('1. Treasures TalkWhich media go with this part?');
    await pick('Video talk');
    await click('Continue');

    expect(text()).toContain('2. GemsWhich media go with this part?');
    expect(text()).toContain('Goes with 1. Treasures Talk');
    const taken = await pick('Video talk');
    expect(taken.disabled).toBe(true);
    await click('None of these');

    expect(text()).toContain(TV_CHECK);
    expect(layout('tgw')).toEqual([
      'opening',
      'hide:treasures',
      'talk',
      'show:treasures',
      'gem',
      'hide:gems',
      'show:gems',
    ]);
  });

  describe('with the workbook read', () => {
    // Its two student parts, each with its own media.
    const readWorkbook = (ownMedia: MediaItem[] = []) => {
      const today = useJwStore().lookupPeriod[CONGREGATION_ID]?.[0];
      const ayfm = today?.mediaSections.find(
        (section) => section.config.uniqueId === 'ayfm',
      );
      if (!today || !ayfm) throw new Error('No day');
      ayfm.items = [
        media('student-1', { sortOrderOriginal: 1, source: 'dynamic' }),
        media('student-2', { sortOrderOriginal: 2, source: 'dynamic' }),
        ...ownMedia,
      ];
      today.program = {
        lang: 'E',
        meeting: 'mw',
        parts: [
          { begin: 1, end: 1, minutes: 3, part: 'ayfm-1', title: '4. First' },
          { begin: 2, end: 2, minutes: 5, part: 'ayfm-2', title: '5. Second' },
        ],
      };
    };

    it("lists the parts by their titles, and doesn't ask which media go with them", async () => {
      readWorkbook();
      await askQuestion();
      await click('Yes');
      await pick('5. Second');
      await click('Continue');

      expect(text()).toContain(TV_CHECK);
      expect(layout('ayfm')).toEqual([
        'student-1',
        'hide:ayfm-2',
        'student-2',
        'show:ayfm-2',
      ]);
    });

    it("still asks about the user's own media, the part's already picked", async () => {
      readWorkbook([media('mine', { sortOrderOriginal: 3 })]);
      await askQuestion();
      await click('Yes');
      await pick('5. Second');
      await click('Continue');

      expect(text()).toContain('5. SecondWhich media go with this part?');
      expect(text()).not.toContain('Video student-1');
      await pick('Video mine');
      await click('Continue');
      expect(layout('ayfm')).toEqual([
        'student-1',
        'hide:ayfm-2',
        'student-2',
        'mine',
        'show:ayfm-2',
      ]);
    });
  });

  it("doesn't ask about the only Living as Christians part, nor the study", async () => {
    const today = useJwStore().lookupPeriod[CONGREGATION_ID]?.[0];
    if (!today) throw new Error('No day');
    today.timerPartCounts = { ayfm: 2, lac: 1 };
    await askQuestion();
    await click('Yes');
    await pick('6. Living as Christians');
    await pick('7. Congregation Bible Study');
    await click('Continue');

    expect(text()).toContain(TV_CHECK);
    expect(layout('lac')).toEqual([
      'middle',
      'hide:lac-1',
      'local',
      'show:lac-1',
      'hide:cbs',
      'study',
      'show:cbs',
      'closing',
    ]);
  });

  it('starts with the public talk on the weekend, and lists the steps added at the end', async () => {
    meeting.midweek = false;
    await askQuestion();
    await click('Yes');
    expect(text()).toContain(PARTS_WE);
    expect(text()).toContain('1 part picked');

    await click('Continue');
    expect(layout('pt')).toEqual(['hide:public-talk', 'show:public-talk']);

    await click('Hide the media display');
    await click('Yes');
    expect(text()).toContain("When it's time for one of these parts");
    expect(text()).toContain('Public talk');

    // The steps are the reminder: no tour of the media display buttons.
    const labels = Array.from(document.querySelectorAll('button'), (button) =>
      button.textContent?.trim(),
    );
    expect(labels).not.toContain('Show me');
    await click('Close');
    expect(store().meeting).toBeNull();
    expect(store().tourActive).toBe(false);
  });

  it('skips the tour after "Skip for now" when the list has part steps', async () => {
    meeting.midweek = false;
    await askQuestion();
    await click('Yes');
    await click('Continue');
    await click('Hide the media display');
    await click('No');

    await click('Skip for now');

    expect(store().meeting).toBeNull();
    expect(store().tourActive).toBe(false);
    expect(text()).toContain('Remember to make the Zoom window full screen');
  });

  it('starts at the parts, without its question, when opened again from a menu', async () => {
    await mountSetup();
    store().open('mw', { again: true });
    await wait(1000);

    expect(text()).toContain(PARTS_MW);
    expect(text()).not.toContain(
      "Will any of today's parts be presented by someone on Zoom?",
    );
  });

  it('names an extract as plain text, with its first thumbnail', async () => {
    const today = useJwStore().lookupPeriod[CONGREGATION_ID]?.[0];
    const ayfm = today?.mediaSections.find((s) => s.config.uniqueId === 'ayfm');
    if (!ayfm) throw new Error('No ayfm section');
    ayfm.items = [
      media('extract', {
        children: [media('page', { thumbnailUrl: 'file:///page.jpg' })],
        extractCaption:
          '<span class="eloc">p. 66</span> <span class="etitle">The end</span>',
        title: '',
      }),
      media('student-2'),
    ];
    await askQuestion();
    await click('Yes');
    await pick('4. Student part');
    await click('Continue');

    const extract = await pick('p. 66 The end');
    expect(extract.querySelector('img')?.getAttribute('src')).toBe(
      'file:///page.jpg',
    );
    expect(text()).not.toContain('<span');
  });

  it('adds nothing on "Skip this", and comes back to the parts from the TV check', async () => {
    await askQuestion();
    await click('Yes');
    await click('Skip this');
    expect(text()).toContain(TV_CHECK);
    expect(layout('tgw')).toEqual(['opening', 'talk', 'gem']);

    await click('Back');
    expect(text()).toContain(PARTS_MW);
  });
});
