<template>
  <!-- The remote view's popup on the action island: connecting a tablet or
       phone (the QR code, the address and the code, see
       src-electron/main/remote-view-pairing.ts) and the devices already
       paired. Opened from its island button, from Settings, and by itself
       before meetings (see wantsTurn). -->
  <ActionPopup
    v-model="open"
    :status-color="statusColor"
    status-icon="mmm-lectern"
    :status-text="statusText"
    :title="t('remote-view-popup-title')"
  >
    <template #banners>
      <NoticeBanner
        v-if="guessing"
        class="action-popup__banner"
        dense
        icon="mmm-warning"
        type="warning"
      >
        <div class="text-caption">
          {{
            t('remote-view-pair-guessing', {
              address: guessing.address,
              count: guessing.failures,
            })
          }}
        </div>
        <template #action>
          <q-btn
            dense
            flat
            :label="t('remote-view-pair-stop')"
            no-caps
            @click="open = false"
          />
        </template>
      </NoticeBanner>
      <NoticeBanner
        v-if="!qr"
        class="action-popup__banner"
        dense
        icon="mmm-warning"
        type="warning"
      >
        <div class="text-caption">{{ t('remote-view-pair-unavailable') }}</div>
      </NoticeBanner>
    </template>

    <template v-if="qr && pairing.open">
      <p class="card-section-title text-dark-grey q-px-md q-pt-sm q-mb-xs">
        {{ t('remote-view-pair-title') }}
      </p>
      <div class="text-caption text-dark-grey q-px-md">
        {{ t('remote-view-pair-intro') }}
      </div>
      <div class="row no-wrap items-center q-px-md q-py-sm">
        <div class="remote-view-popup__qr q-mr-md">
          <svg
            aria-hidden="true"
            shape-rendering="crispEdges"
            :viewBox="`0 0 ${qr.size} ${qr.size}`"
          >
            <path :d="qr.path" />
          </svg>
        </div>
        <div class="col">
          <div class="text-caption text-dark-grey">
            {{ t('remote-view-pair-address') }}
          </div>
          <code class="remote-view-popup__url">{{ primaryUrl }}</code>
          <div class="text-caption text-dark-grey q-mt-sm">
            {{ t('remote-view-pair-code') }}
          </div>
          <div class="remote-view-popup__code" data-testid="pairing-code">
            {{ spacedCode }}
          </div>
          <q-linear-progress
            class="q-mt-xs"
            color="primary"
            rounded
            size="4px"
            :value="codeLeftRatio"
          />
          <div class="text-caption text-dark-grey q-mt-xs">
            {{ t('remote-view-pair-code-hint', { seconds: secondsLeft }) }}
          </div>
        </div>
      </div>
      <q-separator class="bg-accent-200 q-my-sm" />
    </template>

    <p class="card-section-title text-dark-grey q-px-md q-pt-sm q-mb-xs">
      {{ t('remote-view-devices') }}
    </p>
    <div v-if="!devices.length" class="text-dark-grey q-px-md q-pb-sm">
      {{ t('remote-view-devices-none') }}
    </div>
    <q-list v-else class="q-px-sm" dense>
      <q-item
        v-for="device in devices"
        :key="device.id"
        class="remote-view-popup__device"
        :class="{
          'remote-view-popup__device--new': device.id === justPairedId,
        }"
      >
        <q-item-section avatar>
          <q-icon
            :color="device.connected ? 'positive' : undefined"
            name="mmm-lectern"
          />
        </q-item-section>
        <q-item-section>
          <q-item-label v-if="device.id === renamingId">
            <q-input
              v-model="renameValue"
              autofocus
              dense
              :maxlength="60"
              outlined
              @blur="saveRename(device)"
              @keyup.enter="saveRename(device)"
              @keyup.esc="renamingId = null"
            />
          </q-item-label>
          <q-item-label v-else>{{ device.name }}</q-item-label>
          <q-item-label caption>{{ describeStatus(device) }}</q-item-label>
        </q-item-section>
        <q-item-section side>
          <div class="row no-wrap items-center">
            <q-btn
              :aria-label="t('remote-view-device-rename')"
              dense
              flat
              icon="mmm-edit"
              round
              size="sm"
              @click="startRename(device)"
            >
              <q-tooltip :delay="500">
                {{ t('remote-view-device-rename') }}
              </q-tooltip>
            </q-btn>
            <q-btn
              v-if="confirmingId === device.id"
              color="negative"
              dense
              flat
              :label="t('remote-view-device-forget-confirm')"
              no-caps
              size="sm"
              @click="forget(device)"
            />
            <q-btn
              v-else
              :aria-label="t('remote-view-device-forget')"
              dense
              flat
              icon="mmm-delete"
              round
              size="sm"
              @click="confirmingId = device.id"
            >
              <q-tooltip :delay="500">
                {{ t('remote-view-device-forget') }}
              </q-tooltip>
            </q-btn>
          </div>
        </q-item-section>
      </q-item>
    </q-list>
    <!-- Laid out as a device's row, so the spinner and the text line up
         with their icons and names. -->
    <q-list v-if="pairing.open" class="q-px-sm" dense>
      <q-item class="remote-view-popup__waiting">
        <q-item-section avatar>
          <div class="remote-view-popup__waiting-icon">
            <LiquidSpinner size="18px" />
          </div>
        </q-item-section>
        <q-item-section>
          <q-item-label caption>
            {{
              devices.length
                ? t('remote-view-pair-waiting-another')
                : t('remote-view-pair-waiting')
            }}
          </q-item-label>
        </q-item-section>
      </q-item>
    </q-list>

    <q-expansion-item
      dense
      dense-toggle
      header-class="text-dark-grey"
      :label="t('remote-view-pair-other-addresses')"
    >
      <RemoteViewAddresses class="q-px-md q-pb-sm" />
    </q-expansion-item>

    <template #footer>
      <q-checkbox
        v-if="currentSettings"
        v-model="currentSettings.remoteViewPairBeforeMeeting"
        dense
        :label="t('remote-view-pair-before-meeting')"
      />
      <div class="action-popup__footer-row">
        <q-btn
          class="col"
          color="primary"
          icon="mmm-settings"
          :label="t('remote-view-popup-settings')"
          no-caps
          outline
          @click="openSettings"
        />
      </div>
    </template>
  </ActionPopup>
