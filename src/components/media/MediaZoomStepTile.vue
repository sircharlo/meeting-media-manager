<template>
  <div
    aria-hidden="true"
    :class="[
      'media-zoom-step-tile',
      {
        'media-zoom-step-tile--done': done,
        'media-zoom-step-tile--tiny': tiny,
      },
    ]"
  >
    <!-- A Zoom part step's picture, in place of a media item's thumbnail: a
         small TV showing what the step puts on it. Hiding the media display
         shows Zoom, so the part (see getZoomPartLook); showing it again brings
         back the yeartext, with the part as a corner badge. No text, so it
         reads the same in every language. -->
    <svg
      class="media-zoom-step-tile__screen"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 142 71"
    >
      <template v-if="action === 'hide'">
        <rect class="media-zoom-step-tile__zoom" height="71" width="142" />
        <!-- Zoom's gallery: two students side by side -->
        <template v-if="look.scene === 'two'">
          <rect
            class="media-zoom-step-tile__video"
            height="43"
            rx="3"
            width="63"
            x="6"
            y="14"
          />
          <rect
            class="media-zoom-step-tile__video"
            height="43"
            rx="3"
            width="63"
            x="73"
            y="14"
          />
          <circle
            class="media-zoom-step-tile__person"
            cx="37.5"
            cy="28.75"
            r="6.75"
          />
          <path
            class="media-zoom-step-tile__person"
            d="M22.5 57C22.5 43 28.5 38.5 37.5 38.5S52.5 43 52.5 57Z"
          />
          <circle
            class="media-zoom-step-tile__person"
            cx="104.5"
            cy="28.75"
            r="6.75"
          />
          <path
            class="media-zoom-step-tile__person"
            d="M89.5 57C89.5 43 95.5 38.5 104.5 38.5S119.5 43 119.5 57Z"
          />
          <rect
            class="media-zoom-step-tile__name"
            height="4"
            rx="1.5"
            width="18"
            x="9"
            y="51"
          />
          <rect
            class="media-zoom-step-tile__name"
            height="4"
            rx="1.5"
            width="18"
            x="76"
            y="51"
          />
          <rect
            class="media-zoom-step-tile__speaking"
            height="43"
            rx="3"
            width="63"
            x="6"
            y="14"
          />
        </template>
        <!-- Zoom's speaker view: one participant -->
        <template v-else>
          <rect
            class="media-zoom-step-tile__video"
            height="59"
            rx="3"
            width="106"
            x="18"
            y="6"
          />
          <g v-if="look.scene === 'speaker'">
            <circle
              class="media-zoom-step-tile__person"
              cx="71"
              cy="19"
              r="9"
            />
            <path
              class="media-zoom-step-tile__suit"
              d="M51 62C51 38 59 32 71 32S91 38 91 62Z"
            />
            <path class="media-zoom-step-tile__shirt" d="M66 32H76L71 43Z" />
            <path
              class="media-zoom-step-tile__tie"
              d="M71 33.5L68.4 36.5L71 52L73.6 36.5Z"
            />
            <path
              class="media-zoom-step-tile__lectern"
              d="M56 48H86L82 65H60Z"
            />
            <rect
              class="media-zoom-step-tile__lectern-top"
              height="4"
              rx="1"
              width="34"
              x="54"
              y="46"
            />
          </g>
          <g v-else-if="look.scene === 'brother' || look.scene === 'bible'">
            <circle
              class="media-zoom-step-tile__person"
              cx="71"
              cy="23"
              r="9"
            />
            <path
              class="media-zoom-step-tile__suit"
              d="M51 65C51 42 59 36 71 36S91 42 91 65Z"
            />
            <path class="media-zoom-step-tile__shirt" d="M66 36H76L71 47Z" />
            <path
              class="media-zoom-step-tile__tie"
              d="M71 37.5L68.4 40.5L71 56L73.6 40.5Z"
            />
            <!-- The Bible reading: he holds his Bible open at his chest,
                 its pages towards him, so it shows its covers, and its
                 pages' top edge from a little above. -->
            <g
              v-if="look.scene === 'bible'"
              class="media-zoom-step-tile__bible"
            >
              <path
                class="media-zoom-step-tile__pages"
                d="M56 48.5L71 51.5L86 48.5V51L71 54L56 51Z"
              />
              <path
                class="media-zoom-step-tile__cover"
                d="M56 51L71 54V62L56 59Z"
              />
              <path
                class="media-zoom-step-tile__cover media-zoom-step-tile__cover--right"
                d="M86 51L71 54V62L86 59Z"
              />
              <ellipse
                class="media-zoom-step-tile__person"
                cx="57.5"
                cy="58"
                rx="3.2"
                ry="2.6"
              />
              <ellipse
                class="media-zoom-step-tile__person"
                cx="84.5"
                cy="58"
                rx="3.2"
                ry="2.6"
              />
            </g>
          </g>
          <g v-else-if="look.scene === 'person'">
            <circle
              class="media-zoom-step-tile__person"
              cx="71"
              cy="23"
              r="9"
            />
            <path
              class="media-zoom-step-tile__person"
              d="M51 65C51 42 59 36 71 36S91 42 91 65Z"
            />
          </g>
          <rect
            class="media-zoom-step-tile__name"
            height="4"
            rx="1.5"
            width="26"
            x="22"
            y="58"
          />
          <rect
            class="media-zoom-step-tile__speaking"
            height="59"
            rx="3"
            width="106"
            x="18"
            y="6"
          />
        </template>
      </template>
      <!-- The media display's yeartext: two lines and its reference -->
      <template v-else>
        <rect fill="#000" height="71" width="142" />
        <rect
          class="media-zoom-step-tile__line"
          height="5"
          rx="2.5"
          width="80"
          x="31"
          y="24"
        />
        <rect
          class="media-zoom-step-tile__line"
          height="5"
          rx="2.5"
          width="58"
          x="42"
          y="33"
        />
        <rect
          class="media-zoom-step-tile__line media-zoom-step-tile__line--reference"
          height="3"
          rx="1.5"
          width="30"
          x="56"
          y="44"
        />
      </template>
    </svg>

    <!-- Showing the media display: the part, as a corner badge. -->
    <div v-if="action === 'show'" class="media-zoom-step-tile__badge">
      <span v-if="jwGlyph" class="jw-icon">{{ jwGlyph }}</span>
      <q-icon v-else :name="look.icon" />
      <span v-if="look.number" class="media-zoom-step-tile__number">
        {{ look.number }}
      </span>
    </div>

    <!-- Centred by its wrapper: its pop-in animation sets its transform. -->
    <div v-if="done" class="media-zoom-step-tile__check absolute-full flex">
      <DoneCheck :size="tiny ? 24 : 30" variant="solid" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ZoomPartLook } from 'src/helpers/zoom-part-steps';

