<template>
  <q-badge
    v-if="isSharedSetting(settingId)"
    align="top"
    class="shared-setting-badge q-ml-sm"
    outline
  >
    <q-icon class="q-mr-xs" name="mmm-groups" size="12px" />
    {{ t('shared-setting') }}
    <q-tooltip>{{ t('shared-setting-tooltip') }}</q-tooltip>
  </q-badge>
</template>

<script setup lang="ts">
import { isSharedSetting } from 'src/constants/settings';
import { useI18n } from 'vue-i18n';

defineProps<{ settingId: string }>();

const { t } = useI18n({ useScope: 'global' });
</script>

<style scoped>
/* The purple of the settings page's global preferences card: "a different
   kind of setting", not the primary (active) or negative (risky) colors. */
.shared-setting-badge {
  color: #9c27b0;
}

body.body--dark .shared-setting-badge {
  color: #ce93d8;
}
</style>
