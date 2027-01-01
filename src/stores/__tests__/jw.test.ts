import type * as VanillaModule from 'src/shared/vanilla';
import type { DateInfo, MediaItem } from 'src/types';
import type * as ApiModule from 'src/utils/api';

import { jwLangs } from 'app/test/vitest/mocks/jw';
import { createMediaVersions } from 'app/test/vitest/mocks/media-versions';
import { createPinia, setActivePinia } from 'pinia';
import { errorCatcher } from 'src/helpers/error-catcher';
import { log } from 'src/shared/vanilla';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  addUniqueByIdAt,
  deduplicateById,
  replaceMissingMediaByPubMediaId,
  shouldUpdateList,
  useJwStore,
} from '../jw';

vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: vi.fn(),
}));

vi.mock('src/shared/vanilla', async (importOriginal) => ({
  ...(await importOriginal<typeof VanillaModule>()),
  log: vi.fn(),
}));

vi.mock('src/utils/api', async (importOriginal) => {
  const actual = await importOriginal<typeof ApiModule>();
  return {
    fetchJwLanguages: vi.fn(),
    fetchMemorials: vi.fn(),
    fetchPubMediaLinks: vi.fn(),
    fetchRaw: vi.fn(),
    fetchYeartext: vi.fn(),
    // Real implementation: without a mocked globalThis.electronApi, its
    // isDownloadErrorExpected() branch resolves to undefined/false, so this
    // still boils down to the same isFetchNetworkError-driven classification
    // these tests exercise, no extra setup needed.
    shouldReportCaughtError: actual.shouldReportCaughtError,
  };
});

vi.mock('src/utils/date', () => ({
  dateFromString: vi.fn((value) => new Date(value)),
  datesAreSame: vi.fn(),
  // current-state.ts's own default state calls this - needed as soon as
  // any test instantiates useCurrentStateStore() (see the FE-2 follow-up
  // "currently-playing" removal-skip test below), not just tests that
  // exercise it directly.
  formatDate: vi.fn(() => '2026/01/01'),
  getDateDiff: vi.fn(),
  isInPast: vi.fn(),
}));

vi.mock('src/utils/jw', () => ({
  findBestResolution: vi.fn(),
  isMediaLink: vi.fn(),
  keepValidJwLanguages: vi.fn((languages) => languages),
}));

const WOL_PAGE = 'https://wol.jw.org/en/wol/h/r1/lp-e';
const WWW_PAGE = 'https://www.jw.org/en/';

// Routes fetchRaw by URL; anything unrouted is a 404.
const mockSite = async (routes: Record<string, () => Response>) => {
  const api = await import('src/utils/api');
  vi.mocked(api.fetchRaw).mockImplementation(async (url) =>
    (routes[url] ?? (() => new Response(null, { status: 404 })))(),
  );
  return api;
};

// What WOL serves non-browser clients from behind a bot challenge.
const challengePage = () => new Response(null, { status: 202 });