import DoneCheck from 'components/ui/DoneCheck.vue';
import { useQuasar } from 'quasar';
import { TINY_SCREEN_WIDTH } from 'src/constants/general';
import { getJwIconFromKeyword } from 'src/helpers/fonts';
import { useDemoModeStore } from 'stores/demo-mode';
import { computed } from 'vue';

const props = defineProps<{
  action: 'hide' | 'show';
  done?: boolean;
  look: ZoomPartLook;
}>();

const $q = useQuasar();
const demoMode = useDemoModeStore();

// Like the media items' thumbnails (see MediaItem.vue).
const tiny = computed(() => $q.screen.width < TINY_SCREEN_WIDTH);

// The part's glyph in the JW icon font, as the timer's parts show it. Not
// in demo mode (the font can't load without a network) nor before the font
// is loaded: the part's mmm icon stands in for it then.
const jwGlyph = computed(() =>
  demoMode.enabled ? '' : getJwIconFromKeyword(props.look.jwKeyword),
);
</script>

<style lang="scss" scoped>
.media-zoom-step-tile {
  // The TV's frame, with its foot under the screen.
  background: #2a2d33;
  border-radius: 6px;
  flex: none;
  height: 84px;
  padding: 4px 4px 9px;
  position: relative;
  width: 150px;

  &::after {
    background: rgba(255, 255, 255, 0.35);
    border-radius: 2px;
    bottom: 3px;
    content: '';
    height: 2px;
    left: 50%;
    position: absolute;
    transform: translateX(-50%);
    width: 30px;
  }

  &--tiny {
    height: 56px;
    padding: 3px 3px 7px;
    width: 100px;

    &::after {
      bottom: 2px;
      width: 22px;
    }
  }
}