</template>

<script setup lang="ts">
import type { RemoteViewDevice, RemoteViewPairingState } from 'src/types';

import { useEventListener, useIntervalFn } from '@vueuse/core';
import RemoteViewAddresses from 'components/media/RemoteViewAddresses.vue';
import ActionPopup from 'components/ui/ActionPopup.vue';
import LiquidSpinner from 'components/ui/LiquidSpinner.vue';
import NoticeBanner from 'components/ui/NoticeBanner.vue';
import { storeToRefs } from 'pinia';
import { useCorrectNow } from 'src/composables/useCorrectNow';
import { AUTO_START_WINDOW_HOURS } from 'src/constants/date';
import {
  getMeetingStartToday,
  isMwMeetingDay,
  isWeMeetingDay,
} from 'src/helpers/date';
import { errorCatcher } from 'src/helpers/error-catcher';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { isRemoteViewOn } from 'src/helpers/remote-view-data';
import { formatDate } from 'src/utils/date';
import { SCREEN_PRIORITY, useAttentionStore } from 'stores/attention';
import { useCurrentStateStore } from 'stores/current-state';
import { encode } from 'uqr';
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

// Its turn to show before meetings, in the attention store: after the Zoom
// steps and the song check, as part of the same A/V setup.
const SCREEN_REQUEST = 'remote-view-pairing';
// While it's open, what opens on its own waits (it's not a dialog).
const SCREEN_CLAIM = 'remote-view-popup';
const CODE_PERIOD_S = 60;

const open = defineModel<boolean>({ default: false });

const { locale, t } = useI18n();
const router = useRouter();
const attention = useAttentionStore();
const currentState = useCurrentStateStore();
const { currentCongregation, currentSettings, mediaPlaying, remoteViewUrls } =
  storeToRefs(currentState);

const pairing = ref<RemoteViewPairingState>({ open: false });
const pairingUrls = ref<string[]>([]);
const guessing = ref<null | { address: string; failures: number }>(null);
const justPairedId = ref<null | string>(null);
const renamingId = ref<null | string>(null);
const renameValue = ref('');
const confirmingId = ref<null | string>(null);

const devices = computed(() => currentState.remoteViewDevices);
const connectedNames = computed(() =>
  devices.value.filter((d) => d.connected).map((d) => d.name),
);
// Whether the devices came in from the main process yet: until then, it
// can't tell whether one already connected today.
const devicesKnown = ref(false);