describe('JW Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.clearAllMocks();
  });

  describe('shouldUpdateList', () => {
    it('should return true for undefined cache list', () => {
      expect(shouldUpdateList(undefined, 6)).toBe(true);
    });

    it('should return true for empty list', () => {
      const emptyList = { list: [], updated: new Date() };
      expect(shouldUpdateList(emptyList, 6)).toBe(true);
    });

    it('should return true when cache is older than specified months', async () => {
      const dateUtils = await import('src/utils/date');
      vi.mocked(dateUtils.getDateDiff).mockReturnValue(7);

      const oldDate = new Date();
      oldDate.setMonth(oldDate.getMonth() - 7);
      const oldList = { list: ['item'], updated: oldDate };
      expect(shouldUpdateList(oldList, 6)).toBe(true);
    });

    it('should return false when cache is within specified months', async () => {
      const dateUtils = await import('src/utils/date');
      vi.mocked(dateUtils.getDateDiff).mockReturnValue(2);

      const recentDate = new Date();
      recentDate.setMonth(recentDate.getMonth() - 2);
      const recentList = { list: ['item'], updated: recentDate };
      expect(shouldUpdateList(recentList, 6)).toBe(false);
    });
  });

  describe('addUniqueByIdAt', () => {
    it('should add unique items to target array at the given index', () => {
      const target = [{ name: 'Item 1', uniqueId: '1' }];
      const source = [
        { name: 'Item 2', uniqueId: '2' },
        { name: 'Item 3', uniqueId: '3' },
      ];

      addUniqueByIdAt(target, source, 0);

      expect(target).toHaveLength(3);
      expect(target.map((item) => item.uniqueId)).toEqual(['2', '3', '1']);
    });

    it('should not add duplicate items', () => {
      const target = [{ name: 'Item 1', uniqueId: '1' }];
      const source = [
        { name: 'Item 1 Duplicate', uniqueId: '1' },
        { name: 'Item 2', uniqueId: '2' },
      ];

      addUniqueByIdAt(target, source, 0);

      expect(target).toHaveLength(2);
      expect(target.map((item) => item.uniqueId)).toEqual(['2', '1']);
    });

    it('should append unique items to the end of the array', () => {
      const target = [{ name: 'Item 1', uniqueId: '1' }];
      const source = [
        { name: 'Item 2', uniqueId: '2' },
        { name: 'Item 3', uniqueId: '3' },
      ];

      addUniqueByIdAt(target, source, target.length);

      expect(target.map((item) => item.uniqueId)).toEqual(['1', '2', '3']);
    });
  });

  describe('deduplicateById', () => {
    it('should remove duplicate items from array', () => {
      const array = [
        { name: 'Item 1', uniqueId: '1' },
        { name: 'Item 2', uniqueId: '2' },
        { name: 'Item 1 Duplicate', uniqueId: '1' },
        { name: 'Item 3', uniqueId: '3' },
      ];

      deduplicateById(array);

      expect(array).toHaveLength(3);
      expect(array.map((item) => item.uniqueId)).toEqual(['1', '2', '3']);
    });

    it('should keep first occurrence of duplicate items', () => {
      const array = [
        { name: 'First Item 1', uniqueId: '1' },
        { name: 'Item 2', uniqueId: '2' },
        { name: 'Second Item 1', uniqueId: '1' },
      ];

      deduplicateById(array);

      expect(array).toHaveLength(2);
      expect(array[0]?.name).toBe('First Item 1');
    });
  });

  describe('replaceMissingMediaByPubMediaId (FE-2)', () => {
    const buildDay = (existingItem: Partial<MediaItem>): DateInfo =>
      ({
        date: new Date(),
        mediaSections: [
          {
            config: { uniqueId: 'tgw' },
            items: [
              {
                source: 'dynamic',
                title: 'Original title',
                type: 'media',
                uniqueId: 'existing-1',
                ...existingItem,
              },
            ],
          },
        ],
        status: 'complete',
      }) as DateInfo;

    it('drops the pictures a day stored twice, keeping the first of each', () => {
      const picture = (name: string, extra: Partial<MediaItem> = {}) =>
        ({
          fileUrl: `file:///pubs/lmd_E/${name}`,
          source: 'dynamic',
          type: 'media',
          uniqueId: `20270108-file:///pubs/lmd_E/${name}`,
          ...extra,
        }) as MediaItem;
      const group = (children: MediaItem[]) =>
        ({
          children,
          extractCaption: 'lmd appendix A',
          source: 'dynamic',
          title: 'lmd appendix A',
          type: 'media',
          uniqueId: 'group-lmd appendix A',
        }) as MediaItem;
      // Stored before the fix: the appendix cited by two parts, its pictures
      // listed twice; then another reference repeating cnt_2.jpg on its own.
      const day = {
        date: new Date(),
        mediaSections: [
          {
            config: { uniqueId: 'ayfm' },
            items: [
              group([
                picture('cnt_1.jpg', { hidden: true }),
                picture('cnt_2.jpg'),
                picture('cnt_1.jpg'),
                picture('cnt_2.jpg'),
              ]),
            ],
          },
          {
            config: { uniqueId: 'lac' },
            items: [
              {
                ...group([picture('cnt_2.jpg')]),
                extractCaption: 'lmd appendix A ¶3',
                uniqueId: 'group-lmd appendix A ¶3',
              },
              picture('cnt_2.jpg', { source: 'additional' }),
            ],
          },
        ],
        status: 'complete',
      } as DateInfo;

      // The refresh brings the group without its repeats.
      replaceMissingMediaByPubMediaId(day, {
        ayfm: [group([picture('cnt_1.jpg'), picture('cnt_2.jpg')])],
      });

      const [ayfm, lac] = day.mediaSections;
      expect(ayfm?.items?.[0]?.children).toEqual([
        picture('cnt_1.jpg', { hidden: true }),
        picture('cnt_2.jpg'),
      ]);
      // The group left with nothing new is gone; an item added by hand stays.
      expect(lac?.items).toEqual([
        picture('cnt_2.jpg', { source: 'additional' }),
      ]);
    });

    it('replaces a placeholder item unconditionally', () => {
      const day = buildDay({
        fileUrl: 'pub-media-1',
        pubMediaId: 'pub-media-1',
      });
      const incoming = {
        duration: 120,
        fileUrl: 'file:///cache/new.mp4',
        hidden: false,
        pubMediaId: 'pub-media-1',
        sortOrderOriginal: 5,
        source: 'dynamic',
        title: 'Fetched title',
        type: 'media',
        uniqueId: 'existing-1',
      } as MediaItem;

      replaceMissingMediaByPubMediaId(day, { tgw: [incoming] });

      expect(day.mediaSections[0]?.items?.[0]).toEqual(incoming);
    });

    it('replaces a video that now comes in its other version, or has one, keeping its note', () => {
      const versions = createMediaVersions({ using: 'standard' });
      const stored: Partial<MediaItem> = {
        duration: 105,
        fileUrl: 'file:///cache/whkh_F.mp4',
        note: 'After the interview',
        pubMediaId: 'pub-media-1',
      };
      const incoming = {
        duration: 105,
        fileUrl: 'file:///cache/whkh_FCA.mp4',
        pubMediaId: 'pub-media-1',
        source: 'dynamic',
        title: 'Original title',
        type: 'media',
        uniqueId: 'existing-1',
        versions: { ...versions, using: 'local' },
      } as MediaItem;

      for (const before of [undefined, versions]) {
        const day = buildDay({ ...stored, versions: before });
        replaceMissingMediaByPubMediaId(day, { tgw: [incoming] });
        expect(day.mediaSections[0]?.items?.[0]).toMatchObject({
          fileUrl: 'file:///cache/whkh_FCA.mp4',
          note: 'After the interview',
        });
      }
    });

    it('keeps a stored video with versions when an incoming refresh item has none', () => {
      const versions = createMediaVersions({ using: 'local' });
      const day = buildDay({
        duration: 105,
        fileUrl: 'file:///cache/whkh_FCA.mp4',
        pubMediaId: 'pub-media-1',
        title: 'Original title',
        versions,
      });
      const incoming = {
        duration: 105,
        fileUrl: 'file:///cache/whkh_F.mp4',
        pubMediaId: 'pub-media-1',
        source: 'dynamic',
        title: 'Original title',
        type: 'media',
        uniqueId: 'existing-1',
      } as MediaItem;

      replaceMissingMediaByPubMediaId(day, { tgw: [incoming] });

      expect(day.mediaSections[0]?.items?.[0]).toMatchObject({
        fileUrl: 'file:///cache/whkh_FCA.mp4',
        versions,
      });
    });

    it('does not replace an already-resolved item when duration and title are unchanged', () => {
      const day = buildDay({
        duration: 120,
        fileUrl: 'file:///cache/existing.mp4',
        hidden: true,
        pubMediaId: 'pub-media-1',
        sortOrderOriginal: 3,
      });
      const incoming = {
        duration: 120,
        fileUrl: 'file:///cache/different-path-same-content.mp4',
        pubMediaId: 'pub-media-1',
        source: 'dynamic',
        title: 'Original title',
        type: 'media',
        uniqueId: 'existing-1',
      } as MediaItem;

      replaceMissingMediaByPubMediaId(day, { tgw: [incoming] });

      const stored = day.mediaSections[0]?.items?.[0];
      expect(stored?.fileUrl).toBe('file:///cache/existing.mp4');
      expect(stored?.hidden).toBe(true);
      expect(stored?.sortOrderOriginal).toBe(3);
    });

    it('replaces an already-resolved item when JW.org content (duration) has genuinely changed, preserving hidden', () => {
      const day = buildDay({
        duration: 120,
        fileUrl: 'file:///cache/existing.mp4',
        hidden: true,
        pubMediaId: 'pub-media-1',
        sortOrderOriginal: 3,
      });
      const incoming = {
        duration: 180,
        fileUrl: 'file:///cache/corrected.mp4',
        pubMediaId: 'pub-media-1',
        sortOrderOriginal: 4,
        source: 'dynamic',
        title: 'Original title',
        type: 'media',
        uniqueId: 'existing-1',
      } as MediaItem;

      replaceMissingMediaByPubMediaId(day, { tgw: [incoming] });

      const stored = day.mediaSections[0]?.items?.[0];
      expect(stored?.duration).toBe(180);
      expect(stored?.fileUrl).toBe('file:///cache/corrected.mp4');
      // User customizations survive the content swap.
      expect(stored?.hidden).toBe(true);
      expect(stored?.sortOrderOriginal).toBe(4);
    });

    it("corrects an item's paragraph saved by an earlier version, and nothing else", () => {
      const day = buildDay({
        duration: 0,
        fileUrl: 'file:///cache/existing.jpg',
        hidden: true,
        pubMediaId: 'pub-media-1',
        sortOrderOriginal: 4,
      });
      const [saved] = day.mediaSections[0]?.items ?? [];
      const fetched = { ...saved, hidden: false, sortOrderOriginal: 5 };

      replaceMissingMediaByPubMediaId(day, { tgw: [fetched as MediaItem] });

      expect(day.mediaSections[0]?.items).toEqual([
        { ...saved, hidden: true, sortOrderOriginal: 5 },
      ]);
    });

    it('replaces an already-resolved item when the title (e.g. a caption correction) has changed', () => {
      const day = buildDay({
        duration: 120,
        fileUrl: 'file:///cache/existing.mp4',
        pubMediaId: 'pub-media-1',
      });
      const incoming = {
        duration: 120,
        fileUrl: 'file:///cache/existing.mp4',
        pubMediaId: 'pub-media-1',
        source: 'dynamic',
        title: 'Corrected caption',
        type: 'media',
        uniqueId: 'existing-1',
      } as MediaItem;

      replaceMissingMediaByPubMediaId(day, { tgw: [incoming] });

      expect(day.mediaSections[0]?.items?.[0]?.title).toBe('Corrected caption');
    });

    // FE-2 follow-up (full-audit backlog): the original fix only ever
    // added/updated - a dynamic item whose pubMediaId genuinely disappeared
    // from JW.org's data lingered on the schedule forever.
    it('removes a dynamic item whose pubMediaId is no longer present, replaced by a different one in the same section', () => {
      const day = buildDay({
        fileUrl: 'file:///cache/stale.mp4',
        pubMediaId: 'pub-media-stale',
      });
      const incoming = {
        duration: 60,
        fileUrl: 'pub-media-new',
        pubMediaId: 'pub-media-new',
        source: 'dynamic',
        title: 'A different item entirely',
        type: 'media',
        uniqueId: 'existing-2',
      } as MediaItem;

      replaceMissingMediaByPubMediaId(day, { tgw: [incoming] });

      const items = day.mediaSections[0]?.items ?? [];
      expect(items.map((i) => i.pubMediaId)).toEqual(['pub-media-new']);
    });

    it('removes every dynamic item in a section when the fetch returns none for it at all', () => {
      const day = buildDay({
        fileUrl: 'file:///cache/stale.mp4',
        pubMediaId: 'pub-media-stale',
      });

      replaceMissingMediaByPubMediaId(day, { tgw: [] });

      expect(day.mediaSections[0]?.items).toEqual([]);
    });

    it('does not remove a non-dynamic item even if its pubMediaId is absent from the fetch', () => {
      const day = buildDay({
        fileUrl: 'file:///cache/permanent.mp4',
        pubMediaId: 'pub-media-permanent',
        source: 'watched',
      });

      replaceMissingMediaByPubMediaId(day, { tgw: [] });

      expect(day.mediaSections[0]?.items?.[0]?.pubMediaId).toBe(
        'pub-media-permanent',
      );
    });

    it('does not remove the currently-playing item even if its pubMediaId is absent from the fetch', async () => {
      const { useCurrentStateStore } = await import('stores/current-state');
      useCurrentStateStore().mediaPlaying.url = 'file:///cache/stale.mp4';

      const day = buildDay({
        fileUrl: 'file:///cache/stale.mp4',
        pubMediaId: 'pub-media-stale',
      });

      replaceMissingMediaByPubMediaId(day, { tgw: [] });

      expect(day.mediaSections[0]?.items?.[0]?.pubMediaId).toBe(
        'pub-media-stale',
      );
    });

    describe('placing each fetched item', () => {
      const buildSections = (
        ...sections: [string, Partial<MediaItem>[]][]
      ): DateInfo =>
        ({
          date: new Date(),
          mediaSections: sections.map(([uniqueId, items]) => ({
            config: { uniqueId },
            items: items.map((item) => ({
              source: 'dynamic',
              type: 'media',
              ...item,
            })),
          })),
          status: 'complete',
        }) as DateInfo;

      const dynamic = (item: Partial<MediaItem>) =>
        ({ source: 'dynamic', type: 'media', ...item }) as MediaItem;

      const ids = (day: DateInfo, index: number) =>
        day.mediaSections[index]?.items?.map((item) => item.uniqueId);

      it('adds an item without a pubMediaId that is not there yet', () => {
        const day = buildSections(['tgw', [{ uniqueId: 'a' }]]);

        replaceMissingMediaByPubMediaId(day, {
          tgw: [dynamic({ uniqueId: 'b' })],
        });

        expect(ids(day, 0)).toEqual(['a', 'b']);
      });

      it('learns where else the media already there is cited, and keeps its repeats', () => {
        const child = { title: 'c', type: 'media', uniqueId: 'c' } as MediaItem;
        const repeat = { repeatOf: 'group', uniqueId: 'group@ayfm-2' };
        const day = buildSections([
          'ayfm',
          [
            { children: [{ ...child, hidden: true }], uniqueId: 'group' },
            repeat,
          ],
        ]);
        const citedAt = [{ caption: 'Lesson', paragraph: 23 }];

        replaceMissingMediaByPubMediaId(day, {
          ayfm: [
            dynamic({
              children: [{ ...child, citedAt, originalSection: 'ayfm' }],
              uniqueId: 'group',
            }),
          ],
        });

        expect(ids(day, 0)).toEqual(['group', 'group@ayfm-2']);
        expect(day.mediaSections[0]?.items?.[0]?.children).toEqual([
          { ...child, citedAt, hidden: true },
        ]);
      });

      it('keeps one copy of an item without a pubMediaId that is already there', () => {
        const day = buildSections([
          'tgw',
          [
            { title: 'first', uniqueId: 'a' },
            { uniqueId: 'b' },
            { title: 'second', uniqueId: 'a' },
          ],
        ]);

        replaceMissingMediaByPubMediaId(day, {
          tgw: [dynamic({ title: 'fetched', uniqueId: 'a' })],
        });

        expect(day.mediaSections[0]?.items).toEqual([
          expect.objectContaining({ title: 'first', uniqueId: 'a' }),
          expect.objectContaining({ uniqueId: 'b' }),
        ]);
      });

      it('leaves a single matching item without a pubMediaId as it is', () => {
        const day = buildSections(['tgw', [{ title: 'kept', uniqueId: 'a' }]]);

        replaceMissingMediaByPubMediaId(day, {
          tgw: [dynamic({ title: 'fetched', uniqueId: 'a' })],
        });

        expect(day.mediaSections[0]?.items).toEqual([
          expect.objectContaining({ title: 'kept', uniqueId: 'a' }),
        ]);
      });

      it('ignores fetched items that are not dynamic', () => {
        const day = buildSections(['tgw', []]);

        replaceMissingMediaByPubMediaId(day, {
          tgw: [
            { source: 'additional', type: 'media', uniqueId: 'a' } as MediaItem,
          ],
        });

        expect(ids(day, 0)).toEqual([]);
      });

      it("files an item under its own section, or its first child's", () => {
        const day = buildSections(['tgw', []], ['lac', []]);

        replaceMissingMediaByPubMediaId(day, {
          tgw: [
            dynamic({ originalSection: 'lac', uniqueId: 'own' }),
            dynamic({
              children: [dynamic({ originalSection: 'lac', uniqueId: 'c' })],
              originalSection: 'tgw',
              uniqueId: 'parent',
            }),
            dynamic({
              children: [dynamic({ uniqueId: 'c2' })],
              originalSection: 'lac',
              uniqueId: 'parent-default',
            }),
            dynamic({ uniqueId: 'default' }),
          ],
        });

        expect(ids(day, 0)).toEqual(['parent-default', 'default']);
        expect(ids(day, 1)).toEqual(['own', 'parent']);
      });

      it('skips an item whose section is not on the day', () => {
        const day = buildSections(['tgw', []]);

        replaceMissingMediaByPubMediaId(day, {
          tgw: [dynamic({ originalSection: 'ayfm', uniqueId: 'a' })],
        });

        expect(ids(day, 0)).toEqual([]);
        expect(log).toHaveBeenCalledWith(
          'Target section ayfm not found in mediaSections',
          'jw',
          'warn',
        );
      });

      it('adds an item with a new pubMediaId', () => {
        const day = buildSections([
          'tgw',
          [{ fileUrl: 'file:///a.mp4', pubMediaId: 'pm-a', uniqueId: 'a' }],
        ]);

        replaceMissingMediaByPubMediaId(day, {
          tgw: [
            dynamic({
              fileUrl: 'file:///a.mp4',
              pubMediaId: 'pm-a',
              uniqueId: 'a',
            }),
            dynamic({ pubMediaId: 'pm-b', uniqueId: 'b' }),
          ],
        });

        expect(ids(day, 0)).toEqual(['a', 'b']);
      });

      it('does not replace a placeholder that already has children unless its content changed', () => {
        const child = dynamic({ uniqueId: 'child' });
        const day = buildSections([
          'tgw',
          [
            {
              children: [child],
              fileUrl: 'pm-a',
              pubMediaId: 'pm-a',
              title: 'Same',
              uniqueId: 'a',
            },
          ],
        ]);

        replaceMissingMediaByPubMediaId(day, {
          tgw: [
            dynamic({
              fileUrl: 'file:///a.mp4',
              pubMediaId: 'pm-a',
              title: 'Same',
              uniqueId: 'a-new',
            }),
          ],
        });

        expect(ids(day, 0)).toEqual(['a']);
      });

      it('puts new media in its place in the order of the program', () => {
        const day = buildSections([
          'tgw',
          [
            { sortOrderOriginal: 1, uniqueId: 'a' },
            { sortOrderOriginal: 3, uniqueId: 'c' },
          ],
        ]);

        replaceMissingMediaByPubMediaId(day, {
          tgw: [dynamic({ sortOrderOriginal: 2, uniqueId: 'b' })],
        });

        expect(ids(day, 0)).toEqual(['a', 'b', 'c']);
      });

      it("follows the program when it changed, around the user's own media", () => {
        const day = buildSections([
          'tgw',
          [
            { sortOrderOriginal: 1, uniqueId: 'a' },
            {
              sortOrderOriginal: 'tgw-0',
              source: 'additional',
              uniqueId: 'own',
            },
            { sortOrderOriginal: 2, uniqueId: 'b' },
          ],
        ]);

        replaceMissingMediaByPubMediaId(day, {
          tgw: [
            dynamic({ sortOrderOriginal: 5, uniqueId: 'a' }),
            dynamic({ sortOrderOriginal: 4, uniqueId: 'b' }),
          ],
        });

        expect(ids(day, 0)).toEqual(['b', 'own', 'a']);
      });

      it('keeps the order the user gave the media, adding only what is new', () => {
        const day = buildSections([
          'tgw',
          [
            { sortOrderOriginal: 3, uniqueId: 'c' },
            {
              sortOrderOriginal: 'tgw-0',
              source: 'additional',
              uniqueId: 'own',
            },
            { sortOrderOriginal: 1, uniqueId: 'a' },
          ],
        ]);
        const fetched = ['a', 'b', 'c'].map((uniqueId, index) =>
          dynamic({ sortOrderOriginal: index + 1, uniqueId }),
        );

        replaceMissingMediaByPubMediaId(day, { tgw: fetched });
        expect(ids(day, 0)).toEqual(['c', 'own', 'a', 'b']);

        replaceMissingMediaByPubMediaId(day, { tgw: fetched });
        expect(ids(day, 0)).toEqual(['c', 'own', 'a', 'b']);
      });

      it('keeps the place of a placeholder replaced by its downloaded item', () => {
        const day = buildSections([
          'tgw',
          [
            {
              fileUrl: 'pm-b',
              pubMediaId: 'pm-b',
              sortOrderOriginal: 2,
              uniqueId: 'b',
            },
            {
              fileUrl: 'pm-a',
              pubMediaId: 'pm-a',
              sortOrderOriginal: 1,
              uniqueId: 'a',
            },
          ],
        ]);

        replaceMissingMediaByPubMediaId(day, {
          tgw: ['a', 'b'].map((id, index) =>
            dynamic({
              fileUrl: `file:///${id}.mp4`,
              pubMediaId: `pm-${id}`,
              sortOrderOriginal: index + 1,
              uniqueId: id,
            }),
          ),
        });

        expect(
          day.mediaSections[0]?.items?.map((item) => item.fileUrl),
        ).toEqual(['file:///b.mp4', 'file:///a.mp4']);
      });

      it('leaves an item in the section the user moved it to', () => {
        const day = buildSections(
          ['tgw', []],
          ['lac', [{ originalSection: 'tgw', uniqueId: 'a' }]],
        );

        replaceMissingMediaByPubMediaId(day, {
          tgw: [dynamic({ originalSection: 'tgw', uniqueId: 'a' })],
        });

        expect(ids(day, 0)).toEqual([]);
        expect(ids(day, 1)).toEqual(['a']);
      });
    });

    // The operator's note (MediaItem.note) is theirs, not the website's: it
    // stays whatever the refetch does with the item.
    describe("keeping the operator's notes", () => {
      const fetched = (overrides: Partial<MediaItem> = {}) =>
        ({
          duration: 120,
          fileUrl: 'file:///cache/new.mp4',
          pubMediaId: 'pub-media-1',
          source: 'dynamic',
          title: 'Fetched title',
          type: 'media',
          uniqueId: 'existing-1',
          ...overrides,
        }) as MediaItem;

      it('keeps the note of a placeholder replaced by its downloaded item', () => {
        const day = buildDay({
          fileUrl: 'pub-media-1',
          note: 'When he says “harvest”',
          pubMediaId: 'pub-media-1',
        });

        replaceMissingMediaByPubMediaId(day, { tgw: [fetched()] });

        expect(day.mediaSections[0]?.items?.[0]).toMatchObject({
          fileUrl: 'file:///cache/new.mp4',
          note: 'When he says “harvest”',
          title: 'Fetched title',
        });
      });

      it('keeps the note of an item whose title differs, e.g. renamed', () => {
        const day = buildDay({
          duration: 120,
          fileUrl: 'file:///cache/existing.mp4',
          note: 'Second picture',
          pubMediaId: 'pub-media-1',
          title: 'Renamed by the operator',
        });

        replaceMissingMediaByPubMediaId(day, { tgw: [fetched()] });

        const stored = day.mediaSections[0]?.items?.[0];
        expect(stored?.title).toBe('Fetched title');
        expect(stored?.note).toBe('Second picture');
      });

      it('gives items fetched again after a refresh the notes kept for them', () => {
        const day: DateInfo = {
          date: new Date(),
          keptMediaNotes: [
            { mediaId: 'pub-media-1', note: 'Cue 1' },
            { mediaId: 'pub-media-2', note: 'Cue 2' },
          ],
          mediaSections: [{ config: { uniqueId: 'tgw' }, items: [] }],
          status: null,
        };

        replaceMissingMediaByPubMediaId(day, {
          tgw: [
            fetched({ originalSection: 'tgw' }),
            // A group has no pubMediaId: its children's notes come back too.
            {
              children: [
                fetched({
                  originalSection: 'tgw',
                  pubMediaId: 'pub-media-2',
                  uniqueId: 'child-2',
                }),
              ],
              source: 'dynamic',
              title: 'Group',
              type: 'media',
              uniqueId: 'group-1',
            },
          ],
        });

        const [item, group] = day.mediaSections[0]?.items ?? [];
        expect(item?.note).toBe('Cue 1');
        expect(group?.children?.[0]?.note).toBe('Cue 2');
        expect(day).not.toHaveProperty('keptMediaNotes');
      });
    });
  });

  describe('updateMemorials', () => {
    it('does not fetch memorial dates while offline', async () => {
      const store = useJwStore();
      const api = await import('src/utils/api');

      await store.updateMemorials(false);

      expect(api.fetchMemorials).not.toHaveBeenCalled();
    });

    it('does not fetch memorial dates when the current year date is still future', async () => {
      const store = useJwStore();
      const currentYear = new Date().getFullYear();
      const api = await import('src/utils/api');
      const dateUtils = await import('src/utils/date');
      store.memorials[currentYear] = '2099/04/12';
      vi.mocked(dateUtils.isInPast).mockReturnValue(false);

      await store.updateMemorials(true);

      expect(api.fetchMemorials).not.toHaveBeenCalled();
    });

    it('refreshes memorial dates when the saved memorial date is in the past', async () => {
      const store = useJwStore();
      const currentYear = new Date().getFullYear();
      const api = await import('src/utils/api');
      const dateUtils = await import('src/utils/date');
      store.memorials[currentYear] = '2020/04/07';
      vi.mocked(dateUtils.isInPast).mockReturnValue(true);
      vi.mocked(api.fetchMemorials).mockResolvedValue({
        [currentYear]: '2099/04/12',
      });

      await store.updateMemorials(true);

      expect(api.fetchMemorials).toHaveBeenCalledTimes(1);
      expect(store.memorials[currentYear]).toBe('2099/04/12');
    });

    it('leaves existing memorial dates unchanged when the API is unavailable', async () => {
      const store = useJwStore();
      const currentYear = new Date().getFullYear();
      const api = await import('src/utils/api');
      store.memorials[currentYear] = '2020/04/07';
      vi.mocked(api.fetchMemorials).mockResolvedValue(null);

      await store.updateMemorials(true);

      expect(store.memorials[currentYear]).toBe('2020/04/07');
    });
  });

  describe('updateJwLanguages', () => {
    it('skips language refreshes while offline', async () => {
      const store = useJwStore();
      const api = await import('src/utils/api');

      await store.updateJwLanguages(false);

      expect(api.fetchJwLanguages).not.toHaveBeenCalled();
    });

    it('stores freshly fetched languages when the cache is stale', async () => {
      const store = useJwStore();
      const api = await import('src/utils/api');
      const dateUtils = await import('src/utils/date');
      vi.mocked(dateUtils.getDateDiff).mockReturnValue(6);
      vi.mocked(api.fetchJwLanguages).mockResolvedValue([
        {
          altSpellings: [],
          direction: 'ltr',
          hasWebContent: true,
          isCounted: true,
          isSignLanguage: false,
          langcode: 'E',
          name: 'English',
          script: 'Latn',
          symbol: 'en',
          vernacularName: 'English',
        },
      ]);

      await store.updateJwLanguages(true);

      expect(api.fetchJwLanguages).toHaveBeenCalledWith('jw.org');
      expect(store.jwLanguages.list).toHaveLength(1);
    });

    it('keeps the saved languages when the download has no valid ones', async () => {
      const store = useJwStore();
      const api = await import('src/utils/api');
      const dateUtils = await import('src/utils/date');
      const saved = { list: [...jwLangs.languages], updated: new Date(0) };
      store.jwLanguages = saved;
      vi.mocked(dateUtils.getDateDiff).mockReturnValue(6);
      vi.mocked(api.fetchJwLanguages).mockResolvedValue([]);

      await store.updateJwLanguages(true);

      expect(api.fetchJwLanguages).toHaveBeenCalled();
      expect(store.jwLanguages).toEqual(saved);
    });
  });

  describe('updateJwIconsUrl', () => {
    it('leaves the url empty when offline css does not expose jw-icons', async () => {
      // No hardcoded fallback: The website rotates this asset's hash
      // periodically, so a baked-in URL would just go stale and 404.
      const store = useJwStore();
      await mockSite({
        'https://wol.jw.org/styles/site.css': () =>
          new Response(
            '@font-face { font-family: "other-font"; src: url("https://cdn.example.com/other.woff2") format("woff2"); }',
          ),
        [WOL_PAGE]: () =>
          new Response(
            '<html><head><link href="/styles/site.css"></head></html>',
          ),
      });

      await store.updateJwIconsUrl();

      expect(store.jwIconsUrl).toBe('');
      expect(store.fontUrls['jw-icons-all']).toBe('');
      expect(errorCatcher).not.toHaveBeenCalled();
    });

    it('stores the discovered jw-icons font url when css is available', async () => {
      const store = useJwStore();
      const api = await mockSite({
        'https://wol.jw.org/styles/site.css': () =>
          new Response(
            '@font-face { font-family: "jw-icons"; src: url("/assets/fonts/jw-icons.woff2") format("woff2"); }',
          ),
        [WOL_PAGE]: () =>
          new Response(
            '<html><head><link href="/styles/site.css"></head></html>',
          ),
      });

      await store.updateJwIconsUrl();

      expect(store.jwIconsUrl).toBe(
        'https://wol.jw.org/assets/fonts/jw-icons.woff2',
      );
      expect(store.fontUrls['jw-icons-all']).toBe(
        'https://wol.jw.org/assets/fonts/jw-icons.woff2',
      );
      expect(api.fetchRaw).not.toHaveBeenCalledWith(WWW_PAGE, undefined, false);
    });

    // MMM-V2-3H3: WOL can answer with an empty bot-challenge page, which
    // used to leave nothing to discover and the font unresolvable.
    it("falls back to the main site's css when WOL serves a challenge page", async () => {
      const store = useJwStore();
      await mockSite({
        'https://www.jw.org/assets/ct/abc/collector.css': () =>
          new Response(
            '@font-face{font-family:"jw-icons-all";src:url("fonts/jw-icons-all-1.woff") format("woff")}',
          ),
        [WOL_PAGE]: challengePage,
        [WWW_PAGE]: () =>
          new Response('<link href="/assets/ct/abc/collector.css">'),
      });

      const error = await store.updateJwIconsUrl();

      expect(error).toBeUndefined();
      expect(store.jwIconsUrl).toBe(
        'https://www.jw.org/assets/ct/abc/fonts/jw-icons-all-1.woff',
      );
    });

    // MMM-V2-3H4: a flaky connection to WOL used to be reported verbatim.
    it('does not report transient network failures to Sentry', async () => {
      const store = useJwStore();
      const api = await import('src/utils/api');
      vi.mocked(api.fetchRaw).mockRejectedValue(
        new TypeError('Failed to fetch (wol.jw.org)'),
      );

      await store.updateJwIconsUrl();

      expect(errorCatcher).not.toHaveBeenCalled();
    });

    it('reports non-network failures with the url it was fetching', async () => {
      const store = useJwStore();
      const api = await import('src/utils/api');
      vi.mocked(api.fetchRaw).mockRejectedValue(
        new Error('Unexpected parse failure'),
      );

      await store.updateJwIconsUrl();

      expect(errorCatcher).toHaveBeenCalledWith(
        expect.any(Error),
        expect.objectContaining({
          contexts: {
            fn: {
              args: { pageUrl: WOL_PAGE },
              name: 'updateJwIconsUrl - main',
            },
          },
        }),
      );
    });

    // SEC-3 (full-audit-2026-09-04.md): these URLs load real font files from
    // a third-party CDN - pinned to a specific version rather than `@latest`
    // so a future fontsource release can't be served automatically with no
    // review on this project's side.
    it('pins jsdelivr fontsource URLs to a specific version, not @latest', () => {
      const store = useJwStore();
      const fontsourceUrls = Object.values(store.fontUrls).filter((url) =>
        url.startsWith('https://cdn.jsdelivr.net/'),
      );

      expect(fontsourceUrls).toContain(store.fontUrls.NotoSansKR);
      expect(fontsourceUrls).toContain(store.fontUrls['AbyssinicaSIL-Regular']);
      for (const url of fontsourceUrls) {
        expect(url).not.toContain('@latest');
        expect(url).toMatch(
          /^https:\/\/cdn\.jsdelivr\.net\/fontsource\/fonts\/[a-z-]+(:vf)?@\d+\.\d+\.\d+\//,
        );
      }
    });
  });

  describe('addToAdditionMediaMap', () => {
    it('does not crash when an existing lookup period predates mediaSections being populated', async () => {
      const dateUtils = await import('src/utils/date');
      vi.mocked(dateUtils.datesAreSame).mockReturnValue(true);

      const store = useJwStore();
      const selectedDate = new Date('2026-08-14');
      // Matches the shape behind MMM-V2-3GK: an existing period object in
      // lookupPeriod whose mediaSections was never populated.
      store.lookupPeriod['cong-1'] = [
        {
          date: selectedDate,
          status: null,
        } as unknown as DateInfo,
      ];

      const mediaItem = {
        title: 'Test media',
        type: 'media',
        uniqueId: 'm1',
      };

      store.addToAdditionMediaMap(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        [mediaItem as any],
        'imported-media',
        'cong-1',
        { date: selectedDate, mediaSections: [], status: null },
        false,
      );

      expect(errorCatcher).not.toHaveBeenCalled();
      expect(store.lookupPeriod['cong-1']?.[0]?.mediaSections).toEqual([
        expect.objectContaining({
          config: expect.objectContaining({ uniqueId: 'imported-media' }),
          items: [mediaItem],
        }),
      ]);
    });
  });

  describe('updateYeartextFontUrls', () => {
    it('does not report transient network failures to Sentry', async () => {
      const store = useJwStore();
      const api = await import('src/utils/api');
      vi.mocked(api.fetchRaw).mockRejectedValue(
        new TypeError('Failed to fetch (wol.jw.org)'),
      );

      await store.updateYeartextFontUrls();

      expect(errorCatcher).not.toHaveBeenCalled();
    });

    it('reports non-network failures to Sentry', async () => {
      const store = useJwStore();
      const api = await import('src/utils/api');
      vi.mocked(api.fetchRaw).mockRejectedValue(
        new Error('Unexpected parse failure'),
      );

      await store.updateYeartextFontUrls();

      expect(errorCatcher).toHaveBeenCalledTimes(1);
    });

    // MMM-V2-3H3: see the matching updateJwIconsUrl test.
    it("falls back to the main site's css when WOL serves a challenge page", async () => {
      const store = useJwStore();
      await mockSite({
        'https://www.jw.org/assets/ct/abc/collector.css': () =>
          new Response(
            '@font-face{font-family:WTClearText;src:url("https://cdn.example.com/Wt-ClearText-Bold.woff2") format("woff2");font-weight:700;font-style:normal}',
          ),
        [WOL_PAGE]: challengePage,
        [WWW_PAGE]: () =>
          new Response('<link href="/assets/ct/abc/collector.css">'),
      });

      const error = await store.updateYeartextFontUrls();

      expect(error).toBeUndefined();
      expect(store.fontUrls['Wt-ClearText-Bold']).toBe(
        'https://cdn.example.com/Wt-ClearText-Bold.woff2',
      );
    });

    it('does not fetch the main site when WOL exposes the fonts', async () => {
      const store = useJwStore();
      const api = await mockSite({
        'https://wol.jw.org/assets/css/a.css': () =>
          new Response(
            '@font-face{font-family:WTClearText;src:url("https://cdn.example.com/Wt-ClearText-Bold.woff2") format("woff2")}',
          ),
        [WOL_PAGE]: () => new Response('<link href="/assets/css/a.css">'),
      });

      await store.updateYeartextFontUrls();

      expect(store.fontUrls['Wt-ClearText-Bold']).toBe(
        'https://cdn.example.com/Wt-ClearText-Bold.woff2',
      );
      expect(api.fetchRaw).not.toHaveBeenCalledWith(WWW_PAGE, undefined, true);
    });

    it('returns the network error when neither page can be reached', async () => {
      const store = useJwStore();
      const api = await import('src/utils/api');
      vi.mocked(api.fetchRaw).mockRejectedValue(
        new TypeError('Failed to fetch'),
      );

      const error = await store.updateYeartextFontUrls();

      expect(error).toBeInstanceOf(TypeError);
      expect(api.fetchRaw).toHaveBeenCalledWith(WWW_PAGE, undefined, true);
    });
  });
});
