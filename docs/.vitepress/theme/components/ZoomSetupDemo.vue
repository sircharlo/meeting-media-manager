<template>
  <div class="zoom-setup-demo">
    <div class="zoom-setup-demo__toolbar">
      <div class="zoom-setup-demo__meetings" role="group">
        <button
          v-for="choice in MEETINGS"
          :key="choice"
          :aria-pressed="meeting === choice"
          class="zoom-setup-demo__meeting"
          type="button"
          @click="pickMeeting(choice)"
        >
          {{
            choice === 'mw' ? text.demoMidweekMeeting : text.demoWeekendMeeting
          }}
        </button>
      </div>
      <div class="zoom-setup-demo__actions">
        <button
          class="zoom-setup-demo__action"
          type="button"
          @click="startAgain"
        >
          {{ text.demoStartAgain }}
        </button>
        <a
          class="zoom-setup-demo__action"
          :href="demoUrl"
          rel="noopener"
          target="_blank"
        >
          {{ text.demoOpenInNewTab }}
        </a>
      </div>
    </div>

    <!-- Too narrow for the app: a link to it, full screen. -->
    <p class="zoom-setup-demo__narrow">
      {{ text.demoNarrowScreen }}
      <a :href="demoUrl" rel="noopener" target="_blank">
        {{ text.demoOpenInNewTab }}
      </a>
    </p>

    <figure class="zoom-setup-demo__screen">
      <div ref="frameBox" class="zoom-setup-demo__frame-box">
        <iframe
          v-if="frameSrc"
          :key="frameSrc"
          ref="frame"
          class="zoom-setup-demo__app"
          :src="frameSrc"
          :style="{ transform: `scale(${scale})` }"
          :title="text.demoTitle"
        />
      </div>
      <figcaption>{{ text.demoComputer }}</figcaption>
    </figure>

    <figure class="zoom-setup-demo__screen zoom-setup-demo__screen--tv">
      <div
        :aria-label="tvShowsZoom ? text.demoTvShowsZoom : text.demoTvShowsMedia"
        class="zoom-setup-demo__tv"
        :class="{ 'zoom-setup-demo__tv--zoom': tvShowsZoom }"
        role="img"
      >
        <!-- Zoom's window: the participants, the speaker's tile lit. -->
        <div v-if="tvShowsZoom" class="zoom-setup-demo__gallery">
          <svg
            v-for="tile in 4"
            :key="tile"
            class="zoom-setup-demo__tile"
            viewBox="0 0 160 90"
          >
            <circle cx="80" cy="38" r="15" />
            <path d="M52 90V78a28 28 0 0 1 56 0v12z" />
          </svg>
        </div>
        <!-- The media display: something like the yeartext. -->
        <div v-else class="zoom-setup-demo__yeartext">
          <span /><span /><span class="zoom-setup-demo__yeartext-ref" />
        </div>
      </div>
      <figcaption>{{ text.demoTv }}</figcaption>
    </figure>
    <!-- Says what the TV now shows, for screen readers. -->
    <p aria-live="polite" class="zoom-setup-demo__announce">
      {{ tvShowsZoom ? text.demoTvShowsZoom : text.demoTvShowsMedia }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { useData, withBase } from 'vitepress';
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

import type { LanguageValue } from '../../../../src/constants/locales.ts';

import {
  DEFAULT_DEMO_OPTIONS,
  DEMO_MESSAGES,
  type DemoDarkMessage,
  type DemoMediaWindowMessage,
  type DemoMeeting,
  type DemoStart,
  isDemoMessage,
  readDemoOptions,
  writeDemoOptions,
} from '../../../demos/_harness/protocol.ts';
import messages from '../../../locales/index.ts';
import { kebabToCamelCase } from '../../../utils/general.ts';

// The Zoom display setup, as M³ shows it before a meeting: the app's own
// components, built into a page of their own (docs/demos/zoom-display-setup)
// and shown here in an iframe, laid out as on a computer screen and scaled to
// the column. The TV below it shows what the hall would see, as the demo
// tells (see protocol.ts). Its strings are the docs' own (docs/locales):
// none comes from the markdown, which Crowdin translates.

const MEETINGS: DemoMeeting[] = ['mw', 'we'];
// The computer screen the app is laid out on.
const SCREEN_WIDTH = 1120;

const { isDark, localeIndex } = useData();

// The docs' languages are named like the app's catalogs (src/i18n).
const lang = computed(() =>
  localeIndex.value === 'root' ? 'en' : localeIndex.value,
);

const text = computed(() => ({
  ...messages.en,
  ...messages[kebabToCamelCase(lang.value) as LanguageValue],
}));

const meeting = ref<DemoMeeting>(DEFAULT_DEMO_OPTIONS.meeting);
const start = ref<DemoStart>(DEFAULT_DEMO_OPTIONS.start);

/** The demo, with the page's language and theme: also its own link. */
const demoUrl = computed(() =>
  withBase(
    `/demos/zoom-display-setup/index.html?${writeDemoOptions({
      dark: isDark.value,
      lang: lang.value,
      meeting: meeting.value,
      start: start.value,
    })}`,
  ),
);

const frame = ref<HTMLIFrameElement>();
const frameBox = ref<HTMLElement>();
const scale = ref(0.5);

// Loaded on the visitor's screen (not while the page is pre-rendered), and
// only once there's room for it (not on a phone), then again only to start
// over: theme changes are passed on to it instead.
const frameSrc = ref('');
const tvShowsZoom = ref(false);
let loads = 0;

const load = () => {
  tvShowsZoom.value = false;
  if (!frameBox.value?.clientWidth) {
    frameSrc.value = '';
    return;
  }
  loads += 1;
  // A new address, for the frame to load anew even when nothing changed.
  frameSrc.value = `${demoUrl.value}&load=${loads}`;
};

const pickMeeting = (choice: DemoMeeting) => {
  meeting.value = choice;
  start.value = 'ask';
  load();
};

const startAgain = () => load();

let resizeObserver: ResizeObserver | undefined;

const onMessage = (event: MessageEvent<unknown>) => {
  if (event.origin !== globalThis.location.origin) return;
  if (event.source !== frame.value?.contentWindow) return;
  if (
    isDemoMessage<DemoMediaWindowMessage>(event.data, DEMO_MESSAGES.mediaWindow)
  ) {
    tvShowsZoom.value = !event.data.visible;
  }
};

onMounted(() => {
  // A link to this page can say which meeting, and where to start.
  const linked = readDemoOptions(globalThis.location.search);
  meeting.value = linked.meeting;
  start.value = linked.start;
  globalThis.addEventListener('message', onMessage);
  resizeObserver = new ResizeObserver(([entry]) => {
    const width = entry?.contentRect.width ?? 0;
    if (!width) return;
    scale.value = width / SCREEN_WIDTH;
    // Room for it now (a phone turned, a window widened).
    if (!frameSrc.value) load();
  });
  if (frameBox.value) resizeObserver.observe(frameBox.value);
  load();
});

onBeforeUnmount(() => {
  globalThis.removeEventListener('message', onMessage);
  resizeObserver?.disconnect();
});

// A getter: VitePress's refs come from its own copy of Vue, which this
// file's watch() doesn't take for refs.
watch(
  () => isDark.value,
  (dark) => {
    const message: DemoDarkMessage = { dark, type: DEMO_MESSAGES.dark };
    frame.value?.contentWindow?.postMessage(
      message,
      globalThis.location.origin,
    );
  },
);
</script>

<style scoped>
.zoom-setup-demo {
  container-type: inline-size;
  margin: 24px 0;
}

.zoom-setup-demo__toolbar {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  justify-content: space-between;
  margin-bottom: 12px;
}

.zoom-setup-demo__meetings {
  background: var(--vp-c-default-soft);
  border-radius: 8px;
  display: inline-flex;
  padding: 3px;
}

.zoom-setup-demo__meeting {
  border-radius: 6px;
  color: var(--vp-c-text-2);
  font-size: 14px;
  font-weight: 500;
  padding: 4px 12px;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.zoom-setup-demo__meeting[aria-pressed='true'] {
  background: var(--vp-c-bg);
  box-shadow: 0 1px 3px rgb(0 0 0 / 12%);
  color: var(--vp-c-text-1);
}

.zoom-setup-demo__actions {
  display: flex;
  gap: 8px;
}

.zoom-setup-demo__action {
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  color: var(--vp-c-text-1);
  font-size: 14px;
  font-weight: 500;
  padding: 4px 12px;
  text-decoration: none;
  transition: border-color 0.2s;
}

.zoom-setup-demo__action:hover {
  border-color: var(--vp-c-brand-1);
}

.zoom-setup-demo__narrow {
  display: none;
}

.zoom-setup-demo__announce {
  clip-path: inset(50%);
  height: 1px;
  margin: 0;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}

.zoom-setup-demo__screen {
  margin: 0;
}

.zoom-setup-demo__screen figcaption {
  color: var(--vp-c-text-2);
  font-size: 13px;
  margin-top: 6px;
  text-align: center;
}

.zoom-setup-demo__frame-box {
  aspect-ratio: 16 / 10;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  overflow: hidden;
  position: relative;
}

.zoom-setup-demo__app {
  border: 0;
  height: 700px;
  left: 0;
  position: absolute;
  top: 0;
  transform-origin: 0 0;
  width: 1120px;
}

.zoom-setup-demo__screen--tv {
  margin: 20px auto 0;
  width: 50%;
}

.zoom-setup-demo__tv {
  align-items: center;
  aspect-ratio: 16 / 9;
  background: #0b0b0d;
  border: 8px solid #2b2b30;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  transition: background-color 0.4s;
}

.zoom-setup-demo__tv--zoom {
  background: #1a1a1a;
}

.zoom-setup-demo__yeartext {
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 64%;
}

.zoom-setup-demo__yeartext span {
  background: #f2f2f2;
  border-radius: 4px;
  height: 9px;
  width: 100%;
}

.zoom-setup-demo__yeartext span:nth-child(2) {
  width: 82%;
}

.zoom-setup-demo__yeartext .zoom-setup-demo__yeartext-ref {
  height: 6px;
  margin-top: 6px;
  opacity: 0.6;
  width: 30%;
}

.zoom-setup-demo__gallery {
  display: grid;
  gap: 4px;
  grid-template-columns: 1fr 1fr;
  width: 92%;
}

.zoom-setup-demo__tile {
  background: #3a3f4b;
  border-radius: 3px;
  display: block;
  fill: #8a93a6;
}

.zoom-setup-demo__tile:first-child {
  outline: 2px solid #7ed321;
  outline-offset: -2px;
}

@container (max-width: 560px) {
  .zoom-setup-demo__narrow {
    display: block;
  }

  .zoom-setup-demo__screen,
  .zoom-setup-demo__actions {
    display: none;
  }
}
</style>
