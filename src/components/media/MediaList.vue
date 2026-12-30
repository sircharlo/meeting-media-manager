<template>
  <q-list
    :class="[
      'media-section',
      mediaList.config?.uniqueId,
      {
        custom: isCustomSection,
        'media-section--on-tv': isOnTv(zoomParts.section),
      },
    ]"
    :style="sectionStyles"
  >
    <!-- Section Header -->
    <MediaSectionHeader
      v-if="selectedDateObject"
      ref="sectionHeaderRef"
      v-model:collapsed="isCollapsed"
      :has-add-media-button="hasAddMediaButton"
      :is-custom="isCustomSection"
      :is-first="isFirst"
      :is-last="isLast"
      :is-renaming="isRenaming"
      :is-song-button="isSongButton"
      :is-zoom-on-tv="isOnTv(zoomParts.section)"
      :media-list="mediaList"
      :next-zoom-part="nextZoomPart"
      :other-zoom-parts="zoomParts.unlisted"
      :zoom-part="zoomParts.section"
      @add-divider="handleAddDivider"
      @add-song="addSong"
      @delete="deleteSection"
      @move="moveSection"
      @open-import="openImportMenu"
      @rename="handleRename"
      @update-color="updateSectionColor"
      @update-label="updateSectionLabel"
    />
    <!-- Empty State -->
    <EmptyState
      v-if="(isEmpty || someItemsAreHidden) && !pendingImportCount"
      :all-items-are-hidden="allItemsAreHidden"
      compact
      :is-dragging="isDragging"
      :selected-date="selectedDateObject"
      :some-items-are-hidden="someItemsAreHidden"
    />
    <!-- Media Items -->
    <q-slide-transition>
      <div
        v-show="!isCollapsed || hasMediaFilterTerms"
        ref="dragDropContainer"
        class="sortable-media"
        :class="{ 'drop-here': isDragging }"
        :data-list="mediaList.config?.uniqueId"
      >
        <!-- Skeleton placeholders for add-media operations still in flight -->
        <MediaItemSkeleton
          v-for="n in pendingImportCount"
          :key="`pending-import-skeleton-${n}`"
        />
        <template
          v-for="(element, index) in sortableItems"
          :key="element.uniqueId"
        >
          <!--
            One element per item: the drag and drop needs as many as there
            are items. Its part's title is in the first one's, and so are
            the titles of the parts without media that come before it.
          -->
          <div>
            <template v-if="!hasMediaFilterTerms">
              <MediaPartLabel
                v-for="part in zoomRows.before[element.uniqueId]"
                :key="part.part"
                class="media-part-heading media-part-heading--alone"
                :is-next-zoom-part="part.part === nextZoomPart"
                :section-id="mediaList.config.uniqueId"
                :style="getZoomRowStyle(part)"
                :zoom-part="part"
              />
            </template>
            <div
              :class="{
                'media-part': !!partPlaces[element.uniqueId],
                'media-part--first': partPlaces[element.uniqueId]?.first,
                'media-part--last': partPlaces[element.uniqueId]?.last,
                'media-part--on-tv': isPlaceOnTv(partPlaces[element.uniqueId]),
              }"
              :style="getPartStyle(element)"
            >
              <MediaPartLabel
                v-if="partPlaces[element.uniqueId]?.first"
                class="media-part-heading"
                :is-next-zoom-part="
                  !!nextZoomPart &&
                  zoomParts.byItem[element.uniqueId]?.part === nextZoomPart
                "
                :other="partPlaces[element.uniqueId]?.other"
                :paragraphs="partPlaces[element.uniqueId]?.paragraphs"
                :part="partPlaces[element.uniqueId]?.part"
                :section-id="mediaList.config.uniqueId"
                :zoom-part="zoomParts.byItem[element.uniqueId]"
              />
              <!-- Render dividers -->
              <MediaDivider
                v-if="element.type === 'divider'"
                :can-move-down="index < sortableItems.length - 1"
                :can-move-up="index > 0"
                :divider="element as any"
                :is-dragging="isDragging"
                @delete="handleDeleteDivider"
                @move="(delta) => moveTopLevelItem(index, delta)"
                @update:color="
                  (bgColor, textColor) =>
                    handleUpdateDividerColor(
                      element.uniqueId,
                      bgColor,
                      textColor,
                    )
                "
                @update:title="
                  (title) => handleUpdateDividerTitle(element.uniqueId, title)
                "
              />
              <!-- Render media groups -->
              <MediaGroup
                v-else-if="element.children"
                :can-move-down="index < sortableItems.length - 1"
                :can-move-up="index > 0"
                :element="element"
                :expanded="expandedGroups[element.uniqueId] ?? false"
                :is-dragging="isDragging"
                :media-filter-terms="mediaFilterTerms"
                :selected="selectedMediaItems?.includes(element.uniqueId)"
                :selected-media-items="selectedMediaItems"
                @item-clicked="
                  (payload) =>
                    emit('item-clicked', {
                      event: payload.event as MouseEvent,
                      mediaItemId: payload.mediaItemId,
                      sectionId: element.uniqueId,
                    })
                "
                @move="(delta) => moveTopLevelItem(index, delta)"
                @update:child-hidden="
                  (hidden, childUniqueId) =>
                    setChildHidden(element, childUniqueId, hidden)
                "
                @update:children-order="setChildrenOrder(element, $event)"
                @update:custom-duration="
                  (duration, childUniqueId) =>
                    updateChild(element, childUniqueId, {
                      customDuration: JSON.parse(duration) || undefined,
                    })
                "
                @update:expanded="setGroupExpanded(element.uniqueId, $event)"
                @update:hidden="setHidden(element, $event)"
                @update:relink="
                  (changes, childUniqueId) =>
                    updateChild(element, childUniqueId, changes)
                "
                @update:tag="
                  (tag, childUniqueId) =>
                    updateChild(element, childUniqueId, { tag })
                "
                @update:title="
                  (title, childUniqueId) =>
                    updateChild(element, childUniqueId, { title })
                "
              />
              <!-- Render media items -->
              <MediaItem
                v-else
                v-model:repeat="element.repeat"
                :can-move-down="index < sortableItems.length - 1"
                :can-move-up="index > 0"
                :is-dragging="isDragging"
                :media="element"
                :media-filter-terms="mediaFilterTerms"
                :paragraph-in-heading="
                  !!partPlaces[element.uniqueId]?.paragraphs
                "
                :selected="selectedMediaItems?.includes(element.uniqueId)"
                :selected-media-items="selectedMediaItems"
                @click="
                  (evt) =>
                    emit('item-clicked', {
                      event: evt as MouseEvent,
                      mediaItemId: element.uniqueId,
                      sectionId: props.mediaList.config?.uniqueId,
                    })
                "
                @move="(delta) => moveTopLevelItem(index, delta)"
                @update:custom-duration="
                  element.customDuration = JSON.parse($event) || undefined
                "
                @update:hidden="setHidden(element, $event)"
                @update:relink="Object.assign(element, $event)"
                @update:tag="element.tag = $event"
                @update:title="
                  nextTick(() => {
                    element.title = $event;
                  })
                "
              />
            </div>
          </div>
        </template>
      </div>
    </q-slide-transition>
    <!-- The parts without media after all the others -->
    <template v-if="!hasMediaFilterTerms">
      <MediaPartLabel
        v-for="part in zoomRows.end"
        :key="part.part"
        class="media-part-heading media-part-heading--alone"
        :is-next-zoom-part="part.part === nextZoomPart"
        :section-id="mediaList.config.uniqueId"
        :style="getZoomRowStyle(part)"
        :zoom-part="part"
      />
    </template>

    <!-- Add Divider Dialog -->
    <DialogAddDivider
      v-model="showAddDividerDialog"
      :dialog-id="`add-divider-${mediaList.config?.uniqueId}`"
      @ok="handleAddDividerResult"
    />
  </q-list>
