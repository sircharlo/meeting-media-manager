import type { RESOLUTIONS } from 'src/constants/settings';
import type {
  CacheList,
  DateInfo,
  FontName,
  JwLangCode,
  JwLanguage,
  JwMepsLanguage,
  MediaItem,
  MediaLink,
  MediaSectionIdentifier,
  Publication,
  PublicationFetcher,
  PublicationFiles,
  SavedMediaVersions,
  UrlVariables,
} from 'src/types';

import { defineStore } from 'pinia';
import { MAX_SONGS } from 'src/constants/jw';
import { isMeetingDay } from 'src/helpers/date';
import { errorCatcher } from 'src/helpers/error-catcher';
import {
  restoreKeptMediaNotes,
  withNoteOf,
} from 'src/helpers/media-item-notes';
import {
  findSectionMovedTo,
  getKeptMediaOrder,
  getMovedPlace,
  insertMediaInOrder,
  isInFetchedOrder,
  sortFetchedMedia,
} from 'src/helpers/media-order';
import {
  findMediaSection,
  getOrCreateMediaSection,
} from 'src/helpers/media-sections';
import {
  extractCssUrls,
  findIconUrlInCss,
  getYeartextFontUrlsFromCss,
  log,
} from 'src/shared/vanilla';
import {
  fetchJwLanguages,
  fetchMemorials,
  fetchPubMediaLinks,
  fetchRaw,
  fetchYeartext,
  shouldReportCaughtError,
} from 'src/utils/api';
import { datesAreSame, getDateDiff, isInPast } from 'src/utils/date';
import { createDebouncedStorage } from 'src/utils/debounced-storage';
import {
  findBestResolution,
  isMediaLink,
  keepValidJwLanguages,
} from 'src/utils/jw';
import {
  hasText,
  keepValidMediaLinks,
  keepValidMemorials,
} from 'src/utils/website-data';
import { type Songbook, useCurrentStateStore } from 'stores/current-state';
import { isDemoModeActive } from 'stores/demo-mode';
import { toRaw } from 'vue';

const oldDate = new Date(0);

// Debounce the jw store's persistence so bursts of mutations (e.g. the
// day-by-day schedule population during a media refresh) collapse into a
// single synchronous localStorage write instead of one per mutation. The
// write is flushed on window close so a clean shutdown never loses the last
// mutation.
//
// FE-10 (full-audit-2026-09-04.md): a forced-quit/OS-shutdown/main-process
// crash can skip both `beforeunload` and `pagehide`, discarding up to
// JW_STORE_PERSIST_DEBOUNCE_MS of the latest mutation - accepted
// intentionally, not overlooked. An Electron `before-quit`/`will-quit`
// main-process hook can't close this gap either: those are graceful-exit
// hooks too, and don't fire for the exact scenarios this risk describes
// (a force-kill, OS shutdown, or crash bypasses them the same way it
// bypasses the DOM events above). The only way to fully close this window
// is a synchronous write on every mutation, which is the performance
// problem this debounce exists to solve. Impact is bounded to re-fetchable
// JW.org cache data (meeting schedule, songs, yeartexts), not irreplaceable
// user input, so the tradeoff is accepted as-is.
const JW_STORE_PERSIST_DEBOUNCE_MS = 500;
const jwStoreStorage = createDebouncedStorage(
  window.localStorage,
  JW_STORE_PERSIST_DEBOUNCE_MS,
);

window.addEventListener('beforeunload', jwStoreStorage.flush);
window.addEventListener('pagehide', jwStoreStorage.flush);

/** A list without a readable date counts as old, to be downloaded again. */
const readSavedDate = (value: Date | null | undefined) => {
  const date = new Date(value ?? oldDate);
  return Number.isNaN(date.getTime()) ? oldDate : date;
};

/**
 * Restores the dates of a saved state, and drops what M³ couldn't work with:
 * a list is only downloaded again after months, whatever is in it. Each part
 * on its own, so that one that can't be read doesn't leave the others
 * unchecked.
 */
const restoreSavedState = (state: Store) => {
  const parts: Record<string, () => void> = {
    jwLanguages: () => {
      state.jwLanguages = {
        list: keepValidJwLanguages(state.jwLanguages?.list),
        updated: readSavedDate(state.jwLanguages?.updated),
      };
    },
    jwSongs: () => {
      for (const [lang, songs] of Object.entries(state.jwSongs)) {
        const list = keepValidMediaLinks(songs?.list);
        state.jwSongs[lang as JwLangCode] = {
          list,
          updated: list.length ? readSavedDate(songs.updated) : oldDate,
        };
      }
    },
    lookupPeriod: () => {
      for (const [congregation, days] of Object.entries(state.lookupPeriod)) {
        // A day without a date can't be shown. The coming ones are added again.
        state.lookupPeriod[congregation] = (days ?? []).filter((day) => {
          if (!day?.date) return false;
          // Saved as text
          day.date = new Date(day.date);
          return !Number.isNaN(day.date.getTime());
        });
      }
    },
    mediaVersions: () => {
      state.mediaVersions = Object.fromEntries(
        Object.entries(state.mediaVersions ?? {}).filter(
          ([, saved]) =>
            saved?.versions?.local?.url && saved.versions.standard?.url,
        ),
      );
    },
    memorials: () => {
      state.memorials = keepValidMemorials(state.memorials);
    },
  };

  for (const [part, restore] of Object.entries(parts)) {
    try {
      restore();
    } catch (error) {
      errorCatcher(error, {
        contexts: { fn: { name: 'restoreSavedState', part } },
      });
    }
  }
};

