<template>
  <q-item
    v-if="canMoveToPlace && !reorder"
    v-close-popup
    clickable
    @click="moveToPlace"
  >
    <q-item-section avatar>
      <q-icon name="mmm-drag-n-drop" />
    </q-item-section>
    <q-item-section>
      <q-item-label>{{ moveToPlaceLabel }}</q-item-label>
    </q-item-section>
  </q-item>
  <q-item v-else-if="reorder || targetSections.length" clickable>
    <q-item-section avatar>
      <q-icon name="mmm-drag-n-drop" />
    </q-item-section>
    <q-item-section>
      <q-item-label>
        {{ reorder ? t('move') : t('move-to-section') }}
      </q-item-label>
    </q-item-section>
    <q-item-section side>
      <q-icon name="mmm-right" size="xs" />
    </q-item-section>
    <q-menu anchor="top end" hover self="top start">
      <q-list role="menu">
        <template v-if="reorder">
          <q-item
            v-close-popup="-1"
            clickable
            :disable="!canMoveUp"
            @click="emit('move', -1)"
          >
            <q-item-section avatar>
              <q-icon name="mmm-up" />
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ t('move-up') }}</q-item-label>
            </q-item-section>
          </q-item>
          <q-item
            v-close-popup="-1"
            clickable
            :disable="!canMoveDown"
            @click="emit('move', 1)"
          >
            <q-item-section avatar>
              <q-icon name="mmm-down" />
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ t('move-down') }}</q-item-label>
            </q-item-section>
          </q-item>
        </template>
        <template v-if="canMoveToPlace">
          <q-separator />
          <q-item v-close-popup="-1" clickable @click="moveToPlace">
            <q-item-section avatar>
              <q-icon name="mmm-drag-n-drop" />
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ moveToPlaceLabel }}</q-item-label>
            </q-item-section>
          </q-item>
          <q-item
            v-if="ownPlaceLabel"
            v-close-popup="-1"
            clickable
            @click="returnToPlace"
          >
            <q-item-section avatar>
              <q-icon name="mmm-reset" />
            </q-item-section>
            <q-item-section>
              <q-item-label>
                {{ t(isStudyDay ? 'return-to-place' : 'return-to-part') }}
              </q-item-label>
              <q-item-label caption>{{ ownPlaceLabel }}</q-item-label>
            </q-item-section>
          </q-item>
        </template>
        <template v-else-if="targetSections.length">
          <template v-if="reorder">
            <q-separator />
            <q-item-label header>{{ t('move-to-section') }}</q-item-label>
          </template>
          <q-item
            v-for="section in targetSections"
            :key="section.config.uniqueId"
            v-close-popup="-1"
            clickable
            @click="moveToSection(section.config.uniqueId)"
          >
            <q-item-section avatar>
              <q-avatar
                :class="{ 'jw-icon': showJwIcon(section) }"
                size="md"
                :style="getSwatchStyle(section)"
              >
                <template v-if="showJwIcon(section)">
                  {{ getJwIconFromKeyword(section.config.jwIconKeyword) }}
                </template>
                <q-icon v-else name="mmm-additional-media" size="xs" />
              </q-avatar>
            </q-item-section>
            <q-item-section>
              <q-item-label>{{
                getMediaSectionLabel(section.config)
              }}</q-item-label>
              <q-item-label v-if="section.config.documentTitle" caption>
                {{ section.config.documentTitle }}
              </q-item-label>
            </q-item-section>
          </q-item>
        </template>
      </q-list>
    </q-menu>
  </q-item>
</template>

<script setup lang="ts">
import type { MediaSectionIdentifier, MediaSectionWithConfig } from 'src/types';

import { storeToRefs } from 'pinia';
import { useQuasar } from 'quasar';
import { getJwIconFromKeyword } from 'src/helpers/fonts';
import {
  getOwnPlace,
  hasMediaPlaces,
  MOVE_MEDIA_EVENT,
  returnMediaToPlace,
} from 'src/helpers/media-place';
import {
  findMediaSection,
  getDisplayedMediaSections,
  getMediaSectionLabel,
  getMoveToSectionTargets,
  getSectionAccentColor,
  getTextColorForBgColor,
  moveMediaItemsToSection,
  saveWatchedMediaLayout,
} from 'src/helpers/media-sections';
import { trackMediaListChange } from 'src/helpers/media-undo';
import { log } from 'src/shared/vanilla';
import { useCurrentStateStore } from 'stores/current-state';
import { useDemoModeStore } from 'stores/demo-mode';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

