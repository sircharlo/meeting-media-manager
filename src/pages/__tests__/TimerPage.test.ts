import type * as VueUse from '@vueuse/core';
import type { TimerData } from 'src/types';

import { mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { clockState } from 'src/utils/correct-time';
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import { type Component, nextTick, ref, type Ref } from 'vue';

const timerData = ref<TimerData | undefined>();

/** What the hidden copy of the text measures, at 100px. */
const measuredWidth = ref(0);
let measuredElement: Readonly<Ref<HTMLElement | null>> | undefined;

// The page gets everything it shows from the timer dialog over a
// BroadcastChannel - feed it directly instead. Nothing has a size here either.
vi.mock('@vueuse/core', async (importOriginal) => ({
  ...(await importOriginal<typeof VueUse>()),
  useBroadcastChannel: ({ name }: { name: string }) =>
    name === 'timer-display-data'
      ? { data: timerData }
      : { data: ref(), post: vi.fn() },
  useElementSize: (target: typeof measuredElement) => {
    measuredElement = target;
    return { width: measuredWidth };
  },
}));

installQuasarPlugin();

const GREEN = 'rgb(53, 199, 89)';
const ORANGE = 'rgb(255, 149, 10)';

const runningPart = (overrides: Partial<TimerData>): TimerData => ({
  mode: 'countup',
  paused: false,
  running: true,
  time: '00:30',
  timerCountdownDisplay: 'analog-clock',
  timerCountdownTargetSeconds: 0,
  timerCountdownWarningIndicator: true,
  timerElapsedSeconds: 30,
  timerPartTargetSeconds: 300,
  ...overrides,
});

let wrapper: undefined | VueWrapper;
let TimerPage: Component;

// Imported here rather than at the top, so the @vueuse/core mock above finds
// timerData. Once, before the tests: compiling the page and what it imports
// took the first test past its 15 seconds in a busy full run.
beforeAll(async () => {
  ({ default: TimerPage } = await import('../TimerPage.vue'));
}, 60_000);

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  timerData.value = undefined;
  measuredWidth.value = 0;
});

const sizeOf = (page: VueWrapper, name: 'digits' | 'label') =>
  page
    .find<HTMLElement>('.timer-display')
    .element.style.getPropertyValue(`--${name}-size`);
const fontSize = (page: VueWrapper) => sizeOf(page, 'digits');

const arcRemainingColor = async (data: TimerData) => {
  wrapper = mount(TimerPage);
  timerData.value = data;
  await nextTick();
  await nextTick();
  return wrapper.find('.analog-clock__arc-remaining').attributes('fill');
};

describe('TimerPage - clock-face arc warning colour', () => {
  it('stays green early in a part when counting up', async () => {
    expect(await arcRemainingColor(runningPart({}))).toBe(GREEN);
  });

  it('turns orange in the last minute of the part when counting up', async () => {
    expect(
      await arcRemainingColor(
        runningPart({ time: '04:50', timerElapsedSeconds: 290 }),
      ),
    ).not.toBe(GREEN);
  });

  it('still uses the countdown target when counting down', async () => {
    expect(
      await arcRemainingColor(
        runningPart({
          mode: 'countdown',
          time: '04:30',
          timerCountdownTargetSeconds: 300,
          timerPartTargetSeconds: 300,
        }),
      ),
    ).toBe(GREEN);
    wrapper?.unmount();
    expect(
      await arcRemainingColor(
        runningPart({
          mode: 'countdown',
          time: '00:00',
          timerCountdownTargetSeconds: 300,
          timerElapsedSeconds: 300,
          timerPartTargetSeconds: 300,
        }),
      ),
    ).toBe(ORANGE);
  });
});

