<template>
  <div class="home">
    <div class="home__hero">
      <div class="home__hero-inner">
        <div>
          <h1>{{ text.homeTitle }}</h1>
          <p class="home__lead">{{ text.homeLead }}</p>
          <div class="home__actions">
            <a class="home__button" :href="pageLink('download')">
              <AppIcon :svg="downloadIcon" />
              {{ text.download }}
            </a>
            <a
              class="home__button home__button--second"
              :href="pageLink('user-guide#getting-started')"
            >
              {{ text.homeGetStarted }}
            </a>
          </div>
          <p class="home__note">{{ text.homePlatforms }}</p>
        </div>
        <AppScreenshot :alt="text.homeScreenshot" eager name="media-list" />
      </div>
    </div>

    <div class="home__tasks">
      <h2>{{ text.homeTasks }}</h2>
      <ul>
        <li
          v-for="task in tasks"
          :key="task.link"
          class="home__task"
          :style="{ '--task-color': `var(--m3-${task.color})` }"
        >
          <h3>
            <AppIcon :svg="task.icon" />
            <a :href="pageLink(task.link)">{{ task.title }}</a>
          </h3>
          <p>{{ task.text }}</p>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import prepareIcon from '../../../../build/icons/add-media.svg?raw';
import timerIcon from '../../../../build/icons/alarm.svg?raw';
import downloadIcon from '../../../../build/icons/download.svg?raw';
import presentIcon from '../../../../build/icons/play.svg?raw';
import setUpIcon from '../../../../build/icons/tools.svg?raw';
import connectIcon from '../../../../build/icons/video-meeting.svg?raw';
import fixIcon from '../../../../build/icons/warning.svg?raw';
import { useDocsText } from '../text.ts';
import AppIcon from './AppIcon.vue';
import AppScreenshot from './AppScreenshot.vue';

// The home page, in every language: its text is in docs/locales, not in the
// pages Crowdin translates, so it can change shape without breaking any.

const { pageLink, text } = useDocsText();

const tasks = computed(() => [
  {
    color: 'treasures',
    icon: setUpIcon,
    link: 'user-guide#getting-started',
    text: text.value.taskSetUpText,
    title: text.value.taskSetUp,
  },
  {
    color: 'apply',
    icon: presentIcon,
    link: 'user-guide#media-presentation',
    text: text.value.taskPresentText,
    title: text.value.taskPresent,
  },
  {
    color: 'living',
    icon: fixIcon,
    link: 'user-guide#troubleshooting-guide',
    text: text.value.taskFixText,
    title: text.value.taskFix,
  },
  {
    color: 'primary',
    icon: prepareIcon,
    link: 'user-guide#media-import',
    text: text.value.taskPrepareText,
    title: text.value.taskPrepare,
  },
  {
    color: 'primary',
    icon: connectIcon,
    link: 'user-guide#user-guide-zoom-integration',
    text: text.value.taskConnectText,
    title: text.value.taskConnect,
  },
  {
    color: 'primary',
    icon: timerIcon,
    link: 'user-guide#user-guide-meeting-timer',
    text: text.value.taskTimerText,
    title: text.value.taskTimer,
  },
]);
</script>

<style scoped>
.home__hero {
  background: var(--m3-canvas);
  padding: 64px 24px;
}

.home__hero-inner {
  align-items: center;
  display: grid;
  gap: 48px;
  grid-template-columns: 1fr 1.15fr;
  margin: 0 auto;
  max-width: 1200px;
}

/* A long word (German, Finnish...) must not push the picture away. */
.home__hero-inner > * {
  min-width: 0;
}

h1 {
  font-size: clamp(30px, 3.6vw, 44px);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.2;
  overflow-wrap: break-word;
  text-wrap: balance;
}

.home__lead {
  color: var(--vp-c-text-2);
  font-size: 18px;
  line-height: 1.6;
  margin: 16px 0 28px;
}

.home__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.home__button {
  align-items: center;
  background: var(--vp-button-brand-bg);
  border-radius: 99px;
  box-shadow: 0 3px 10px rgb(48 117 242 / 35%);
  color: var(--vp-button-brand-text);
  display: inline-flex;
  font-weight: 600;
  gap: 8px;
  padding: 10px 24px;
  transition: background-color 0.2s;
}

.home__button:hover {
  background: var(--vp-button-brand-hover-bg);
}

.home__button--second {
  background: var(--vp-c-bg);
  box-shadow: var(--m3-shadow);
  color: var(--vp-c-brand-1);
}

.home__button--second:hover {
  background: var(--vp-c-bg-soft);
}

.home__note {
  color: var(--vp-c-text-2);
  font-size: 14px;
  margin-top: 16px;
}

.home__tasks {
  margin: 0 auto;
  max-width: 1248px;
  padding: 48px 24px 0;
}

.home__tasks h2 {
  font-size: 26px;
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: 20px;
}

.home__tasks ul {
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
}

/* Like the app's media sections: a card with a colored bar. */
.home__task {
  background: var(--m3-card);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  box-shadow: var(--m3-shadow);
  padding: 20px 22px 20px 34px;
  position: relative;
  transition: border-color 0.2s;
}

.home__task::before {
  background: var(--task-color);
  border-radius: 4px;
  content: '';
  inset: 12px auto 12px 10px;
  position: absolute;
  width: 6px;
}

.home__task:hover {
  border-color: var(--vp-c-brand-1);
}

.home__task h3 {
  align-items: center;
  display: flex;
  font-size: 17px;
  font-weight: 650;
  gap: 10px;
  line-height: 1.4;
}

.home__task .app-icon {
  color: var(--task-color);
}

/* The whole card is the link. */
.home__task a::after {
  content: '';
  inset: 0;
  position: absolute;
}

.home__task a:focus-visible {
  outline: none;
}

.home__task:has(a:focus-visible) {
  outline: 3px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.home__task p {
  color: var(--vp-c-text-2);
  font-size: 15px;
  line-height: 1.6;
  margin-top: 6px;
}

@media (max-width: 959px) {
  .home__hero {
    padding: 40px 24px;
  }

  .home__hero-inner {
    gap: 36px;
    grid-template-columns: 1fr;
  }
}
</style>
