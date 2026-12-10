import type { GraphicsStatus } from 'src/types';

import { mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { useAppSettingsStore } from 'stores/app-settings';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import GraphicsModeSetting from '../GraphicsModeSetting.vue';

installQuasarPlugin();
installPinia({ stubActions: false });

const status: GraphicsStatus = {
  applied: 'all-software',
  featureStatus: {},
  forcedThisLaunch: false,
  hardwareAccelerationEnabled: true,
  legacyAccelerationDisabled: false,
  nextLaunch: 'all-software',
  requested: 'all-software',
};

describe('GraphicsModeSetting', () => {
  beforeEach(() => {
    const appSettings = useAppSettingsStore();
    appSettings.graphicsMode = 'full';
    appSettings.graphicsModeUserChosen = false;
    appSettings.migrations = [];

    vi.spyOn(globalThis.electronApi, 'getGraphicsStatus').mockResolvedValue(
      status,
    );
    vi.spyOn(globalThis.electronApi, 'setGraphicsMode').mockImplementation(
      () => undefined,
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('is marked as shared by all profiles', () => {
    const wrapper = mount(GraphicsModeSetting);

    expect(wrapper.get('.q-item__label').text()).toContain('All profiles');
  });

  it('shows the main-process mode before migrations and makes choosing full explicit', async () => {
    const appSettings = useAppSettingsStore();
    const wrapper = mount(GraphicsModeSetting);

    await vi.waitFor(() =>
      expect(
        wrapper
          .get('#graphicsMode-all-software .q-radio')
          .attributes('aria-checked'),
      ).toBe('true'),
    );
    expect(wrapper.text()).toContain('Active this session: All software');

    await wrapper.get('#graphicsMode-full .q-radio').trigger('click');

    await vi.waitFor(() =>
      expect(globalThis.electronApi.setGraphicsMode).toHaveBeenCalledWith(
        'full',
      ),
    );
    expect(appSettings.graphicsModeUserChosen).toBe(true);
    expect(appSettings.graphicsMode).toBe('full');
  });
});