/**
 * Checks if a caches list should be updated
 * @param list The cache list to check
 * @param months How many months should pass before updating
 * @returns Whether the list should be updated
 */
export const shouldUpdateList = (
  cacheList: CacheList | undefined,
  months: number,
) => {
  try {
    if (!cacheList) return true; // No cache list, update
    if (!cacheList.updated) return true; // No update date, update
    try {
      if (Number.isNaN(new Date(cacheList.updated).getTime())) return true; // Invalid date, update
    } catch (error) {
      log(
        'cacheList.updated is not a valid date',
        'jw',
        'log',
        cacheList.updated,
        error,
      );
      return true; // Error parsing date, update
    }
    return (
      !cacheList?.list?.length ||
      getDateDiff(new Date(), cacheList.updated, 'months') > months
    ); // True if list is empty or old enough, false otherwise
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          args: { cacheList, months },
          name: 'shouldUpdateList',
        },
      },
    });
    return true; // Error checking, update
  }
};

interface Store {
  // Keyed by the languages the list was built from, joined with '+' (e.g.
  // 'E' or 'E+F'). Not persisted, so the key format needs no migration.
  jwBibleFiles: Partial<Record<string, CacheList<Partial<Publication>>>>;
  jwIconsUrl: string;
  jwLanguages: CacheList<JwLanguage>;
  jwMepsLanguages: CacheList<JwMepsLanguage>;
  jwSongs: Partial<Record<JwLangCode, CacheList<MediaLink>>>;
  lookupPeriod: Partial<Record<string, DateInfo[]>>;
  /** Videos that are also in a local language variant (see media-versions). */
  mediaVersions: Partial<Record<string, SavedMediaVersions>>;
  memorials: Partial<Record<number, `${number}/${number}/${number}`>>;
  urlVariables: UrlVariables;
  yeartextFontUrls: Partial<Record<FontName, string>>;
  yeartexts: Partial<Record<number, Partial<Record<JwLangCode, string>>>>;
}

/**
 * Inserts the unique items from sourceArray into targetArray at the given
 * index, preserving their relative order and skipping items whose uniqueId
 * already exists in targetArray (or earlier in sourceArray itself).
 */
export function addUniqueByIdAt<T extends { uniqueId: string }>(
  targetArray: (T | undefined)[],
  sourceArray: (T | undefined)[],
  index: number,
): void {
  const newItems: (T | undefined)[] = [];
  for (const item of sourceArray) {
    const alreadyExists =
      targetArray.some((obj) => obj?.uniqueId === item?.uniqueId) ||
      newItems.some((obj) => obj?.uniqueId === item?.uniqueId);
    if (!alreadyExists) newItems.push(item);
  }
  if (!newItems.length) return;
  targetArray.splice(index, 0, ...newItems);
}

export function deduplicateById<T extends { uniqueId: string }>(
  array: T[],
): void {
  for (let i = array.length - 1; i >= 0; i--) {
    if (array.findIndex((obj) => obj?.uniqueId === array[i]?.uniqueId) !== i) {
      array.splice(i, 1);
    }
  }
}

/**
 * Replaces existing media items across all sections in the target day with matching items
 * from the newMediaItems, if the existing item is a placeholder (has no fileUrl) or if the
 * incoming item's own content has changed (see hasDynamicMediaContentChanged) - preserving
 * the existing item's `hidden` state in the latter case, since that's a user customization
 * rather than JW.org-sourced content. The operator's note on the item is kept in both cases,
 * and its place in the publication (`sortOrderOriginal`) is always the fetched one.
 * If there is no match at all, the item from the source array will be added to
 * the appropriate section, with the note kept for it if the day's media was refreshed
 * (see keepMediaItemNotes).
 * @param targetDay The day object containing mediaSections to search and modify
 * @param newMediaItems Record of section identifiers to arrays of new media items
 * @param options How to replace them
 * @param options.incomplete Whether the fetch may have missed some items: the
 * ones it didn't return then stay
 */
