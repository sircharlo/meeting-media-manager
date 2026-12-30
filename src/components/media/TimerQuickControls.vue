<template>
  <div
    ref="root"
    class="timer-quick-controls"
    :class="{
      'timer-quick-controls--dense': dense,
      'timer-quick-controls--adaptive': adaptive,
    }"
  >
    <div class="timer-quick-controls__status">
      <div class="timer-quick-controls__part ellipsis">
        {{ timerRunning ? currentPartLabel : t('no-part-being-timed') }}
      </div>
      <div
        class="timer-quick-controls__time"
        :class="{
          blink: timerPaused,
          'text-notice-negative': timerRunning && formattedTime.startsWith('-'),
        }"
      >
        {{ timerRunning ? formattedTime : '--:--' }}
      </div>
      <div v-if="timerRunning" class="text-caption text-dark-grey">
        {{ timerMode === 'countup' ? t('elapsed') : t('remaining') }}
      </div>
    </div>
    <div
      ref="buttons"
      class="timer-quick-controls__buttons row no-wrap q-gutter-xs justify-center"
    >
      <q-btn
        v-if="!timerRunning"
        :aria-label="t('start')"
        color="notice-positive"
        :disable="!canStart"
        icon="mmm-play"
        :label="iconOnly ? undefined : t('start')"
        no-caps
        :round="iconOnly"
        unelevated
        @click="startCurrentPart"
      >
        <q-tooltip v-if="iconOnly" :delay="500">{{ t('start') }}</q-tooltip>
      </q-btn>
      <template v-else>
        <q-btn
          :aria-label="timerPaused ? t('resume') : t('pause')"
          :color="timerPaused ? 'notice-positive' : 'notice-warning'"
          :icon="timerPaused ? 'mmm-play' : 'mmm-pause'"
          :label="iconOnly ? undefined : timerPaused ? t('resume') : t('pause')"
          no-caps
          :round="iconOnly"
          unelevated
          @click="togglePause"
        >
          <q-tooltip v-if="iconOnly" :delay="500">
            {{ timerPaused ? t('resume') : t('pause') }}
          </q-tooltip>
        </q-btn>
        <q-btn
          :aria-label="t('stop')"
          color="notice-negative"
          icon="mmm-stop"
          :label="iconOnly ? undefined : t('stop')"
          no-caps
          :round="iconOnly"
          unelevated
          @click="stopTimer"
        >
          <q-tooltip v-if="iconOnly" :delay="500">{{ t('stop') }}</q-tooltip>
        </q-btn>
      </template>
      <q-btn
        :aria-label="t('next-part')"
        class="btn-tonal"
        color="primary"
        :disable="!nextPart"
        flat
        icon="mmm-right"
        :label="iconOnly ? undefined : t('next-part')"
        no-caps
        :round="iconOnly"
        @click="startNextPart"
      >
        <q-tooltip :delay="500">
          {{
            nextPart ? `${t('next-part')}: ${nextPart.label}` : t('next-part')
          }}
        </q-tooltip>
      </q-btn>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useResizeObserver } from '@vueuse/core';
import useTimer from 'src/composables/useTimer';
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps<{
  /** Icons alone when the buttons don't fit with their labels. */
  adaptive?: boolean;
  dense?: boolean;
}>();

const { locale, t } = useI18n();

const {
  currentPart,
  currentPartLabel,
  formattedTime,
  nextPart,
  partTimings,
  selectPart,
  startNextPart,
  stopTimer,
  timerMode,
  timerPaused,
  timerRunning,
  togglePause,
} = useTimer();

// A part that was already timed needs a reset first (see the parts list):
// "Start" then moves on to the next untimed part instead.
const canStart = computed(
  () => !partTimings.value[currentPart.value]?.startTime || !!nextPart.value,
);

const startCurrentPart = () => {
  if (!partTimings.value[currentPart.value]?.startTime) {
    selectPart(currentPart.value);
    return;
  }
  startNextPart();
};

// ---------------------------------------------------------------------------
// Buttons without their labels, in a narrow panel
// ---------------------------------------------------------------------------

const root = useTemplateRef<HTMLElement>('root');
const buttons = useTemplateRef<HTMLElement>('buttons');

// The width the buttons need with their labels, when they don't fit.
const missingWidth = ref(0);
const iconOnly = computed(() => props.dense || missingWidth.value > 0);

const measureButtons = () => {
  const first = buttons.value?.firstElementChild?.getBoundingClientRect();
  const last = buttons.value?.lastElementChild?.getBoundingClientRect();
  if (!root.value || !first || !last) return;
  const needed = Math.ceil(last.right - first.left);
  if (needed > root.value.clientWidth) missingWidth.value = needed;
};

// With the labels first, which tells the width they need.
const fitButtons = async () => {
  if (!props.adaptive || props.dense) return;
  missingWidth.value = 0;
  await nextTick();
  measureButtons();
};

useResizeObserver(root, () => {
  if (!props.adaptive || props.dense) return;
  if (!missingWidth.value) measureButtons();
  else if ((root.value?.clientWidth ?? 0) >= missingWidth.value) {
    missingWidth.value = 0;
  }
});

// Other buttons, or other labels.
watch([timerRunning, timerPaused, locale], fitButtons, { flush: 'post' });
</script>

<style scoped>
.timer-quick-controls {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 220px;
}

.timer-quick-controls--dense {
  align-items: center;
  flex-direction: row;
  gap: 12px;
}

.timer-quick-controls__status {
  min-width: 0;
  text-align: center;
}

.timer-quick-controls--dense .timer-quick-controls__status {
  flex: 1 1 auto;
  text-align: start;
}

.timer-quick-controls__part {
  font-size: 0.8rem;
  font-weight: 600;
  opacity: 0.85;
}

.timer-quick-controls__time {
  font-size: 1.6rem;
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  line-height: 1.1;
  min-width: 6ch;
  white-space: nowrap;
}

.timer-quick-controls--dense .timer-quick-controls__time {
  font-size: 1.25rem;
}

.timer-quick-controls__buttons {
  flex: 0 0 auto;
}

/* The buttons keep the width of their labels, for it to be measured. */
.timer-quick-controls--adaptive .timer-quick-controls__buttons :deep(.q-btn) {
  flex: 0 0 auto;
  white-space: nowrap;
}

.timer-quick-controls--adaptive
  .timer-quick-controls__buttons
  :deep(.q-btn__content) {
  flex-wrap: nowrap;
}

/* A narrow button puts its label under its icon. The icon's margin, there
   to keep a label beside it at a distance, then pushed it off center: the
   distance is a gap instead, which only counts on the same line. */
.timer-quick-controls__buttons :deep(.q-btn__content) {
  column-gap: 12px;
}

.timer-quick-controls__buttons :deep(.q-btn__content > .on-left) {
  margin-right: 0;
}

.blink {
  animation: timer-quick-blink 2s infinite;
}

@keyframes timer-quick-blink {
  0%,
  60% {
    opacity: 1;
  }
  61%,
  100% {
    opacity: 0.6;
  }
}
</style>
