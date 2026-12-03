import type { DateInfo, MediaItem } from 'src/types';

import { createTestingPinia } from '@pinia/testing';
import { setActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import {
  moveMediaItemsToSection,
  saveWatchedMediaLayout,
} from 'src/helpers/media-sections';
import {
  clearMediaUndoHistory,
  getUndoableMediaChangeCount,
  MEDIA_LIST_RESTORED_EVENT,
  MEDIA_UNDO_LIMIT,
  trackMediaListChange,
  undoMediaListChange,
  undoMediaListChangeFromShortcut,
} from 'src/helpers/media-undo';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: vi.fn(() => vi.fn()),
}));

vi.mock('src/helpers/media-sections', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  saveWatchedMediaLayout: vi.fn(() => Promise.resolve()),
}));

const CONG_ID = 'cong-1';
const DATE = '2026/11/18';

const item = (uniqueId: string, extra: Partial<MediaItem> = {}): MediaItem => ({
  source: 'additional',
  title: uniqueId,
  type: 'media',
  uniqueId,
  ...extra,
});

const setUndoEnabled = (enabled: boolean) => {
  useCongregationSettingsStore().congregations = {
    [CONG_ID]: { ...defaultSettings, enableMediaListUndo: enabled },
  };
};

const setUpDay = () => {
  const currentState = useCurrentStateStore();
  currentState.currentCongregation = CONG_ID;
  currentState.selectedDate = DATE;
  useJwStore().lookupPeriod = {
    [CONG_ID]: [
      {
        date: new Date(2026, 10, 18),
        mediaSections: [
          {
            config: { uniqueId: 'custom-a' },
            items: [
              item('a1'),
              item('a2'),
              item('group', {
                children: [item('g1'), item('g2'), item('g3')],
                source: 'dynamic',
              }),
            ],
          },
          { config: { uniqueId: 'custom-b' }, items: [item('b1')] },
        ],
        status: 'complete',
      } as DateInfo,
    ],
  };
};

const day = () => {
  const selected = useCurrentStateStore().selectedDateObject;
  if (!selected) throw new Error('No day selected');
  return selected;
};

const section = (sectionId: string) => {
  const found = day().mediaSections.find(
    (candidate) => candidate.config.uniqueId === sectionId,
  );
  if (!found?.items) throw new Error(`No section ${sectionId}`);
  return found;
};

const ids = (sectionId: string) =>
  section(sectionId).items?.map((media) => media.uniqueId);

const find = (uniqueId: string) =>
  day()
    .mediaSections.flatMap((s) => s.items ?? [])
    .flatMap((media) => [media, ...(media.children ?? [])])
    .find((media) => media.uniqueId === uniqueId);

const get = (uniqueId: string) => {
  const found = find(uniqueId);
  if (!found) throw new Error(`No ${uniqueId}`);
  return found;
};

const itemsOf = (sectionId: string) => section(sectionId).items ?? [];

const notifications = () => vi.mocked(createTemporaryNotification).mock.calls;
const lastNotification = () => notifications().at(-1)?.[0];

const deleteItems = (uniqueIds: string[]) =>
  trackMediaListChange('delete', () => {
    useJwStore().deleteMediaItems(uniqueIds, CONG_ID, day());
  });

const hideItems = (uniqueIds: string[]) =>
  trackMediaListChange('hide', () => {
    useJwStore().hideMediaItems(uniqueIds, CONG_ID, day());
  });

const setOrder = (sectionId: string, order: string[]) =>
  trackMediaListChange('move', () => {
    const target = section(sectionId);
    const byId = new Map(target.items?.map((media) => [media.uniqueId, media]));
    target.items = order.flatMap((id) => byId.get(id) ?? []);
  });

beforeEach(() => {
  setActivePinia(createTestingPinia({ createSpy: vi.fn, stubActions: false }));
  clearMediaUndoHistory();
  vi.mocked(createTemporaryNotification).mockClear();
  vi.mocked(saveWatchedMediaLayout).mockClear();
  setUpDay();
  setUndoEnabled(true);
});

afterEach(() => {
  clearMediaUndoHistory();
});