describe('TimerPage - analog countdown', () => {
  const mountCountdown = async (
    timerCountdownDisplay: TimerData['timerCountdownDisplay'],
  ) => {
    wrapper = mount(TimerPage);
    timerData.value = runningPart({
      mode: 'countdown',
      time: '04:30',
      timerCountdownDisplay,
      timerCountdownTargetSeconds: 300,
    });
    await nextTick();
    await nextTick();
    return wrapper;
  };

  it('shows the time inside the ring on its own', async () => {
    const page = await mountCountdown('analog');
    expect(page.find('.analog-countdown__inner').text()).toBe('04:30');
    expect(page.find('.digital-display').exists()).toBe(false);
  });

  it('shows the time once, beside the ring, with the digital display', async () => {
    const page = await mountCountdown('analog-digital');
    expect(page.find('.analog-countdown').exists()).toBe(true);
    expect(page.find('.analog-countdown__inner').exists()).toBe(false);
    expect(page.find('.digital-display').text()).toBe('04:30');
  });
});

describe("TimerPage - when the computer's clock is off", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // Tuesday's meeting is at 19:00, and it's 18:50 by the computer's clock.
    vi.setSystemTime(new Date(2026, 11, 15, 18, 50, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
    clockState.value = { correctionMs: 0, tooFarOff: false };
  });

  const shownWithCorrection = async (
    overrides: Partial<TimerData>,
    correctionMs: number,
  ) => {
    wrapper = mount(TimerPage);
    timerData.value = runningPart({
      locale: 'en',
      mwDay: '1',
      mwStartTime: '19:00',
      paused: false,
      running: false,
      time: '',
      timerCountdownDisplay: 'digital',
      timerHourFormat: '24h',
      timerTimeOfDayDisplay: 'digital',
      ...overrides,
    });
    clockState.value = { correctionMs, tooFarOff: false };
    await vi.advanceTimersByTimeAsync(1000);
    return wrapper.text();
  };

  it('shows the correct time of day', async () => {
    expect(await shownWithCorrection({}, 0)).toContain('18:50:01');
    wrapper?.unmount();
    vi.setSystemTime(new Date(2026, 11, 15, 18, 50, 0));
    expect(await shownWithCorrection({}, 4 * 60_000)).toContain('18:54:01');
  });

  it('counts down to the meeting by the correct time', async () => {
    const countdown = {
      timerEnableMeetingCountdown: true,
      timerMeetingCountdownMinutes: 15,
    };
    expect(await shownWithCorrection(countdown, 4 * 60_000)).toContain('05:59');
  });
});

describe('TimerPage - countdown to the meeting', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('has a clock icon before its label, not the name of the icon', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 15, 18, 50, 0));
    wrapper = mount(TimerPage);
    timerData.value = runningPart({
      mwDay: '1',
      mwStartTime: '19:00',
      running: false,
      time: '',
      timerEnableMeetingCountdown: true,
      timerMeetingCountdownMinutes: 15,
    });
    await vi.advanceTimersByTimeAsync(1000);

    const label = wrapper.find('.timer-display__label');
    expect(label.text()).toBe('Meeting starts in');
    expect(label.find('.q-icon').classes()).toContain('mmm-time');
  });
});