export function replaceMissingMediaByPubMediaId(
  targetDay: DateInfo,
  newMediaItems: Record<string, MediaItem[]> | undefined,
  { incomplete = false }: { incomplete?: boolean } = {},
): void {
  // FE-2 follow-up (full-audit backlog): tracks, per actual target section
  // (resolved via each item's own originalSection - not necessarily the
  // outer sectionId key below), which pubMediaIds this fetch actually
  // returned, so a removal pass afterwards can drop dynamic items that have
  // fallen out of the upstream data entirely (previously: only ever added/
  // updated, so a removed pubMediaId lingered on the schedule forever).
  const seenPubMediaIdsByTargetSection = new Map<
    NonNullable<DateInfo['mediaSections']>[number],
    Set<string>
  >();

  // Iterate through all new media items from all sections
  if (!newMediaItems) return;

  // What's listed now stays in its place: only what isn't is given one below.
  const listedBefore = new Set(
    targetDay.mediaSections?.flatMap(({ items }) => (items ?? []).map(toRaw)),
  );
  const movedSections = findMovedSections(targetDay);

  for (const sectionId in newMediaItems) {
    const sectionItems = newMediaItems[sectionId];
    if (!sectionItems || !targetDay.mediaSections) continue;

    // FE-2 follow-up: register this section as touched by the fetch even if
    // it returned zero items (e.g. bonus content removed for this section
    // entirely) - sectionId here is the outer grouping key, which matches a
    // section's own config.uniqueId directly (see the `{ tgw: [...] }` test
    // fixtures), independent of any item's own originalSection below. Without
    // this, a section going from "has dynamic items" to "fetch returned none
    // at all" would never be visited by the removal pass, since nothing
    // would resolve into it via the per-item path.
    const outerTargetSection = findMediaSection(
      targetDay.mediaSections,
      sectionId,
    );
    if (
      outerTargetSection &&
      !seenPubMediaIdsByTargetSection.has(outerTargetSection)
    ) {
      seenPubMediaIdsByTargetSection.set(outerTargetSection, new Set());
    }

    // Process each item in the section
    sectionItems.forEach((item) => {
      if (item.source !== 'dynamic') return;

      // Determine the correct target section based on the item's originalSection property
      // If children, use the first child's originalSection
      const targetSectionId = item.children?.length
        ? (item.children[0]?.originalSection ?? 'tgw')
        : (item.originalSection ?? 'tgw'); // Default to 'tgw' if no section assigned
      const targetSection =
        findSectionMovedTo(targetDay, item, targetSectionId) ??
        findMediaSection(targetDay.mediaSections, targetSectionId);

      if (!targetSection?.items) {
        log(
          `Target section ${targetSectionId} not found in mediaSections`,
          'jw',
          'warn',
        );
        return;
      }

      // Handle items without pubMediaId (use uniqueId matching)
      if (!item.pubMediaId) {
        addOrDeduplicateByUniqueId(targetDay, targetSection.items, item);
        return;
      }

      // Handle items with pubMediaId
      let seenPubMediaIds = seenPubMediaIdsByTargetSection.get(targetSection);
      if (!seenPubMediaIds) {
        seenPubMediaIds = new Set();
        seenPubMediaIdsByTargetSection.set(targetSection, seenPubMediaIds);
      }
      seenPubMediaIds.add(item.pubMediaId);

      const index = targetSection.items.findIndex(
        (obj) => obj?.pubMediaId === item?.pubMediaId,
      );

      if (index === -1) {
        // Add new item to the correct section if no match found
        restoreKeptMediaNotes(targetDay, item);
        targetSection.items.push(item);
      } else {
        const existing = toRaw(targetSection.items[index]);
        updateMatchedDynamicItem(targetSection.items, index, item);
        const updated = toRaw(targetSection.items[index]);
        if (existing && updated && listedBefore.has(existing)) {
          listedBefore.add(updated);
        }
      }
    });
  }

  // FE-2 follow-up: drop dynamic items whose pubMediaId this fetch no longer
  // returned for their section - list-only removal (matches the existing
  // deleteMediaItems/removeFromAdditionMediaMap precedent, never touches
  // already-downloaded cache files). Only ever removes items that were
  // actually candidates in this fetch's target sections, so a section this
  // fetch didn't touch at all is left alone. Skips the currently-playing
  // item specifically - upstream data disappearing mid-meeting shouldn't
  // yank something off the schedule while it's on screen.
  const currentlyPlayingUrl = (() => {
    try {
      return useCurrentStateStore().mediaPlaying.url;
    } catch {
      return '';
    }
  })();
  for (const [
    targetSection,
    seenPubMediaIds,
  ] of seenPubMediaIdsByTargetSection) {
    if (!targetSection.items) continue;
    targetSection.items = targetSection.items.filter((existingItem) => {
      if (existingItem.source !== 'dynamic' || !existingItem.pubMediaId) {
        return true;
      }
      if (incomplete || seenPubMediaIds.has(existingItem.pubMediaId)) {
        return true;
      }
      if (currentlyPlayingUrl && existingItem.fileUrl === currentlyPlayingUrl) {
        return true;
      }
      return false;
    });
  }

  placeNewMedia(targetDay, listedBefore, movedSections);

  removeRepeatedDynamicMedia(targetDay);
}

/** The sections whose fetched media the user put in another order. */
const findMovedSections = (day: DateInfo) =>
  new Set(
    day.mediaSections
      ?.filter(
        ({ config, items }) =>
          getKeptMediaOrder(day, config.uniqueId)?.moved ||
          !isInFetchedOrder(items ?? []),
      )
      .map(({ config }) => config.uniqueId),
  );

/**
 * Gives a place to the media a fetch added, without moving what was listed.
 * @param day The day
 * @param listedBefore The items listed before the fetch, as raw objects
 * @param movedSections The sections the user put in another order
 */
const placeNewMedia = (
  day: DateInfo,
  listedBefore: Set<MediaItem>,
  movedSections: Set<MediaSectionIdentifier>,
) => {
  for (const section of day.mediaSections) {
    if (!section.items) continue;
    const { uniqueId } = section.config;
    const items = section.items.filter((item) => listedBefore.has(toRaw(item)));
    const kept = getKeptMediaOrder(day, uniqueId);
    for (const item of section.items) {
      if (!listedBefore.has(toRaw(item))) insertMediaInOrder(items, item, kept);
    }
    // Unless the user moved some, the meeting's media follows its program,
    // which can have changed.
    section.items = movedSections.has(uniqueId)
      ? items
      : sortFetchedMedia(items);
  }
};

/**
 * Adds a fetched item without a pubMediaId to `items` when no item has its
 * uniqueId yet; otherwise drops the last duplicate of it, if any.
 * @param day The day being filled, for the notes kept for its items
 * @param items The target section's items
 * @param item The fetched item
 */