const nowMs = ref(Date.now());
const { pause: pauseClock, resume: resumeClock } = useIntervalFn(
  () => {
    nowMs.value = Date.now();
  },
  500,
  { immediate: false },
);

const primaryUrl = computed(
  () => pairingUrls.value[0] ?? remoteViewUrls.value[0] ?? '',
);

const statusText = computed(() => {
  if (!remoteViewUrls.value.length) return t('remote-view-status-unavailable');
  if (!connectedNames.value.length) return t('remote-view-status-none');
  return t('remote-view-status-connected', {
    names: connectedNames.value.join(', '),
  });
});

const statusColor = computed(() => {
  if (!remoteViewUrls.value.length) return 'warning';
  return connectedNames.value.length ? 'positive' : undefined;
});

const spacedCode = computed(() =>
  pairing.value.open
    ? `${pairing.value.code.slice(0, 3)} ${pairing.value.code.slice(3)}`
    : '',
);

const secondsLeft = computed(() =>
  pairing.value.open
    ? Math.max(0, Math.ceil((pairing.value.expiresAt - nowMs.value) / 1000))
    : 0,
);
const codeLeftRatio = computed(() => secondsLeft.value / CODE_PERIOD_S);

// The QR code opens the page with the one-time key after the #, which pairs
// the device without typing (see the page's pairFromLink).
const qr = computed(() => {
  if (!pairing.value.open || !primaryUrl.value) return null;
  const { data, size } = encode(`${primaryUrl.value}#k=${pairing.value.key}`, {
    border: 2,
    ecc: 'M',
  });
  let path = '';
  data.forEach((row, y) => {
    row.forEach((dark, x) => {
      if (dark) path += `M${x} ${y}h1v1h-1z`;
    });
  });
  return { path, size };
});

const describeStatus = (device: RemoteViewDevice) => {
  if (device.connected) return t('remote-view-device-connected-now');
  const when = new Date(device.lastSeenAt).toLocaleString(locale.value, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  return t('remote-view-device-last-seen', { when });
};

const refreshDevices = async () => {
  try {
    currentState.setRemoteViewDevices(
      await globalThis.electronApi.getRemoteViewDevices(),
    );
    devicesKnown.value = true;
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'refreshDevices' } } });
  }
};

const startPairing = async () => {
  try {
    const opened = await globalThis.electronApi.openRemoteViewPairing();
    pairingUrls.value = opened.urls;
    pairing.value = opened.open
      ? {
          code: opened.code,
          expiresAt: opened.expiresAt,
          key: opened.key,
          open: true,
        }
      : { open: false };
  } catch (error) {
    pairing.value = { open: false };
    errorCatcher(error, { contexts: { fn: { name: 'startPairing' } } });
  }
};

const onOpened = () => {
  attention.withdraw(SCREEN_REQUEST);
  attention.claim(SCREEN_CLAIM);
  resumeClock();
  void startPairing();
  void refreshDevices();
};

const onClosed = () => {
  attention.release(SCREEN_CLAIM);
  pauseClock();
  globalThis.electronApi.closeRemoteViewPairing();
  pairing.value = { open: false };
  guessing.value = null;
  justPairedId.value = null;
  renamingId.value = null;
  confirmingId.value = null;
};

const startRename = (device: RemoteViewDevice) => {
  confirmingId.value = null;
  renamingId.value = device.id;
  renameValue.value = device.name;
};

const saveRename = async (device: RemoteViewDevice) => {
  if (renamingId.value !== device.id) return;
  renamingId.value = null;
  const name = renameValue.value.trim();
  if (!name || name === device.name) return;
  try {
    await globalThis.electronApi.renameRemoteViewDevice(device.id, name);
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'renameDevice' } } });
  }
};

const forget = async (device: RemoteViewDevice) => {
  confirmingId.value = null;
  try {
    await globalThis.electronApi.forgetRemoteViewDevice(device.id);
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'forgetDevice' } } });
  }
};

const openSettings = () => {
  open.value = false;
  void router.push('/settings/remoteViewEnable');
};

