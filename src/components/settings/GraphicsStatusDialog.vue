<template>
  <q-dialog v-model="open" persistent>
    <q-card class="settings-graphics-status">
      <q-card-section>
        <div class="text-h6">{{ t('graphicsMode-status-title') }}</div>
        <div class="text-caption text-accent-400">
          {{ t('graphicsMode-status-explain') }}
        </div>
      </q-card-section>

      <q-card-section v-if="status" class="q-gutter-sm">
        <div class="graphics-status-row">
          <span class="graphics-status-row__label">
            {{ t('graphicsMode-status-active') }}
          </span>
          <span>{{ modeLabel(status.applied) }}</span>
        </div>
        <div class="graphics-status-row">
          <span class="graphics-status-row__label">
            {{ t('graphicsMode-status-next') }}
          </span>
          <span>{{ modeLabel(status.nextLaunch) }}</span>
        </div>
        <div class="graphics-status-row">
          <span class="graphics-status-row__label">
            {{ t('graphicsMode-status-hardware') }}
          </span>
          <span>{{ enabledLabel }}</span>
        </div>
        <div>
          <div class="graphics-status-row__label q-mb-xs">
            {{ t('graphicsMode-status-features') }}
          </div>
          <pre class="graphics-status-features">{{
            JSON.stringify(status.featureStatus, null, 2)
          }}</pre>
        </div>
        <div v-if="videoDecodeOff" class="text-notice-warning">
          <q-icon name="mmm-warning" size="xs" />
          {{ t('graphicsMode-video-decode-software') }}
        </div>
      </q-card-section>

      <q-card-section v-else>
        <q-spinner color="primary" size="sm" />
      </q-card-section>

      <q-card-actions align="right">
        <q-btn
          class="btn-tonal"
          color="primary"
          :disable="!status"
          flat
          :label="t('graphicsMode-status-copy')"
          @click="copyStatus"
        />
        <q-btn v-close-popup flat :label="t('close')" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { useGraphicsStatus } from 'src/composables/useGraphicsStatus';
import { errorCatcher } from 'src/helpers/error-catcher';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { computed, watch } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n({ useScope: 'global' });

const open = defineModel<boolean>({ required: true });

const { loadStatus, modeLabel, status } = useGraphicsStatus();

const videoDecodeOff = computed(() => {
  const featureStatus = status.value?.featureStatus;
  if (
    status.value?.applied !== 'software-ui' ||
    !featureStatus ||
    'error' in featureStatus
  ) {
    return false;
  }

  const videoDecode = featureStatus.video_decode;
  return !!videoDecode && !videoDecode.startsWith('enabled');
});

const enabledLabel = computed(() => {
  if (status.value?.hardwareAccelerationEnabled === null) return '—';
  return status.value?.hardwareAccelerationEnabled ? t('yes') : t('no');
});

const copyStatus = async () => {
  try {
    await navigator.clipboard.writeText(JSON.stringify(status.value, null, 2));
    createTemporaryNotification({
      message: t('graphicsMode-status-copied'),
      timeout: 5_000,
      type: 'positive',
    });
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'copyGraphicsStatus' } } });
  }
};

watch(open, (isOpen) => {
  if (isOpen) void loadStatus();
});
</script>

<style scoped>
.settings-graphics-status {
  max-width: 560px;
  width: 100%;
}

.graphics-status-row {
  display: flex;
  gap: 16px;
  justify-content: space-between;
}

.graphics-status-row__label {
  color: var(--q-accent-400, currentColor);
  font-weight: 600;
}

.graphics-status-features {
  background: rgba(0, 0, 0, 0.06);
  border-radius: 6px;
  font-size: 12px;
  margin: 0;
  max-height: 240px;
  overflow: auto;
  padding: 8px;
  white-space: pre-wrap;
}
</style>