function addOrDeduplicateByUniqueId(
  day: DateInfo,
  items: MediaItem[],
  item: MediaItem,
) {
  const fileUrlIndex = items.findIndex((t) => t.uniqueId === item.uniqueId);
  updatePlaces(items[fileUrlIndex], item);
  if (fileUrlIndex === -1) {
    // Add to the correct section if no match found
    restoreKeptMediaNotes(day, item);
    items.push(item);
  } else {
    // check for duplicates
    const lastIndex = items.findLastIndex((t) => t.uniqueId === item.uniqueId);
    if (lastIndex > fileUrlIndex) {
      items.splice(lastIndex, 1);
    }
  }
}

/**
 * Feeds the stylesheets of the configured site's pages to `onCss` until one
 * page yields a match. WOL's own page comes first; the main site's home page
 * declares the same @font-face rules and is tried next, because WOL can
 * answer non-browser requests with an empty bot-challenge page (a 2xx with
 * no body, MMM-V2-3H3) that leaves nothing to discover.
 * @param base The configured base domain (e.g. `jw.org`)
 * @param fnName The calling action's name, for error contexts
 * @param onCss Called with each stylesheet; returns whether it found a match
 * @param options.cache Whether to reuse cached responses
 * @param options.firstMatchOnly Stop at the first matching stylesheet instead
 * of scanning the rest of that page's stylesheets
 * @returns The network error that prevented discovery, if any (already
 * classified as not worth reporting), so font loading can tell "couldn't
 * reach the site" apart from "the site no longer exposes the font".
 */
async function discoverFromSiteCss(
  base: string,
  fnName: string,
  onCss: (cssText: string, cssUrl: string) => boolean,
  options: { cache: boolean; firstMatchOnly: boolean },
): Promise<unknown> {
  const online = useCurrentStateStore().online;
  const pageUrls = [
    `https://wol.${base}/en/wol/h/r1/lp-e`,
    `https://www.${base}/en/`,
  ];
  let unreportedError: unknown;
  const scanOptions = {
    ...options,
    online,
    onUnreportedError: (e: unknown) => {
      unreportedError = e;
    },
  };

  for (const pageUrl of pageUrls) {
    try {
      const response = await fetchRaw(pageUrl, undefined, options.cache); // NOSONAR: sequential - stops at first match
      if (!response.ok) continue;
      const cssUrls = extractCssUrls(await response.text(), pageUrl); // NOSONAR: sequential - stops at first match

      const found = await scanStylesheets(cssUrls, fnName, onCss, scanOptions); // NOSONAR: sequential - stops at first match
      if (found) return;
    } catch (e) {
      const shouldReport = await shouldReportCaughtError(e, online); // NOSONAR: sequential - stops at first match
      if (!shouldReport) {
        unreportedError = e;
        continue;
      }
      errorCatcher(e, {
        contexts: { fn: { args: { pageUrl }, name: `${fnName} - main` } },
      });
      return;
    }
  }
  return unreportedError;
}

/**
 * Whether a freshly-fetched dynamic media item's own content looks different
 * from the already-stored item it matched by pubMediaId. `duration` and
 * `title` are populated directly from JW.org's own source data (not
 * user-editable), so a difference here is a real upstream change - e.g. a
 * corrected video/caption for the same pubMediaId slot - not routine
 * per-fetch noise. This is intentionally conservative: it only compares
 * fields the app already treats as content identity elsewhere, rather than a
 * full field-by-field diff, so it can't misfire on user customizations like
 * `hidden`. A video that now comes in its other version, or has one, has
 * changed too.
 * @param existing The already-stored media item
 * @param incoming The newly-fetched media item matched to it by pubMediaId
 */
function hasDynamicMediaContentChanged(
  existing: MediaItem,
  incoming: MediaItem,
): boolean {
  return (
    existing.duration !== incoming.duration ||
    existing.title !== incoming.title ||
    (!!incoming.versions &&
      existing.versions?.using !== incoming.versions.using)
  );
}

/**
 * Lists each media file once in a day, where it first comes, as
 * dynamicMediaMapper does since it stopped repeating the pictures of a
 * reference cited by two parts. A day stored before that keeps them
 * otherwise: the merge above keeps a group it already has as it is.
 * Only dynamic items are removed, and a group left empty goes too.
 * @param day The day to clean up
 */
function removeRepeatedDynamicMedia(day: DateInfo) {
  const seenIds = new Set<string>();
  const isRepeat = (item: MediaItem) => {
    if (!seenIds.has(item.uniqueId)) {
      seenIds.add(item.uniqueId);
      return false;
    }
    return item.source === 'dynamic';
  };

  for (const section of Object.values(day.mediaSections ?? {})) {
    if (!section?.items) continue;
    section.items = section.items.filter((item) => {
      if (!item.children?.length) return !isRepeat(item);
      item.children = item.children.filter((child) => !isRepeat(child));
      return item.children.length > 0 || item.source !== 'dynamic';
    });
  }
}

/**
 * Feeds one page's stylesheets to `onCss`, in order (see
 * discoverFromSiteCss).
 * @param cssUrls The page's stylesheets
 * @param fnName The calling action's name, for error contexts
 * @param onCss Called with each stylesheet; returns whether it found a match
 * @param options.cache Whether to reuse cached responses
 * @param options.firstMatchOnly Stop at the first matching stylesheet
 * @param options.online Whether the app is online, for error reporting
 * @param options.onUnreportedError Called with each network error that
 * isn't worth reporting
 * @returns Whether any stylesheet matched
 */