</template>

<script setup lang="ts">
import type {
  MediaItem as MediaItemType,
  MediaSectionWithConfig,
} from 'src/types';

import DialogAddDivider from 'components/dialog/DialogAddDivider.vue';
import { storeToRefs } from 'pinia';
import { useQuasar } from 'quasar';
import {
  type MediaDrop,
  type MediaTitleTarget,
  takeMediaDrop,
  useMediaDragAndDrop,
} from 'src/composables/useMediaDragAndDrop';
import { useMediaSection } from 'src/composables/useMediaSection';
import {
  getTitledParts,
  joinNeighborsPlace,
  moveMediaToPlace,
} from 'src/helpers/media-place';
import {
  getSectionAccentColor,
  getTextColor,
  saveWatchedMediaLayout,
} from 'src/helpers/media-sections';
import {
  MEDIA_LIST_RESTORED_EVENT,
  trackMediaListChange,
} from 'src/helpers/media-undo';
import {
  getMediaPartPlaces,
  getPartSection,
  type MediaPartPlace,
} from 'src/helpers/meeting-program';
import { canShowZoomParts, getNextZoomPart } from 'src/helpers/zoom-on-tv';
import {
  getDayZoomParts,
  hasWorkbookParts,
  placeZoomPartRows,
  type ZoomPartEntry,
  type ZoomPartRows,
} from 'src/helpers/zoom-parts';
import { useCurrentStateStore } from 'stores/current-state';
import { useZoomOnTvStore } from 'stores/zoom-on-tv';
import { computed, nextTick, ref, watch } from 'vue';

