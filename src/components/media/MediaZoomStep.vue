<template>
  <!-- A step of a meeting part presented from Zoom (see zoom-part-steps.ts):
       clicking it hides the media display, so the TV shows the presenter in
       Zoom's window, or shows it again once the part is over. -->
  <q-item
    :class="[
      'media-zoom-step hover-reveal-group',
      `media-zoom-step--${step.zoomStep.action}`,
      { 'media-zoom-step--next': isNext },
    ]"
    clickable
    dense
    @click="run"
  >
    <q-item-section avatar>
      <q-icon
        class="media-drag-handle section-drag-handle"
        name="mmm-drag-n-drop"
        size="sm"
        @click.stop
      >
        <q-tooltip v-if="!isDragging" :delay="500">
          {{ t('drag-to-reorder') }}
        </q-tooltip>
      </q-icon>
    </q-item-section>

    <!-- The drag handle's keyboard and screen-reader alternative. -->
    <q-item-section avatar>
      <div class="row items-center no-wrap">
        <q-btn
          :aria-label="t('move-up')"
          dense
          :disable="!canMoveUp"
          flat
          icon="mmm-up"
          round
          @click.stop="emit('move', -1)"
        >
          <q-tooltip :delay="500">{{ t('move-up') }}</q-tooltip>
        </q-btn>
        <q-btn
          :aria-label="t('move-down')"
          dense
          :disable="!canMoveDown"
          flat
          icon="mmm-down"
          round
          @click.stop="emit('move', 1)"
        >
          <q-tooltip :delay="500">{{ t('move-down') }}</q-tooltip>
        </q-btn>
      </div>
    </q-item-section>

    <q-item-section avatar>
      <q-icon class="media-zoom-step__icon" :name="icon" size="md" />
    </q-item-section>

    <q-item-section>
      <q-item-label class="text-weight-medium">{{ actionLabel }}</q-item-label>
      <!-- The part, and what the step does (once run: when). -->
      <q-item-label caption class="media-zoom-step__part">
        {{ partLabel }} ·
        {{
          doneAt
            ? t('zoom-step-done-at', { time: doneAt })
            : t(isHide ? 'zoom-step-hide-effect' : 'zoom-step-show-effect')
        }}
      </q-item-label>
    </q-item-section>

    <q-item-section side>
      <div class="row items-center no-wrap">
        <q-badge
          v-if="isNext"
          class="q-mr-sm"
          color="primary"
          :label="t('zoom-step-next')"
        />
        <q-btn
          :aria-label="t('zoom-step-remove')"
          class="hover-reveal"
          flat
          icon="mmm-delete"
          round
          size="sm"
          @click.stop="emit('remove', step.zoomStep.pairId)"
        >
          <q-tooltip :delay="500">{{ t('zoom-step-remove') }}</q-tooltip>
        </q-btn>
      </div>
    </q-item-section>
  </q-item>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { toggleMediaWindowVisibility } from 'src/helpers/mediaPlayback';
import { defaultPartCounts } from 'src/helpers/meeting-parts';
import {
  formatZoomPartName,
  isNextZoomStep,
  type ZoomStepItem,
  zoomStepRuns,
} from 'src/helpers/zoom-part-steps';
import { log } from 'src/shared/vanilla';
import { useCurrentStateStore } from 'stores/current-state';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps<{
  canMoveDown?: boolean;
  canMoveUp?: boolean;
  isDragging?: boolean;
  step: ZoomStepItem;
}>();

const emit = defineEmits<{
  move: [delta: number];
  remove: [pairId: string];
}>();

const { t } = useI18n();
const currentState = useCurrentStateStore();
const { selectedDateObject } = storeToRefs(currentState);

const isHide = computed(() => props.step.zoomStep.action === 'hide');

const icon = computed(() =>
  isHide.value ? 'mmm-media-display-inactive' : 'mmm-media-display-active',
);

const actionLabel = computed(() =>
  t(isHide.value ? 'hide-media-display' : 'show-media-display'),
);

const partLabel = computed(() =>
  formatZoomPartName(
    t,
    props.step.zoomStep,
    selectedDateObject.value?.timerPartCounts?.lac ?? defaultPartCounts.lac,
  ),
);

const doneAt = computed(() => {
  const ranAt = zoomStepRuns.get(props.step.uniqueId);
  if (!ranAt) return '';
  return new Date(ranAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
});

const isNext = computed(() => isNextZoomStep(props.step));

// Like the media display menu's buttons.
const run = () => {
  log('Zoom part step run', 'mediaList', 'log', {
    action: props.step.zoomStep.action,
    part: props.step.zoomStep.part,
  });
  toggleMediaWindowVisibility(!isHide.value);
  zoomStepRuns.set(props.step.uniqueId, Date.now());
};
</script>

<style lang="scss" scoped>
.media-zoom-step {
  background: color-mix(in srgb, var(--q-primary) 12%, transparent);
  border-left: 3px solid var(--q-primary);
  border-radius: 6px;
  margin: 4px 0;
  transition:
    background-color 0.2s ease,
    box-shadow 0.2s ease;

  &--show {
    border-left-style: dashed;
  }

  &--next {
    box-shadow: 0 0 0 2px var(--q-primary);
  }
}

.media-zoom-step__icon {
  color: var(--q-primary);
}

.media-zoom-step__part {
  opacity: 0.85;
}
</style>