async function scanStylesheets(
  cssUrls: string[],
  fnName: string,
  onCss: (cssText: string, cssUrl: string) => boolean,
  options: {
    cache: boolean;
    firstMatchOnly: boolean;
    online: boolean;
    onUnreportedError: (error: unknown) => void;
  },
): Promise<boolean> {
  let found = false;
  for (const cssUrl of cssUrls) {
    try {
      const cssResponse = await fetchRaw(cssUrl, undefined, options.cache); // NOSONAR: sequential - stops at first match
      if (!cssResponse.ok) continue;
      const cssText = await cssResponse.text(); // NOSONAR: sequential - stops at first match
      if (onCss(cssText, cssUrl)) {
        found = true;
        if (options.firstMatchOnly) return true;
      }
    } catch (e) {
      // A flaky connection to the site is not a bug (MMM-V2-3H4).
      const shouldReport = await shouldReportCaughtError(e, options.online); // NOSONAR: sequential - stops at first match
      if (!shouldReport) {
        options.onUnreportedError(e);
        continue;
      }
      errorCatcher(e, {
        contexts: { fn: { args: { cssUrl }, name: `${fnName} - cssUrl` } },
      });
    }
  }
  return found;
}

/**
 * Updates the item at `index` with the fetched item that matched it by
 * pubMediaId, when it's still a placeholder or its content has changed. The
 * operator's note on the item stays either way.
 * @param items The target section's items
 * @param index The index of the matching existing item
 * @param item The fetched item
 */
function updateMatchedDynamicItem(
  items: MediaItem[],
  index: number,
  item: MediaItem,
) {
  const existing = items[index];
  if (!existing) return;
  updatePlaces(existing, item);

  // Replace unconditionally if it's still a placeholder (fileUrl is the
  // same as pubMediaId) and has no children.
  if (existing.fileUrl === existing.pubMediaId && !existing.children?.length) {
    items[index] = withNoteOf(existing, {
      ...item,
      ...getMovedPlace(existing),
    });
  } else if (hasDynamicMediaContentChanged(existing, item)) {
    // Already resolved (e.g. downloaded), but JW.org's own data for
    // this pubMediaId has genuinely changed - adopt the new content
    // while keeping the user's hidden state and note.
    items[index] = withNoteOf(existing, {
      ...item,
      ...getMovedPlace(existing),
      hidden: existing.hidden,
    });
  }
}

/**
 * Where the media comes in its publication, and where else it's cited, for its
 * meeting part and its repeats in the others. A day saved by an earlier version
 * can have another paragraph, next to the right one: that of no part.
 */
function updatePlaces(existing: MediaItem | undefined, item: MediaItem) {
  if (!existing) return;
  if (item.citedAt) existing.citedAt = item.citedAt;
  else delete existing.citedAt;
  if (typeof item.sortOrderOriginal === 'number') {
    existing.sortOrderOriginal = item.sortOrderOriginal;
  }
  for (const child of existing.children ?? []) {
    const fetched = item.children?.find((c) => c.uniqueId === child.uniqueId);
    if (fetched) updatePlaces(child, fetched);
  }
}

