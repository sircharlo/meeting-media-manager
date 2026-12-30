import { mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { useTimerPanel } from 'src/composables/useTimerPanel';
import {
  DEFAULT_TIMER_PANEL_WIDTH,
  MAX_TIMER_PANEL_WIDTH,
  MIN_TIMER_PANEL_WIDTH,
} from 'src/constants/timer-panel';
import { useAppSettingsStore } from 'stores/app-settings';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import TimerPanelResizer from '../TimerPanelResizer.vue';

installQuasarPlugin();
installPinia();

const setWindowWidth = async (width: number) => {
  globalThis.innerWidth = width;
  globalThis.dispatchEvent(new Event('resize'));
  await nextTick();
};

const edge = (wrapper: VueWrapper) =>
  wrapper.find('.timer-panel-resizer__edge');

const mountResizer = () => {
  const wrapper = mount(TimerPanelResizer);
  edge(wrapper).element.setPointerCapture = vi.fn();
  return wrapper;
};

const width = (wrapper: VueWrapper) =>
  Number(wrapper.find('input').element.value);

beforeEach(async () => {
  // Quasar also reacts to a resize, a little later: maybe after the last test,
  // when there's no window left.
  vi.useFakeTimers();
  useAppSettingsStore().timerPanelWidth = DEFAULT_TIMER_PANEL_WIDTH;
  await setWindowWidth(1600);
});

afterEach(() => {
  vi.useRealTimers();
});

describe('TimerPanelResizer', () => {
  it('follows the pointer, and remembers where it was left', async () => {
    const wrapper = mountResizer();

    await edge(wrapper).trigger('pointerdown', { button: 0, clientX: 1000 });
    await edge(wrapper).trigger('pointermove', { clientX: 900 });
    expect(width(wrapper)).toBe(DEFAULT_TIMER_PANEL_WIDTH + 100);
    expect(useAppSettingsStore().timerPanelWidth).toBe(
      DEFAULT_TIMER_PANEL_WIDTH,
    );

    await edge(wrapper).trigger('lostpointercapture');
    expect(useAppSettingsStore().timerPanelWidth).toBe(
      DEFAULT_TIMER_PANEL_WIDTH + 100,
    );

    await edge(wrapper).trigger('pointermove', { clientX: 500 });
    expect(width(wrapper)).toBe(DEFAULT_TIMER_PANEL_WIDTH + 100);
    wrapper.unmount();
  });

  it('stays between the narrowest and widest', async () => {
    const wrapper = mountResizer();

    await edge(wrapper).trigger('pointerdown', { button: 0, clientX: 1000 });
    await edge(wrapper).trigger('pointermove', { clientX: 0 });
    expect(width(wrapper)).toBe(MAX_TIMER_PANEL_WIDTH);
    await edge(wrapper).trigger('pointermove', { clientX: 1600 });
    expect(width(wrapper)).toBe(MIN_TIMER_PANEL_WIDTH);
    wrapper.unmount();
  });

  it('can be set with the keyboard, and goes back on a double-click', async () => {
    const wrapper = mountResizer();

    await wrapper.find('input').setValue(400);
    expect(useAppSettingsStore().timerPanelWidth).toBe(400);

    await edge(wrapper).trigger('dblclick');
    expect(width(wrapper)).toBe(DEFAULT_TIMER_PANEL_WIDTH);
    wrapper.unmount();
  });

  it('is narrower in a narrow window, without forgetting its width', async () => {
    useAppSettingsStore().timerPanelWidth = 500;
    const wrapper = mountResizer();
    const { panelWidth } = useTimerPanel();
    expect(width(wrapper)).toBe(500);

    await setWindowWidth(700);
    expect(width(wrapper)).toBe(MIN_TIMER_PANEL_WIDTH);
    expect(panelWidth.value).toBe(MIN_TIMER_PANEL_WIDTH);

    await setWindowWidth(1600);
    expect(width(wrapper)).toBe(500);
    wrapper.unmount();
  });
});
