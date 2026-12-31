import { mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { describe, expect, it } from 'vitest';

import SettingScreenBadges from '../SettingScreenBadges.vue';

installQuasarPlugin();

describe('SettingScreenBadges', () => {
  it('names the screens a setting applies to', () => {
    const wrapper = mount(SettingScreenBadges, {
      props: { screens: ['timerWindow', 'remoteView'] },
    });

    expect(wrapper.findAll('li').map((badge) => badge.text())).toEqual([
      'Timer window',
      'Remote View',
    ]);
    wrapper.unmount();
  });
});
