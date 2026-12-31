<template>
  <q-btn
    :aria-label="t('more-options')"
    class="super-rounded"
    :color="color"
    icon="mmm-dots"
    rounded
    :text-color="textColor"
    unelevated
  >
    <q-tooltip v-if="!open" :delay="1000" :offset="[14, 22]">
      {{ t('more-options') }}
    </q-tooltip>
    <q-menu
      v-model="open"
      anchor="top middle"
      :offset="[0, 24]"
      self="bottom middle"
      transition-hide="jump-down"
      transition-show="jump-up"
    >
      <q-list style="min-width: 220px">
        <q-item
          v-for="button in buttons"
          :key="button.id"
          clickable
          :disable="button.disabled"
          @click="choose(button.id)"
        >
          <q-item-section avatar>
            <q-icon color="primary" :name="button.icon" />
          </q-item-section>
          <q-item-section>{{ t(button.label) }}</q-item-section>
        </q-item>
      </q-list>
    </q-menu>
  </q-btn>
</template>

<script setup lang="ts">
import type { MessageSchema } from 'boot/i18n';
import type { IslandButtonId } from 'src/constants/island-buttons';

import { useIslandButton } from 'src/composables/useIslandButton';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

// The action island's last button in a narrow window: the buttons that don't
// fit (see useIslandOverflow).

defineProps<{
  buttons: {
    disabled: boolean;
    icon: string;
    id: IslandButtonId;
    label: keyof MessageSchema;
  }[];
}>();

const emit = defineEmits<{ choose: [id: IslandButtonId] }>();

const { t } = useI18n();

const open = ref(false);
const { color, textColor } = useIslandButton('normal', open);

// Not v-close-popup: the button chosen leaves the menu at once, and its item
// is then no longer there to tell which menu to close.
const choose = (id: IslandButtonId) => {
  open.value = false;
  emit('choose', id);
};
</script>