import EmptyState from './EmptyState.vue';
import MediaDivider from './MediaDivider.vue';
import MediaGroup from './MediaGroup.vue';
import MediaItem from './MediaItem.vue';
import MediaItemSkeleton from './MediaItemSkeleton.vue';
import MediaPartLabel from './MediaPartLabel.vue';
import MediaSectionHeader from './MediaSectionHeader.vue';

const $q = useQuasar();

const props = defineProps<{
  mediaFilterTerms?: string[];
  mediaList: MediaSectionWithConfig;
  openImportMenu: (section: string) => void;
  selectedMediaItems?: string[];
}>();

const currentState = useCurrentStateStore();
const { pendingSectionImports, selectedDateObject } = storeToRefs(currentState);

// Number of add-media operations currently in flight for this section - see
// the `pendingSectionImports` doc comment in the current-state store. Shown
// as skeleton placeholders below to bridge the gap before the real item
// appears.
const pendingImportCount = computed(
  () =>
    pendingSectionImports.value.filter(
      (sectionId) => sectionId === props.mediaList.config?.uniqueId,
    ).length,
);

// Ref to the section header
const sectionHeaderRef = ref<InstanceType<typeof MediaSectionHeader> | null>(
  null,
);

// Dialog state
const showAddDividerDialog = ref(false);

// Collapse state
const isCollapsed = ref(false);

// Use the media section composable
const {
  addSong,
  allItemsAreHidden,
  deleteSection,
  expandedGroups,
  hasAddMediaButton,
  isCustomSection,
  isEmpty,
  isFirst,
  isLast,
  isRenaming,
  isSongButton,
  moveSection,
  sectionData,
  setGroupExpanded,
  someItemsAreHidden,
  updateSectionColor,
  updateSectionLabel,
} = useMediaSection(props.mediaList);

import { useEventListener } from '@vueuse/core';
// Use the media dividers composable
import { useMediaDividers } from 'src/composables/useMediaDividers';
import { errorCatcher } from 'src/helpers/error-catcher';
import { log } from 'src/shared/vanilla';
const { addDivider, deleteDivider, updateDividerColors, updateDividerTitle } =
  useMediaDividers(props.mediaList.config?.uniqueId);

// Use the drag and drop composable - pass the reactive sectionData items directly
const { dragDropContainer, isDragging, sortableItems } = useMediaDragAndDrop(
  sectionData.value?.items || [],
  { getSelectedIds: () => props.selectedMediaItems },
);

// The items' places among those of their meeting part or paragraph. Left alone during a
// drag, whose moves would make titles come and go under the pointer.
const partPlaces = ref<Record<string, MediaPartPlace>>({});

interface SectionZoomParts {
  /** Those whose title is above their media, by the item that has it. */
  byItem: Record<string, ZoomPartEntry>;
  /** All, in program order. */
  entries: ZoomPartEntry[];
  /** Those listed without media. */
  rows: ZoomPartEntry[];
  /** The one that is the whole section: its button is in the header. */
  section?: ZoomPartEntry;
  /** Those left to the header's menu, without the workbook. */
  unlisted: ZoomPartEntry[];
}

