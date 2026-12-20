import type * as ApiUtils from 'src/utils/api';

import { flushPromises, mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { LANGUAGES_WITH_VARIANT } from 'app/test/vitest/mocks/media-versions';
import { createPinia, setActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import { errorCatcher } from 'src/helpers/error-catcher';
import { fetchJson } from 'src/utils/api';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import DialogRemoteVideo from '../DialogRemoteVideo.vue';

vi.mock('src/utils/api', async (importOriginal) => ({
  ...(await importOriginal<typeof ApiUtils>()),
  fetchJson: vi.fn(),
}));

installQuasarPlugin();

let wrapper: ReturnType<typeof mount<typeof DialogRemoteVideo>> | undefined;

const video = (title: string, others: object = {}) => ({
  duration: 60,
  files: [],
  firstPublished: '2026-12-01T00:00:00Z',
  guid: title,
  images: {},
  naturalKey: title,
  primaryCategory: 'VODStudio',
  title,
  ...others,
});

/** The website's categories, by key. */
const categories: Record<string, object> = {
  LatestVideos: {
    media: [
      null,
      video('No name', { title: false }),
      video('Good News', { primaryCategory: null }),
      video('Good Work', { firstPublished: null }),
    ],
  },
  StudioTalks: { media: [video('Good Talk')] },
  VideoOnDemand: {
    subcategories: [null, { key: 'VODMusic' }, {}, { key: 'VODStudio' }],
  },
  // No subcategories.
  VODMusic: {},
  VODStudio: { subcategories: [{ key: 'StudioTalks' }] },
};

const listedVideos = () =>
  [...document.querySelectorAll('.q-img .absolute-bottom')].map((el) =>
    el.textContent?.trim(),
  );

beforeEach(() => {
  setActivePinia(createPinia());
  useCongregationSettingsStore().congregations = {
    'cong-1': { ...defaultSettings, lang: 'E' },
  };
  useCurrentStateStore().currentCongregation = 'cong-1';
  vi.mocked(errorCatcher).mockClear();
  vi.mocked(fetchJson).mockImplementation(async (url: string) => {
    const category = categories[url.split('/').pop() ?? ''];
    return category ? { category } : null;
  });
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = '';
});

describe('DialogRemoteVideo', () => {
  it('lists and searches the videos around the broken ones', async () => {
    wrapper = mount(DialogRemoteVideo, {
      props: { dialogId: 'videos', modelValue: false, section: undefined },
    });
    await wrapper.setProps({ modelValue: true });
    await flushPromises();

    expect(listedVideos()).toEqual(['Good News', 'Good Talk', 'Good Work']);

    const search = document.querySelector<HTMLInputElement>('input');
    if (!search) throw new Error('No search field');
    search.value = 'good ta';
    search.dispatchEvent(new Event('input'));
    await flushPromises();

    expect(listedVideos()).toEqual(['Good Talk']);
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it('marks the videos that are also in the local variant, and hands the added one over', async () => {
    useJwStore().jwLanguages = {
      list: LANGUAGES_WITH_VARIANT,
      updated: new Date(),
    };
    useCongregationSettingsStore().congregations = {
      'cong-1': { ...defaultSettings, lang: 'F', langVariant: 'FCA' },
    };
    const inBoth = video('In both', { availableLanguages: ['F', 'FCA'] });
    vi.mocked(fetchJson).mockImplementation(async (url: string) =>
      url.endsWith('/LatestVideos')
        ? {
            category: {
              media: [inBoth, video('In one', { availableLanguages: ['F'] })],
            },
          }
        : null,
    );
    wrapper = mount(DialogRemoteVideo, {
      props: { dialogId: 'videos', modelValue: false, section: undefined },
    });
    await wrapper.setProps({ modelValue: true });
    await flushPromises();

    const marked = [...document.querySelectorAll('.q-img')].filter((el) =>
      el.querySelector('.absolute-top-right'),
    );
    expect(marked).toHaveLength(1);
    expect(marked[0]?.textContent).toContain('In both');

    marked[0]?.closest<HTMLElement>('.q-item')?.click();
    expect(wrapper.emitted('import')?.[0]?.[0]).toMatchObject({
      title: 'In both',
      video: { guid: 'In both' },
    });
  });
});
