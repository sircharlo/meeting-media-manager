import type { DateInfo, MediaItem, MeetingProgramPart } from 'src/types';

import { mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { type ListedPlace, MOVE_MEDIA_EVENT } from 'src/helpers/media-place';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import MediaPartMenu from '../MediaPartMenu.vue';

installQuasarPlugin();
installPinia({ stubActions: false });

const CONG_ID = 'cong-1';
const PART: MeetingProgramPart = {
  begin: 40,
  end: 45,
  minutes: 15,
  part: 'lac-1',
  title: '7. A Part',
};

const item = (uniqueId: string, sortOrderOriginal: number): MediaItem => ({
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

let wrapper: ReturnType<typeof mount> | undefined;

const open = async (place: ListedPlace = { part: PART }, sectionId = 'lac') => {
  wrapper = mount(MediaPartMenu, {
    attachTo: document.body,
    props: { day: day(), place, sectionId, title: '7. A Part' },
  });
  await wrapper.get('button').trigger('click');
  await nextTick();
  await nextTick();
};

const findMenuItem = (label: string) =>
  [...document.body.querySelectorAll<HTMLElement>('.q-menu .q-item')].find(
    (el) => el.querySelector('.q-item__label')?.textContent?.trim() === label,
  );

const listenOnce = (event: string) => {
  const listener = vi.fn();
  globalThis.addEventListener(
    event,
    (e) => listener((e as CustomEvent).detail),
    {
      once: true,
    },
  );
  return listener;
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
            config: { uniqueId: 'lac' },
            items: [item('a', 41), item('b', 42), item('c', 51)],
          },
        ],
        program: { lang: 'E', meeting: 'mw', parts: [PART] },
        status: 'complete',
      } as DateInfo,
    ],
  };
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = '';
});

describe('MediaPartMenu', () => {
  it('asks what to add to the part', async () => {
    const opened = listenOnce('openImportMenu');
    await open();
    findMenuItem('Add media to this part')?.click();

    expect(opened).toHaveBeenCalledWith({
      place: { part: PART },
      section: 'lac',
      title: '7. A Part',
    });
  });

  it("asks where to move all the part's media", async () => {
    const asked = listenOnce(MOVE_MEDIA_EVENT);
    await open();
    expect(findMenuItem("Move this part's media…")?.textContent).toContain(
      '2 items',
    );
    findMenuItem("Move this part's media…")?.click();

    expect(asked).toHaveBeenCalledWith(['a', 'b']);
  });

  it("hides the part's media, then shows it again", async () => {
    const hidden = () =>
      day()
        .mediaSections[0]?.items?.filter((media) => media.hidden)
        .map(({ uniqueId }) => uniqueId);
    await open();
    findMenuItem("Hide this part's media")?.click();
    expect(hidden()).toEqual(['a', 'b']);

    wrapper?.unmount();
    document.body.innerHTML = '';
    await open();
    expect(
      findMenuItem("Hide this part's media")?.getAttribute('aria-disabled'),
    ).toBe('true');
    findMenuItem('Show its hidden media (2)')?.click();
    expect(hidden()).toEqual([]);
  });

  it('names no part for a paragraph', async () => {
    await open({ paragraphs: '6' }, 'wt');

    expect(findMenuItem('Add media here')).toBeDefined();
    expect(findMenuItem('Move this media…')).toBeDefined();
    expect(findMenuItem('Add media to this part')).toBeUndefined();
  });
});
