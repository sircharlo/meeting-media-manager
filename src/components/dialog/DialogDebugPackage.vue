<template>
  <BaseDialog
    v-model="dialogValue"
    :dialog-id="dialogId"
    :persistent="step === 'sending'"
    @hide="handleHidden"
  >
    <q-card class="debug-package-dialog round-card">
      <div class="debug-package-dialog__header">
        <div class="row items-center no-wrap text-bigger text-semibold">
          <div class="icon-chip q-mr-sm">
            <q-icon name="mmm-tools" size="xs" />
          </div>
          {{ t('debug-package') }}
        </div>
        <q-btn
          :aria-label="t('close')"
          dense
          :disable="step === 'sending'"
          flat
          icon="mmm-clear"
          round
          size="sm"
          @click="close"
        >
          <q-tooltip :delay="500">{{ t('close') }}</q-tooltip>
        </q-btn>
      </div>

      <div class="debug-package-dialog__content">
        <div
          v-if="step === 'preparing'"
          aria-live="polite"
          class="row items-center no-wrap q-gutter-x-sm text-dark-grey"
        >
          <LiquidSpinner color="primary" size="24px" />
          <span>{{ t('debug-package-preparing') }}</span>
        </div>

        <NoticeBanner
          v-else-if="step === 'unprepared'"
          :actions="[{ label: t('try-again'), onClick: prepare }]"
          dense
          type="negative"
        >
          {{ t('debug-package-prepare-failed') }}
        </NoticeBanner>

        <template v-else-if="step === 'sent'">
          <output class="debug-package-dialog__sent">
            <DoneCheck :size="56" variant="solid" />
            <div class="text-subtitle1 text-semibold">
              {{ t(queued ? 'debug-package-queued' : 'debug-package-sent') }}
            </div>
            <div class="row items-center no-wrap q-gutter-x-sm">
              <span class="debug-package-dialog__code">{{ code }}</span>
              <q-btn
                class="btn-tonal"
                color="primary"
                flat
                :label="t('debug-package-copy-code')"
                no-caps
                @click="copyCode"
              />
            </div>
            <div class="text-body2 text-dark-grey">
              {{ t('debug-package-code-explain') }}
            </div>
          </output>
        </template>

        <template v-else>
          <p class="text-body2 text-dark-grey q-my-none">
            {{ t('debug-package-intro') }}
          </p>
          <NoticeBanner dense type="info">
            {{ t('debug-package-privacy') }}
          </NoticeBanner>
          <NoticeBanner v-if="!canSend" dense type="warning">
            {{ t('debug-package-unavailable') }}
          </NoticeBanner>
          <NoticeBanner
            v-else-if="sendError"
            :actions="
              sendError === 'expired'
                ? [{ label: t('try-again'), onClick: prepare }]
                : []
            "
            dense
            type="negative"
          >
            {{ t(SEND_ERRORS[sendError]) }}
          </NoticeBanner>

          <div class="debug-package-dialog__parts">
            <div
              v-for="part in parts"
              :key="part.category"
              class="debug-package-dialog__part"
            >
              <div class="row items-center no-wrap q-gutter-x-sm">
                <q-checkbox
                  v-model="chosen"
                  class="col"
                  :disable="step === 'sending'"
                  :val="part.category"
                >
                  <div class="text-body2 text-semibold">
                    {{ t(CATEGORY_LABELS[part.category].title) }}
                  </div>
                  <div class="text-caption text-dark-grey">
                    {{ t(CATEGORY_LABELS[part.category].explain) }}
                  </div>
                </q-checkbox>
                <span class="text-caption text-dark-grey text-no-wrap">
                  {{ formatSize(part.size) }}
                </span>
                <q-btn
                  :aria-expanded="viewed === part.category"
                  color="primary"
                  dense
                  flat
                  icon="mmm-eye"
                  :label="
                    viewed === part.category
                      ? t('debug-package-hide')
                      : t('debug-package-view')
                  "
                  no-caps
                  size="sm"
                  @click="toggleView(part.category)"
                />
              </div>
              <q-virtual-scroll
                v-if="viewed === part.category"
                v-slot="{ item }"
                class="debug-package-dialog__preview"
                :items="viewedLines"
                tabindex="0"
              >
                <div class="debug-package-dialog__line">{{ item || ' ' }}</div>
              </q-virtual-scroll>
            </div>
          </div>

          <q-input
            v-model="description"
            autogrow
            counter
            :disable="step === 'sending'"
            :hint="t('debug-package-description-hint')"
            :label="t('debug-package-description')"
            :maxlength="MAX_DESCRIPTION_LENGTH"
            outlined
            type="textarea"
          />
        </template>
      </div>

      <q-card-actions align="right" class="debug-package-dialog__actions">
        <template v-if="step === 'sent'">
          <q-btn
            color="primary"
            flat
            :label="t('debug-package-done')"
            @click="close"
          />
          <q-btn
            color="primary"
            icon-right="mmm-arrow-outward"
            :label="t('debug-package-report-on-github')"
            no-caps
            unelevated
            @click="reportOnGitHub"
          />
        </template>
        <template v-else>
          <span
            v-if="parts.length"
            class="text-caption text-dark-grey q-mr-auto q-ml-sm"
          >
            {{ t('debug-package-total', { size: formatSize(chosenSize) }) }}
          </span>
          <q-btn
            color="primary"
            :disable="step === 'sending'"
            flat
            :label="t('cancel')"
            @click="close"
          />
          <q-btn
            color="primary"
            :disable="!canSubmit"
            icon="mmm-cloud"
            :label="t('debug-package-send')"
            :loading="step === 'sending'"
            unelevated
            @click="send"
          >
            <template #loading>
              <LiquidSpinner />
            </template>
          </q-btn>
        </template>
      </q-card-actions>
    </q-card>
  </BaseDialog>