// ---------------------------------------------------------------------------
// The section's parts: their titles, and their buttons once Zoom is set up
// ---------------------------------------------------------------------------

function getPartStyle(item: MediaItemType) {
  const place = partPlaces.value[item.uniqueId];
  if (!place) return undefined;
  return {
    '--part-color': place.part
      ? getSectionAccentColor(getPartSection(place.part.part))
      : 'var(--wt-color)',
  };
}

const zoomOnTv = useZoomOnTvStore();

const isOnTv = (part: undefined | ZoomPartEntry) =>
  !!part &&
  !!selectedDateObject.value &&
  zoomOnTv.isLive(selectedDateObject.value, part.part);

const isPlaceOnTv = (place: MediaPartPlace | undefined) =>
  !!place?.part &&
  !!selectedDateObject.value &&
  zoomOnTv.isLive(selectedDateObject.value, place.part.part);

const getZoomRowStyle = (part: ZoomPartEntry) => ({
  '--part-color': getSectionAccentColor(
    part.section,
    selectedDateObject.value,
    $q.dark.isActive,
  ),
});

const readZoomParts = (): SectionZoomParts => {
  const day = selectedDateObject.value;
  const parts: SectionZoomParts = {
    byItem: {},
    entries: [],
    rows: [],
    unlisted: [],
  };
  if (!day) return parts;
  const canShow = canShowZoomParts(day);
  const titledParts = new Set<string>(
    getTitledParts(day).map(({ part }) => part),
  );
  parts.entries = getDayZoomParts(day).filter(
    ({ part, section }) =>
      section === props.mediaList.config?.uniqueId &&
      // Without Zoom, only their titles are shown.
      (canShow || titledParts.has(part)),
  );
  parts.section = parts.entries.find(({ wholeSection }) => wholeSection);

  const titled = new Set<string>();
  for (const { uniqueId } of sortableItems.value ?? []) {
    const place = partPlaces.value[uniqueId];
    const entry = parts.entries.find(({ part }) => part === place?.part?.part);
    // Once, for a part whose media is in several places.
    if (!place?.first || !entry || titled.has(entry.part)) continue;
    titled.add(entry.part);
    parts.byItem[uniqueId] = entry;
  }

  const listsAll = hasWorkbookParts(day);
  for (const entry of parts.entries) {
    if (entry.wholeSection || titled.has(entry.part)) continue;
    const listed =
      listsAll ||
      entry.picked ||
      isOnTv(entry) ||
      !!zoomOnTv.getDoneAt(day, entry.part);
    (listed ? parts.rows : parts.unlisted).push(entry);
  }
  return parts;
};

// Without them, the list is shown as usual, with no buttons.
const zoomParts = computed<SectionZoomParts>(() => {
  try {
    return readZoomParts();
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          name: 'readZoomParts',
          sectionId: props.mediaList.config?.uniqueId,
        },
      },
    });
    return { byItem: {}, entries: [], rows: [], unlisted: [] };
  }
});

const nextZoomPart = computed(() => {
  const day = selectedDateObject.value;
  if (!zoomParts.value.entries.length || !canShowZoomParts(day)) {
    return undefined;
  }
  return getNextZoomPart(day)?.part;
});

// Left alone during a drag too, like the items' places.
const zoomRows = ref<ZoomPartRows>({ before: {}, end: [] });

const readZoomRows = (): ZoomPartRows => {
  const { entries, rows } = zoomParts.value;
  if (!rows.length) return { before: {}, end: [] };
  try {
    return placeZoomPartRows(
      selectedDateObject.value,
      sortableItems.value ?? [],
      entries,
      rows,
    );
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          name: 'readZoomRows',
          sectionId: props.mediaList.config?.uniqueId,
        },
      },
    });
    return { before: {}, end: rows };
  }
};

/**
 * Handles saving the order of watched media items to the filesystem.
 * This is only applicable when some items in the section are from the 'watched' source.
 */