// Before a meeting: once per profile and day, from when the Zoom steps start
// (AUTO_START_WINDOW_HOURS before the start) until the meeting starts, unless
// a paired device has already connected that day, or media is playing.
const now = useCorrectNow(30_000);
const todayKey = computed(() => formatDate(now.value, 'YYYY/MM/DD'));
const dayKey = computed(() => `${currentCongregation.value}|${todayKey.value}`);
const askedDays = ref(new Set<string>());

const isBeforeTodaysMeeting = computed(() => {
  const date = new Date(todayKey.value);
  if (!isMwMeetingDay(date) && !isWeMeetingDay(date)) return false;
  const start = getMeetingStartToday(now.value);
  if (!start) return false;
  const untilStart = start.getTime() - now.value.getTime();
  return untilStart > 0 && untilStart <= AUTO_START_WINDOW_HOURS * 3_600_000;
});

const connectedToday = computed(() => {
  const startOfDay = new Date(now.value);
  startOfDay.setHours(0, 0, 0, 0);
  return devices.value.some(
    (device) => device.connected || device.lastSeenAt >= startOfDay.getTime(),
  );
});

const wantsTurn = computed(
  () =>
    !!currentSettings.value?.remoteViewPairBeforeMeeting &&
    isRemoteViewOn(currentSettings.value) &&
    remoteViewUrls.value.length > 0 &&
    devicesKnown.value &&
    isBeforeTodaysMeeting.value &&
    !connectedToday.value &&
    !askedDays.value.has(dayKey.value) &&
    !mediaPlaying.value.url,
);

let stopEvents: (() => void) | undefined;

watch(open, (isOpen) => {
  if (isOpen) onOpened();
  else onClosed();
});

onMounted(() => {
  stopEvents = globalThis.electronApi.onRemoteViewEvent((event) => {
    if (event.type === 'devices') {
      currentState.setRemoteViewDevices(event.devices);
      devicesKnown.value = true;
    } else if (event.type === 'pairing') {
      pairing.value = event.state;
    } else if (event.type === 'guessing') {
      guessing.value = { address: event.address, failures: event.failures };
    } else if (event.type === 'paired') {
      justPairedId.value = event.device.id;
      createTemporaryNotification({
        group: 'remote-view-paired',
        icon: 'mmm-check',
        message: t('remote-view-device-paired', { name: event.device.name }),
        type: 'positive',
      });
    }
  });
});

// The devices, once the remote view runs (for the island button, and to know
// whether one connected today).
watch(
  () => remoteViewUrls.value.length > 0,
  (running) => {
    if (running) {
      void refreshDevices();
      return;
    }
    currentState.setRemoteViewDevices([]);
    devicesKnown.value = false;
  },
  { immediate: true },
);

watch(
  wantsTurn,
  (wants) => {
    if (open.value) return;
    if (!wants) {
      attention.withdraw(SCREEN_REQUEST);
      return;
    }
    attention.request(SCREEN_REQUEST, {
      open: () => {
        if (!wantsTurn.value) return false;
        askedDays.value.add(dayKey.value);
        open.value = true;
      },
      priority: SCREEN_PRIORITY.remoteViewPairing,
    });
  },
  { immediate: true },
);

// Opened from Settings and the feature suggestion.
useEventListener(globalThis, 'openRemoteViewPairing', () => {
  open.value = true;
});

onBeforeUnmount(() => {
  stopEvents?.();
  attention.withdraw(SCREEN_REQUEST);
  if (open.value) onClosed();
});
</script>

<style scoped>
.remote-view-popup__qr {
  background: #fff;
  border-radius: 10px;
  flex: none;
  padding: 6px;
  width: 148px;
}

.remote-view-popup__qr svg {
  display: block;
  fill: #000;
  height: auto;
  width: 100%;
}

.remote-view-popup__url {
  font-size: 0.95rem;
  word-break: break-all;
}

.remote-view-popup__code {
  font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
  font-size: 2rem;
  font-variant-numeric: tabular-nums;
  font-weight: 800;
  letter-spacing: 0.06em;
  line-height: 1.1;
}

.remote-view-popup__device {
  border-radius: 8px;
}

.remote-view-popup__device--new {
  background: rgba(48, 209, 88, 0.1);
}

/* The size of a device's icon (24px), the spinner centred in it. */
.remote-view-popup__waiting-icon {
  align-items: center;
  display: flex;
  height: 24px;
  justify-content: center;
  width: 24px;
}
</style>
