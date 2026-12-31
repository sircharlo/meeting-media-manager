<template>
  <ul :aria-label="t('setting-screens')" class="setting-screens">
    <li
      v-for="screen in screens"
      :key="screen"
      class="setting-screens__badge"
      :class="{ 'setting-screens__badge--remote': screen === 'remoteView' }"
    >
      {{ t(screen) }}
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { SettingsItemScreen } from 'src/types';

import { useI18n } from 'vue-i18n';

defineProps<{ screens: SettingsItemScreen[] }>();

const { t } = useI18n({ useScope: 'global' });
</script>

<style scoped>
.setting-screens {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  list-style: none;
  margin: 4px 0 0;
  padding: 0;
}

.setting-screens__badge {
  background: #e6eefd;
  border-radius: 4px;
  color: #234f9e;
  font-size: 11px;
  line-height: 18px;
  padding: 0 6px;
}

.setting-screens__badge--remote {
  background: #fbeed6;
  color: #7a4a00;
}

body.body--dark .setting-screens__badge {
  background: #2c3b57;
  color: #c4d7ff;
}

body.body--dark .setting-screens__badge--remote {
  background: #4a3a1d;
  color: #ffdf9e;
}
</style>
