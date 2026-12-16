import { brokenJwLanguages, jwLangs } from 'app/test/vitest/mocks/jw';
import { createPersistedPinia } from 'app/test/vitest/mocks/pinia';
import { setActivePinia } from 'pinia';
import { errorCatcher } from 'src/helpers/error-catcher';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { shouldUpdateList, useJwStore } from '../jw';

describe('jw store persistence', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.useFakeTimers();
    setActivePinia(createPersistedPinia());
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
    localStorage.clear();
  });

  it('omits the Bible files cache and defers the write until the debounce settles', () => {
    const store = useJwStore();

    store.jwBibleFiles = { E: { list: [], updated: new Date() } };
    store.jwMepsLanguages = { list: [], updated: new Date() };
    store.lookupPeriod = {
      'cong-1': [
        { date: new Date('2026-08-14'), mediaSections: [], status: null },
      ],
    };
    store.jwIconsUrl = 'https://example.com/jw-icons.woff2';

    store.$persist();
    store.$persist();

    // The persistence write is debounced, so nothing is on disk yet.
    expect(localStorage.getItem('jw-store')).toBeNull();

    vi.advanceTimersByTime(500);

    const persisted = JSON.parse(localStorage.getItem('jw-store') || '{}');
    expect(persisted).not.toHaveProperty('jwBibleFiles');
    expect(persisted).toHaveProperty('lookupPeriod');
    expect(persisted.jwIconsUrl).toBe('https://example.com/jw-icons.woff2');
  });

  it('persists the MEPS language list so it is not rebuilt on every launch', () => {
    const store = useJwStore();
    const updated = new Date();

    store.jwMepsLanguages = {
      list: [
        {
          LanguageId: 0,
          PrimaryFallbackLanguageId: 0,
          PrimaryIetfCode: 'en',
          Symbol: 'E',
        },
      ],
      updated,
    };
    store.$persist();
    vi.advanceTimersByTime(500);

    const persisted = JSON.parse(localStorage.getItem('jw-store') || '{}');
    expect(persisted.jwMepsLanguages).toEqual({
      list: [
        {
          LanguageId: 0,
          PrimaryFallbackLanguageId: 0,
          PrimaryIetfCode: 'en',
          Symbol: 'E',
        },
      ],
      updated: updated.toISOString(),
    });

    // A fresh launch hydrates it back, so the refresh check sees a recent,
    // non-empty list.
    setActivePinia(createPersistedPinia());
    const hydrated = useJwStore();
    expect(hydrated.jwMepsLanguages.list).toHaveLength(1);
    expect(shouldUpdateList(hydrated.jwMepsLanguages, 3)).toBe(false);
  });

  it('hydrates previously persisted state on store creation', () => {
    localStorage.setItem(
      'jw-store',
      JSON.stringify({ jwIconsUrl: 'https://example.com/hydrated.woff2' }),
    );

    const store = useJwStore();

    expect(store.jwIconsUrl).toBe('https://example.com/hydrated.woff2');
  });

  it('drops the broken languages of a saved list, so English is found again', () => {
    localStorage.setItem(
      'jw-store',
      JSON.stringify({
        jwLanguages: {
          list: [...brokenJwLanguages, ...jwLangs.languages],
          updated: new Date(),
        },
      }),
    );

    const { jwLanguages } = useJwStore();

    expect(jwLanguages.list).toEqual(jwLangs.languages);
    expect(jwLanguages.list.find((l) => l.langcode === 'E')?.symbol).toBe('en');
    expect(shouldUpdateList(jwLanguages, 3)).toBe(false);
  });

  it('loads the rest of the saved state when the languages have no list', () => {
    localStorage.setItem(
      'jw-store',
      JSON.stringify({
        jwLanguages: { list: null, updated: new Date() },
        lookupPeriod: { 'cong-1': [{ date: '2026-08-14T00:00:00.000Z' }] },
      }),
    );

    const store = useJwStore();

    expect(store.jwLanguages.list).toEqual([]);
    expect(shouldUpdateList(store.jwLanguages, 3)).toBe(true);
    expect(store.lookupPeriod['cong-1']?.[0]?.date).toBeInstanceOf(Date);
  });

  it('drops only the broken parts of the saved state', () => {
    const song = {
      file: { url: 'https://cdn.test/song_1.mp4' },
      title: 'Song 1',
      track: 1,
    };
    const updated = new Date('2026-08-01T00:00:00.000Z');
    localStorage.setItem(
      'jw-store',
      JSON.stringify({
        jwLanguages: null,
        jwSongs: {
          E: { list: [null, { title: 'No file', track: 2 }, song], updated },
          F: null,
          X: { list: [song], updated: 'yesterday' },
        },
        lookupPeriod: {
          'cong-1': [
            null,
            { mediaSections: [] },
            { date: 'yesterday' },
            { date: '2026-08-14T00:00:00.000Z' },
          ],
          'cong-2': null,
        },
        memorials: { 2026: '2026/04/02', 2027: '22/03/2027' },
      }),
    );

    const store = useJwStore();

    expect(store.jwLanguages.list).toEqual([]);
    expect(shouldUpdateList(store.jwLanguages, 3)).toBe(true);
    expect(store.jwSongs).toEqual({
      E: { list: [song], updated },
      F: { list: [], updated: new Date(0) },
      X: { list: [song], updated: new Date(0) },
    });
    expect(store.lookupPeriod).toEqual({
      'cong-1': [{ date: new Date('2026-08-14T00:00:00.000Z') }],
      'cong-2': [],
    });
    expect(store.memorials).toEqual({ 2026: '2026/04/02' });
  });

  it('downloads the songs again when none of the saved ones can be used', () => {
    localStorage.setItem(
      'jw-store',
      JSON.stringify({
        jwSongs: { E: { list: [{ track: 1 }], updated: new Date() } },
      }),
    );

    expect(useJwStore().jwSongs.E).toEqual({ list: [], updated: new Date(0) });
  });

  it('loads the parts after one that fails, and reports it', () => {
    localStorage.setItem(
      'jw-store',
      JSON.stringify({
        jwSongs: null,
        lookupPeriod: { 'cong-1': [{ date: '2026-08-14T00:00:00.000Z' }] },
      }),
    );

    const store = useJwStore();

    expect(store.lookupPeriod['cong-1']?.[0]?.date).toBeInstanceOf(Date);
    expect(errorCatcher).toHaveBeenCalledWith(expect.any(TypeError), {
      contexts: { fn: { name: 'restoreSavedState', part: 'jwSongs' } },
    });
  });
});
