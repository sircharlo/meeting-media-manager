<template>
  <BaseDialog v-model="open" dialog-id="feature-nudge" @hide="handleHide">
    <q-card v-if="nudge" class="feature-nudge round-card">
      <div class="feature-nudge__header">
        <div class="feature-nudge__overline text-semibold">
          <q-icon class="q-mr-xs" name="mmm-shimmer" size="14px" />
          {{ t('feature-nudge-overline') }}
        </div>
        <q-btn
          :aria-label="t('close')"
          dense
          flat
          icon="mmm-clear"
          round
          size="sm"
          @click="open = false"
        >
          <q-tooltip :delay="500">{{ t('close') }}</q-tooltip>
        </q-btn>
      </div>

      <div class="feature-nudge__content">
        <div class="feature-card">
          <div class="feature-nudge__spotlight-header">
            <div class="icon-chip feature-nudge__icon text-primary-emphasis">
              <q-icon :name="nudge.icon" size="20px" />
            </div>
            <div class="feature-nudge__title text-semibold text-subtitle1">
              <span>{{ t(nudge.title) }}</span>
              <span v-if="nudge.beta" class="feature-tag">
                {{ t('beta') }}
              </span>
            </div>
          </div>
          <p class="feature-nudge__body">
            {{ t(body) }}
          </p>
        </div>
      </div>

      <div class="feature-nudge__actions">
        <q-btn
          class="feature-nudge__accept"
          color="primary"
          :label="t(nudge.acceptLabel)"
          no-caps
          unelevated
          @click="accept"
        />
        <div class="row no-wrap q-gutter-x-sm">
          <q-btn
            class="btn-tonal col"
            color="primary"
            flat
            :label="t('remind-me-later')"
            no-caps
            @click="remindLater"
          />
          <q-btn
            class="col"
            flat
            :label="t('feature-nudge-no-thanks')"
            no-caps
            @click="decline"
          />
        </div>
        <q-btn
          class="feature-nudge__stop text-dark-grey"
          dense
          flat
          :label="t('feature-nudge-stop')"
          no-caps
          size="sm"
          @click="stopSuggesting"
        />
      </div>
    </q-card>
  </BaseDialog>
</template>

<script setup lang="ts">
import type { FeatureNudge, FeatureNudgeResponse } from 'src/types';

import { watchImmediate } from '@vueuse/core';
import BaseDialog from 'components/dialog/BaseDialog.vue';
import { storeToRefs } from 'pinia';
import { FEATURE_NUDGES } from 'src/constants/feature-nudges';
import { useDevBus } from 'src/helpers/dev-bus';
import {
  getFeatureNudgeContext,
  isOutsideMeetingTime,
  markFeatureNudgeShown,
  pickFeatureNudge,
  wasFeatureNudgeShownThisSession,
  wasSetUpThisSession,
} from 'src/helpers/feature-nudges';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { SCREEN_PRIORITY, useAttentionStore } from 'stores/attention';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { isDemoModeActive } from 'stores/demo-mode';
import { onBeforeUnmount, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute, useRouter } from 'vue-router';

const { t } = useI18n();
const route = useRoute();
const router = useRouter();

const congregationSettingsStore = useCongregationSettingsStore();
const currentStateStore = useCurrentStateStore();
const { currentCongregation, currentSettings } = storeToRefs(currentStateStore);
const attention = useAttentionStore();

// Let startup settle first (the Zoom startup check, OBS connecting), then
// retry while the moment isn't right, for up to half an hour. A notification
// is usually gone within seconds, so that's checked again sooner.
const FIRST_TRY_DELAY_MS = 30 * 1000;
const RETRY_DELAY_MS = 60 * 1000;
// Its turn to show, in the attention store.
const SCREEN_REQUEST = 'feature-tip';
const NOTIFICATION_RETRY_DELAY_MS = 2 * 1000;
const GIVE_UP_AFTER_MS = 30 * 60 * 1000;

const open = ref(false);
const nudge = ref<FeatureNudge | null>(null);
const body = ref('');
// The profile the shown suggestion is for, even if the user switches away.
const shownFor = ref('');
let answered = false;

const respond = (response: FeatureNudgeResponse) => {
  if (!nudge.value || !shownFor.value) return;
  answered = true;
  congregationSettingsStore.recordFeatureNudgeResponse(
    shownFor.value,
    nudge.value.id,
    response,
  );
  open.value = false;
};

const accept = () => {
  const action = nudge.value?.action;
  respond('accepted');
  if (action?.type === 'settings') {
    void router.push(`/settings/${action.setting}`);
  } else if (action?.type === 'event') {
    globalThis.dispatchEvent(
      new CustomEvent(action.event, { detail: action.detail }),
    );
  }
};

const remindLater = () => {
  respond('snoozed');
  createTemporaryNotification({
    message: t('feature-nudge-snoozed'),
    type: 'info',
  });
};

const decline = () => {
  respond('declined');
  createTemporaryNotification({
    message: t('feature-nudge-declined'),
    type: 'info',
  });
};

const stopSuggesting = () => {
  if (!shownFor.value) return;
  answered = true;
  congregationSettingsStore.stopFeatureNudges(shownFor.value);
  open.value = false;
  createTemporaryNotification({
    message: t('feature-nudge-stopped'),
    type: 'info',
  });
};

// Closing it without an answer (Esc, the close button) is "remind me later".
const handleHide = () => {
  if (!answered) respond('snoozed');
};

// --- When to suggest ---------------------------------------------------------

let retryTimer: ReturnType<typeof setTimeout> | undefined;

const stopTrying = () => {
  clearTimeout(retryTimer);
  retryTimer = undefined;
  attention.withdraw(SCREEN_REQUEST);
};

