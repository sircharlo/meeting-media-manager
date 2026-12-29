<template>
  <!-- How to share a meeting's media as files in Zoom, one step at a time,
       laid out like M³'s own setup before a meeting
       (DialogZoomDisplaySetup.vue). The pictures of M³ and Zoom are drawn
       here, in the reader's language. -->
  <section :aria-label="text.zoomFilesTitle" class="guide">
    <div class="guide__progress">
      <span>{{ progress }}</span>
      <span aria-hidden="true" class="guide__dots">
        <span
          v-for="(name, index) in STEPS"
          :key="name"
          class="guide__dot"
          :class="{ 'guide__dot--done': index <= stepIndex }"
        />
      </span>
    </div>

    <div class="guide__step">
      <AppIcon class="guide__icon" :svg="content.icon" />
      <p ref="title" class="guide__title" role="heading" tabindex="-1">
        {{ content.title }}
      </p>
      <p class="guide__text">
        <template v-for="(part, index) in content.text" :key="index">
          <strong v-if="part.label">{{ part.text }}</strong>
          <template v-else>{{ part.text }}</template>
        </template>
      </p>

      <!-- M³'s settings, as they must be: all on, with a folder. -->
      <ul v-if="step === 'settings'" class="guide__mock guide__settings">
        <li v-for="setting in SWITCHES" :key="setting" class="guide__setting">
          <span>{{ labels[setting] }}</span>
          <span aria-hidden="true" class="guide__switch" />
        </li>
        <li class="guide__setting guide__setting--folder">
          <span>{{ labels.mediaAutoExportFolder }}</span>
          <span class="guide__path">
            <AppIcon :svg="folderIcon" />
            <span>{{ EXAMPLE_FOLDER }}</span>
          </span>
        </li>
      </ul>

      <!-- The folder chosen before, then the day's, then its files. -->
      <ul v-else-if="step === 'files'" class="guide__mock guide__tree">
        <li>
          <span class="guide__entry">
            <AppIcon :svg="folderIcon" />
            <span>{{ EXAMPLE_FOLDER }}</span>
          </span>
          <ul>
            <li>
              <span class="guide__entry guide__entry--day">
                <AppIcon :svg="folderIcon" />
                <span>{{ EXAMPLE_DAY }}</span>
              </span>
              <ul>
                <li v-for="file in files" :key="file">
                  <span class="guide__entry">
                    <AppIcon :svg="movieIcon" />
                    <span>{{ file }}</span>
                  </span>
                </li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>

      <!-- Zoom's sharing window. -->
      <div
        v-else-if="step === 'share'"
        aria-hidden="true"
        class="guide__mock guide__zoom"
      >
        <div class="guide__tabs">
          <span class="guide__blank" />
          <span class="guide__tab">{{ text.zoomLabelAdvanced }}</span>
        </div>
        <div class="guide__choices">
          <span class="guide__choice" />
          <span class="guide__choice guide__choice--picked">
            <AppIcon :svg="movieIcon" />
            {{ text.zoomLabelVideoFile }}
          </span>
          <span class="guide__choice" />
        </div>
        <span class="guide__zoom-button">{{ text.zoomLabelShare }}</span>
      </div>

      <!-- Zoom's player, which only the one who shares sees. -->
      <div v-else-if="step === 'play'" class="guide__mock guide__player">
        <div aria-hidden="true" class="guide__picture">
          <AppIcon :svg="pictureIcon" />
        </div>
        <button
          :aria-label="playing ? text.zoomFilesPause : text.zoomFilesPlay"
          class="guide__pause"
          type="button"
          @click="playing = !playing"
        >
          <AppIcon :svg="playing ? pauseIcon : playIcon" />
        </button>
        <span aria-hidden="true" class="guide__time">
          <span :class="{ 'guide__time--playing': playing }" />
        </span>
      </div>

      <div class="guide__actions">
        <button
          v-if="stepIndex"
          class="guide__button guide__button--second"
          type="button"
          @click="goTo(stepIndex - 1)"
        >
          {{ text.backButtonTitle }}
        </button>
        <button
          class="guide__button"
          type="button"
          @click="goTo(isLast ? 0 : stepIndex + 1)"
        >
          {{ nextLabel }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef } from 'vue';

import doneIcon from '../../../../build/icons/check.svg?raw';
import folderIcon from '../../../../build/icons/folder-open.svg?raw';
import pictureIcon from '../../../../build/icons/media.svg?raw';
import movieIcon from '../../../../build/icons/movie.svg?raw';
import pauseIcon from '../../../../build/icons/pause.svg?raw';
import playIcon from '../../../../build/icons/play.svg?raw';
import settingsIcon from '../../../../build/icons/settings.svg?raw';
import shareIcon from '../../../../build/icons/stream-now.svg?raw';
import zoomIcon from '../../../../build/icons/video-meeting.svg?raw';
import { data as appLabels } from '../app-labels.data.ts';
import { useDocsText } from '../text.ts';
import AppIcon from './AppIcon.vue';

