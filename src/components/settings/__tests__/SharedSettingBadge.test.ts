import { mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { describe, expect, it } from 'vitest';

import SharedSettingBadge from '../SharedSettingBadge.vue';

installQuasarPlugin();

describe('SharedSettingBadge', () => {
  it('marks a setting every profile shares', () => {
    const wrapper = mount(SharedSettingBadge, {
      props: { settingId: 'zoomMeetingManagerWindowLayout' },
    });

    const badge = wrapper.get('.q-badge');
    expect(badge.text()).toContain('All profiles');
    expect(badge.find('.q-icon').exists()).toBe(true);
  });

  it('shows nothing for a setting of the profile', () => {
    const wrapper = mount(SharedSettingBadge, {
      props: { settingId: 'darkMode' },
    });

    expect(wrapper.find('.q-badge').exists()).toBe(false);
    expect(wrapper.text()).toBe('');
  });
});
