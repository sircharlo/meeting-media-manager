<template>
  <!-- A part, or a media item, to pick in the Zoom display setup. -->
  <button
    :aria-pressed="on"
    :class="[
      'zoom-part-toggle',
      { 'zoom-part-toggle--maybe': maybe, 'zoom-part-toggle--on': on },
    ]"
    :disabled="disable"
    type="button"
    @click="emit('toggle')"
  >
    <span class="zoom-part-toggle__box">
      <q-icon v-if="on" name="mmm-check" size="14px" />
    </span>
    <slot name="before" />
    <span class="zoom-part-toggle__name"><slot /></span>
    <span v-if="$slots.side" class="zoom-part-toggle__side">
      <slot name="side" />
    </span>
  </button>
</template>

<script setup lang="ts">
defineProps<{
  disable?: boolean;
  /** Not in today's program for sure. */
  maybe?: boolean;
  on?: boolean;
}>();

const emit = defineEmits<{ toggle: [] }>();
</script>

<style lang="scss" scoped>
.zoom-part-toggle {
  align-items: center;
  background: transparent;
  border: 1px solid color-mix(in srgb, currentColor 18%, transparent);
  border-radius: 10px;
  color: inherit;
  cursor: pointer;
  display: flex;
  font: inherit;
  gap: 10px;
  margin-bottom: 6px;
  padding: 8px 10px;
  text-align: left;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;
  width: 100%;

  &:hover:not(:disabled) {
    background: color-mix(in srgb, currentColor 6%, transparent);
  }

  &:focus-visible {
    outline: 2px solid var(--q-primary);
    outline-offset: 2px;
  }

  &:disabled {
    cursor: default;
    opacity: 0.45;
  }

  &--maybe {
    border-style: dashed;
  }

  &--on {
    background: color-mix(in srgb, var(--q-primary) 25%, transparent);
    border-color: var(--q-primary);
  }
}

.zoom-part-toggle__box {
  align-items: center;
  border: 2px solid color-mix(in srgb, currentColor 50%, transparent);
  border-radius: 5px;
  display: flex;
  flex: 0 0 18px;
  height: 18px;
  justify-content: center;

  .zoom-part-toggle--on & {
    background: var(--q-primary);
    border-color: var(--q-primary);
    color: #fff;
  }
}

.zoom-part-toggle__name {
  flex: 1;
  line-height: 1.25;
  min-width: 0;
  overflow-wrap: anywhere;
}

.zoom-part-toggle__side {
  font-size: 12px;
  opacity: 0.65;
  white-space: nowrap;
}
</style>