const STEPS = ['why', 'settings', 'files', 'share', 'play', 'done'] as const;
/** The settings to turn on, in the order M³ shows them. */
const SWITCHES = [
  'enableMediaDisplayButton',
  'enableMediaAutoExport',
  'convertFilesToMp4',
] as const;
/** An example of the folder to choose, which the next step shows again. */
const EXAMPLE_FOLDER = String.raw`C:\M3 Zoom`;
/** A day's folder in it, named as M³ does (export-media.ts). */
const EXAMPLE_DAY = '2027-01-06';

const { lang, text } = useDocsText();
const labels = computed(() => appLabels[lang.value] ?? appLabels.en);

const stepIndex = ref(0);
const step = computed(() => STEPS[stepIndex.value]);
const isLast = computed(() => stepIndex.value === STEPS.length - 1);
const playing = ref(true);
const title = useTemplateRef<HTMLElement>('title');

const progress = computed(() =>
  text.value.zoomFilesProgress
    .replace('{step}', String(stepIndex.value + 1))
    .replace('{total}', String(STEPS.length)),
);

const nextLabel = computed(() => {
  if (isLast.value) return text.value.demoStartAgain;
  return stepIndex.value ? text.value.zoomFilesNext : text.value.zoomFilesStart;
});

/** A text cut at the {labels} it names, which are shown in bold. */
const withLabels = (message: string, names: Record<string, string> = {}) =>
  message
    .split(/(\{\w+\})/)
    .filter(Boolean)
    .map((part) => {
      const name = names[part.slice(1, -1)];
      return { label: !!name, text: name ?? part };
    });

const content = computed(() => {
  return {
    done: {
      icon: doneIcon,
      text: withLabels(text.value.zoomFilesDoneText),
      title: text.value.zoomFilesDone,
    },
    files: {
      icon: folderIcon,
      text: withLabels(text.value.zoomFilesFolderText),
      title: text.value.zoomFilesFolder,
    },
    play: {
      icon: playIcon,
      text: withLabels(text.value.zoomFilesPlayText, {
        open: text.value.zoomLabelOpen,
        videoFile: text.value.zoomLabelVideoFile,
      }),
      title: text.value.zoomFilesPlayTitle,
    },
    settings: {
      icon: settingsIcon,
      text: withLabels(text.value.zoomFilesSettingsText, {
        group: labels.value.mediaRetrievalAndPlayback,
      }),
      title: text.value.zoomFilesSettings,
    },
    share: {
      icon: shareIcon,
      text: withLabels(text.value.zoomFilesShareText, {
        advanced: text.value.zoomLabelAdvanced,
        share: text.value.zoomLabelShare,
        videoFile: text.value.zoomLabelVideoFile,
      }),
      title: text.value.zoomFilesShare,
    },
    why: {
      icon: zoomIcon,
      text: withLabels(text.value.zoomFilesWhyText),
      title: text.value.zoomFilesWhy,
    },
  }[step.value];
});

/** The day's files, named as M³ does (export-media.ts). */
const files = computed(() =>
  [
    text.value.demoSong.replace('{number}', '37'),
    text.value.demoPictureCityGate,
    text.value.demoPictureHills,
  ].map(
    (name, index) =>
      `01 ${labels.value.tgw} - 0${index + 1} ${name.replace(/\s?[:：]\s?/, ' - ')}.mp4`,
  ),
);

const goTo = async (index: number) => {
  stepIndex.value = index;
  playing.value = true;
  // The new step is read out, and Tab goes on from it.
  await nextTick();
  title.value?.focus({ preventScroll: true });
};
</script>

<style scoped>
/* Dark in both themes, as in M³. */
.guide {
  background: #15161b;
  border-radius: 12px;
  color: #fff;
  color-scheme: dark;
  container-type: inline-size;
  margin: 24px 0;
  padding: 16px 20px 28px;
}

.guide p {
  margin: 0;
}

.guide__progress {
  align-items: center;
  display: flex;
  font-size: 13px;
  gap: 12px;
  justify-content: space-between;
  opacity: 0.85;
}

.guide__dots {
  display: flex;
  gap: 6px;
}

.guide__dot {
  background: rgb(255 255 255 / 25%);
  border-radius: 4px;
  height: 6px;
  width: 18px;
}

.guide__dot--done {
  background: var(--m3-primary);
}

.guide__step {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 16px;
  /* The tallest step's, so that the buttons barely move. */
  min-height: 460px;
  justify-content: center;
  padding-top: 20px;
  text-align: center;
}

.guide__icon {
  color: #7ba7ff;
  height: 56px;
  width: 56px;
}

.guide__title {
  font-size: 22px;
  font-weight: 600;
  line-height: 1.3;
  outline: none;
}

.guide__text {
  line-height: 1.6;
  max-width: 560px;
}

.guide__mock {
  background: #24262e;
  border: 1px solid rgb(255 255 255 / 14%);
  border-radius: 10px;
  font-size: 14px;
  max-width: 520px;
  padding: 12px 16px;
  text-align: start;
  width: 100%;
}

