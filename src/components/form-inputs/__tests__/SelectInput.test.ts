import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { QSelect } from 'quasar';
import { FILL_WINDOW_SIZE } from 'src/constants/settings';
import { afterEach, describe, expect, it } from 'vitest';

import SelectInput from '../SelectInput.vue';

installQuasarPlugin();
installPinia();

let wrapper: undefined | VueWrapper;

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe('SelectInput - the timer sizes', () => {
  it('offers to fill the window, after the largest size', async () => {
    wrapper = mount(SelectInput, {
      props: { list: 'fontSizes', modelValue: FILL_WINDOW_SIZE },
    });
    await flushPromises();

    const select = wrapper.findComponent(QSelect);
    const options = select.props('options') as {
      label: string;
      value: string;
    }[];
    expect(options.slice(-2)).toEqual([
      { label: 'Huge', value: '20vw' },
      { label: 'Fill the window', value: FILL_WINDOW_SIZE },
    ]);
    expect(select.text()).toContain('Fill the window');
  });
});
