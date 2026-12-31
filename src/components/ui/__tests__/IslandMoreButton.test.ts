import { mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { QItem, QMenu } from 'quasar';
import { ISLAND_BUTTONS } from 'src/constants/island-buttons';
import { describe, expect, it } from 'vitest';

import IslandMoreButton from '../IslandMoreButton.vue';

installQuasarPlugin();

describe('IslandMoreButton', () => {
  it('closes its menu even if the button chosen leaves it at once', async () => {
    const all = ISLAND_BUTTONS.map((button) => ({
      ...button,
      disabled: false,
    }));
    const wrapper = mount(IslandMoreButton, {
      props: {
        buttons: all,
        onChoose: (id: string) =>
          wrapper.setProps({
            buttons: all.filter((button) => button.id !== id),
          }),
      },
    });
    const menu = wrapper.findComponent(QMenu);

    await wrapper.find('.q-btn').trigger('click');
    expect(menu.props('modelValue')).toBe(true);

    const items = menu.findAllComponents(QItem);
    expect(items).toHaveLength(all.length);
    await items[0]?.trigger('click');

    expect(wrapper.emitted('choose')).toEqual([[all[0]?.id]]);
    expect(menu.props('modelValue')).toBe(false);
  });
});
