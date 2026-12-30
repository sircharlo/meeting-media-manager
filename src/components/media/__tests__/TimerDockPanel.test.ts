import { mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import DialogTimerPopup from 'components/dialog/DialogTimerPopup.vue';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useHandAlertStore } from 'stores/hand-alert';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import TimerDockPanel from '../TimerDockPanel.vue';

const { exportReportMock } = vi.hoisted(() => ({
  exportReportMock: vi.fn(),
}));

// The panel only lays out what useTimer holds; the timer itself is tested in
// src/composables/__tests__.
vi.mock('src/composables/useTimer', async () => {
  const { ref } = await import('vue');
  const timer = {
    addCustomTimerPart: vi.fn(),
    handleTimerWindowVisibility: vi.fn(),
    hasAnyPartTimings: ref(true),
    resetAllPartTimings: vi.fn(),
    timerRunning: ref(false),
  };
  return { default: () => timer };
});

vi.mock('src/composables/useTimerAheadBehindText', async () => {
  const { computed } = await import('vue');
  return { useTimerAheadBehindText: () => computed(() => '') };
});

vi.mock('src/composables/useTimerReportExport', async () => {
  const { ref } = await import('vue');
  return {
    useTimerReportExport: () => ({
      exportingReport: ref(false),
      exportReport: exportReportMock,
    }),
  };
});

installQuasarPlugin();
installPinia();

const mountPanel = (props = {}) =>
  mount(TimerDockPanel, {
    global: {
      stubs: {
        ConfirmDialog: true,
        DialogTimerPopup: true,
        // A drawer needs a layout around it; the panel's content is what's
        // under test.
        QDrawer: { template: '<div class="q-drawer-stub"><slot /></div>' },
        TimerPartsList: true,
        TimerQuickControls: true,
      },
    },
    props,
  });

beforeEach(() => {
  vi.clearAllMocks();
  useCongregationSettingsStore().congregations = {
    'test-cong': { ...defaultSettings },
  };
  useCurrentStateStore().currentCongregation = 'test-cong';
});

describe('TimerDockPanel', () => {
  it('exports the timing report from the panel, as the timer popup does', async () => {
    const wrapper = mountPanel();

    const exportButton = wrapper.find('button[aria-label="Export PDF report"]');
    expect(exportButton.exists()).toBe(true);
    await exportButton.trigger('click');

    expect(exportReportMock).toHaveBeenCalledOnce();
    wrapper.unmount();
  });

  it.each([true, false])(
    'goes down to the bottom of the window only when told so: %s',
    (fullHeight) => {
      const wrapper = mountPanel({ fullHeight });

      expect(
        wrapper.find('.q-drawer-stub').classes('timer-dock--full-height'),
      ).toBe(fullHeight);
      wrapper.unmount();
    },
  );

  it("has the hand alert, and the popup's other options", async () => {
    const wrapper = mountPanel();
    const handAlert = useHandAlertStore();
    await wrapper
      .find('button[aria-label="Hand alert on the timer display"]')
      .trigger('click');
    expect(handAlert.toggleManual).toHaveBeenCalledOnce();
    const options = wrapper.findComponent(DialogTimerPopup);
    expect(options.props()).toMatchObject({
      modelValue: false,
      optionsOnly: true,
    });
    await wrapper.find('button[aria-label="More options"]').trigger('click');
    expect(options.props('modelValue')).toBe(true);
    wrapper.unmount();
  });

  it('keeps resetting all timings beside it', () => {
    const wrapper = mountPanel();

    expect(
      wrapper
        .find('button[aria-label="Reset all timings for this day"]')
        .exists(),
    ).toBe(true);
    wrapper.unmount();
  });
});