.guide .guide__settings {
  list-style: none;
  margin: 0;
  padding: 8px 16px;
}

.guide__setting {
  align-items: center;
  display: flex;
  gap: 16px;
  justify-content: space-between;
  min-height: 40px;
}

.guide .guide__setting {
  margin: 0;
}

.guide__setting + .guide__setting {
  border-top: 1px solid rgb(255 255 255 / 10%);
}

.guide__setting--folder {
  flex-wrap: wrap;
  gap: 4px 16px;
  padding: 8px 0;
}

.guide__switch {
  background: var(--m3-primary);
  border-radius: 10px;
  flex: none;
  height: 20px;
  position: relative;
  width: 36px;
}

.guide__switch::after {
  background: #fff;
  border-radius: 50%;
  content: '';
  height: 14px;
  inset-inline-end: 3px;
  position: absolute;
  top: 3px;
  width: 14px;
}

.guide__path {
  align-items: center;
  background: rgb(255 255 255 / 10%);
  border-radius: 6px;
  display: flex;
  gap: 8px;
  padding: 4px 10px;
}

.guide .guide__tree,
.guide .guide__tree ul {
  list-style: none;
  margin: 0;
}

.guide .guide__tree ul {
  padding: 0;
}

.guide .guide__tree li {
  margin: 0;
}

/* Each level is set in under its folder, with a line to every entry. */
.guide .guide__tree ul > li {
  margin-inline-start: 8px;
  padding-inline-start: 18px;
  position: relative;
}

.guide__tree ul > li::before,
.guide__tree ul > li::after {
  border: 0 solid rgb(255 255 255 / 30%);
  content: '';
  inset-inline-start: 0;
  position: absolute;
  top: 0;
}

.guide__tree ul > li::before {
  border-block-end-width: 1px;
  height: 16px;
  width: 12px;
}

.guide__tree ul > li::after {
  border-inline-start-width: 1px;
  height: 100%;
}

.guide__tree ul > li:last-child::after {
  height: 16px;
}

.guide__entry {
  display: flex;
  gap: 8px;
  line-height: 22px;
  padding: 5px 0;
}

.guide__entry .app-icon {
  flex: none;
  margin-top: 2px;
}

.guide__entry span {
  overflow-wrap: anywhere;
}

.guide__entry--day {
  font-weight: 600;
}

.guide__zoom {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.guide__tabs {
  align-items: center;
  border-bottom: 1px solid rgb(255 255 255 / 14%);
  display: flex;
  gap: 20px;
}

.guide__blank {
  background: rgb(255 255 255 / 18%);
  border-radius: 4px;
  height: 10px;
  width: 56px;
}

.guide__tab {
  border-bottom: 2px solid #7ba7ff;
  font-weight: 600;
  padding: 4px 2px 8px;
}

.guide__choices {
  display: grid;
  gap: 10px;
  grid-template-columns: repeat(3, 1fr);
}

.guide__choice {
  align-items: center;
  background: rgb(255 255 255 / 7%);
  border: 2px solid transparent;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  justify-content: center;
  min-height: 84px;
  overflow-wrap: anywhere;
  padding: 8px;
  text-align: center;
}

.guide__choice--picked {
  border-color: #7ba7ff;
}

.guide__zoom-button {
  align-self: flex-end;
  background: #2563eb;
  border-radius: 8px;
  padding: 5px 16px;
}

.guide__player {
  align-items: center;
  display: grid;
  gap: 12px;
  grid-template-columns: auto 1fr;
  max-width: 360px;
}

.guide__picture {
  align-items: center;
  aspect-ratio: 16 / 9;
  background: linear-gradient(160deg, #37548a, #5d8a6b);
  border-radius: 6px;
  display: flex;
  grid-column: 1 / -1;
  justify-content: center;
}

.guide__picture .app-icon {
  height: 44px;
  width: 44px;
}

.guide__pause {
  align-items: center;
  background: #2563eb;
  border-radius: 50%;
  display: flex;
  height: 40px;
  justify-content: center;
  width: 40px;
}

.guide__time {
  background: rgb(255 255 255 / 20%);
  border-radius: 3px;
  height: 5px;
  overflow: hidden;
}

.guide__time span {
  background: #7ba7ff;
  display: block;
  height: 100%;
  width: 20%;
}

.guide__time .guide__time--playing {
  animation: guide-play 5s linear infinite;
}

@keyframes guide-play {
  from {
    width: 0;
  }

  to {
    width: 100%;
  }
}

.guide__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}

.guide__button {
  background: #2563eb;
  border: 1px solid #2563eb;
  border-radius: 8px;
  color: #fff;
  font-weight: 500;
  padding: 6px 18px;
}

.guide__button:hover {
  background: #2055ca;
}

.guide__button--second {
  background: transparent;
  border-color: rgb(255 255 255 / 60%);
}

.guide__button--second:hover {
  background: rgb(255 255 255 / 10%);
}

.guide button:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .guide__time .guide__time--playing {
    animation: none;
  }
}
</style>
