import type { DateInfo, MediaItem } from 'src/types';

import { mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import {
  clearMediaUndoHistory,
  getUndoableMediaChangeCount,
  undoMediaListChange,
} from 'src/helpers/media-undo';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import MediaItemComponent from '../MediaItem.vue';
import MediaList from '../MediaList.vue';

vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: vi.fn(),
}));

installQuasarPlugin();
installPinia();

const CONG_ID = 'cong-1';

const item = (uniqueId: string): MediaItem => ({
  source: 'additional',
  title: uniqueId,
  type: 'media',
  uniqueId,
});

const section = () => {
  const found = useCurrentStateStore().selectedDateObject?.mediaSections[0];
  if (!found?.items) throw new Error('No section');
  return found;
};

const mountList = () =>
  mount(MediaList, {
    global: {
      stubs: {
        DialogAddDivider: true,
        EmptyState: true,
        MediaGroup: true,
        MediaItem: true,
        MediaSectionHeader: true,
      },
    },
    props: { mediaList: section(), openImportMenu: vi.fn() },
  });

const renderedIds = (wrapper: ReturnType<typeof mountList>) =>
  wrapper
    .findAllComponents(MediaItemComponent)
    .map((media) => (media.props('media') as MediaItem).uniqueId);

beforeEach(() => {
  useCongregationSettingsStore().congregations = {
    [CONG_ID]: { ...defaultSettings, enableMediaListUndo: true },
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
            items: [item('a1'), item('a2'), item('a3')],
          },
        ],
        status: 'complete',
      } as DateInfo,
    ],
  };
});

afterEach(() => {
  clearMediaUndoHistory();
});

describe('MediaList undo', () => {
  it('records hiding an item from its menu, and undoes it', async () => {
    const wrapper = mountList();

    wrapper
      .findAllComponents(MediaItemComponent)[1]
      ?.vm.$emit('update:hidden', true);
    await nextTick();

    expect(section().items?.[1]?.hidden).toBe(true);
    expect(getUndoableMediaChangeCount()).toBe(1);

    expect(undoMediaListChange()).toBe(true);
    expect(section().items?.[1]?.hidden).toBe(false);
  });

  it('records a keyboard move, and shows the earlier order again after undoing it', async () => {
    const wrapper = mountList();

    wrapper.findAllComponents(MediaItemComponent)[0]?.vm.$emit('move', 1);
    await nextTick();
    await nextTick();
    expect(section().items?.map((media) => media.uniqueId)).toEqual([
      'a2',
      'a1',
      'a3',
    ]);
    expect(getUndoableMediaChangeCount()).toBe(1);

    expect(undoMediaListChange()).toBe(true);
    await nextTick();
    await nextTick();

    expect(renderedIds(wrapper)).toEqual(['a1', 'a2', 'a3']);
    // The list's own copy is in step: nothing writes the old order back.
    expect(section().items?.map((media) => media.uniqueId)).toEqual([
      'a1',
      'a2',
      'a3',
    ]);
    expect(getUndoableMediaChangeCount()).toBe(0);
  });
});