</template>

<script setup lang="ts">
import type { DebugPackageCategory, DebugPackagePart } from 'src/types';

import { watchImmediate } from '@vueuse/core';
import BaseDialog from 'components/dialog/BaseDialog.vue';
import DoneCheck from 'components/ui/DoneCheck.vue';
import LiquidSpinner from 'components/ui/LiquidSpinner.vue';
import NoticeBanner from 'components/ui/NoticeBanner.vue';
import prettyBytes from 'pretty-bytes';
import { copyToClipboard } from 'quasar';
import {
  collectDebugPackageData,
  sentDebugPackageCode,
} from 'src/helpers/debug-package';
import { errorCatcher } from 'src/helpers/error-catcher';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';

// Prepares a debug package (src-electron/main/debug-package.ts), shows
// exactly what each part holds, and sends the parts the user keeps to
// M³'s developers, with a code to give in a bug report.

const MAX_DESCRIPTION_LENGTH = 5000;
// What a preview shows of a long line (a log entry's details, say).
const MAX_PREVIEW_LINE_LENGTH = 1000;

const props = defineProps<{
  dialogId: string;
  modelValue: boolean;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
}>();

const dialogValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

const { t } = useI18n();

type SendError = 'expired' | 'failed';
type Step = 'choosing' | 'preparing' | 'sending' | 'sent' | 'unprepared';

const CATEGORY_LABELS: Record<
  DebugPackageCategory,
  { explain: string; title: string }
> = {
  logs: {
    explain: 'debug-package-logs-explain',
    title: 'debug-package-logs',
  },
  settings: {
    explain: 'debug-package-settings-explain',
    title: 'debug-package-settings',
  },
  state: {
    explain: 'debug-package-state-explain',
    title: 'debug-package-state',
  },
  system: {
    explain: 'debug-package-system-explain',
    title: 'debug-package-system',
  },
};

const SEND_ERRORS: Record<SendError, string> = {
  expired: 'debug-package-expired',
  failed: 'debug-package-failed',
};

const step = ref<Step>('preparing');
const packageId = ref<string>();
const parts = ref<(DebugPackagePart & { size: number })[]>([]);
const chosen = ref<DebugPackageCategory[]>([]);
const viewed = ref<DebugPackageCategory>();
const description = ref('');
const sendError = ref<SendError>();
const code = ref('');
const queued = ref(false);

const canSend = !!import.meta.env.SENTRY_DSN;

const canSubmit = computed(
  () => canSend && step.value === 'choosing' && chosen.value.length > 0,
);

const chosenSize = computed(() =>
  parts.value
    .filter((part) => chosen.value.includes(part.category))
    .reduce((total, part) => total + part.size, 0),
);

const viewedLines = computed(() => {
  const part = parts.value.find(({ category }) => category === viewed.value);
  if (!part) return [];
  return part.content
    .split('\n')
    .map((line) =>
      line.length > MAX_PREVIEW_LINE_LENGTH
        ? `${line.slice(0, MAX_PREVIEW_LINE_LENGTH)}…`
        : line,
    );
});

const encoder = new TextEncoder();

const formatSize = (bytes: number) =>
  prettyBytes(bytes, { maximumFractionDigits: 1 });

const discard = () => {
  if (packageId.value)
    globalThis.electronApi.discardDebugPackage(packageId.value);
  packageId.value = undefined;
};

