<template>
  <q-btn
    v-if="isRemoteViewOn(currentSettings)"
    :aria-label="tooltip"
    class="super-rounded"
    :class="classes"
    :color="color"
    rounded
    :text-color="textColor"
    unelevated
    @click="remoteViewPopup = !remoteViewPopup"
  >
    <q-icon name="mmm-lectern" />
    <q-tooltip
      v-if="!remoteViewPopup"
      anchor="bottom left"
      :delay="1000"
      :offset="[14, 22]"
      self="top left"
    >
      {{ tooltip }}
    </q-tooltip>
  </q-btn>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import {
  type IslandButtonStatus,
  useIslandButton,
} from 'src/composables/useIslandButton';
import { isRemoteViewOn } from 'src/helpers/remote-view-data';
import { useCurrentStateStore } from 'stores/current-state';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

// The remote view on the action island: on while a paired device has it
// open, faded while none does, orange if it couldn't be served. Opens its
// popup (see DialogRemoteViewPopup).

const { t } = useI18n();
const { currentSettings, remoteViewDevices, remoteViewUrls } = storeToRefs(
  useCurrentStateStore(),
);

const connected = computed(() =>
  remoteViewDevices.value.filter((device) => device.connected),
);

const status = computed<IslandButtonStatus>(() => {
  if (!remoteViewUrls.value.length) return 'attention';
  return connected.value.length ? 'normal' : 'off';
});

const remoteViewPopup = defineModel<boolean>({ required: true });

const { classes, color, textColor } = useIslandButton(status, remoteViewPopup);

const tooltip = computed(() => {
  if (!remoteViewUrls.value.length) return t('remote-view-island-unavailable');
  if (!connected.value.length) return t('remote-view-island-none');
  return t('remote-view-island-connected', {
    names: connected.value.map((device) => device.name).join(', '),
  });
});
</script>