describe('media list undo', () => {
  it('records nothing while undo is turned off, but still makes the change', async () => {
    setUndoEnabled(false);

    hideItems(['a1']);
    await nextTick();

    expect(find('a1')?.hidden).toBe(true);
    expect(getUndoableMediaChangeCount()).toBe(0);
    expect(createTemporaryNotification).not.toHaveBeenCalled();
    expect(undoMediaListChange()).toBe(false);
    expect(find('a1')?.hidden).toBe(true);
  });

  it('records nothing for a change that changed nothing', async () => {
    setOrder('custom-a', ['a1', 'a2', 'group']);
    await nextTick();

    expect(getUndoableMediaChangeCount()).toBe(0);
    expect(createTemporaryNotification).not.toHaveBeenCalled();
  });

  it('offers to undo hiding items, and shows them again', async () => {
    get('a2').hidden = true; // hidden before: stays hidden

    hideItems(['a1', 'a2', 'g2']);
    await nextTick();

    expect(lastNotification()).toMatchObject({
      message: '2 media items hidden',
      type: 'info',
    });
    expect(lastNotification()?.actions?.[0]).toMatchObject({ label: 'Undo' });

    expect(undoMediaListChange()).toBe(true);
    expect(find('a1')?.hidden).toBe(false);
    expect(find('g2')?.hidden).toBe(false);
    expect(find('a2')?.hidden).toBe(true);
  });

  it('puts deleted items back where they were, as they were', async () => {
    const a2 = find('a2');

    deleteItems(['a2', 'b1']);
    await nextTick();
    expect(ids('custom-a')).toEqual(['a1', 'group']);
    expect(lastNotification()?.message).toBe('2 media items deleted');

    expect(undoMediaListChange()).toBe(true);
    expect(ids('custom-a')).toEqual(['a1', 'a2', 'group']);
    expect(ids('custom-b')).toEqual(['b1']);
    expect(find('a2')).toStrictEqual(a2);
  });

  it('undoes deleting one item, and clearing all the added media of the day', async () => {
    trackMediaListChange('delete', () => {
      useJwStore().removeFromAdditionMediaMap('a1', CONG_ID, day());
    });
    await nextTick();
    expect(lastNotification()?.message).toBe('Media item deleted');

    trackMediaListChange('delete', () => {
      useJwStore().clearAdditionalMediaForSelectedDate(CONG_ID, day());
    });
    await nextTick();
    expect(ids('custom-a')).toEqual(['group']);
    expect(ids('custom-b')).toEqual([]);

    expect(undoMediaListChange()).toBe(true);
    expect(ids('custom-a')).toEqual(['a2', 'group']);
    expect(ids('custom-b')).toEqual(['b1']);

    expect(undoMediaListChange()).toBe(true);
    expect(ids('custom-a')).toEqual(['a1', 'a2', 'group']);
  });

  it('puts a new order back, and has the media lists take it from the store', async () => {
    const restored = vi.fn();
    globalThis.addEventListener(MEDIA_LIST_RESTORED_EVENT, restored);

    setOrder('custom-a', ['group', 'a1', 'a2']);
    await nextTick();
    expect(lastNotification()?.message).toBe('Media moved');

    expect(undoMediaListChange()).toBe(true);
    expect(ids('custom-a')).toEqual(['a1', 'a2', 'group']);
    expect(restored).toHaveBeenCalledOnce();

    globalThis.removeEventListener(MEDIA_LIST_RESTORED_EVENT, restored);
  });

  it('records a drag between two sections, which updates each, as one change', async () => {
    const a1 = get('a1');
    // As MediaList's watcher does, for each list, in the same update.
    setOrder('custom-a', ['a2', 'group']);
    trackMediaListChange('move', () => {
      section('custom-b').items = [a1, ...itemsOf('custom-b')];
    });
    await nextTick();

    expect(getUndoableMediaChangeCount()).toBe(1);
    expect(notifications()).toHaveLength(1);

    expect(undoMediaListChange()).toBe(true);
    expect(ids('custom-a')).toEqual(['a1', 'a2', 'group']);
    expect(ids('custom-b')).toEqual(['b1']);
  });

  it('moves items back from the section they were moved to', async () => {
    trackMediaListChange('move', () =>
      moveMediaItemsToSection(day().mediaSections, ['a1', 'a2'], 'custom-b'),
    );
    await nextTick();
    expect(ids('custom-b')).toEqual(['b1', 'a1', 'a2']);

    expect(undoMediaListChange()).toBe(true);
    expect(ids('custom-a')).toEqual(['a1', 'a2', 'group']);
    expect(ids('custom-b')).toEqual(['b1']);
  });

  it("puts a group's children back in their order", async () => {
    const group = get('group');
    trackMediaListChange('move', () => {
      group.children = [...(group.children ?? [])].reverse();
    });
    await nextTick();

    expect(undoMediaListChange()).toBe(true);
    expect(find('group')?.children?.map((child) => child.uniqueId)).toEqual([
      'g1',
      'g2',
      'g3',
    ]);
  });

  it('says so for "Reset order"', async () => {
    trackMediaListChange('reset-order', () => {
      section('custom-a').items?.reverse();
    });
    await nextTick();

    expect(lastNotification()?.message).toBe('Media order reset');
  });

  it('keeps items added since the change, after the ones put back', async () => {
    deleteItems(['a1']);
    await nextTick();
    section('custom-a').items = [item('new'), ...itemsOf('custom-a')];

    expect(undoMediaListChange()).toBe(true);
    expect(ids('custom-a')).toEqual(['a1', 'a2', 'group', 'new']);
  });

  it('saves the layout of the shared folder after undoing a move of its media', async () => {
    section('custom-b').items = [item('b1', { source: 'watched' })];
    setOrder('custom-a', ['a2', 'a1', 'group']);
    await nextTick();

    undoMediaListChange();

    expect(saveWatchedMediaLayout).toHaveBeenCalledWith(day().mediaSections);
  });

  it('goes back through several changes, newest first, keeping the last ones', async () => {
    hideItems(['a1']);
    await nextTick();
    setOrder('custom-a', ['a2', 'a1', 'group']);
    await nextTick();

    expect(getUndoableMediaChangeCount()).toBe(2);
    undoMediaListChange();
    expect(ids('custom-a')).toEqual(['a1', 'a2', 'group']);
    expect(find('a1')?.hidden).toBe(true);
    undoMediaListChange();
    expect(find('a1')?.hidden).toBe(false);
    expect(undoMediaListChange()).toBe(false);

    for (let i = 0; i < MEDIA_UNDO_LIMIT + 5; i++) {
      setOrder(
        'custom-a',
        i % 2 ? ['a1', 'a2', 'group'] : ['a2', 'a1', 'group'],
      );
      await nextTick();
    }
    expect(getUndoableMediaChangeCount()).toBe(MEDIA_UNDO_LIMIT);
  });

  it("undoes from its notification's Undo button, only while it's the last change", async () => {
    hideItems(['a1']);
    await nextTick();
    const firstUndo = lastNotification()?.actions?.[0]?.handler as () => void;
    hideItems(['a2']);
    await nextTick();
    const secondUndo = lastNotification()?.actions?.[0]?.handler as () => void;

    firstUndo();
    expect(find('a1')?.hidden).toBe(true);
    expect(find('a2')?.hidden).toBe(true);

    secondUndo();
    expect(find('a2')?.hidden).toBe(false);
  });

  it('closes the last notification when a new change is recorded', async () => {
    hideItems(['a1']);
    await nextTick();
    const dismissFirst = vi.mocked(createTemporaryNotification).mock.results[0]
      ?.value as ReturnType<typeof vi.fn>;

    hideItems(['a2']);
    await nextTick();

    expect(dismissFirst).toHaveBeenCalled();
  });

  it("gives up, saying so, when items it would put back aren't in the list anymore", async () => {
    setOrder('custom-a', ['a2', 'a1', 'group']);
    await nextTick();
    // A refresh of the meeting media took one away meanwhile.
    section('custom-a').items = itemsOf('custom-a').filter(
      (media) => media.uniqueId !== 'group',
    );

    expect(undoMediaListChange()).toBe(false);
    expect(ids('custom-a')).toEqual(['a2', 'a1']);
    expect(lastNotification()).toMatchObject({
      message:
        "This change can't be undone anymore: the media list has changed since.",
      type: 'warning',
    });
    expect(getUndoableMediaChangeCount()).toBe(0);
  });

  it('forgets the changes when another day is shown', async () => {
    hideItems(['a1']);
    await nextTick();
    const dismiss = vi.mocked(createTemporaryNotification).mock.results[0]
      ?.value as ReturnType<typeof vi.fn>;

    useCurrentStateStore().selectedDate = '2026/11/19';
    await nextTick();

    expect(dismiss).toHaveBeenCalled();
    useCurrentStateStore().selectedDate = DATE;
    expect(getUndoableMediaChangeCount()).toBe(0);
    expect(undoMediaListChange()).toBe(false);
    expect(find('a1')?.hidden).toBe(true);
  });

  it('forgets the changes when another profile is shown', async () => {
    hideItems(['a1']);
    await nextTick();

    useCurrentStateStore().currentCongregation = 'cong-2';
    await nextTick();
    useCurrentStateStore().currentCongregation = CONG_ID;

    expect(getUndoableMediaChangeCount()).toBe(0);
  });

  it('forgets the changes when undo is turned off', async () => {
    hideItems(['a1']);
    await nextTick();

    setUndoEnabled(false);
    await nextTick();
    setUndoEnabled(true);

    expect(getUndoableMediaChangeCount()).toBe(0);
  });

  describe('from the keyboard', () => {
    it('undoes the last change, and says so', async () => {
      hideItems(['a1']);
      await nextTick();

      undoMediaListChangeFromShortcut();

      expect(find('a1')?.hidden).toBe(false);
      expect(lastNotification()).toMatchObject({
        message: 'Change undone',
        type: 'positive',
      });
    });

    it('says when there is nothing left to undo', () => {
      undoMediaListChangeFromShortcut();

      expect(lastNotification()).toMatchObject({
        message: 'Nothing left to undo for this day',
        type: 'info',
      });
    });
  });
});