// Only the last preparation counts: the dialog can close and open again
// while one is under way.
let preparation = 0;

const prepare = async () => {
  const current = ++preparation;
  discard();
  step.value = 'preparing';
  sendError.value = undefined;
  viewed.value = undefined;
  try {
    const preview = await globalThis.electronApi.buildDebugPackage(
      await collectDebugPackageData(),
    );
    if (current !== preparation || !dialogValue.value) {
      globalThis.electronApi.discardDebugPackage(preview.id);
      return;
    }
    packageId.value = preview.id;
    parts.value = preview.parts.map((part) => ({
      ...part,
      size: encoder.encode(part.content).length,
    }));
    chosen.value = parts.value.map((part) => part.category);
    step.value = 'choosing';
  } catch (error) {
    if (current !== preparation) return;
    step.value = 'unprepared';
    errorCatcher(error, { contexts: { fn: { name: 'prepareDebugPackage' } } });
  }
};

const toggleView = (category: DebugPackageCategory) => {
  viewed.value = viewed.value === category ? undefined : category;
};

const send = async () => {
  if (!canSubmit.value || !packageId.value) return;
  step.value = 'sending';
  sendError.value = undefined;
  try {
    const result = await globalThis.electronApi.sendDebugPackage({
      categories: [...chosen.value],
      description: description.value,
      id: packageId.value,
    });
    if (!result.ok) {
      // 'unavailable' here means Sentry didn't start in the main process:
      // for the user, it failed. (A build without Sentry can't get here.)
      sendError.value =
        result.error === 'unavailable' ? 'failed' : result.error;
      step.value = 'choosing';
      return;
    }
    packageId.value = undefined;
    code.value = result.code;
    queued.value = result.status === 'queued';
    sentDebugPackageCode.value = result.code;
    step.value = 'sent';
  } catch (error) {
    sendError.value = 'failed';
    step.value = 'choosing';
    errorCatcher(error, { contexts: { fn: { name: 'sendDebugPackage' } } });
  }
};

const copyCode = async () => {
  try {
    await copyToClipboard(code.value);
    createTemporaryNotification({
      group: 'debug-package',
      icon: 'mmm-check',
      message: t('debug-package-code-copied'),
      type: 'positive',
    });
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'copyDebugPackageCode' } } });
  }
};

const reportOnGitHub = () => {
  globalThis.electronApi.openBugReport(code.value);
};

const close = () => {
  dialogValue.value = false;
};

// Once the dialog is out of sight, so it doesn't change as it goes.
const handleHidden = () => {
  parts.value = [];
  chosen.value = [];
  description.value = '';
  code.value = '';
  step.value = 'preparing';
};

watchImmediate(dialogValue, (open) => {
  if (open) {
    void prepare();
    return;
  }
  // A preparation under way is dropped too.
  preparation++;
  discard();
});
</script>

<style scoped lang="scss">
.debug-package-dialog {
  display: flex;
  flex-direction: column;
  max-height: 85vh;
  width: min(94vw, 640px);
}

.debug-package-dialog__header {
  align-items: center;
  display: flex;
  flex: 0 0 auto;
  gap: 12px;
  justify-content: space-between;
  padding: 18px 20px 12px;
}

.debug-package-dialog__content {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 14px;
  min-height: 0;
  overflow-y: auto;
  padding: 0 20px 8px;
}

// The content scrolls rather than squeezing its notices and parts.
.debug-package-dialog__content > * {
  flex-shrink: 0;
}

.debug-package-dialog__parts {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.debug-package-dialog__part {
  border: 1px solid color-mix(in srgb, currentColor 12%, transparent);
  border-radius: 10px;
  padding: 4px 8px 4px 0;
}

// A virtual scroll is a q-list, which app.scss makes 300px wide in dialogs.
.debug-package-dialog .debug-package-dialog__preview {
  width: auto;
}

.debug-package-dialog__preview {
  background: color-mix(in srgb, currentColor 5%, transparent);
  border-radius: 8px;
  font-family: monospace;
  font-size: 0.78rem;
  line-height: 1.45;
  margin: 4px 0 4px 8px;
  max-height: 260px;
  padding: 8px 10px;
}

.debug-package-dialog__line {
  white-space: pre-wrap;
  word-break: break-all;
}

.debug-package-dialog__sent {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 0;
  text-align: center;
}

.debug-package-dialog__code {
  font-family: monospace;
  font-size: 1.6rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  user-select: all;
}

.debug-package-dialog__actions {
  flex: 0 0 auto;
  padding: 8px 16px 16px;
}
</style>
