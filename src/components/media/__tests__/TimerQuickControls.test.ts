import { flushPromises, mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import useTimer from 'src/composables/useTimer';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import TimerQuickControls from '../TimerQuickControls.vue';

vi.mock('src/composables/useTimer', async () => {
  const { ref } = await import('vue');
  const timer = {
    currentPart: ref('gems'),
    currentPartLabel: ref('Gems'),
    formattedTime: ref('09:59'),
    nextPart: ref({ label: 'Bible Reading', value: 'bible-reading' }),
    partTimings: ref({}),
    selectPart: vi.fn(),
    startNextPart: vi.fn(),
    stopTimer: vi.fn(),
    timerMode: ref('countdown'),
    timerPaused: ref(false),
    timerRunning: ref(false),
    togglePause: vi.fn(),
  };
  return { default: () => timer };
});

installQuasarPlugin();
installPinia();

// Nothing has a size in happy-dom: every button is this wide with its label.
const BUTTON_WIDTH = 110;
let panelWidth = 0;
let onResize: () => void = () => undefined;

const resizeTo = async (width: number) => {
  panelWidth = width;
  onResize();
  await flushPromises();
};

const mountControls = async (props: { adaptive?: boolean }, width: number) => {
  const wrapper = mount(TimerQuickControls, { props });
  await resizeTo(width);
  return wrapper;
};

// Without the icons' names.
const texts = (wrapper: ReturnType<typeof mount>) =>
  wrapper
    .findAll('button')
    .map((button) => button.text().replace(/^mmm-[a-z]+/, ''));
const names = (wrapper: ReturnType<typeof mount>) =>
  wrapper.findAll('button').map((button) => button.attributes('aria-label'));

beforeEach(() => {
  useTimer().timerRunning.value = false;
  vi.stubGlobal(
    'ResizeObserver',
    class {
      disconnect = vi.fn();
      observe = vi.fn();
      unobserve = vi.fn();
      constructor(callback: () => void) {
        onResize = callback;
      }
    },
  );
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(
    () => panelWidth,
  );
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: HTMLElement) {
      const index = [...(this.parentElement?.children ?? [])].indexOf(this);
      return new DOMRect(index * BUTTON_WIDTH, 0, BUTTON_WIDTH, 36);
    },
  );
  return () => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  };
});

describe('TimerQuickControls', () => {
  it('keeps the labels of buttons that fit', async () => {
    const wrapper = await mountControls({ adaptive: true }, 300);

    expect(texts(wrapper)).toEqual(['Start', 'Next part']);
    wrapper.unmount();
  });

  it('shows icons alone, still named, while the labels do not fit', async () => {
    useTimer().timerRunning.value = true;
    const wrapper = await mountControls({ adaptive: true }, 300);

    expect(texts(wrapper)).toEqual(['', '', '']);
    expect(names(wrapper)).toEqual(['Pause', 'Stop', 'Next part']);

    await resizeTo(400);
    expect(texts(wrapper)).toEqual(['Pause', 'Stop', 'Next part']);
    wrapper.unmount();
  });

  it('checks again when starting the timer adds a button', async () => {
    const wrapper = await mountControls({ adaptive: true }, 300);

    useTimer().timerRunning.value = true;
    await flushPromises();
    expect(texts(wrapper)).toEqual(['', '', '']);

    useTimer().timerRunning.value = false;
    await flushPromises();
    expect(texts(wrapper)).toEqual(['Start', 'Next part']);
    wrapper.unmount();
  });

  it('leaves the labels alone outside of the panel', async () => {
    useTimer().timerRunning.value = true;
    const wrapper = await mountControls({}, 300);

    expect(texts(wrapper)).toEqual(['Pause', 'Stop', 'Next part']);
    wrapper.unmount();
  });
});