// One "Move" entry for a media item's context menu, opening a submenu with
// Move up/Move down (when `reorder` is set) and the other sections shown for
// the day. With a multi-selection it's "Move to section" alone: a section is
// left out only when it already holds every selected item, so mixed
// selections can be gathered into any of their own sections too. On a day
// divided into parts or paragraphs, the section picker asks for one instead.
const props = defineProps<{
  canMoveDown?: boolean;
  canMoveUp?: boolean;
  // The items to move to another section: empty for a group's children,
  // which never leave their group.
  mediaIds: readonly string[];
  reorder?: boolean;
}>();

const emit = defineEmits<{
  move: [delta: number];
}>();

const { t } = useI18n();

const currentState = useCurrentStateStore();
const { selectedDateObject, selectedDayMeetingType } =
  storeToRefs(currentState);

const $q = useQuasar();
const demoMode = useDemoModeStore();

const displayedSections = computed(() =>
  getDisplayedMediaSections(
    selectedDateObject.value,
    selectedDayMeetingType.value,
  ),
);

const targetSections = computed(() =>
  getMoveToSectionTargets(displayedSections.value, props.mediaIds),
);

const canMoveToPlace = computed(
  () => props.mediaIds.length > 0 && hasMediaPlaces(selectedDateObject.value),
);

const isStudyDay = computed(() =>
  displayedSections.value.some(({ config }) => config.uniqueId === 'wt'),
);

const moveToPlaceLabel = computed(() =>
  t(isStudyDay.value ? 'move-to-place' : 'move-to-part'),
);

const moveToPlace = () => {
  globalThis.dispatchEvent(
    new CustomEvent<string[]>(MOVE_MEDIA_EVENT, {
      detail: [...props.mediaIds],
    }),
  );
};

// The part, paragraph or section the meeting gives an item that isn't there.
const ownPlaceLabel = computed(() => {
  const [mediaId] = props.mediaIds;
  if (!mediaId || props.mediaIds.length > 1) return '';
  const own = getOwnPlace(selectedDateObject.value, mediaId);
  if (!own) return '';
  if (own.part) return own.part.title;
  if (own.paragraphs) {
    return /^\d+$/.test(own.paragraphs)
      ? t('paragraph-number', { value: own.paragraphs })
      : t('paragraph-numbers', { value: own.paragraphs });
  }
  return getMediaSectionLabel(
    findMediaSection(displayedSections.value, own.sectionId)?.config,
  );
});

const returnToPlace = () => {
  const [mediaId] = props.mediaIds;
  if (mediaId) returnMediaToPlace(selectedDateObject.value, mediaId);
};

// Same as the section header's avatar: the jw-icons glyph font can't load in
// demo mode (no network), so a bundled icon stands in for it there.
const showJwIcon = (section: MediaSectionWithConfig) =>
  !!section.config.jwIconKeyword && !demoMode.enabled;

const getSwatchStyle = (section: MediaSectionWithConfig) => {
  const color = getSectionAccentColor(
    section.config.uniqueId,
    selectedDateObject.value,
    $q.dark.isActive,
  );
  return { backgroundColor: color, color: getTextColorForBgColor(color) };
};

const moveToSection = (sectionId: MediaSectionIdentifier) => {
  const day = selectedDateObject.value;
  if (!day) return;

  const movedItems = trackMediaListChange('move', () =>
    moveMediaItemsToSection(displayedSections.value, props.mediaIds, sectionId),
  );
  if (!movedItems.length) return;

  log('Moved media items to another section', 'mediaSections', 'log', {
    count: movedItems.length,
    sectionId,
  });

  // Same as a drag between sections (see MediaList's
  // handleWatchedMediaPersistence): watched-folder items keep their section
  // and order in that folder's own layout file.
  const hasWatchedMedia = day.mediaSections.some((section) =>
    section.items?.some((item) => item.source === 'watched'),
  );
  if (hasWatchedMedia) void saveWatchedMediaLayout(day.mediaSections);
};
</script>
