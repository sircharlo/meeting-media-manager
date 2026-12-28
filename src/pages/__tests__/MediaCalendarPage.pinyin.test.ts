import type { MediaItem } from 'src/types';

import { flushPromises, shallowMount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { createPersistedPinia } from 'app/test/vitest/mocks/pinia';
import { setActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import MediaCalendarPage from '../MediaCalendarPage.vue';

vi.mock('src/helpers/jw-media', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  fetchMedia: vi.fn(async () => undefined),
}));

// Its singleton needs an active Pinia as soon as it's imported.
vi.mock('src/utils/dialog-plugin', () => ({
  closeAllDialogs: vi.fn(),
  getOpenDialogCount: () => 0,
  isAnyDialogOpen: () => false,
  openDialog: vi.fn(),
}));

vi.mock('vue-router', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  useRoute: () => ({ params: {}, path: '/media-calendar' }),
  useRouter: () => ({ push: vi.fn(async () => undefined) }),
}));

installQuasarPlugin();

const PINYIN_SONG = 'file:///C:/songs/sjjm_s-Pi_CHS_001_r720P.mp4';
const USUAL_SONG = 'file:///C:/cache/sjjm_CHS_001_r720P.mp4';

let wrapper: undefined | VueWrapper;

// What the app saved when it was closed: the toggle, and each profile's media.
const startApp = (
  saved: { pinyinActive: boolean },
  { chosen = '', enabled = true } = {},
) => {
  localStorage.setItem('current-state', JSON.stringify(saved));
  const pinia = createPersistedPinia();
  setActivePinia(pinia);

  const chinese = {
    ...defaultSettings,
    enablePinyinSongs: enabled,
    lang: 'CHS' as const,
    pinyinSongFolder: '/songs',
  };
  useCongregationSettingsStore().congregations = {
    chinese,
    chineseUsual: { ...chinese },
    korean: { ...defaultSettings, lang: 'KO' },
  };
  // As in a profile from before there were pinyin songs
  Reflect.deleteProperty(
    useCongregationSettingsStore().congregations['korean'] ?? {},
    'enablePinyinSongs',
  );

  const day = (fileUrl: string) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    const song = {
      fileUrl,
      source: 'dynamic',
      tag: { type: 'song', value: 1 },
      title: 'Song 1',
      type: 'media',
      uniqueId: 'song-1',
    } as MediaItem;
    return {
      date,
      mediaSections: [{ config: { uniqueId: 'lac' }, items: [song] }],
      status: 'complete' as const,
    };
  };
  const jwStore = useJwStore();
  jwStore.lookupPeriod = {
    chinese: [day(PINYIN_SONG)],
    chineseUsual: [day(USUAL_SONG)],
    korean: [day(USUAL_SONG)],
  };
  jwStore.urlVariables = {
    base: 'jw.org',
    mediator: 'https://mediator.example',
    pubMedia: 'https://pubmedia.example',
  };

  // The page is there first, under the profile picker, unless the profile was
  // chosen on another page.
  useCurrentStateStore().currentCongregation = chosen;
  wrapper = shallowMount(MediaCalendarPage, { global: { plugins: [pinia] } });
  return useCurrentStateStore();
};

const chooseProfile = async (congregation: string) => {
  useCurrentStateStore().currentCongregation = congregation;
  await flushPromises();
};

const getSongs = (congregation: string) =>
  useJwStore().lookupPeriod[congregation]?.flatMap((day) =>
    day.mediaSections?.flatMap((s) => s.items?.map((item) => item.fileUrl)),
  );

const getSaved = () =>
  JSON.parse(localStorage.getItem('current-state') ?? '{}').pinyinActive;

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe('MediaCalendarPage - the pinyin toggle', () => {
  it('stays on when the app starts again', async () => {
    const currentState = startApp({ pinyinActive: true });
    await flushPromises();
    expect(currentState.pinyinActive).toBe(true);

    await chooseProfile('chinese');
    expect(currentState.pinyinActive).toBe(true);
    // Nothing changed, so the songs aren't fetched again
    expect(getSongs('chinese')).toEqual([PINYIN_SONG]);
  });

  it("is on again if it was saved as off while the profile's songs have pinyin", async () => {
    const currentState = startApp({ pinyinActive: false });
    await chooseProfile('chinese');

    expect(currentState.pinyinActive).toBe(true);
    expect(getSaved()).toBe(true);
    expect(getSongs('chinese')).toEqual([PINYIN_SONG]);
  });

  it("is off for a profile without pinyin songs, whose media isn't touched", async () => {
    const currentState = startApp({ pinyinActive: true });
    await chooseProfile('korean');

    expect(currentState.pinyinActive).toBe(false);
    expect(getSongs('korean')).toEqual([USUAL_SONG]);
  });

  it('follows the profile when switching between them', async () => {
    const currentState = startApp({ pinyinActive: true });
    await chooseProfile('chinese');
    await chooseProfile('korean');
    expect(currentState.pinyinActive).toBe(false);

    await chooseProfile('chinese');
    expect(currentState.pinyinActive).toBe(true);
    expect(getSongs('chinese')).toEqual([PINYIN_SONG]);
  });

  it('follows the profile when both can use pinyin songs', async () => {
    const currentState = startApp({ pinyinActive: false });
    await chooseProfile('chineseUsual');
    expect(currentState.pinyinActive).toBe(false);

    await chooseProfile('chinese');
    expect(currentState.pinyinActive).toBe(true);

    await chooseProfile('chineseUsual');
    expect(currentState.pinyinActive).toBe(false);
    expect(getSongs('chinese')).toEqual([PINYIN_SONG]);
    expect(getSongs('chineseUsual')).toEqual([USUAL_SONG]);
  });

  it('follows a profile that was chosen on another page', async () => {
    const currentState = startApp(
      { pinyinActive: true },
      { chosen: 'chineseUsual' },
    );
    await flushPromises();

    expect(currentState.pinyinActive).toBe(false);
    expect(getSongs('chineseUsual')).toEqual([USUAL_SONG]);
  });

  it('fetches the songs again when it is clicked', async () => {
    const currentState = startApp({ pinyinActive: true });
    await chooseProfile('chinese');

    currentState.pinyinActive = false;
    await flushPromises();
    expect(getSongs('chinese')).toEqual([]);
  });

  it('goes off, and the songs are fetched again, when the setting is turned off', async () => {
    const currentState = startApp({ pinyinActive: true });
    await chooseProfile('chinese');

    const settings = useCongregationSettingsStore().congregations['chinese'];
    if (!settings) throw new Error('The profile is missing');
    settings.enablePinyinSongs = false;
    await flushPromises();

    expect(currentState.pinyinActive).toBe(false);
    expect(getSongs('chinese')).toEqual([]);
  });

  it('does so at the next start, when the app was closed right after', async () => {
    const currentState = startApp({ pinyinActive: true }, { enabled: false });
    await chooseProfile('chinese');

    expect(currentState.pinyinActive).toBe(false);
    expect(getSongs('chinese')).toEqual([]);
  });
});
