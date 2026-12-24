<template>
  <!-- The parts presented from Zoom, as the Zoom display setup asks for
       them: the meeting's parts by section, and the user's own. -->
  <div class="zoom-part-picker column items-center">
    <div class="zoom-part-picker__quick">
      <q-btn
        icon="mmm-check"
        :label="t('zoom-parts-select-usual')"
        no-caps
        outline
        rounded
        @click="pick(usualOptions, true)"
      />
      <q-btn
        v-if="studentOptions.length"
        icon="mmm-groups"
        :label="t('zoom-parts-select-students')"
        no-caps
        outline
        rounded
        @click="pick(studentOptions, true)"
      />
      <q-btn
        v-if="modelValue.length"
        icon="mmm-clear"
        :label="t('clear')"
        no-caps
        outline
        rounded
        @click="emit('update:modelValue', [])"
      />
    </div>

    <div
      :class="[
        'zoom-part-picker__groups',
        { 'zoom-part-picker__groups--two': groups.length < 3 },
      ]"
    >
      <div
        v-for="group in groups"
        :key="group.section"
        class="zoom-part-picker__group"
      >
        <div class="zoom-part-picker__group-head">
          <span :class="['zoom-part-picker__dot', `bg-${group.section}`]" />
          <span class="zoom-part-picker__group-name">
            {{ t(group.section) }}
          </span>
          <q-btn
            v-if="group.options.length > 1"
            class="zoom-part-picker__all"
            dense
            flat
            :label="t('zoom-parts-all')"
            no-caps
            size="sm"
            @click="pick(group.options, !isAllPicked(group.options))"
          />
        </div>
        <ZoomPartToggle
          v-for="option in group.options"
          :key="option.part"
          :maybe="option.maybe"
          :on="isPicked(option.part)"
          @toggle="pick([option], !isPicked(option.part))"
        >
          {{ formatZoomPartName(t, option, counts) }}
          <template v-if="getDetail(option)" #side>
            {{ getDetail(option) }}
          </template>
        </ZoomPartToggle>
      </div>
    </div>

    <div class="zoom-part-picker__add">
      <q-btn
        v-if="!adding"
        class="zoom-part-picker__add-button"
        icon="mmm-plus"
        :label="t('zoom-parts-add-other')"
        no-caps
        outline
        rounded
        @click="adding = true"
      />
      <div v-else class="row items-center justify-center q-gutter-sm">
        <q-input
          v-model="customName"
          autofocus
          class="zoom-part-picker__name-input"
          :dark="dark"
          dense
          outlined
          :placeholder="t('zoom-parts-custom-name')"
          @keyup.enter="addCustom"
        />
        <q-select
          v-model="customSection"
          class="zoom-part-picker__section-input"
          :dark="dark"
          dense
          emit-value
          :label="t('zoom-parts-custom-section')"
          map-options
          :options="sectionOptions"
          outlined
        />
        <q-btn
          color="primary"
          :disable="!customName.trim()"
          :label="t('add')"
          no-caps
          unelevated
          @click="addCustom"
        />
        <q-btn flat :label="t('cancel')" no-caps @click="closeForm" />
      </div>
    </div>

    <div class="zoom-part-picker__summary">
      {{
        modelValue.length
          ? t(
              'zoom-parts-summary',
              { count: modelValue.length, steps: modelValue.length * 2 },
              modelValue.length,
            )
          : t('zoom-parts-none')
      }}
    </div>
  </div>
</template>

<script setup lang="ts">
import type { MediaSectionIdentifier, TimerPartCounts } from 'src/types';

import ZoomPartToggle from 'components/dialog/ZoomPartToggle.vue';
import {
  CUSTOM_ZOOM_PART_PREFIX,
  formatZoomPartName,
  newZoomCustomPartId,
  sortZoomPartChoices,
  type ZoomPartChoice,
  type ZoomPartOption,
} from 'src/helpers/zoom-part-steps';
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';

type PickerOption = Pick<
  ZoomPartChoice & ZoomPartOption,
  'maybe' | 'minutes' | 'part' | 'partName' | 'section' | 'student'
>;

const props = defineProps<{
  /** The day's part counts, if set in the timer: they number some parts. */
  counts?: TimerPartCounts;
  /** On the Zoom display setup's dark background, whatever the theme. */
  dark?: boolean;
  modelValue: ZoomPartChoice[];
  options: ZoomPartOption[];
}>();