// Never for a profile the setup wizard just went through (it asked about
// these features), before its quick-start tour, or in demo mode.
const isProfileReady = (congId: string) =>
  !wasFeatureNudgeShownThisSession(congId) &&
  !wasSetUpThisSession(congId) &&
  !!congregationSettingsStore.quickStartTourSeen[congId] &&
  !isDemoModeActive();

// Notifications sit above dialogs, so one still showing (like a startup
// warning) would cover the suggestion's header. New ones wait for the
// dialog to close (deferWhileDialogOpen), so only those already up matter.
const isNotificationShowing = () => !!document.querySelector('.q-notification');

// Only on the media calendar, while no media is shown and not from shortly
// before the meeting until it ends. What else is on screen is left to the
// attention store: the suggestion waits for its turn there, after whatever
// matters more (see suggestWhenItsTurn). Notifications are checked
// separately, as they go away on their own soon.
const isGoodMoment = (congId: string) =>
  currentCongregation.value === congId &&
  route.name === 'media-calendar' &&
  !currentStateStore.mediaPlaying.url &&
  isOutsideMeetingTime();

/** How long to wait before trying again, or null when it's time to show. */
const getRetryDelay = (congId: string) => {
  if (!isGoodMoment(congId)) return RETRY_DELAY_MS;
  if (isNotificationShowing()) return NOTIFICATION_RETRY_DELAY_MS;
  return null;
};

const tryToSuggest = async (congId: string, giveUpAt: number) => {
  if (currentCongregation.value !== congId || !isProfileReady(congId)) return;

  const retryDelay = getRetryDelay(congId);
  if (retryDelay !== null) {
    if (Date.now() + retryDelay <= giveUpAt) {
      scheduleTry(congId, giveUpAt, retryDelay);
    }
    return;
  }

  const settings = currentSettings.value;
  if (!settings) return;
  const context = await getFeatureNudgeContext(settings);
  // One go per profile per session, even with nothing to suggest.
  markFeatureNudgeShown(congId);
  const next = pickFeatureNudge(
    context,
    congregationSettingsStore.featureNudges[congId],
  );
  if (!next || getRetryDelay(congId) !== null) return;

  suggestWhenItsTurn(congId, next, next.getBody(context));
};

// Shows the suggestion once it's its turn, if the moment is still right
// then. A notification showing (often one held back until the screen was
// free) only puts it off a moment.
const suggestWhenItsTurn = (
  congId: string,
  next: FeatureNudge,
  nextBody: string,
) => {
  attention.request(SCREEN_REQUEST, {
    open: () => {
      if (!isGoodMoment(congId)) return false;
      if (isNotificationShowing()) {
        retryTimer = setTimeout(
          () => suggestWhenItsTurn(congId, next, nextBody),
          NOTIFICATION_RETRY_DELAY_MS,
        );
        return false;
      }
      nudge.value = next;
      body.value = nextBody;
      shownFor.value = congId;
      answered = false;
      open.value = true;
    },
    priority: SCREEN_PRIORITY.featureTip,
  });
};

// Dev-only: the Dev actions popup shows any one suggestion at once, whether
// it would be picked or not (see dev-bus.ts). Answering it is recorded like
// any other answer.
const showForDev = async (id: string) => {
  const congId = currentCongregation.value;
  const settings = currentSettings.value;
  const next = FEATURE_NUDGES.find((candidate) => candidate.id === id);
  if (!congId || !settings || !next) return;
  const context = await getFeatureNudgeContext(settings);
  nudge.value = next;
  body.value = next.getBody(context);
  shownFor.value = congId;
  answered = false;
  open.value = true;
};

if (import.meta.env.DEV) {
  useDevBus().on((event) => {
    if (event.type === 'show-feature-nudge') void showForDev(event.id);
  });
}

const scheduleTry = (congId: string, giveUpAt: number, delay: number) => {
  stopTrying();
  retryTimer = setTimeout(() => void tryToSuggest(congId, giveUpAt), delay);
};

onBeforeUnmount(stopTrying);

watchImmediate(currentCongregation, (congId) => {
  stopTrying();
  if (!congId) return;
  scheduleTry(congId, Date.now() + GIVE_UP_AFTER_MS, FIRST_TRY_DELAY_MS);
});
</script>

<style scoped lang="scss">
.feature-nudge {
  display: flex;
  flex-direction: column;
  max-height: 75vh;
  max-width: 480px;
  width: min(92vw, 480px);
}

.feature-nudge__header {
  align-items: center;
  display: flex;
  flex: 0 0 auto;
  gap: 12px;
  justify-content: space-between;
  padding: 18px 20px 12px;
}

.feature-nudge__overline {
  align-items: center;
  color: $notice-info-light;
  display: flex;
  font-size: 0.78rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

body.body--dark .feature-nudge__overline {
  color: $notice-info-dark;
}

.feature-nudge__content {
  min-height: 0;
  overflow-y: auto;
  padding: 0 20px 2px;
}

.feature-nudge__spotlight-header {
  align-items: center;
  display: flex;
  gap: 10px;
  min-width: 0;
}

.feature-nudge__icon {
  flex: 0 0 auto;
  font-size: 18px;
}

.feature-nudge__title {
  align-items: center;
  display: flex;
  flex: 1 1 auto;
  flex-wrap: wrap;
  gap: 6px;
  line-height: 1.3;
  min-width: 0;
}

.feature-nudge__body {
  font-size: 0.9rem;
  line-height: 1.6;
  margin: 10px 0 0;
}

.feature-nudge__actions {
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 10px;
  padding: 16px 20px 18px;
}

.feature-nudge__accept {
  font-weight: 600;
}

.feature-nudge__stop {
  align-self: center;
  text-decoration: underline;
  text-underline-offset: 2px;
}
</style>