function handleWatchedMediaPersistence() {
  try {
    if (!selectedDateObject.value?.mediaSections) return;
    const hasWatchedMedia = selectedDateObject.value.mediaSections.some(
      (section) => section.items?.some((item) => item.source === 'watched'),
    );
    if (!hasWatchedMedia) return;

    void saveWatchedMediaLayout(selectedDateObject.value.mediaSections);
  } catch (error) {
    // Fail gracefully - if we can't save the order file, it's not a big deal
    errorCatcher(error, {
      contexts: {
        fn: {
          mediaList: props.mediaList,
          name: 'updateMediaListItems',
          selectedDateObject: selectedDateObject.value,
          sortableItems: sortableItems.value,
        },
      },
    });
  }
}

/**
 * Updates the section data in the Pinia store to match the sorted order.
 */
let watchedMediaPersistenceQueued = false;

// Without its part, the media still stays where it was dropped.
function joinDropPlace(items: MediaItemType[], { ids }: MediaDrop) {
  if (!selectedDateObject.value) return;
  const sectionId = props.mediaList.config.uniqueId;
  try {
    joinNeighborsPlace(selectedDateObject.value, sectionId, items, ids);
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { count: ids.length, name: 'joinDropPlace', sectionId } },
    });
  }
}

function moveDropToTitle(
  { ids }: MediaDrop,
  { place, sectionId }: MediaTitleTarget,
) {
  try {
    moveMediaToPlace(selectedDateObject.value, ids, sectionId, place);
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: { count: ids.length, name: 'moveDropToTitle', sectionId },
      },
    });
  }
}

// UX-6 (full-audit-2026-09-04.md): keyboard-accessible alternative to
// @formkit/drag-and-drop's pointer-only handle, which has no
// tabindex/keyboard handler and no fallback anywhere. Reassigning
// sortableItems (rather than mutating in place) is what the existing watch
// below picks up to persist the new order, the same as a real drag does.
function moveTopLevelItem(index: number, delta: number) {
  if (!sortableItems.value) return;

  const targetIndex = index + delta;
  if (targetIndex < 0 || targetIndex >= sortableItems.value.length) return;

  const items = [...sortableItems.value];
  const [moved] = items.splice(index, 1);
  if (!moved) return;
  items.splice(targetIndex, 0, moved);
  sortableItems.value = items;
}

function queueWatchedMediaPersistence() {
  if (watchedMediaPersistenceQueued) return;

  watchedMediaPersistenceQueued = true;
  void nextTick(() => {
    watchedMediaPersistenceQueued = false;
    handleWatchedMediaPersistence();
  });
}

// Without them, the list is shown as usual, with no headings.
function readPartPlaces() {
  const sectionId = props.mediaList.config?.uniqueId;
  try {
    return getMediaPartPlaces(
      selectedDateObject.value,
      sortableItems.value ?? [],
      sectionId,
    );
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          name: 'readPartPlaces',
          program: selectedDateObject.value?.program,
          sectionId,
        },
      },
    });
    return {};
  }
}

function setChildHidden(
  group: MediaItemType,
  childUniqueId: string,
  hidden: boolean | undefined,
) {
  const child = group.children?.find((c) => c.uniqueId === childUniqueId);
  if (child) setHidden(child, hidden);
}

function setChildrenOrder(group: MediaItemType, children: MediaItemType[]) {
  trackMediaListChange('move', () => {
    group.children = children;
  });
}

// Hiding (from the item's or the group's menu) can be undone, when undo is
// turned on; showing again is what undoing it does.
function setHidden(item: MediaItemType, hidden: boolean | undefined) {
  trackMediaListChange('hide', () => {
    item.hidden = !!hidden;
  });
}

function updateChild(
  group: MediaItemType,
  childUniqueId: string,
  changes: Partial<MediaItemType>,
) {
  const child = group.children?.find((c) => c.uniqueId === childUniqueId);
  if (child) Object.assign(child, changes);
}

