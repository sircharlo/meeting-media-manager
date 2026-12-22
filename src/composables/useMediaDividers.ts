import type {
  MediaDivider,
  MediaItem,
  MediaSectionIdentifier,
} from 'src/types';

import { storeToRefs } from 'pinia';
import { findMediaSection } from 'src/helpers/media-sections';
import { log } from 'src/shared/vanilla';
import { useCurrentStateStore } from 'stores/current-state';
import { computed } from 'vue';

// Helper function to get sort order
const getSortOrder = (item: MediaDivider | MediaItem): number => {
  return typeof item.sortOrderOriginal === 'number'
    ? item.sortOrderOriginal
    : 0;
};

export function useMediaDividers(sectionId?: MediaSectionIdentifier) {
  const currentState = useCurrentStateStore();
  const { selectedDateObject } = storeToRefs(currentState);

  // Get dividers for this section
  const sectionDividers = computed(() => {
    if (!sectionId || !selectedDateObject.value?.mediaSections) return [];
    const media = findMediaSection(
      selectedDateObject.value?.mediaSections,
      sectionId,
    )?.items;
    if (!media) return [];

    return media
      .filter((item) => item.type === 'divider')
      .map(
        (item) =>
          ({
            bgColor: item.bgColor,
            id: item.uniqueId,
            section: sectionId,
            sortOrderOriginal: item.sortOrderOriginal,
            textColor: item.textColor,
            title: item.title,
            uniqueId: item.uniqueId,
          }) as MediaDivider,
      )
      .sort((a, b) => getSortOrder(a) - getSortOrder(b));
  });

  // Get media items (excluding dividers) for this section
  const sectionMediaItems = computed(() => {
    if (!sectionId || !selectedDateObject.value?.mediaSections) return [];
    const media = findMediaSection(
      selectedDateObject.value?.mediaSections,
      sectionId,
    )?.items;
    if (!media) return [];

    return media
      .filter((item) => item.type !== 'divider')
      .sort((a, b) => getSortOrder(a) - getSortOrder(b));
  });

  // Create a new divider
  const addDivider = (title?: string, addToTop = true) => {
    if (!selectedDateObject.value?.mediaSections) return;
    if (!sectionId) return;

    // Get section-specific media items to determine proper position
    const sectionMedia = findMediaSection(
      selectedDateObject.value.mediaSections,
      sectionId,
    );
    if (!sectionMedia?.items) return;
    const sectionMediaCount = sectionMedia.items.length;

    log(
      `🔍 Adding divider to ${sectionId} ${addToTop ? 'at top' : 'at bottom'}`,
      'dividers',
    );

    const newDivider: MediaItem = {
      sortOrderOriginal: addToTop ? 0 : sectionMediaCount,
      source: 'additional',
      title: title ?? '',
      type: 'divider',
      uniqueId: `divider_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`, // NOSONAR: local list-item id (with a timestamp), not a secret
    };

    // Add divider to the section
    if (!sectionMedia?.items) return;

    if (addToTop) {
      sectionMedia.items.unshift(newDivider);
    } else {
      sectionMedia.items.push(newDivider);
    }

    log(
      `✅ Divider added: ${newDivider.uniqueId} ${addToTop ? 'at top' : 'at bottom'}`,
      'dividers',
    );
  };

  // Update divider title
  const updateDividerTitle = (dividerId: string, newTitle: string) => {
    if (!sectionId || !selectedDateObject.value?.mediaSections || !dividerId)
      return;
    const media = findMediaSection(
      selectedDateObject.value?.mediaSections,
      sectionId,
    )?.items;
    if (!media) return;

    const divider = media.find(
      (item) => item.uniqueId === dividerId && item.type === 'divider',
    );

    if (!divider) return;

    divider.title = newTitle;
    log(`✅ Divider title updated: ${dividerId}`, 'dividers');
  };

  // Update divider colors
  const updateDividerColors = (
    dividerId: string,
    bgColor: string,
    textColor: string,
  ) => {
    if (!sectionId || !selectedDateObject.value?.mediaSections || !dividerId)
      return;
    const media = findMediaSection(
      selectedDateObject.value?.mediaSections,
      sectionId,
    )?.items;
    if (!media) return;

    const divider = media.find(
      (item) => item.uniqueId === dividerId && item.type === 'divider',
    );

    if (!divider) return;

    divider.bgColor = bgColor;
    divider.textColor = textColor;
    log(
      `✅ Divider colors updated: ${dividerId} ${bgColor} ${textColor}`,
      'dividers',
    );
  };

  // Delete divider
  const deleteDivider = (dividerId?: string) => {
    if (!sectionId || !selectedDateObject.value?.mediaSections || !dividerId)
      return;
    const media = findMediaSection(
      selectedDateObject.value?.mediaSections,
      sectionId,
    )?.items;
    if (!media) return;

    const index = media.findIndex(
      (item) => item.uniqueId === dividerId && item.type === 'divider',
    );

    if (index === -1) return;

    media.splice(index, 1);
    log(
      `✅ Divider ${dividerId} deleted from section ${sectionId}`,
      'dividers',
    );
  };

  // Move divider to new position
  const moveDivider = (dividerId: string, newPosition: number) => {
    if (!sectionId || !selectedDateObject.value?.mediaSections) return;
    const media = findMediaSection(
      selectedDateObject.value?.mediaSections,
      sectionId,
    )?.items;
    if (!media) return;

    const divider = media.find(
      (item) => item.uniqueId === dividerId && item.type === 'divider',
    );

    if (!divider) return;

    divider.sortOrderOriginal = newPosition;
    log(
      `✅ Divider ${dividerId} moved to position ${newPosition} in section ${sectionId}`,
      'dividers',
    );
  };

  return {
    addDivider,
    deleteDivider,
    moveDivider,
    sectionDividers,
    sectionMediaItems,
    updateDividerColors,
    updateDividerTitle,
  };
}
