<template>
  <div class="column" style="gap: 8px; width: 240px">
    <q-select
      class="bg-accent-100"
      dense
      :disable="disable"
      emit-value
      hide-bottom-space
      :label="label || undefined"
      map-options
      :model-value="selected"
      :options="options"
      outlined
      @update:model-value="choose"
    />
    <template v-if="isCustom">
      <q-input
        v-model="model"
        class="bg-accent-100"
        clearable
        dense
        :disable="disable"
        hide-bottom-space
        :hint="t('date-format-custom-explain')"
        :label="formatExample(model)"
        outlined
        spellcheck="false"
      />
      <!-- The settings page's rows are labels: a click anywhere in one also
           clicks its first field, which would open the list. -->
      <q-expansion-item
        dense
        dense-toggle
        expand-icon-class="text-white"
        header-class="bg-primary text-white"
        :label="t('date-format-tokens')"
        style="border-radius: 8px; overflow: hidden"
        @click.prevent
      >
        <div v-for="group in DATE_FORMAT_CODES" :key="group[0]">
          <q-chip
            v-for="code in group"
            :key="code"
            clickable
            color="primary"
            dense
            :disable="disable"
            outline
            @click.prevent="addToModel(code)"
          >
            <q-tooltip>{{ code }}</q-tooltip>
            {{ formatExample(code) }}
          </q-chip>
        </div>
      </q-expansion-item>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useLocale } from 'src/composables/useLocale';
import { DEFAULT_DATE_FORMAT, getDateFormats } from 'src/helpers/date-formats';
import { getLocalDate } from 'src/utils/date';
import { computed, ref } from 'vue';

defineProps<{
  disable?: boolean;
  label?: null | string;
}>();

const model = defineModel<null | string>({ required: true });

const { dateLocale, getIntlFormatter, t } = useLocale();

const CUSTOM = 'custom';

const DATE_FORMAT_CODES = [
  ['dd', 'ddd', 'dddd'],
  ['D', 'DD'],
  ['M', 'MM', 'MMM', 'MMMM'],
  ['YY', 'YYYY'],
];

// The last day of the year: its day can't be taken for a month.
const exampleDate = new Date(new Date().getFullYear(), 11, 31);

const formatExample = (format: null | string) =>
  getLocalDate(exampleDate, dateLocale.value, format);

const formats = computed(() => getDateFormats(getIntlFormatter));

const options = computed(() => [
  ...formats.value.map((format) => ({
    label: formatExample(format),
    value: format,
  })),
  { label: t('date-format-custom'), value: CUSTOM },
]);

// Dates are shown in the default format when there is none.
const currentFormat = computed(
  () => model.value?.trim() || DEFAULT_DATE_FORMAT,
);

// Stays on once chosen, even while what's typed is one of the list's formats.
const customChosen = ref(false);
const isCustom = computed(
  () => customChosen.value || !formats.value.includes(currentFormat.value),
);

const selected = computed(() =>
  isCustom.value ? CUSTOM : currentFormat.value,
);

const choose = (format: string) => {
  customChosen.value = format === CUSTOM;
  if (format !== CUSTOM) model.value = format;
};

const addToModel = (code: string) => {
  model.value = (model.value ?? '') + code;
};
</script>
