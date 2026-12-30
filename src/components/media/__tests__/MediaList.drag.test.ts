import type { DateInfo, MediaItem } from 'src/types';

import { isDragState, resetState, state } from '@formkit/drag-and-drop';
import { mount, type VueWrapper } from '@vue/test-utils';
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

import MediaList from '../MediaList.vue';

vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: vi.fn(),
}));

vi.mock('src/helpers/date', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  isCoWeek: () => false,
  isMwMeetingDay: () => true,
  isWeMeetingDay: () => false,
}));

installQuasarPlugin();
installPinia({ stubActions: false });

const CONG_ID = 'cong-1';

const item = (uniqueId: string, sortOrderOriginal: number): MediaItem => ({
  originalSection: 'lac',
  sortOrderOriginal,
  source: 'dynamic',
  title: uniqueId,
  type: 'media',
  uniqueId,
});

const day = () => {
  const selected = useCurrentStateStore().selectedDateObject;
  if (!selected) throw new Error('No day');
  return selected;
};
const ids = () =>
  day().mediaSections[0]?.items?.map(({ uniqueId }) => uniqueId);

let wrapper: undefined | VueWrapper;

const mountList = async () => {
  const [mediaList] = day().mediaSections;
  if (!mediaList) throw new Error('No section');
  wrapper = mount(MediaList, {
    attachTo: document.body,
    global: {
      stubs: {
        DialogAddDivider: true,
        EmptyState: true,
        MediaGroup: true,
        // Its row-wide drag handle is all formkit needs of it.
        MediaItem: {
          props: ['media'],
          template:
            '<div class="section-drag-handle" :data-id="media.uniqueId" />',
        },
        MediaPartMenu: true,
        MediaSectionHeader: true,
      },
    },
    props: { mediaList, openImportMenu: vi.fn() },
  });
  await nextTick();
  return wrapper;
};

const heading = (title: string) => {
  const found = wrapper
    ?.findAll<HTMLElement>('.media-part-heading')
    .find((el) => el.text().includes(title));
  if (!found) throw new Error(`No title ${title}`);
  return found;
};

const startDrag = async (id: string) => {
  const handle = wrapper?.get(`[data-id="${id}"]`).element;
  handle?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
  handle?.dispatchEvent(new Event('dragstart', { bubbles: true }));
  if (!isDragState(state)) throw new Error('drag did not start');
  await nextTick();
};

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
            config: { uniqueId: 'lac' },
            items: [item('a', 11), item('b', 12)],
          },
        ],
        program: {
          lang: 'E',
          meeting: 'mw',
          parts: [
            { begin: 10, end: 12, minutes: 15, part: 'lac-1', title: '7. One' },
            { begin: 13, end: 15, minutes: 5, part: 'lac-2', title: '8. Two' },
          ],
        },
        status: 'complete',
      } as DateInfo,
    ],
  };
});

afterEach(() => {
  resetState();
  state.emit('dragEnded', state);
  wrapper?.unmount();
  wrapper = undefined;
  clearMediaUndoHistory();
  document.body.innerHTML = '';
});

describe('MediaList drag and drop on titles', () => {
  it('moves media to the empty part whose title it is dropped on', async () => {
    await mountList();
    expect(heading('8. Two').classes()).not.toContain('media-part-label--drop');

    await startDrag('a');
    expect(heading('8. Two').classes()).toContain('media-part-label--drop');

    const over = new Event('dragover', { bubbles: true, cancelable: true });
    heading('8. Two').element.dispatchEvent(over);
    await nextTick();
    expect(over.defaultPrevented).toBe(true);
    expect(heading('8. Two').classes()).toContain(
      'media-part-label--drop-over',
    );

    await heading('8. Two').trigger('drop');
    state.emit('dragEnded', state);
    await nextTick();
    await nextTick();

    expect(ids()).toEqual(['b', 'a']);
    expect(day().mediaSections[0]?.items?.[1]?.partParagraph).toBe(15);
    expect(heading('8. Two').classes()).not.toContain('media-part-label--drop');

    // The drag and the part it chose are one change.
    expect(getUndoableMediaChangeCount()).toBe(1);
    expect(undoMediaListChange()).toBe(true);
    expect(ids()).toEqual(['a', 'b']);
    expect(day().mediaSections[0]?.items?.[0]?.partParagraph).toBeUndefined();
  });

  it('ignores what was not dragged from the list, such as files', async () => {
    await mountList();
    const over = new Event('dragover', { bubbles: true, cancelable: true });
    heading('8. Two').element.dispatchEvent(over);
    await nextTick();

    expect(over.defaultPrevented).toBe(false);
    expect(ids()).toEqual(['a', 'b']);
  });
});
