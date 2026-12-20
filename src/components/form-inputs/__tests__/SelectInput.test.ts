import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { LANGUAGES_WITH_VARIANT } from 'app/test/vitest/mocks/media-versions';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { QSelect } from 'quasar';
import { defaultSettings, FILL_WINDOW_SIZE } from 'src/constants/settings';
import { resetSystemRegion } from 'src/helpers/language-variants';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, describe, expect, it, vi } from 'vitest';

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

describe('SelectInput - the local language variants', () => {
  const getOptions = async (timeZone: string) => {
    resetSystemRegion();
    vi.spyOn(Intl.DateTimeFormat.prototype, 'resolvedOptions').mockReturnValue({
      timeZone,
    } as Intl.ResolvedDateTimeFormatOptions);
    useJwStore().jwLanguages = {
      list: LANGUAGES_WITH_VARIANT,
      updated: new Date(),
    };
    useCongregationSettingsStore().congregations = {
      test: { ...defaultSettings, lang: 'F' },
    };
    useCurrentStateStore().currentCongregation = 'test';
    wrapper = mount(SelectInput, {
      props: { list: 'languageVariants', modelValue: 'auto' },
    });
    await flushPromises();
    vi.restoreAllMocks();
    return wrapper.findComponent(QSelect).props('options');
  };

  it("names the one of this computer's region", async () => {
    expect(await getOptions('America/Toronto')).toEqual([
      { label: 'Français (Canada) · auto', value: 'auto' },
      { label: 'Français (Canada)', value: 'FCA' },
      { label: 'None', value: 'none' },
    ]);
  });

  it('says so when there is none there', async () => {
    expect((await getOptions('Europe/Paris'))?.[0]).toEqual({
      label: "Auto: none for this computer's region",
      value: 'auto',
    });
  });

  it('filters the options when typing', async () => {
    await getOptions('America/Toronto');
    if (!wrapper) throw new Error('SelectInput was not mounted');
    const select = wrapper.findComponent(QSelect);
    select.vm.$emit('filter', 'none', (fn: () => void) => fn());
    await flushPromises();
    expect(select.props('options')).toEqual([{ label: 'None', value: 'none' }]);
  });
});

describe('SelectInput - the JW languages', () => {
  it('filters even when a stored language has a name that is not text', async () => {
    const jwStore = useJwStore();
    jwStore.jwLanguages = {
      list: [
        { langcode: 'E', name: 'English', vernacularName: 'English' },
        { langcode: 'X', name: 123, vernacularName: 'Broken' },
      ] as unknown as typeof jwStore.jwLanguages.list,
      updated: new Date(),
    };
    wrapper = mount(SelectInput, {
      props: { list: 'jwLanguages', modelValue: 'E' },
    });
    await flushPromises();

    const select = wrapper.findComponent(QSelect);
    select.vm.$emit('filter', 'eng', (fn: () => void) => fn());
    await flushPromises();

    const options = select.props('options') as { value: string }[];
    expect(options.map((o) => o.value)).toEqual(['E']);
  });
});
