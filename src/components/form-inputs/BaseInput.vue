<template>
  <ToggleInput
    v-if="item.type === 'toggle'"
    v-model="model"
    :actions="item.actions"
    :disable="disable"
    :setting-id="settingId"
    v-bind="$attrs"
  />
  <ColorInput
    v-else-if="item.type === 'color'"
    v-model="model"
    :actions="item.actions"
    :rules="item.rules"
    :setting-id="settingId"
  />
  <TextInput
    v-else-if="item.type === 'text'"
    v-model="model"
    :actions="item.actions"
    v-bind="$attrs"
    :disable="disable"
    :rules="item.rules"
    :setting-id="settingId"
  />
  <DateFormatInput
    v-else-if="item.type === 'dateFormat'"
    v-model="model"
    :disable="disable"
    v-bind="$attrs"
  />
  <FolderInput
    v-else-if="item.type === 'path'"
    v-model="model"
    v-bind="$attrs"
  />
  <SliderInput
    v-else-if="item.type === 'slider'"
    v-model="model"
    :actions="item.actions"
    v-bind="$attrs"
    :disable="disable"
    :max="item.max"
    :min="item.min"
    :step="item.step"
  />
  <DateInput
    v-else-if="item.type === 'date'"
    v-model="model"
    :options="item.options"
    :rules="item.rules"
    v-bind="$attrs"
  />
  <TimeInput
    v-else-if="item.type === 'time'"
    v-model="model"
    :options="item.options"
    :rules="item.rules"
    v-bind="$attrs"
  />
  <SelectInput
    v-else-if="item.type === 'list'"
    v-model="model"
    v-bind="$attrs"
    :disable="disable"
    :list="item.list"
    :rules="item.rules"
    :setting-id="settingId"
    use-input
  />
  <PubSymbolsInput
    v-else-if="item.type === 'pubSymbols'"
    v-model="model"
    v-bind="$attrs"
  />
  <MediaSectionsInput
    v-else-if="item.type === 'mediaSections'"
    v-model="model"
    v-bind="$attrs"
  />
  <ShortcutInput
    v-else-if="item.type === 'shortcut'"
    v-model="model"
    :dialog-id="`shortcut-input-${settingId}`"
    :disable="disable"
    :shortcut-name="settingId"
    v-bind="$attrs"
  />
  <q-btn
    v-else-if="item.type === 'button'"
    color="primary"
    :disable="disable"
    :label="item.buttonLabel ? t(item.buttonLabel) : model || t('click-to-set')"
    outline
    @click="performActions(item.actions)"
  />
  <pre v-else>{{ item }}</pre>
</template>
<script setup lang="ts">
import type { SettingsItem, SettingsValues } from 'src/types';

import ColorInput from 'components/form-inputs/ColorInput.vue';
import DateFormatInput from 'components/form-inputs/DateFormatInput.vue';
import DateInput from 'components/form-inputs/DateInput.vue';
import FolderInput from 'components/form-inputs/FolderInput.vue';
import MediaSectionsInput from 'components/form-inputs/MediaSectionsInput.vue';
import PubSymbolsInput from 'components/form-inputs/PubSymbolsInput.vue';
import SelectInput from 'components/form-inputs/SelectInput.vue';
import ShortcutInput from 'components/form-inputs/ShortcutInput.vue';
import SliderInput from 'components/form-inputs/SliderInput.vue';
import TextInput from 'components/form-inputs/TextInput.vue';
import TimeInput from 'components/form-inputs/TimeInput.vue';
import ToggleInput from 'components/form-inputs/ToggleInput.vue';
import { performActions } from 'src/utils/settings';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

defineProps<{
  disable?: boolean;
  item: SettingsItem;
  settingId: keyof SettingsValues;
}>();

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const model = defineModel<any>({ required: true });
</script>
