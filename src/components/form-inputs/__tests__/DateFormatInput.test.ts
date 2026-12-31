import { mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { QChip, QExpansionItem, QInput, QSelect } from 'quasar';
import { afterEach, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';

import DateFormatInput from '../DateFormatInput.vue';

installQuasarPlugin();

const year = new Date().getFullYear();
let wrapper: undefined | VueWrapper;

const mountInput = (modelValue: null | string) => {
  const mounted = mount(DateFormatInput, {
    props: {
      modelValue,
      'onUpdate:modelValue': (value: null | string) => {
        void mounted.setProps({ modelValue: value });
      },
    },
  });
  wrapper = mounted;
  return mounted;
};

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe('DateFormatInput', () => {
  it('lists real dates', () => {
    const select = mountInput('D MMMM YYYY').findComponent(QSelect);
    const labels = (select.props('options') as { label: string }[]).map(
      ({ label }) => label,
    );

    expect(select.text()).toContain(`31 December ${year}`);
    expect(labels).toContain(`December 31, ${year}`);
    expect(labels).toContain(`31/12/${year}`);
    expect(labels).toContain(`${year}-12-31`);
    expect(labels.at(-1)).toBe('Custom');
  });

  it('saves the format of the date that is chosen', async () => {
    const mounted = mountInput('D MMMM YYYY');
    mounted.findComponent(QSelect).vm.$emit('update:modelValue', 'YYYY-MM-DD');
    await nextTick();

    expect(mounted.props('modelValue')).toBe('YYYY-MM-DD');
    expect(mounted.findComponent(QInput).exists()).toBe(false);
  });

  it.each([null, ''])('shows the default when it is %j', (value) => {
    const mounted = mountInput(value);
    expect(mounted.findComponent(QSelect).text()).toContain(
      `31 December ${year}`,
    );
    expect(mounted.props('modelValue')).toBe(value);
  });

  it('keeps a format that is not in the list, as a custom one', () => {
    const mounted = mountInput('D/M/YY');

    expect(mounted.findComponent(QSelect).text()).toContain('Custom');
    expect(mounted.findComponent(QInput).props()).toMatchObject({
      label: `31/12/${String(year).slice(-2)}`,
      modelValue: 'D/M/YY',
    });
  });

  it('starts a custom format from the current one, and adds examples to it', async () => {
    const mounted = mountInput('D MMMM');
    await mounted.setProps({ modelValue: 'YYYY-MM-DD' });
    mounted.findComponent(QSelect).vm.$emit('update:modelValue', 'custom');
    await nextTick();
    expect(mounted.props('modelValue')).toBe('YYYY-MM-DD');
    expect(mounted.findComponent(QInput).exists()).toBe(true);

    await mounted.findComponent(QInput).find('input').setValue('YYYY ');
    await mounted
      .findComponent(QExpansionItem)
      .findAllComponents(QChip)[2]
      ?.trigger('click');
    expect(mounted.props('modelValue')).toBe('YYYY dddd');
  });

  // The settings page's rows are labels: they would click the list otherwise.
  it('leaves the list closed when the examples are clicked', () => {
    const examples = mountInput('D/M/YY').findComponent(QExpansionItem);
    const click = (element: Element) => {
      const event = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
      });
      element.dispatchEvent(event);
      return event;
    };

    const chip = examples.findComponent(QChip);
    expect(click(chip.element).defaultPrevented).toBe(true);
    const header = examples.find('.q-item');
    expect(click(header.element).defaultPrevented).toBe(true);
  });
});
