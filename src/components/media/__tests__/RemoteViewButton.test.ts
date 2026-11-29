import { mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';

import RemoteViewButton from '../RemoteViewButton.vue';

installQuasarPlugin();
installPinia({ stubActions: false });

const CONGREGATION_ID = 'remote-button-cong';
let wrapper: undefined | VueWrapper;

const configure = (remoteViewEnable: boolean) => {
  useCongregationSettingsStore().congregations = {
    [CONGREGATION_ID]: { ...defaultSettings, remoteViewEnable },
  };
  useCurrentStateStore().currentCongregation = CONGREGATION_ID;
};

beforeEach(() => {
  configure(true);
  const currentState = useCurrentStateStore();
  currentState.remoteViewUrls = ['http://192.168.1.20:8787/'];
  currentState.remoteViewDevices = [];
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe('RemoteViewButton', () => {
  it('is only on the island while the remote view is on', () => {
    configure(false);
    wrapper = mount(RemoteViewButton, { props: { modelValue: false } });
    expect(wrapper.find('button').exists()).toBe(false);
  });

  it('names the connected devices, and opens its popup', async () => {
    useCurrentStateStore().remoteViewDevices = [
      {
        agent: '',
        connected: true,
        id: 'ipad',
        lastSeenAt: Date.now(),
        name: 'Lectern iPad',
        pairedAt: Date.now(),
      },
    ];
    wrapper = mount(RemoteViewButton, { props: { modelValue: false } });
    await nextTick();

    const button = wrapper.find('button');
    expect(button.attributes('aria-label')).toBe('Remote view: Lectern iPad');
    await button.trigger('click');
    // Its popup opens, as the island's other buttons' do.
    expect(wrapper.emitted('update:modelValue')).toEqual([[true]]);
  });

  it('says when no device is connected, or the network is missing', async () => {
    wrapper = mount(RemoteViewButton, { props: { modelValue: false } });
    expect(wrapper.find('button').attributes('aria-label')).toBe(
      'Remote view: no device connected',
    );

    useCurrentStateStore().remoteViewUrls = [];
    await nextTick();
    expect(wrapper.find('button').attributes('aria-label')).toBe(
      'Remote view: not available on the network',
    );
  });
});