export const useJwStore = defineStore('jw-store', {
  actions: {
    addToAdditionMediaMap(
      mediaArray: MediaItem[],
      section: MediaSectionIdentifier | undefined,
      currentCongregation: string,
      selectedDateObject: DateInfo | null,
      coWeek: boolean,
      appendToEnd = false,
    ) {
      try {
        // Early exit if no media or selected date object
        if (!mediaArray.length || !selectedDateObject) return;

        // Ensure lookupPeriod for current congregation exists
        this.lookupPeriod[currentCongregation] ??= [];

        // Find or create the period object for the selected date
        let period = this.lookupPeriod[currentCongregation].find((d) =>
          datesAreSame(d.date, selectedDateObject.date),
        );

        if (!period) {
          log(
            '🔄 [addToAdditionMediaMap] No period found, creating new one',
            'jw',
            'log',
          );
          period = {
            ...selectedDateObject,
            mediaSections: [],
          };
          this.lookupPeriod[currentCongregation].push(period);
        }
        // An existing period found above can predate mediaSections being
        // populated (e.g. a stub created elsewhere before the schedule
        // fetch filled it in) - date.ts's own helpers guard the same field
        // with `?.` for this reason; getOrCreateMediaSection below doesn't.
        period.mediaSections ??= [];

        // Determine the target section
        let targetSection: MediaSectionIdentifier = 'imported-media';
        if (coWeek) {
          targetSection =
            section || // NOSONAR: '' means not set
            (isMeetingDay(selectedDateObject.date)
              ? 'circuit-overseer'
              : 'imported-media');
        } else if (section) {
          targetSection = section;
        }

        const targetSectionContainer = getOrCreateMediaSection(
          period.mediaSections,
          targetSection,
        );

        log(
          '🔄 [addToAdditionMediaMap] Target section:',
          'jw',
          'log',
          targetSection,
          targetSectionContainer,
        );

        targetSectionContainer.items ??= [];
        const sectionMedia = targetSectionContainer.items;
        const currentCount = sectionMedia.length;
        mediaArray.forEach((media, index) => {
          if (!media) return;
          media.sortOrderOriginal = `${targetSection}-${currentCount + index}`;
        });

        // Add media items to the section
        if (appendToEnd) {
          // e.g. a closing song: goes after everything else in the section
          addUniqueByIdAt(sectionMedia, mediaArray, sectionMedia.length);
        } else {
          // Keep an opening song in first place instead of bumping it down
          const isFirstSection =
            period.mediaSections[0] === targetSectionContainer;
          const songIsFirst = sectionMedia[0]?.tag?.type === 'song';
          const insertIndex = isFirstSection && songIsFirst ? 1 : 0;
          addUniqueByIdAt(sectionMedia, mediaArray, insertIndex);
        }
      } catch (e) {
        errorCatcher(e);
      }
    },
    clearAdditionalMediaForSelectedDate(
      currentCongregation: string,
      selectedDateObject: DateInfo | null,
    ) {
      if (!currentCongregation || !selectedDateObject?.mediaSections) return;

      // Clear all sections except the standard meeting sections
      selectedDateObject.mediaSections.forEach((section) => {
        const additionalItems = section.items?.filter(
          (item) => item.source === 'additional',
        );
        if (additionalItems?.length) {
          section.items =
            section.items?.filter((item) => item.source !== 'additional') ?? [];
        }
      });
    },
    deleteMediaItems(
      uniqueIds: string[],
      currentCongregation: string,
      selectedDateObject: DateInfo | null,
    ) {
      try {
        if (
          !uniqueIds.length ||
          !currentCongregation ||
          !selectedDateObject?.mediaSections
        )
          return;

        selectedDateObject.mediaSections.forEach((section) => {
          if (!section.items) return;
          section.items = section.items.filter(
            (item: MediaItem) => !uniqueIds.includes(item.uniqueId),
          );
        });
      } catch (e) {
        errorCatcher(e);
      }
    },
    hideMediaItems(
      uniqueIds: string[],
      currentCongregation: string,
      selectedDateObject: DateInfo | null,
    ) {
      try {
        if (
          !uniqueIds.length ||
          !currentCongregation ||
          !selectedDateObject?.mediaSections
        )
          return;

        selectedDateObject.mediaSections.forEach((section) => {
          if (!section.items) return;
          section.items.forEach((item: MediaItem) => {
            if (uniqueIds.includes(item.uniqueId)) {
              item.hidden = true;
            }
            if (item.children?.length) {
              item.children.forEach((child: MediaItem) => {
                if (uniqueIds.includes(child.uniqueId)) {
                  child.hidden = true;
                }
              });
            }
          });
        });
      } catch (e) {
        errorCatcher(e);
      }
    },
    removeFromAdditionMediaMap(
      uniqueId: string,
      currentCongregation: string,
      selectedDateObject: DateInfo | null,
    ) {
      try {
        if (
          !uniqueId ||
          !currentCongregation ||
          !selectedDateObject?.mediaSections
        )
          return;

        // Remove the item from all sections
        selectedDateObject.mediaSections.forEach((section) => {
          if (!section.items) return;
          const index = section.items.findIndex(
            (item: MediaItem) => item.uniqueId === uniqueId,
          );
          if (index !== undefined && index !== -1) {
            section.items.splice(index, 1);
          }
        });

        // No need to deduplicate since we're working with sections now
      } catch (e) {
        errorCatcher(e);
      }
    },
    showHiddenMediaForSelectedDate(
      currentCongregation: string,
      selectedDateObject: DateInfo | null,
    ) {
      if (!currentCongregation || !selectedDateObject?.date) return;

      const currentDay = this.lookupPeriod?.[currentCongregation]?.find((day) =>
        datesAreSame(day.date, selectedDateObject.date),
      );

      if (!currentDay?.mediaSections) return;

      // Show all hidden media in all sections
      Object.values(currentDay.mediaSections).forEach((sectionMedia) => {
        sectionMedia.items?.forEach((media: MediaItem) => {
          if (media.hidden) {
            media.hidden = false;
          }

          if (media.children?.some((child: MediaItem) => child.hidden)) {
            media.children.forEach((child: MediaItem) => {
              if (child.hidden) child.hidden = false;
            });
          }
        });
      });
    },
    /**
     * Discovers the current jw-icons font URL from the site's CSS.
     * @returns The network error that prevented discovery, if any - see
     * discoverFromSiteCss.
     */
    async updateJwIconsUrl(): Promise<unknown> {
      // This whole method exists to get the *current* truth after a
      // cached/default URL just failed - fetchRaw's cache has no TTL, so
      // reusing it here could wedge the session on an already-dead URL
      // (from an earlier call) until restart. Always fetch fresh.
      return discoverFromSiteCss(
        this.urlVariables.base,
        'updateJwIconsUrl',
        (cssText, cssUrl) => {
          const fontUrl = findIconUrlInCss(cssText, cssUrl);
          if (fontUrl) this.jwIconsUrl = fontUrl;
          return !!fontUrl;
        },
        { cache: false, firstMatchOnly: true },
      );
    },
    async updateJwLanguages(online: boolean) {
      if (!online) return;
      try {
        if (shouldUpdateList(this.jwLanguages, 3)) {
          const result = await fetchJwLanguages(this.urlVariables.base);
          if (result?.length) {
            this.jwLanguages = { list: result, updated: new Date() };
          }
        }
      } catch (e) {
        errorCatcher(e);
      }
    },
    async updateJwSongs({
      currentSongbook,
      force = false,
      lang,
      maxRes,
      online,
    }: {
      currentSongbook: Songbook;
      force?: boolean;
      lang: JwLangCode;
      maxRes: (typeof RESOLUTIONS)[number];
      online: boolean;
    }) {
      try {
        if (!online) return;
        if (!lang || !currentSongbook?.pub) {
          errorCatcher('No current settings or songbook defined');
          return;
        }
        const formats: (keyof PublicationFiles)[] = ['MP4', 'MP3'];
        const fetchSongbookLinks = (fileformat: keyof PublicationFiles) => {
          const songbook: PublicationFetcher = {
            fileformat,
            langwritten: lang,
            pub: currentSongbook.pub,
          };
          return fetchPubMediaLinks(
            songbook,
            this.urlVariables.pubMedia,
            online,
          );
        };
        for (const fileformat of formats) {
          try {
            this.jwSongs[lang] ??= { list: [], updated: oldDate };

            // Check if the song list has been updated in the last month
            const now = new Date();
            const monthsSinceUpdated = getDateDiff(
              now,
              this.jwSongs[lang].updated || oldDate,
              'months',
            );

            // Fetch media links only if the song list hasn't been updated in over a month or if force is true
            if (monthsSinceUpdated > 1 || force) {
              const pubMediaLinks = await fetchSongbookLinks(fileformat); // NOSONAR: sequential - stops at first match
              if (!pubMediaLinks?.files) {
                continue;
              }

              const mediaItemLinks = (
                pubMediaLinks.files[lang]?.[fileformat] || []
              )
                .filter(isMediaLink)
                .filter((mediaLink) => mediaLink.track > 0)
                .filter((mediaLink) => mediaLink.track < MAX_SONGS);
              const filteredMediaItemLinks = mediaItemLinks.reduce<MediaLink[]>(
                (acc, mediaLink) => {
                  if (!acc.some((m) => m.track === mediaLink.track)) {
                    const bestItem = findBestResolution(
                      mediaItemLinks.filter((m) => m.track === mediaLink.track),
                      maxRes,
                    );
                    if (isMediaLink(bestItem)) acc.push(bestItem);
                  }
                  return acc;
                },
                [],
              );
              // Nothing usable in this format: try the next one, and keep the
              // saved list if there's none.
              if (!filteredMediaItemLinks.length) continue;
              this.jwSongs[lang] = {
                list: filteredMediaItemLinks,
                updated: now,
              };
            }
          } catch (error) {
            errorCatcher(error);
            continue;
          }
          break;
        }
      } catch (error) {
        errorCatcher(error);
      }
    },
    async updateMemorials(online: boolean) {
      if (!online) return;
      try {
        const currentYear = new Date().getFullYear();
        const currentMemorialDate = this.memorials[currentYear];
        if (!currentMemorialDate || isInPast(currentMemorialDate)) {
          const result = await fetchMemorials();
          if (result && Object.keys(result).length) this.memorials = result;
        }
      } catch (e) {
        errorCatcher(e);
      }
    },
    async updateYeartext({
      isSignLanguage,
      lang,
      langFallback,
      online,
    }: {
      isSignLanguage: boolean | undefined;
      lang: JwLangCode | null | undefined;
      langFallback: JwLangCode | null | undefined;
      online: boolean;
    }) {
      try {
        if (!online || !lang || isSignLanguage || isDemoModeActive()) return;

        const year = new Date().getFullYear();
        const promises: Promise<{ wtlocale: JwLangCode; yeartext?: string }>[] =
          [];

        const langs = new Set<JwLangCode>(['E', lang]);

        if (langFallback) {
          langs.add(langFallback);
        }

        langs.forEach((lang) => {
          if (!this.yeartexts[year]?.[lang]) {
            promises.push(fetchYeartext(lang, this.urlVariables.base));
          }
        });

        const results = await Promise.allSettled(promises);

        const { default: DOMPurify } = await import('dompurify');
        for (const result of results) {
          if (result.status === 'fulfilled') {
            const { wtlocale, yeartext } = result.value;
            if (!yeartext) continue;

            const sanitized = DOMPurify.sanitize(yeartext, {
              ALLOWED_ATTR: ['class'],
              ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p'],
            });
            // It's kept all year: one without text waits for the next fetch.
            if (!hasText(sanitized)) continue;
            this.yeartexts[year] ??= {};
            this.yeartexts[year][wtlocale] = sanitized;
          }
        }
      } catch (error) {
        errorCatcher(error);
      }
    },
    /**
     * Discovers the yeartext font URLs from the site's CSS.
     * @returns The network error that prevented discovery, if any - see
     * discoverFromSiteCss.
     */
    async updateYeartextFontUrls(): Promise<unknown> {
      return discoverFromSiteCss(
        this.urlVariables.base,
        'updateYeartextFontUrls',
        (cssText) => {
          const fontUrls = getYeartextFontUrlsFromCss(cssText);
          this.yeartextFontUrls = { ...this.yeartextFontUrls, ...fontUrls };
          return Object.keys(fontUrls).length > 0;
        },
        { cache: true, firstMatchOnly: false },
      );
    },
  },
  getters: {
    fontUrls: (state): Record<FontName, string> => {
      // SEC-3 (full-audit-2026-09-04.md): pinned rather than `@latest` -
      // static font bytes are lower risk than the pdf-parse worker script
      // above, but an unpinned CDN reference still means an unreviewed
      // future version gets served automatically. Fontsource releases its
      // font packages under shared version numbers (confirmed via `npm
      // view`, matching this project's own pinned
      // `@fontsource-variable/noto-sans`/`noto-serif` dependencies), so a
      // single constant covers all of them - bump it when those dependencies
      // bump, after checking every font below has that version too (some,
      // like the CJK ones, get extra point releases of their own).
      const FONTSOURCE_VERSION = '5.3.0';
      const jsdelivr = (font: string, file: string) =>
        `https://cdn.jsdelivr.net/fontsource/fonts/${font}@${FONTSOURCE_VERSION}/${file}`;

      return {
        // The website's own fonts replace those of the yeartext below (see
        // updateYeartextFontUrls): these are for when they can't be found.
        'AbyssinicaSIL-Regular': jsdelivr(
          'abyssinica-sil',
          'ethiopic-400-normal.woff2',
        ),
        // No hardcoded fallback here: The website rotates this asset's hash
        // periodically, so a baked-in URL inevitably goes stale and 404s.
        // jwIconsUrl is discovered dynamically via updateJwIconsUrl().
        'jw-icons-all': state.jwIconsUrl,
        'NotoNaskhArabic-Bold': jsdelivr(
          'noto-naskh-arabic',
          'arabic-700-normal.woff2',
        ),
        'NotoNastaliqUrdu-Bold': jsdelivr(
          'noto-nastaliq-urdu',
          'arabic-700-normal.woff2',
        ),
        'NotoSansGurmukhi-Bold': jsdelivr(
          'noto-sans-gurmukhi',
          'gurmukhi-700-normal.woff2',
        ),
        // The CJK fonts are static (400) files: Fontsource only ships their
        // variable versions as ~100 unicode-range slices, not as one file.
        NotoSansKR: jsdelivr('noto-sans-kr', 'korean-400-normal.woff2'),
        'NotoSansMalayalamSemiCondensed-Bold': jsdelivr(
          'noto-sans-malayalam',
          'malayalam-700-normal.woff2',
        ),
        'NotoSansOriya-Bold': jsdelivr(
          'noto-sans-oriya',
          'oriya-700-normal.woff2',
        ),
        NotoSansSC: jsdelivr(
          'noto-sans-sc',
          'chinese-simplified-400-normal.woff2',
        ),
        'NotoSansSC-Bold': jsdelivr(
          'noto-sans-sc',
          'chinese-simplified-700-normal.woff2',
        ),
        'NotoSansTamil-Bold': jsdelivr(
          'noto-sans-tamil',
          'tamil-700-normal.woff2',
        ),
        NotoSansTC: jsdelivr(
          'noto-sans-tc',
          'chinese-traditional-400-normal.woff2',
        ),
        'NotoSansTC-Bold': jsdelivr(
          'noto-sans-tc',
          'chinese-traditional-700-normal.woff2',
        ),
        'NotoSansTelugu-Bold': jsdelivr(
          'noto-sans-telugu',
          'telugu-700-normal.woff2',
        ),
        'NotoSerifArmenian-Bold': jsdelivr(
          'noto-serif-armenian',
          'armenian-700-normal.woff2',
        ),
        'NotoSerifBengali-Bold': jsdelivr(
          'noto-serif-bengali',
          'bengali-700-normal.woff2',
        ),
        'NotoSerifDevanagari-Bold': jsdelivr(
          'noto-serif-devanagari',
          'devanagari-700-normal.woff2',
        ),
        'NotoSerifGujarati-Bold': jsdelivr(
          'noto-serif-gujarati',
          'gujarati-700-normal.woff2',
        ),
        'NotoSerifHebrew-Bold': jsdelivr(
          'noto-serif-hebrew',
          'hebrew-700-normal.woff2',
        ),
        'NotoSerifKannada-Bold': jsdelivr(
          'noto-serif-kannada',
          'kannada-700-normal.woff2',
        ),
        'NotoSerifKhmer-Bold': jsdelivr(
          'noto-serif-khmer',
          'khmer-700-normal.woff2',
        ),
        'NotoSerifSinhala-Bold': jsdelivr(
          'noto-serif-sinhala',
          'sinhala-700-normal.woff2',
        ),
        // No hardcoded fallback here either: these paths are versioned
        // (e.g. /1.000/, /1.029/) and the website bumps that version
        // periodically, so a baked-in URL inevitably goes stale. Discovered
        // dynamically via updateYeartextFontUrls(), same as the other
        // WT/Manna yeartext fonts below.
        'Wt-BaeumMyungjo': state.yeartextFontUrls['Wt-BaeumMyungjo'] ?? '',
        'Wt-ClearText-Bold': state.yeartextFontUrls['Wt-ClearText-Bold'] ?? '',
        ...state.yeartextFontUrls,
      } as Record<FontName, string>;
    },
  },
  persist: {
    afterHydrate: (ctx) => {
      restoreSavedState(ctx.store.$state as Store);
    },
    // jwMepsLanguages stays persisted despite being refetchable: refetching
    // it means downloading and extracting JW Library (see getJwMepsInfo),
    // which would otherwise run on every launch instead of every few months.
    omit: ['jwBibleFiles'],
    storage: jwStoreStorage,
  },
  state: (): Store => {
    return {
      jwBibleFiles: {},
      jwIconsUrl: '',
      jwLanguages: { list: [], updated: oldDate },
      jwMepsLanguages: { list: [], updated: oldDate },
      jwSongs: {},
      lookupPeriod: {},
      mediaVersions: {},
      memorials: {},
      urlVariables: {
        base: 'jw.org',
        mediator: 'https://b.jw-cdn.org/apis/mediator',
        pubMedia: 'https://b.jw-cdn.org/apis/pub-media/GETPUBMEDIALINKS',
      },
      yeartextFontUrls: {},
      yeartexts: {},
    };
  },
});
