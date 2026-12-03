import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { afterEach, describe, expect, it } from 'vitest';

import MediaItem from '../media/MediaItem.vue';

installQuasarPlugin();
installPinia();

const CONG_ID = '00000000-0000-4000-8000-000000000001';
const TITLE = 'A media item';

let item: undefined | VueWrapper;

afterEach(() => {
  item?.unmount();
  item = undefined;
  useCurrentStateStore().currentCongregation = '';
  useCongregationSettingsStore().congregations = {};
  document.body.innerHTML = '';
});

const mountItem = async () => {
  useCongregationSettingsStore().congregations = {
    [CONG_ID]: { ...defaultSettings, showMediaDragHandle: true },
  };
  useCurrentStateStore().currentCongregation = CONG_ID;
  item = mount(MediaItem, {
    attachTo: document.body,
    props: {
      media: {
        fileUrl: 'file:///C:/media/image.jpg',
        isImage: true,
        title: TITLE,
        type: 'media',
        uniqueId: 'hover-actions-item',
      },
      repeat: false,
    },
  });
  await flushPromises();
  return item;
};

// Quasar's color props render as text-<color> classes.
const colorClassesOf = (element: Element) =>
  [...element.classList].filter((name) => name.startsWith('text-'));

describe('MediaItem hover actions (drag handle, "..." button)', () => {
  // Their accent-400 shade nearly vanished into a selected row's highlight,
  // especially while it was pointed at. The title's color reads on it.
  it("take the title's color, with no color of their own", async () => {
    const wrapper = await mountItem();
    const overlay = wrapper.get('.hover-actions-overlay').element;
    const dragHandle = wrapper.get('.hover-actions-overlay .media-drag-handle');
    const moreButton = wrapper.get(
      '.hover-actions-overlay button[aria-label="More options"]',
    );
    const title = wrapper
      .findAll('.fades-under-hover-actions')
      .find((element) => element.text().includes(TITLE));

    expect(colorClassesOf(dragHandle.element)).toEqual([]);
    expect(colorClassesOf(moreButton.element)).toEqual([]);
    expect(colorClassesOf(overlay)).toEqual([]);
    expect((dragHandle.element as HTMLElement).style.color).toBe('');
    expect((moreButton.element as HTMLElement).style.color).toBe('');
    // Both inherit from the element that gives the title its color (and
    // greys it out for a missing file).
    expect(overlay.parentElement).toBe(title?.element.parentElement);
  });
});