describe('TimerPage - how big the digits are', () => {
  const FULL_WIDTH = /^min\(calc\(94vw \/ ([\d.]+)\), (.+)\)$/;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 15, 19, 23, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const mountTimer = async (overrides: Partial<TimerData>) => {
    wrapper = mount(TimerPage);
    timerData.value = runningPart({
      locale: 'en',
      running: false,
      time: '',
      timerCountdownDisplay: 'digital',
      timerHourFormat: '24h',
      timerTextSize: 'fill',
      timerTimeOfDayDisplay: 'digital',
      ...overrides,
    });
    await vi.advanceTimersByTimeAsync(1000);
    return wrapper;
  };

  it('fills the window, by how wide the text really is', async () => {
    measuredWidth.value = 470;
    const page = await mountTimer({});
    expect(measuredElement?.value?.textContent).toBe('19:23:01');
    expect(fontSize(page)).toBe('min(calc(94vw / 4.7), 100vh)');

    // Without the seconds there's less to fit, so it gets bigger.
    measuredWidth.value = 235;
    await nextTick();
    expect(fontSize(page)).toBe('min(calc(94vw / 2.35), 100vh)');
  });

  it('fits the window before the text has been measured', async () => {
    const page = await mountTimer({});
    const [, ratio, height] = FULL_WIDTH.exec(fontSize(page)) ?? [];
    expect(Number(ratio)).toBeCloseTo('19:23:01'.length * 0.62);
    expect(height).toBe('100vh');
  });

  it("leaves room for the part's name", async () => {
    measuredWidth.value = 300;
    const page = await mountTimer({
      running: true,
      time: '04:30',
      timerCurrentPartLabel: 'Opening comments',
    });
    expect(page.text()).toContain('Opening comments');
    expect(sizeOf(page, 'label')).toBe('clamp(1rem, calc(20vw / 4), 8vh)');
    expect(fontSize(page)).toBe(
      `min(calc(94vw / 3), calc(100vh - 1.5 * var(--label-size) - var(--label-gap)))`,
    );
  });

  it('fills what the dial leaves it', async () => {
    measuredWidth.value = 300;
    const page = await mountTimer({ timerTimeOfDayDisplay: 'analog-digital' });
    expect(fontSize(page)).toContain(
      '(94vw - var(--dial-size) - var(--main-gap)) / 3',
    );
  });

  it('measures nothing with the other sizes, which stay as they were', async () => {
    measuredWidth.value = 100;
    const page = await mountTimer({ timerTextSize: '20vw' });
    expect(page.find('.measured-text').exists()).toBe(false);
    expect(fontSize(page)).toMatch(/^min\(20vw, calc\(94vw \/ 4\.96\d*\)\)$/);
  });
});

describe('TimerPage - smaller seconds', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 15, 19, 23, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const mountClock = async (overrides: Partial<TimerData>) => {
    wrapper = mount(TimerPage);
    timerData.value = runningPart({
      locale: 'en',
      running: false,
      time: '',
      timerClockSmallSeconds: true,
      timerCountdownDisplay: 'digital',
      timerHourFormat: '12h',
      timerTimeOfDayDisplay: 'digital',
      ...overrides,
    });
    await vi.advanceTimersByTimeAsync(1000);
    return wrapper;
  };

  it('shows them apart, with AM/PM after them', async () => {
    const page = await mountClock({});
    expect(page.find('.small-seconds').text()).toBe('01');
    expect(page.find('.digital-display').text()).toMatch(/^7:2301\sPM$/u);
  });

  it('shows the seconds like the rest of the time when off', async () => {
    const page = await mountClock({ timerClockSmallSeconds: false });
    expect(page.find('.small-seconds').exists()).toBe(false);
    expect(page.find('.digital-display').text()).toMatch(/^7:23:01\sPM$/u);
  });

  it('takes no room for them when the seconds are off', async () => {
    const page = await mountClock({
      timerClockShowAmPm: false,
      timerClockShowSeconds: false,
    });
    expect(page.find('.small-seconds').exists()).toBe(false);
    expect(page.find('.digital-display').text()).toBe('7:23');
  });

  it('gives them half the room', async () => {
    const page = await mountClock({
      timerClockShowAmPm: false,
      timerTextSize: '20vw',
    });
    expect(fontSize(page)).toMatch(/^min\(20vw, calc\(94vw \/ 3\.1\d*\)\)$/);
  });

  it('leaves the part timer as it is', async () => {
    const page = await mountClock({ running: true, time: '04:30' });
    expect(page.find('.small-seconds').exists()).toBe(false);
    expect(page.find('.digital-display').text()).toBe('04:30');
  });
});

describe('TimerPage - hand alert', () => {
  it('announces a raised hand in an <output> status region, with the names', async () => {
    wrapper = mount(TimerPage);
    timerData.value = runningPart({
      handAlertActive: true,
      handAlertNames: ['Ann', 'Bob'],
    });
    await nextTick();
    await nextTick();

    const alert = wrapper.find('output.hand-alert');
    expect(alert.exists()).toBe(true);
    expect(alert.attributes('aria-live')).toBe('polite');
    expect(alert.find('.hand-alert__names').text()).toBe('Ann · Bob');
  });
});
