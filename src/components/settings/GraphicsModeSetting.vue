<template>
  <q-item class="rounded-borders">
    <q-item-section>
      <q-item-label>
        {{ t('graphicsMode') }}
        <SharedSettingBadge setting-id="graphicsMode" />
      </q-item-label>
      <q-item-label caption>{{ t('graphicsMode-explain') }}</q-item-label>
      <q-item-label v-if="statusText" caption class="text-notice-info">
        <q-icon name="mmm-info" size="xs" />
        {{ statusText }}
      </q-item-label>
      <q-item-label
        v-if="softwareCompositing"
        caption
        class="text-notice-warning"
      >
        <q-icon name="mmm-warning" size="xs" />
        {{ t('graphicsMode-software-compositing') }}
      </q-item-label>
    </q-item-section>
    <q-item-section side :style="sideStyle">
      <q-btn
        class="btn-tonal"
        color="primary"
        flat
        :label="t('graphicsMode-status')"
        @click="statusOpen = true"
      />
    </q-item-section>
  </q-item>

  <div class="graphics-mode-options q-px-md q-pb-sm">
    <q-item
      v-for="mode in GRAPHICS_MODES"
      :id="`graphicsMode-${mode}`"
      :key="mode"
      class="rounded-borders"
      tag="label"
    >
      <q-item-section avatar top>
        <q-radio
          :model-value="selectedMode"
          :val="mode"
          @update:model-value="selectMode"
        />
      </q-item-section>
      <q-item-section>
        <q-item-label>{{ t(GRAPHICS_MODE_LABEL_KEYS[mode]) }}</q-item-label>
        <q-item-label caption>
          {{ t(GRAPHICS_MODE_EXPLAIN_KEYS[mode]) }}
        </q-item-label>
      </q-item-section>
    </q-item>
  </div>

  <GraphicsStatusDialog v-model="statusOpen" />
</template>

<script setup lang="ts">
import type { GraphicsMode } from 'src/types';

import { storeToRefs } from 'pinia';
import { useQuasar } from 'quasar';
import { useGraphicsStatus } from 'src/composables/useGraphicsStatus';
import {
  GRAPHICS_MODE_EXPLAIN_KEYS,
  GRAPHICS_MODE_LABEL_KEYS,
  GRAPHICS_MODE_MIGRATION,
  GRAPHICS_MODES,
} from 'src/constants/graphics';
import { useAppSettingsStore } from 'stores/app-settings';
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import GraphicsStatusDialog from './GraphicsStatusDialog.vue';
import SharedSettingBadge from './SharedSettingBadge.vue';

const { t } = useI18n({ useScope: 'global' });

const appSettings = useAppSettingsStore();
const { graphicsMode } = storeToRefs(appSettings);

const $q = useQuasar();
const { loadStatus, modeLabel, status } = useGraphicsStatus();
const statusOpen = ref(false);

// Before the migration has run, the main process (and its legacy file) is the
// source of truth; show its requested mode without writing the store yet.
const selectedMode = computed<GraphicsMode>(() =>
  !appSettings.migrations.includes(GRAPHICS_MODE_MIGRATION) && status.value
    ? status.value.requested
    : graphicsMode.value,
);

const selectMode = (mode: GraphicsMode | null) => {
  if (!mode) return;

  if (graphicsMode.value === mode) {
    // Before migrations the radio can show the main-process mode, which may
    // differ from the persisted app-settings default; make the click explicit
    // instead of silently doing nothing.
    appSettings.graphicsModeUserChosen = true;
    globalThis.electronApi.setGraphicsMode(mode);
    void loadStatus();
    return;
  }

  graphicsMode.value = mode;
};

// The settings page keeps its mobile layout, so the button sits under the
// text there rather than squeezing the description.
const sideStyle = computed(() =>
  $q.screen.lt.sm ? 'padding-left: 0; align-items: start' : 'align-items: end',
);

const softwareCompositing = computed(() => {
  if (selectedMode.value !== 'full' || status.value?.applied !== 'full') {
    return false;
  }

  const featureStatus = status.value.featureStatus;
  if ('error' in featureStatus) return false;

  return featureStatus.gpu_compositing?.includes('software') ?? false;
});

const statusText = computed(() => {
  if (!status.value) return '';

  const active = t('graphicsMode-active', {
    mode: modeLabel(status.value.applied),
  });

  if (status.value.nextLaunch !== status.value.applied) {
    return `${active} — ${t('graphicsMode-next-launch', {
      mode: modeLabel(status.value.nextLaunch),
    })}`;
  }

  if (status.value.applied === selectedMode.value) return active;

  return `${active} — ${t('graphicsMode-restart-pending')}`;
});

onMounted(() => {
  void loadStatus();
});
</script>

<style scoped>
.graphics-mode-options {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
</style>
