<template>
  <q-select
    v-model="model"
    class="bg-accent-100"
    clearable
    dense
    emit-value
    hide-bottom-space
    input-debounce="150"
    :label="label"
    map-options
    multiple
    new-value-mode="add-unique"
    :options="filteredOptions"
    outlined
    spellcheck="false"
    style="width: 320px"
    use-chips
    use-input
    @filter="filterFn"
    @new-value="onNewValue"
  >
    <template #option="scope">
      <q-item v-bind="scope.itemProps">
        <q-item-section>
          <q-item-label>{{ scope.opt.title }}</q-item-label>
          <q-item-label caption>{{ scope.opt.value }}</q-item-label>
        </q-item-section>
      </q-item>
    </template>
    <template v-if="loading" #no-option>
      <q-item>
        <q-item-section class="text-accent-400">
          {{ t('loading') }}
        </q-item-section>
      </q-item>
    </template>
  </q-select>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { errorCatcher } from 'src/helpers/error-catcher';
import { fetchJson, getLibraryFilterUrl } from 'src/utils/api';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

interface FilterChoice {
  optionName: string;
  optionValue: number | string;
}

interface PubOption {
  label: string;
  title: string;
  value: string;
}

defineProps<{
  label?: string;
}>();

const model = defineModel<string[]>({ required: true });

const { t } = useI18n();

const { currentLangObject } = storeToRefs(useCurrentStateStore());
const { urlVariables } = storeToRefs(useJwStore());

const loading = ref(false);
const allOptions = ref<PubOption[]>([]);
const filteredOptions = ref<PubOption[]>([]);

// Some titles come with HTML, such as the pinyin above the characters of a
// Chinese title (<ruby><rb>上帝</rb><rt>Shàngdì</rt></ruby>). Only the title
// itself is kept, so it can be read, and found by typing it.
const toPlainTitle = (html: string) => {
  const { body } = new DOMParser().parseFromString(html, 'text/html');
  body.querySelectorAll('rp, rt').forEach((el) => el.remove());
  return body.textContent?.trim() ?? '';
};

const toOption = (choice: FilterChoice): PubOption => {
  const title = toPlainTitle(choice.optionName);
  const value = String(choice.optionValue).toLowerCase();
  return {
    label: `${title} (${value})`,
    title,
    value,
  };
};

async function fetchPubList(category: string) {
  const url = getLibraryFilterUrl(
    urlVariables.value.base,
    category,
    'PseudoSearchViewsFilter',
  );
  const result = await fetchJson<{ choices: FilterChoice[]; id: string }>(
    url,
    new URLSearchParams({
      contentLanguageFilter: currentLangObject.value?.symbol ?? 'en',
      pubFilter: '',
      sortBy: '1',
    }),
  );
  return (result?.choices || []).filter(
    (c) => c.optionName && c.optionValue !== '',
  );
}

onMounted(async () => {
  loading.value = true;
  try {
    const [brochures, books] = await Promise.all([
      fetchPubList('brochures'),
      fetchPubList('books'),
    ]);
    const byValue = new Map<string, PubOption>();
    for (const choice of [...brochures, ...books]) {
      const option = toOption(choice);
      byValue.set(option.value, option);
    }
    allOptions.value = [...byValue.values()].sort((a, b) =>
      a.title.localeCompare(b.title),
    );
    filteredOptions.value = allOptions.value;
  } catch (e) {
    errorCatcher(e);
  } finally {
    loading.value = false;
  }
});

const filterFn = (val: string, update: (fn: () => void) => void) => {
  update(() => {
    if (!val) {
      filteredOptions.value = allOptions.value;
      return;
    }
    const needle = val.toLowerCase();
    filteredOptions.value = allOptions.value.filter(
      (o) => o.title.toLowerCase().includes(needle) || o.value.includes(needle),
    );
  });
};

const onNewValue = (
  val: string,
  done: (item?: string, mode?: 'add' | 'add-unique' | 'toggle') => void,
) => {
  const symbol = val.trim().toLowerCase();
  if (symbol) done(symbol, 'add-unique');
};
</script>
