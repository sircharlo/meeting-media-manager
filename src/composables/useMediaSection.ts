import type {
  MediaItem,
  MediaSectionIdentifier,
  MediaSectionWithConfig,
} from 'src/types';

import {
  CUSTOM_MEDIA_SECTIONS_ID,
  standardSections,
} from 'src/constants/media';
import {
  findMediaSection,
  getOrCreateMediaSection,
} from 'src/helpers/media-sections';
import { log } from 'src/shared/vanilla';
import { useCurrentStateStore } from 'src/stores/current-state';
import { computed, ref, watch } from 'vue';

// A group with children renders nothing (see MediaGroup's root v-if) once
// every one of its children is hidden, even though the group item itself
// was never marked hidden - so it must count as hidden here too, or the
// section-level indicators in useMediaSection go stale the moment that
// happens.
const isItemEffectivelyHidden = (item: MediaItem) =>
  item.hidden || // NOSONAR: boolean OR, not a default
  (!!item.children?.length && item.children.every((child) => child.hidden));

// The groups the user opened or closed, by profile, day and group, until M³
// closes: a list starts over whenever its number of items changes.
const groupsLeftByUser = new Map<string, boolean>();

export function useMediaSection(mediaList: MediaSectionWithConfig) {
  const currentStateStore = useCurrentStateStore();
  const selectedDateObject = computed(
    () => currentStateStore.selectedDateObject,
  );

  const sectionData = ref<MediaSectionWithConfig>();

  // Watch for changes in selectedDateObject or mediaList.config.uniqueId to update sectionData
  watch(
    [selectedDateObject, () => mediaList.config?.uniqueId],
    ([newSelectedDateObject, newUniqueId]) => {
      if (newSelectedDateObject?.mediaSections && newUniqueId) {
        sectionData.value = findMediaSection(
          newSelectedDateObject.mediaSections,
          newUniqueId,
        );
      }
    },
    { immediate: true },
  );

  // Get visible items (filtered out hidden items)
  const visibleItems = computed(() => {
    return sectionData.value?.items?.filter((item) => !item.hidden) || [];
  });

  const someItemsAreHidden = computed(() => {
    return (
      sectionData.value?.items?.some((item) => isItemEffectivelyHidden(item)) ??
      false
    );
  });

  const allItemsAreHidden = computed(() => {
    const items = sectionData.value?.items;
    return (
      !!items?.length && items.every((item) => isItemEffectivelyHidden(item))
    );
  });

  // Check if section is empty
  const isEmpty = computed(() => {
    return (sectionData.value?.items?.length ?? 0) === 0;
  });

  const hasAddMediaButton = computed(() => {
    const uniqueId = mediaList.config?.uniqueId;
    if (!uniqueId) return false;

    const configuredSections =
      currentStateStore.currentSettings?.addMediaButtonSections;
    if (!configuredSections) return false;

    if (uniqueId === 'imported-media' || uniqueId.startsWith('custom-')) {
      return configuredSections.includes(CUSTOM_MEDIA_SECTIONS_ID);
    }

    return configuredSections.includes(uniqueId);
  });

  // Check if this is a song button section
  const isSongButton = computed(() => {
    if (!mediaList.config) return false;
    if (someItemsAreHidden.value) return false;
    const sectionSometimesContainSongs = ['circuit-overseer', 'pt'].includes(
      mediaList.config.uniqueId,
    );
    return !sectionContainsSongs.value && sectionSometimesContainSongs;
  });

  // Get section config from the new structure
  const sectionConfig = computed(() => {
    return sectionData.value?.config || null;
  });

  // Check if this is a custom section (not a standard meeting section)
  const isCustomSection = computed(() => {
    return !standardSections.includes(mediaList.config?.uniqueId || '');
  });

  // Check if section contains songs
  const sectionContainsSongs = computed(() => {
    const currentSongbook = currentStateStore.currentSongbook;
    if (!currentSongbook?.pub) return false;

    return visibleItems.value.some(
      (m) =>
        m.streamUrl?.includes(currentSongbook?.pub) || // NOSONAR: boolean OR, not a default
        m.fileUrl?.includes(currentSongbook?.pub),
    );
  });

  // Check if this is a public talk or circuit overseer section without songs
  const isPublicTalkOrCircuitOverseerWithoutSongs = computed(() => {
    const isPublicTalkSection = mediaList.config?.uniqueId === 'pt';
    const isCircuitOverseerSection =
      mediaList.config?.uniqueId === 'circuit-overseer';
    const sectionContainsAtLeastOneSong = visibleItems.value.some(
      (m) => m.streamUrl?.includes('sjj') || m.fileUrl?.includes('sjj'), // NOSONAR: boolean OR, not a default
    );
    const result =
      (isPublicTalkSection || isCircuitOverseerSection) &&
      !sectionContainsAtLeastOneSong;
    return result;
  });

  // Get all custom sections for ordering
  const customSections = computed(() => {
    if (!selectedDateObject.value?.mediaSections) return [];
    return selectedDateObject.value.mediaSections
      .filter((section) => {
        return !standardSections.includes(section.config.uniqueId);
      })
      .map((section) => ({
        config: section.config,
        items: section.items,
        uniqueId: section.config.uniqueId,
      }));
  });

  const currentIndex = computed(() => {
    const index = customSections.value.findIndex(
      (s) => s.uniqueId === mediaList.config?.uniqueId,
    );
    return index;
  });

  const isFirst = computed(() => {
    const result = currentIndex.value === 0;
    return result;
  });

  const isLast = computed(() => {
    const result = currentIndex.value === customSections.value.length - 1;
    return result;
  });

  // UI state
  const isRenaming = ref(false);
  const expandedGroups = ref<Record<string, boolean>>({});

  const getGroupKey = (uniqueId: string) =>
    [
      currentStateStore.currentCongregation,
      currentStateStore.selectedDate,
      uniqueId,
    ].join('|');

  const setGroupExpanded = (uniqueId: string, expanded: boolean) => {
    expandedGroups.value[uniqueId] = expanded;
    groupsLeftByUser.set(getGroupKey(uniqueId), expanded);
  };

  // Initialize expanded groups
  watch(
    () => [sectionData.value?.items, selectedDateObject.value?.date], // Use sectionData.value?.items
    (newValues, oldValues) => {
      const [items, newDate] = newValues || [];
      const [, oldDate] = oldValues || [];

      if (newDate === oldDate || !Array.isArray(items)) return;

      log(
        '🔄 Updating expanded groups for section:',
        'mediaSections',
        'debug',
        {
          itemCount: items.length,
          sectionId: mediaList.config?.uniqueId,
        },
      );

      expandedGroups.value = items.reduce(
        (acc, item) => {
          if (item.children?.length && item.extractCaption) {
            acc[item.uniqueId] =
              groupsLeftByUser.get(getGroupKey(item.uniqueId)) ?? !!item.cbs;
            log(
              '📂 Setting expanded state for group:',
              'mediaSections',
              'debug',
              {
                expanded: acc[item.uniqueId],
                hasChildren: !!item.children?.length,
                hasExtractCaption: !!item.extractCaption,
                uniqueId: item.uniqueId,
              },
            );
          }
          return acc;
        },
        {} as Record<string, boolean>,
      );

      log('✅ Expanded groups updated:', 'mediaSections', 'debug', {
        expandedGroups: expandedGroups.value,
        sectionId: mediaList.config?.uniqueId,
      });
    },
    { immediate: true },
  );

  // Actions
  const updateSectionLabel = (label: string) => {
    log('🏷️ Updating section label:', 'mediaSections', 'debug', {
      hasCustomSections: !!selectedDateObject.value?.mediaSections,
      newLabel: label,
      sectionId: mediaList.config?.uniqueId,
    });

    if (!sectionData.value?.config || !isCustomSection.value) {
      log(
        '⚠️ No custom sections found for label update',
        'mediaSections',
        'warn',
      );
      return;
    }

    const oldLabel = sectionData.value.config.label;
    sectionData.value.config.label = label;
    log('✅ Section label updated:', 'mediaSections', 'log', {
      newLabel: label,
      oldLabel,
      sectionId: mediaList.config?.uniqueId,
    });
  };

  const updateSectionColor = (bgColor: string) => {
    log('🎨 Updating section color:', 'mediaSections', 'debug', {
      hasCustomSections: !!selectedDateObject.value?.mediaSections,
      newColor: bgColor,
      sectionId: mediaList.config?.uniqueId,
    });

    if (!sectionData.value?.config || !isCustomSection.value) {
      log(
        '⚠️ No custom sections found for color update',
        'mediaSections',
        'warn',
      );
      return;
    }

    const oldColor = sectionData.value.config.bgColor;
    sectionData.value.config.bgColor = bgColor;
    log('✅ Section color updated:', 'mediaSections', 'log', {
      newColor: bgColor,
      oldColor,
      sectionId: mediaList.config?.uniqueId,
    });
  };

  const updateSectionRepeat = (repeat: boolean, interval?: number) => {
    log('🔄 Updating section repeat:', 'mediaSections', 'debug', {
      hasCustomSections: !!selectedDateObject.value?.mediaSections,
      newInterval: interval,
      newRepeat: repeat,
      sectionId: mediaList.config?.uniqueId,
    });

    if (!sectionData.value?.config || !isCustomSection.value) {
      log(
        '⚠️ No custom sections found for repeat update',
        'mediaSections',
        'warn',
        selectedDateObject.value?.mediaSections,
        isCustomSection.value,
      );
      return;
    }

    const oldRepeat = sectionData.value.config.repeat;
    const oldInterval = sectionData.value.config.repeatInterval;
    sectionData.value.config.repeat = repeat;
    if (interval !== undefined) {
      sectionData.value.config.repeatInterval = interval;
    }
    log('✅ Section repeat updated:', 'mediaSections', 'log', {
      newInterval: interval,
      newRepeat: repeat,
      oldInterval,
      oldRepeat,
      sectionId: mediaList.config?.uniqueId,
    });
  };

  const moveSection = (direction: 'down' | 'up') => {
    log('📦 Moving section:', 'mediaSections', 'debug', {
      direction,
      hasCustomSections: !!selectedDateObject.value?.mediaSections,
      sectionId: mediaList.config?.uniqueId,
    });

    if (!selectedDateObject.value?.mediaSections || !isCustomSection.value) {
      log('⚠️ No custom sections found for move', 'mediaSections', 'warn');
      return;
    }

    const sections = customSections.value;
    const currentIndex = sections.findIndex(
      (s) => s.uniqueId === mediaList.config?.uniqueId,
    );

    if (currentIndex === -1) {
      log(
        '⚠️ Section not found for move:',
        'mediaSections',
        'warn',
        mediaList.config?.uniqueId,
      );
      return;
    }

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;

    if (newIndex < 0 || newIndex >= sections.length) {
      log('⚠️ Cannot move section: out of bounds', 'mediaSections', 'warn');
      return;
    }

    // Find standard and custom sections
    const standardSectionsList = selectedDateObject.value.mediaSections.filter(
      (section) => standardSections.includes(section.config.uniqueId),
    );

    const customSectionsList = selectedDateObject.value.mediaSections.filter(
      (section) => !standardSections.includes(section.config.uniqueId),
    );

    // Reorder custom sections
    const reorderedCustomSections = [...customSectionsList];
    const [movedSection] = reorderedCustomSections.splice(currentIndex, 1);
    if (movedSection) {
      reorderedCustomSections.splice(newIndex, 0, movedSection);
    }

    // Rebuild mediaSections with new order (standard sections first, then custom)
    selectedDateObject.value.mediaSections = [
      ...standardSectionsList,
      ...reorderedCustomSections,
    ];

    log('✅ Section moved:', 'mediaSections', 'log', {
      direction,
      fromIndex: currentIndex,
      sectionId: mediaList.config?.uniqueId,
      toIndex: newIndex,
    });
  };

  const deleteSection = () => {
    log('🗑️ Deleting section:', 'mediaSections', 'debug', {
      hasCustomSections: !!selectedDateObject.value?.mediaSections,
      sectionId: mediaList.config?.uniqueId,
    });

    if (!selectedDateObject.value?.mediaSections || !isCustomSection.value) {
      log('⚠️ No custom sections found for deletion', 'mediaSections', 'warn');
      return;
    }

    if (sectionData.value) {
      // Use sectionData.value
      // Move all items to additional section
      const itemsToMove = sectionData.value.items;
      if (!itemsToMove) return;
      const additionalSection = getOrCreateMediaSection(
        selectedDateObject.value.mediaSections,
        'imported-media',
      );
      additionalSection.items ??= [];
      additionalSection.items.push(...itemsToMove);

      // Empty the section
      if (sectionData.value.items) {
        sectionData.value.items = [];
      }

      // Remove the section from mediaSections
      const index = selectedDateObject.value.mediaSections.findIndex(
        (s) => s.config.uniqueId === mediaList.config?.uniqueId,
      );
      if (index > -1) {
        selectedDateObject.value.mediaSections.splice(index, 1);
      }

      log('✅ Section deleted:', 'mediaSections', 'log', {
        itemsMoved: itemsToMove.length,
        sectionId: mediaList.config?.uniqueId,
      });
    } else {
      log(
        '⚠️ Section not found for deletion:',
        'mediaSections',
        'warn',
        mediaList.config?.uniqueId,
      );
    }
  };

  const addSong = (section: MediaSectionIdentifier | undefined) => {
    log('🎵 Adding song to section:', 'mediaSections', 'debug', {
      section,
      sectionId: mediaList.config?.uniqueId,
    });

    if (!section) {
      log('⚠️ No section specified for song addition', 'mediaSections', 'warn');
      return;
    }

    // Dispatch a custom event to open the song picker dialog
    // This will be handled by HeaderCalendar.vue which has the DialogSongPicker component
    globalThis.dispatchEvent(
      new CustomEvent('openSongPicker', {
        detail: { section },
      }),
    );
  };

  return {
    addSong,
    allItemsAreHidden,
    currentIndex,
    customSections,
    deleteSection,
    expandedGroups,
    hasAddMediaButton,
    isCustomSection,
    isEmpty,
    isFirst,
    isLast,
    isPublicTalkOrCircuitOverseerWithoutSongs,
    isRenaming,
    isSongButton,
    moveSection,
    sectionConfig,
    sectionContainsSongs,
    sectionData,
    setGroupExpanded,
    someItemsAreHidden,
    updateSectionColor,
    updateSectionLabel,
    updateSectionRepeat,
    visibleItems,
  };
}
