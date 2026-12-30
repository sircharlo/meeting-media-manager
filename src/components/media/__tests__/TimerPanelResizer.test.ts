import { mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { useTimerPanel } from 'src/composables/useTimerPanel';
import {
  DEFAULT_TIMER_PANEL_WIDTH,
  MAX_TIMER_PANEL_WIDTH,
  MIN_TIMER_PANEL_WIDTH,
} from 'src/constants/timer-panel';
import { useAppSettingsStore } from 'stores/app-settings';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import TimerPanelResizer from '../TimerPanelResizer.vue';

installQuasarPlugin();
installPinia();

const setWindowWidth = async (width: number) => {
  globalThis.innerWidth = width;
  globalThis.dispatchEvent(new Event('resize'));
  await nextTick();
};

const mountResizer = () => {
  const wrapper = mount(TimerPanelResizer);
  wrapper.element.setPointerCapture = vi.fn();
  return wrapper;
};

const width = (wrapper: ReturnType<typeof mountResizer>) =>
  Number(wrapper.attributes('aria-valuenow'));

beforeEach(async () => {
  useAppSettingsStore().timerPanelWidth = DEFAULT_TIMER_PANEL_WIDTH;
  await setWindowWidth(1600);
});

describe('TimerPanelResizer', () => {
  it('follows the pointer, and remembers where it was left', async () => {
    const wrapper = mountResizer();

    await wrapper.trigger('pointerdown', { button: 0, clientX: 1000 });
    await wrapper.trigger('pointermove', { clientX: 900 });
    expect(width(wrapper)).toBe(DEFAULT_TIMER_PANEL_WIDTH + 100);
    expect(useAppSettingsStore().timerPanelWidth).toBe(
      DEFAULT_TIMER_PANEL_WIDTH,
    );

    await wrapper.trigger('lostpointercapture');
    expect(useAppSettingsStore().timerPanelWidth).toBe(
      DEFAULT_TIMER_PANEL_WIDTH + 100,
    );

    await wrapper.trigger('pointermove', { clientX: 500 });
    expect(width(wrapper)).toBe(DEFAULT_TIMER_PANEL_WIDTH + 100);
    wrapper.unmount();
  });

  it('stays between the narrowest and widest', async () => {
    const wrapper = mountResizer();

    await wrapper.trigger('pointerdown', { button: 0, clientX: 1000 });
    await wrapper.trigger('pointermove', { clientX: 0 });
    expect(width(wrapper)).toBe(MAX_TIMER_PANEL_WIDTH);
    await wrapper.trigger('pointermove', { clientX: 1600 });
    expect(width(wrapper)).toBe(MIN_TIMER_PANEL_WIDTH);
    wrapper.unmount();
  });

  it('moves with the arrow keys, and goes back on a double-click', async () => {
    const wrapper = mountResizer();

    await wrapper.trigger('keydown', { key: 'ArrowLeft' });
    expect(width(wrapper)).toBeGreaterThan(DEFAULT_TIMER_PANEL_WIDTH);
    await wrapper.trigger('keydown', { key: 'ArrowRight' });
    await wrapper.trigger('keydown', { key: 'ArrowRight' });
    expect(width(wrapper)).toBeLessThan(DEFAULT_TIMER_PANEL_WIDTH);

    await wrapper.trigger('dblclick');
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