const emit = defineEmits<{ 'update:modelValue': [ZoomPartChoice[]] }>();

const { t } = useI18n();

// The user's own parts, picked or not: they stay listed once added.
const customs = ref<ZoomPartChoice[]>(
  props.modelValue.filter((choice) =>
    choice.part.startsWith(CUSTOM_ZOOM_PART_PREFIX),
  ),
);

const groups = computed(() => {
  const bySection = new Map<MediaSectionIdentifier, PickerOption[]>();
  const add = (option: PickerOption) => {
    const list = bySection.get(option.section) ?? [];
    list.push(option);
    bySection.set(option.section, list);
  };
  props.options.forEach(add);
  customs.value.filter((custom) => bySection.has(custom.section)).forEach(add);
  return [...bySection].map(([section, options]) => ({ options, section }));
});

// The usual parts: all but the Watchtower Study (its conductor is rarely
// on Zoom) and a part that may not be in the program.
const usualOptions = computed(() =>
  props.options.filter((option) => !option.maybe && option.part !== 'wt'),
);
const studentOptions = computed(() =>
  props.options.filter((option) => option.student && !option.maybe),
);

const sectionOptions = computed(() =>
  groups.value.map((group) => ({
    label: t(group.section),
    value: group.section,
  })),
);

const isPicked = (part: string) =>
  props.modelValue.some((choice) => choice.part === part);

const isAllPicked = (options: PickerOption[]) =>
  options.every((option) => option.maybe || isPicked(option.part));

const toChoice = ({ part, partName, section }: PickerOption): ZoomPartChoice =>
  partName ? { part, partName, section } : { part, section };

/**
 * Picks these parts, or unpicks them. A part that may not be in the program
 * is only picked on its own, not with others.
 */
const pick = (options: PickerOption[], on: boolean) => {
  const parts = new Set(options.map((option) => option.part));
  const others = props.modelValue.filter((choice) => !parts.has(choice.part));
  const picked = options.filter(
    (option) => !option.maybe || options.length === 1,
  );
  const next = on ? [...others, ...picked.map(toChoice)] : others;
  emit('update:modelValue', sortZoomPartChoices(next, props.options));
};

const getDetail = (option: PickerOption) => {
  if (option.maybe) return t('zoom-parts-if-any');
  if (option.minutes) return t('minutes-short', { minutes: option.minutes });
  return '';
};

// Adding a part of the user's own.
const adding = ref(false);
const customName = ref('');
const customSection = ref<MediaSectionIdentifier | undefined>(
  groups.value.at(-1)?.section,
);

const closeForm = () => {
  adding.value = false;
  customName.value = '';
};

const addCustom = () => {
  const partName = customName.value.trim();
  const section = customSection.value ?? groups.value.at(-1)?.section;
  if (!partName || !section) return;
  const custom = { part: newZoomCustomPartId(), partName, section };
  customs.value = [...customs.value, custom];
  pick([custom], true);
  closeForm();
};
</script>

<style lang="scss" scoped>
.zoom-part-picker {
  width: 100%;
}

.zoom-part-picker__quick {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin-top: 14px;
}

.zoom-part-picker__groups {
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 18px;
  max-width: 940px;
  text-align: left;
  width: 100%;

  &--two {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    max-width: 640px;
  }

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
}

.zoom-part-picker__group {
  background: color-mix(in srgb, currentColor 5%, transparent);
  border: 1px solid color-mix(in srgb, currentColor 10%, transparent);
  border-radius: 14px;
  padding: 10px 10px 4px;
}

.zoom-part-picker__group-head {
  align-items: center;
  display: flex;
  font-size: 13px;
  font-weight: 650;
  gap: 8px;
  margin: 2px 4px 8px;
  min-height: 28px;
}

.zoom-part-picker__group-name {
  flex: 1;
  min-width: 0;
}

.zoom-part-picker__dot {
  border-radius: 3px;
  flex: 0 0 10px;
  height: 10px;
}

.zoom-part-picker__add {
  margin-top: 14px;
}

.zoom-part-picker__add-button {
  border-style: dashed;
}

.zoom-part-picker__name-input {
  min-width: 260px;
}

.zoom-part-picker__section-input {
  min-width: 220px;
}

.zoom-part-picker__summary {
  font-size: 13px;
  margin-top: 14px;
  opacity: 0.75;
}
</style>
