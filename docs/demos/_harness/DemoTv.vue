<template>
  <div
    :aria-label="label"
    class="demo-tv"
    :class="{ 'demo-tv--zoom': showsZoom }"
    role="img"
  >
    <Transition mode="out-in" name="demo-tv-fade">
      <!-- Zoom's window: the participants, the speaker's tile lit. -->
      <div v-if="showsZoom" key="zoom" class="demo-tv__gallery">
        <svg
          v-for="tile in 4"
          :key="tile"
          class="demo-tv__tile"
          viewBox="0 0 160 90"
        >
          <circle cx="80" cy="38" r="15" />
          <path d="M52 90V78a28 28 0 0 1 56 0v12z" />
        </svg>
      </div>
      <!-- The media display: its picture, as large as it fits, or its
           video's, drifting gently while it plays (the demos' videos have no
           file, and no sound). -->
      <img
        v-else-if="shownPicture"
        :key="shownPicture"
        alt=""
        class="demo-tv__picture"
        :class="{
          'demo-tv__picture--paused': !playing,
          'demo-tv__picture--video': kind === 'video',
        }"
        :src="shownPicture"
      />
      <!-- With nothing to show, something like the yeartext. -->
      <div v-else key="yeartext" class="demo-tv__yeartext">
        <span /><span /><span class="demo-tv__yeartext-ref" />
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

// The TV in the hall, drawn, showing what a demo says it shows (see
// protocol.ts): beside the demo on its docs page (ZoomSetupDemo.vue), or in
// a corner of a demo opened on its own (DemoTvDock.vue). No imports but Vue:
// the docs theme type-checks this file too.

const props = defineProps<{
  /** What the media display shows (see DemoMediaDisplay). */
  kind: 'image' | 'none' | 'video';
  /** What the TV shows, for screen readers. */
  label: string;
  picture: string;
  playing: boolean;
  /** Zoom's window, while the media display is hidden. */
  showsZoom: boolean;
}>();

// Only the demos' own pictures: data: URLs.
const shownPicture = computed(() =>
  props.kind !== 'none' && props.picture.startsWith('data:image/')
    ? props.picture
    : '',
);
</script>

<style scoped>
/* Its screen is 16:9, as M³'s media window, its bezel around it. */
.demo-tv {
  align-items: center;
  aspect-ratio: 16 / 9;
  background: #0b0b0d;
  border: 8px solid #2b2b30;
  border-radius: 10px;
  box-sizing: content-box;
  display: flex;
  justify-content: center;
  overflow: hidden;
  position: relative;
  transition: background-color 0.4s;
}

.demo-tv--zoom {
  background: #1a1a1a;
}

/* As M³'s media window fades from one thing to the next. */
.demo-tv-fade-enter-active,
.demo-tv-fade-leave-active {
  transition: opacity 0.3s;
}

.demo-tv-fade-enter-from,
.demo-tv-fade-leave-to {
  opacity: 0;
}

.demo-tv__picture {
  height: 100%;
  left: 0;
  margin: 0;
  max-width: none;
  object-fit: contain;
  position: absolute;
  top: 0;
  width: 100%;
}

.demo-tv__picture--video {
  animation: demo-tv-drift 10s ease-in-out infinite;
}

.demo-tv__picture--paused {
  animation-play-state: paused;
}

/* A gentle drift, a little larger than the screen so no edge shows. */
@keyframes demo-tv-drift {
  0%,
  100% {
    transform: scale(1.08) translate(0, 0) rotate(0deg);
  }

  25% {
    transform: scale(1.1) translate(-1.5%, 1%) rotate(-0.6deg);
  }

  50% {
    transform: scale(1.08) translate(1%, -1%) rotate(0.4deg);
  }

  75% {
    transform: scale(1.1) translate(1.5%, 0.8%) rotate(-0.3deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .demo-tv__picture--video {
    animation: none;
  }
}

.demo-tv__yeartext {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 64%;
}

.demo-tv__yeartext span {
  background: #f2f2f2;
  border-radius: 4px;
  height: 9px;
  width: 100%;
}

.demo-tv__yeartext span:nth-child(2) {
  width: 82%;
}

.demo-tv__yeartext .demo-tv__yeartext-ref {
  height: 6px;
  margin-top: 6px;
  opacity: 0.6;
  width: 30%;
}

.demo-tv__gallery {
  display: grid;
  gap: 4px;
  grid-template-columns: 1fr 1fr;
  width: 92%;
}

.demo-tv__tile {
  background: #3a3f4b;
  border-radius: 3px;
  display: block;
  fill: #8a93a6;
}

.demo-tv__tile:first-child {
  outline: 2px solid #7ed321;
  outline-offset: -2px;
}
</style>
