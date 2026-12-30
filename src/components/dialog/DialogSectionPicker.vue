<template>
  <BaseDialog v-model="dialogValue" :dialog-id="dialogId">
    <q-card class="round-card section-picker-card">
      <q-card-section
        class="row items-center no-wrap text-bigger text-semibold text-primary q-pb-none"
      >
        <div class="icon-chip q-mr-sm">
          <q-icon name="mmm-additional-media" size="xs" />
        </div>
        {{ title }}
      </q-card-section>
      <q-card-section class="q-pa-sm section-picker-list">
        <div class="row">
          <div
            v-for="section in availableSections"
            :key="section.config?.uniqueId"
            class="col-12 q-mt-sm"
          >
            <fieldset
              v-if="hasPlaces(section)"
              class="places"
              :style="{ '--part-color': getAccentColor(section) }"
            >
              <legend class="media-part-label text-weight-bold q-px-sm q-pb-xs">
                {{ getSectionLabel(section) }}
              </legend>
              <template v-for="row in getRows(section)" :key="row.key">
                <form
                  v-if="row.key === 'wt-end'"
                  class="place-btn q-mb-xs row items-center no-wrap q-px-md q-py-xs"
                  @submit.prevent="selectParagraph"
                >
                  <label class="col" for="section-picker-paragraph">
                    {{ t('another-paragraph') }}
                  </label>
                  <q-input
                    v-model.number="paragraph"
                    class="paragraph-input"
                    dense
                    for="section-picker-paragraph"
                    max="99"
                    min="1"
                    outlined
                    type="number"
                  />
                  <q-btn
                    class="q-ml-sm"
                    color="primary"
                    :disable="!isParagraph"
                    flat
                    :label="t(moving ? 'move' : 'add')"
                    type="submit"
                  />
                </form>
                <q-btn
                  align="left"
                  class="place-btn full-width q-mb-xs"
                  :class="{ 'text-italic': row.edge }"
                  :data-autofocus="row.key === preselectedKey || undefined"
                  flat
                  no-caps
                  @click="selectSection(section.config.uniqueId, row.place)"
                >
                  <span class="col text-left">{{ row.label }}</span>
                  <span class="q-ml-md text-caption text-no-wrap">
                    {{ row.caption }}
                  </span>
                </q-btn>
              </template>
            </fieldset>
            <!-- A section that isn't divided, among others that are -->
            <q-btn
              v-else-if="hasDividedSections"
              align="left"
              class="place-btn full-width q-mb-xs"
              :data-autofocus="
                section.config.uniqueId === preselectedKey || undefined
              "
              flat
              no-caps
              :style="{ '--part-color': getAccentColor(section) }"
              @click="selectSection(section.config.uniqueId)"
            >
              <span class="col media-part-label text-left text-weight-bold">
                {{ getSectionLabel(section) }}
              </span>
              <span class="q-ml-md text-caption text-no-wrap">
                {{ getCountLabel(countOwnMedia(section)) }}
              </span>
            </q-btn>
            <q-btn
              v-else
              class="section-btn"
              :class="`bg-${section.config?.uniqueId} full-width`"
              flat
              :icon="
                section.config?.jwIconKeyword
                  ? undefined
                  : 'mmm-additional-media'
              "
              size="md"
              :style="`background-color: ${section.config?.bgColor}; color: ${
                getTextColor(section) || 'white'
              }`"
              @click="selectSection(section.config?.uniqueId || '')"
            >
              <template #default>
                <span
                  v-if="section.config?.jwIconKeyword"
                  class="jw-icon q-mr-sm"
                >
                  {{ getJwIconFromKeyword(section.config.jwIconKeyword) }}
                </span>
                {{ getSectionLabel(section) }}
              </template>
            </q-btn>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </BaseDialog>
</template>

<script setup lang="ts">
import type {
  MediaPlace,
  MediaSectionIdentifier,
  MediaSectionWithConfig,
} from 'src/types';

import { useEventListener } from '@vueuse/core';
import BaseDialog from 'components/dialog/BaseDialog.vue';
import { storeToRefs } from 'pinia';
import { useQuasar } from 'quasar';
import { getMeetingSections } from 'src/constants/media';
import { isCoWeek, isMeetingDay, isWeMeetingDay } from 'src/helpers/date';
import { getJwIconFromKeyword } from 'src/helpers/fonts';
import { getMediaPlaceChoices, getTitledParts } from 'src/helpers/media-place';
import {
  getSectionAccentColor,
  getTextColor,
} from 'src/helpers/media-sections';
import { useCurrentStateStore } from 'stores/current-state';
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const $q = useQuasar();

const props = defineProps<{
  dialogId: string;
  files: (File | string)[];
  modelValue: boolean;
  /** For media already listed, to move it. */
  moving?: boolean;
}>();

const emit = defineEmits<{
  'section-selected': [section: MediaSectionIdentifier, place?: MediaPlace];
  'update:modelValue': [value: boolean];
}>();

const currentState = useCurrentStateStore();
const { selectedDateObject } = storeToRefs(currentState);

const dialogValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

const availableSections = computed(() => {
  const sections = Object.values(selectedDateObject.value?.mediaSections || {})
    .filter((section) => section.config)
    .filter((section) => {
      if (!section.config) return false;
      if (isMeetingDay(selectedDateObject.value?.date)) {
        return getMeetingSections(
          isWeMeetingDay(selectedDateObject.value?.date) ? 'we' : 'mw',
          isCoWeek(selectedDateObject.value?.date),
        ).includes(section.config?.uniqueId || '');
      }
      return true;
    });

  // Sort sections by the order they appear in getMeetingSections
  if (
    selectedDateObject.value?.date &&
    isMeetingDay(selectedDateObject.value.date)
  ) {
    const meetingSections = getMeetingSections(
      isWeMeetingDay(selectedDateObject.value.date) ? 'we' : 'mw',
      isCoWeek(selectedDateObject.value.date),
    );

    sections.sort((a, b) => {
      const aIndex = meetingSections.indexOf(a.config?.uniqueId || '');
      const bIndex = meetingSections.indexOf(b.config?.uniqueId || '');

      // If both sections are in the meeting sections array, sort by their position
      if (aIndex !== -1 && bIndex !== -1) {
        return aIndex - bIndex;
      }

      // If only one is in the meeting sections array, prioritize it
      if (aIndex !== -1) return -1;
      if (bIndex !== -1) return 1;

      // If neither is in the meeting sections array, maintain original order
      return 0;
    });
  }

  return sections;
});

const getSectionLabel = (section: MediaSectionWithConfig) => {
  const config = section.config;
  if (!config) return '';

  if (
    !config.label &&
    (config.uniqueId === 'imported-media' ||
      config.uniqueId?.startsWith('custom-'))
  ) {
    return t('imported-media');
  }

  return config.label || t(config.uniqueId || ''); // NOSONAR: '' means not set
};

// ---------------------------------------------------------------------------
// The parts of the midweek meeting, or the paragraphs of the study
// ---------------------------------------------------------------------------

interface PlaceRow {
  caption: string;
  /** Before or after all the others. */
  edge?: boolean;
  key: string;
  label: string;
  place: MediaPlace;
}

const getPlaces = (section: MediaSectionWithConfig) =>
  getMediaPlaceChoices(selectedDateObject.value, section.config.uniqueId);

// The study always has paragraphs, even if none of its media goes with one.
const hasPlaces = (section: MediaSectionWithConfig) =>
  section.config.uniqueId === 'wt' || getPlaces(section).length > 0;

const hasDividedSections = computed(() =>
  availableSections.value.some(hasPlaces),
);

const getCountLabel = (count: number) =>
  t('media-items-count', { count }, count);

const countOwnMedia = ({ items }: MediaSectionWithConfig) =>
  (items ?? []).filter((item) => !item.hidden && item.tag?.type !== 'song')
    .length;

const getParagraphsLabel = (paragraphs: string) =>
  /^\d+$/.test(paragraphs)
    ? t('paragraph-number', { value: paragraphs })
    : t('paragraph-numbers', { value: paragraphs });

const getRows = (section: MediaSectionWithConfig): PlaceRow[] => {
  const { uniqueId } = section.config;
  const isStudy = uniqueId === 'wt';
  const rows = getPlaces(section).map(
    ({ count, paragraphs, place, title: partTitle }): PlaceRow => ({
      caption: getCountLabel(count),
      key: `${uniqueId}-${paragraphs ?? partTitle}`,
      label: paragraphs ? getParagraphsLabel(paragraphs) : (partTitle ?? ''),
      place,
    }),
  );
  return [
    {
      caption: t(isStudy ? 'before-all-paragraphs' : 'before-all-parts'),
      edge: true,
      key: `${uniqueId}-start`,
      label: t('at-the-beginning'),
      place: { at: 'start' },
    },
    ...rows,
    {
      caption: t(isStudy ? 'after-all-paragraphs' : 'after-all-parts'),
      edge: true,
      key: `${uniqueId}-end`,
      label: t('at-the-end'),
      place: { at: 'end' },
    },
  ];
};

const getAccentColor = (section: MediaSectionWithConfig) =>
  getSectionAccentColor(
    section.config.uniqueId,
    selectedDateObject.value,
    $q.dark.isActive,
  );

const titledParts = computed(() => getTitledParts(selectedDateObject.value));

const title = computed(() => {
  if (props.moving) return t('move-media-where');
  if (isWeMeetingDay(selectedDateObject.value?.date)) {
    return t('where-does-it-go');
  }
  const hasParts = availableSections.value.some(
    (section) => getPlaces(section).length > 0,
  );
  return t(hasParts ? 'which-part-is-it-for' : 'choose-section-for-files');
});

// What Enter chooses: the public talk, or else the first part.
const preselectedKey = computed(() => {
  if (isWeMeetingDay(selectedDateObject.value?.date)) return 'pt';
  const first = availableSections.value
    .flatMap(getRows)
    .find(({ edge }) => !edge);
  return first?.key;
});

const selectSection = (section: MediaSectionIdentifier, place?: MediaPlace) => {
  emit('section-selected', section, place);
  dialogValue.value = false;
};

const paragraph = ref<null | number | string>(null);
const isParagraph = computed(
  () =>
    typeof paragraph.value === 'number' &&
    Number.isInteger(paragraph.value) &&
    paragraph.value > 0 &&
    paragraph.value < 100,
);

const selectParagraph = () => {
  if (!isParagraph.value) return;
  selectSection('wt', { paragraphs: String(paragraph.value) });
};

// A part's number in the program chooses it.
useEventListener(globalThis, 'keydown', (event: KeyboardEvent) => {
  if (!dialogValue.value || event.target instanceof HTMLInputElement) return;
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  if (!/^[1-9]$/.test(event.key)) return;
  const part =
    selectedDateObject.value?.program?.parts?.[Number(event.key) - 1];
  const section = availableSections.value.find((available) =>
    getPlaces(available).some(
      ({ place }) => 'part' in place && place.part.part === part?.part,
    ),
  );
  if (!part || !section || !titledParts.value.includes(part)) return;
  event.preventDefault();
  selectSection(section.config.uniqueId, { part });
});

watch(dialogValue, (isOpen) => {
  if (isOpen) paragraph.value = null;
});
</script>

<style lang="scss" scoped>
.section-picker-card {
  // Only the list scrolls, under the title.
  display: flex;
  flex-direction: column;
  margin: 16px;
  max-width: 520px;
  overflow: hidden;
  width: 100%;
}

.section-picker-list {
  overflow-y: auto;
}

.places {
  border: 0;
  margin: 0;
  min-width: 0;
  padding: 0;
}

.place-btn {
  background: color-mix(in srgb, var(--part-color) 9%, transparent);
  border-radius: 8px;
}

// What Enter chooses. A shadow: Quasar removes its buttons' outlines.
.place-btn:focus {
  box-shadow:
    inset 0 0 0 2px white,
    0 0 0 3px var(--q-primary);
}

.paragraph-input {
  width: 80px;
}

.section-btn {
  flex: 1;
  min-width: 80px;
  border-radius: 8px;
  transition:
    box-shadow 0.2s ease,
    transform 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  }
}

// Only the shadow, which doesn't move, marks the hover then.
@media (prefers-reduced-motion: reduce) {
  .section-btn {
    transition: box-shadow 0.2s ease;

    &:hover {
      transform: none;
    }
  }
}
</style>
