import type { DateInfo, MediaItem } from 'src/types';

import { mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { beforeEach, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';

import MediaGroup from '../MediaGroup.vue';
import MediaItemComponent from '../MediaItem.vue';
import MediaList from '../MediaList.vue';

installQuasarPlugin();
installPinia();

const CONG_ID = 'cong-1';

const child = (uniqueId: string): MediaItem => ({
  source: 'dynamic',
  title: uniqueId,
  type: 'media',
  uniqueId,
});

const section = () => {
  const found = useCurrentStateStore().selectedDateObject?.mediaSections[0];
  if (!found?.items) throw new Error('No section');
  return found;
};

beforeEach(() => {
  useCongregationSettingsStore().congregations = {
    [CONG_ID]: { ...defaultSettings },
  };
  const currentState = useCurrentStateStore();
  currentState.currentCongregation = CONG_ID;
  currentState.selectedDate = '2026/11/18';
  useJwStore().lookupPeriod = {
    [CONG_ID]: [
      {
        date: new Date(2026, 10, 18),
        mediaSections: [
          {
            config: { uniqueId: 'custom-a' },
            items: [{ ...child('group'), children: [child('a'), child('b')] }],
          },
        ],
        status: 'complete',
      } as DateInfo,
    ],
  };
});

describe('MediaList - items inside a group', () => {
  it.each([
    ['update:title', 'Renamed', { title: 'Renamed' }],
    [
      'update:tag',
      { type: 'paragraph', value: '5' },
      { tag: { type: 'paragraph', value: '5' } },
    ],
    [
      'update:customDuration',
      JSON.stringify({ max: 9, min: 2 }),
      { customDuration: { max: 9, min: 2 } },
    ],
    [
      'update:relink',
      { fileUrl: 'file:///other.mp4' },
      { fileUrl: 'file:///other.mp4' },
    ],
  ])(
    'saves what %s changes, on that item only',
    async (event, value, saved) => {
      const wrapper = mount(MediaList, {
        global: {
          stubs: {
            DialogAddDivider: true,
            EmptyState: true,
            MediaItem: true,
            MediaSectionHeader: true,
          },
        },
        props: { mediaList: section(), openImportMenu: () => undefined },
      });

      wrapper
        .getComponent(MediaGroup)
        .findAllComponents(MediaItemComponent)[1]
        ?.vm.$emit(event as 'update:title', value as string);
      await nextTick();
      await nextTick();

      const children = section().items?.[0]?.children;
      expect(children?.[1]).toMatchObject(saved);
      expect(children?.[0]).toEqual(child('a'));
      wrapper.unmount();
    },
  );
});
