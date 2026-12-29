<template>
  <q-item
    :aria-label="ariaLabel"
    :class="[
      'media-zoom-step hover-reveal-group',
      `media-zoom-step--${step.zoomStep.action}`,
      {
        'media-zoom-step--done': isDone,
        'media-zoom-step--next': isNext,
      },
    ]"
    clickable
    @click="run"
  >
    <!-- A step of a meeting part presented from Zoom (see zoom-part-steps.ts):
         clicking it hides the media display, so the TV shows the presenter in
         Zoom's window, or shows it again once the part is over. Laid out like
         a media item: its tile where their thumbnails are. -->
    <MediaZoomStepTile
      :action="step.zoomStep.action"
      :done="isDone"
      :look="look"
    />

    <!-- Each step leads with what it brings to the TV: the part at its
         Hide step, the media display at its Show step. -->
    <div class="media-zoom-step__text col">
      <div class="row items-center no-wrap">
        <span class="media-zoom-step__title ellipsis">{{ title }}</span>
        <q-badge
          v-if="isNext"
          class="q-ml-sm"
          color="primary"
          :label="t('zoom-step-next')"
        />
      </div>
      <div class="media-zoom-step__caption text-caption">
        <span class="text-weight-medium">{{ captionLead }}</span>
        ·
        <span v-if="doneAt" class="media-zoom-step__done-at">
          <q-icon name="mmm-check" />
          {{ t('zoom-step-done-at', { time: doneAt }) }}
        </span>
        <template v-else>{{ effect }}</template>
      </div>
    </div>

    <!-- Like a media item's: shown on hover, or once tabbed into. The move
         buttons are the drag handle's keyboard alternative. -->
    <div
      class="hover-actions-overlay hover-reveal absolute-right row items-center no-wrap q-mr-sm"
    >
      <q-btn
        :aria-label="t('move-up')"
        dense
        :disable="!canMoveUp"
        flat
        icon="mmm-up"
        round
        size="sm"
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
        size="sm"
        @click.stop="emit('move', 1)"
      >
        <q-tooltip :delay="500">{{ t('move-down') }}</q-tooltip>
      </q-btn>
      <q-icon
        class="media-drag-handle section-drag-handle q-mx-xs"
        name="mmm-drag-n-drop"
        size="sm"
        @click.stop
      >
        <q-tooltip v-if="!isDragging" :delay="500">
          {{ t('drag-to-reorder') }}
        </q-tooltip>
      </q-icon>
      <q-btn
        :aria-label="t('zoom-step-remove')"
        dense
        flat
        icon="mmm-delete"
        round
        size="sm"
        @click.stop="emit('remove', step.zoomStep.pairId)"
      >
        <q-tooltip :delay="500">{{ t('zoom-step-remove') }}</q-tooltip>
      </q-btn>
    </div>
  </q-item>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { toggleMediaWindowVisibility } from 'src/helpers/mediaPlayback';
import { getDayPartCounts } from 'src/helpers/meeting-program';
import {
  formatZoomPartName,
  getZoomPartLook,
  isNextZoomStep,
  type ZoomStepItem,
  zoomStepRuns,
} from 'src/helpers/zoom-part-steps';
import { log } from 'src/shared/vanilla';
import { useCurrentStateStore } from 'stores/current-state';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import MediaZoomStepTile from './MediaZoomStepTile.vue';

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

// The day's part counts, if known: they number some parts.
const counts = computed(() => getDayPartCounts(selectedDateObject.value));

const actionLabel = computed(() =>
  t(isHide.value ? 'hide-media-display' : 'show-media-display'),
);

const partLabel = computed(() =>
  formatZoomPartName(
    t,
    props.step.zoomStep,
    selectedDateObject.value ?? undefined,
  ),
);

const look = computed(() =>
  getZoomPartLook(props.step.zoomStep.part, counts.value),
);

const title = computed(() =>
  isHide.value ? partLabel.value : actionLabel.value,
);
const captionLead = computed(() =>
  isHide.value ? actionLabel.value : partLabel.value,
);
const effect = computed(() =>
  t(isHide.value ? 'zoom-step-hide-effect' : 'zoom-step-show-effect'),
);

const ariaLabel = computed(() =>
  t('zoom-step-label', { action: actionLabel.value, part: partLabel.value }),
);

const isNext = computed(() => isNextZoomStep(props.step));

// Run, and not to be clicked again for now: a show step whose hide step ran
// again since is the next one instead.
const isDone = computed(
  () => zoomStepRuns.has(props.step.uniqueId) && !isNext.value,
);

const doneAt = computed(() => {
  const ranAt = zoomStepRuns.get(props.step.uniqueId);
  if (!ranAt || !isDone.value) return '';
  return new Date(ranAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
});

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
// Inset like a media item's content (16px in from the section's edges),
// and as tall as one: 8px above and below its thumbnail-sized tile.
.media-zoom-step {
  // The part's colour: its section's (see MediaList.vue's --bg-color, set
  // for the sections of the user's own, and the standard ones below).
  --zoom-step-color: var(--bg-color, #{$additional});

  background: color-mix(in srgb, var(--q-primary) 7%, transparent);
  border: 1px solid color-mix(in srgb, var(--q-primary) 22%, transparent);
  border-radius: 10px;
  margin: 4px 8px;
  min-height: 0;
  padding: 3px 7px;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &--next {
    border-color: var(--q-primary);
    box-shadow:
      0 0 0 1px var(--q-primary),
      0 2px 10px color-mix(in srgb, var(--q-primary) 30%, transparent);
  }

  // Run: greyed out (its tile has the check).
  &--done {
    background: color-mix(in srgb, currentColor 4%, transparent);
    border-color: color-mix(in srgb, currentColor 10%, transparent);

    .media-zoom-step__text {
      opacity: 0.55;
    }
  }
}

.media-section.tgw .media-zoom-step {
  --zoom-step-color: #{$treasures};
}

.media-section.ayfm .media-zoom-step {
  --zoom-step-color: #{$apply};
}

.media-section.wt .media-zoom-step {
  --zoom-step-color: var(--wt-color, #{$apply});
}

.media-section.lac .media-zoom-step {
  --zoom-step-color: #{$living};
}

.media-zoom-step__text {
  min-width: 0;
  padding: 0 16px;
}

.media-zoom-step__title {
  font-weight: 500;
}

.media-zoom-step__caption {
  opacity: 0.8;
}

.media-zoom-step__done-at {
  color: $positive-strong;
  font-weight: 500;
  white-space: nowrap;
}

// The text fades out under the actions shown over it on hover, like a
// media item's (.fades-under-hover-actions), with room for four buttons.
.hover-reveal-group:hover .media-zoom-step__text,
.hover-reveal-group:focus-within .media-zoom-step__text {
  mask-image: linear-gradient(to right, #000 calc(100% - 150px), transparent);
}
</style>