function updateStoreMediaOrder(items: MediaItemType[]) {
  if (!selectedDateObject.value || !props.mediaList.config) return;

  const sectionIndex = selectedDateObject.value.mediaSections.findIndex(
    (section) => section.config.uniqueId === props.mediaList.config.uniqueId,
  );

  const section = selectedDateObject.value.mediaSections[sectionIndex];
  if (!section) return;

  // A drag between two sections updates each of them here, in the same
  // update: they're recorded together, as one change to undo.
  trackMediaListChange('move', () => {
    const drop = takeMediaDrop(items);
    if (drop && !drop.target) joinDropPlace(items, drop);
    section.items = items;
    if (drop?.target) moveDropToTitle(drop, drop.target);
  });
}

// Listen for sort order reset events
useEventListener(globalThis, 'reset-sort-order', () => {
  // Reset the sortable items to the original order from mediaList.items
  if (!sortableItems.value?.length || !props.mediaList.items?.length) return;
  sortableItems.value = props.mediaList.items;
});

// An undo put this section's items back in another order: sortableItems
// keeps its own array, so take the store's again (a change of the number of
// items remounts this list anyway, see MediaCalendarPage's key).
useEventListener(globalThis, MEDIA_LIST_RESTORED_EVENT, () => {
  const items = sectionData.value?.items;
  if (items) sortableItems.value = items;
});

// Computed styles
const sectionStyles = computed(() => ({
  '--bg-color': props.mediaList.config?.bgColor || 'rgb(148, 94, 181)', // NOSONAR: '' means not set
  '--text-color': getTextColor(props.mediaList),
  '--wt-color': getSectionAccentColor(
    'wt',
    selectedDateObject.value,
    $q.dark.isActive,
  ),
}));

const hasMediaFilterTerms = computed(
  () => (props.mediaFilterTerms?.length ?? 0) > 0,
);

// Methods
const handleRename = (value: boolean) => {
  isRenaming.value = value;
};

const handleDeleteDivider = (dividerId: string) => {
  deleteDivider(dividerId);
};

const handleAddDivider = () => {
  log('🎯 handleAddDivider called', 'mediaList', 'log');
  showAddDividerDialog.value = true;
};

const handleAddDividerResult = (title?: string, addToTop?: boolean) => {
  log(
    '✅ DialogAddDivider returned title:',
    'mediaList',
    'log',
    title,
    'addToTop:',
    addToTop,
  );
  addDivider(title, addToTop);
  showAddDividerDialog.value = false;
};

const handleUpdateDividerTitle = (dividerId: string, newTitle: string) => {
  updateDividerTitle(dividerId, newTitle);
};

const handleUpdateDividerColor = (
  dividerId: string,
  bgColor: string,
  textColor: string,
) => {
  updateDividerColors(dividerId, bgColor, textColor);
};

const emit = defineEmits<{
  'item-clicked': [
    payload: {
      event: MouseEvent;
      mediaItemId: string;
      sectionId: string | undefined;
    },
  ];
}>();

defineExpose({
  expandedGroups,
  isDragging,
  sectionHeaderRef,
});

// Efficient watcher to ensure changes are persisted to the store
// Only triggers when the actual array content changes, not on every re-render
watch(
  () => [
    sortableItems.value?.map((item) => item.uniqueId).join('|'),
    isDragging.value,
  ],
  ([, isCurrentlyDragging]) => {
    if (isCurrentlyDragging) return; // Avoid updating while dragging
    if (!sectionData.value || !sortableItems.value || !selectedDateObject.value)
      return;

    // Update the section data to match the sorted order
    updateStoreMediaOrder(sortableItems.value);

    // Save section order information for watched media items
    queueWatchedMediaPersistence();
  },
  { flush: 'post' },
);

watch(
  () => (isDragging.value ? null : readPartPlaces()),
  (places) => {
    if (places) partPlaces.value = places;
  },
  { immediate: true },
);

watch(
  () => (isDragging.value ? null : readZoomRows()),
  (rows) => {
    if (rows) zoomRows.value = rows;
  },
  { immediate: true },
);
</script>

<style lang="scss" scoped>
.media-section {
  &.custom {
    .custom-text-color {
      color: var(--bg-color);
    }

    &:before {
      background-color: var(--bg-color);
    }
  }
}

.sortable-media {
  transition: background-color 0.2s ease;
}
</style>