.body--dark .media-zoom-step-tile {
  background: #3a3e46;
}

.media-zoom-step-tile__screen {
  border-radius: 3px;
  display: block;
  height: 100%;
  width: 100%;
}

.media-zoom-step-tile__zoom {
  fill: #1c1c1f;
}

.media-zoom-step-tile__video {
  fill: color-mix(in srgb, var(--zoom-step-color) 30%, #2b2d33);
}

// Zoom's outline around whoever is speaking.
.media-zoom-step-tile__speaking {
  fill: none;
  stroke: #8cc63f;
  stroke-width: 1.2;
}

.media-zoom-step-tile__name {
  fill: rgba(255, 255, 255, 0.35);
}

.media-zoom-step-tile__person {
  fill: #d3d7dd;
}

.media-zoom-step-tile__suit {
  fill: #5d6470;
}

.media-zoom-step-tile__shirt {
  fill: #f5f5f5;
}

.media-zoom-step-tile__tie {
  fill: var(--zoom-step-color);
}

.media-zoom-step-tile__lectern {
  fill: #9b7b58;
}

.media-zoom-step-tile__lectern-top {
  fill: #b8946c;
}

.media-zoom-step-tile__line {
  fill: rgba(255, 255, 255, 0.9);

  &--reference {
    fill: rgba(255, 255, 255, 0.5);
  }
}

.media-zoom-step-tile__pages {
  fill: #f4f1ea;
}

.media-zoom-step-tile__cover {
  fill: #2a1f1c;

  &--right {
    fill: #33261f;
  }
}

.media-zoom-step-tile__badge {
  align-items: center;
  background: var(--zoom-step-color);
  border-radius: 50%;
  bottom: 12px;
  box-shadow: 0 0 0 1.5px rgba(0, 0, 0, 0.5);
  color: white;
  display: flex;
  font-size: 14px;
  height: 22px;
  justify-content: center;
  line-height: 1;
  position: absolute;
  right: 7px;
  width: 22px;

  .media-zoom-step-tile--tiny & {
    bottom: 9px;
    font-size: 11px;
    height: 17px;
    right: 5px;
    width: 17px;
  }
}

.media-zoom-step-tile__number {
  align-items: center;
  background: white;
  border-radius: 7px;
  bottom: -1px;
  color: #1d1d1d;
  display: flex;
  font-size: 9px;
  font-weight: 700;
  height: 14px;
  justify-content: center;
  left: -11px;
  min-width: 14px;
  padding: 0 3px;
  position: absolute;
}

// Done: greyed out, with a check (see MediaZoomStep.vue for the row).
.media-zoom-step-tile--done {
  background: color-mix(in srgb, #2a2d33 50%, transparent);

  .media-zoom-step-tile__screen,
  .media-zoom-step-tile__badge,
  &::after {
    filter: grayscale(1);
    opacity: 0.45;
  }
}

.body--dark .media-zoom-step-tile--done .media-zoom-step-tile__screen {
  opacity: 0.6;
}

// Centred on the screen, above the TV's foot.
.media-zoom-step-tile__check {
  align-items: center;
  justify-content: center;
  padding-bottom: 5px;

  :deep(.done-check) {
    box-shadow:
      0 0 0 2px rgba(255, 255, 255, 0.9),
      0 2px 6px rgba(0, 0, 0, 0.4);
  }
}
</style>
