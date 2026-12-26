<template>
  <div class="downloads">
    <div v-if="recommended" class="downloads__recommended">
      <div>
        <span>{{ text.recommendedFor }}</span>
        <strong>{{ recommended.system }}</strong>
      </div>
      <a :href="recommended.href">
        <AppIcon :svg="downloadIcon" />
        {{ text.download }}
      </a>
    </div>
    <p v-else-if="onPhone" class="downloads__phone">
      {{ text.downloadOnPhone }}
    </p>

    <p class="downloads__version">
      M³ {{ downloads.version
      }}<template v-if="released">, {{ released }}</template>
    </p>

    <h2 id="versions" tabindex="-1">{{ text.downloadAll }}</h2>
    <div class="downloads__systems">
      <section v-for="group in systems" :key="group.name">
        <h3>{{ group.name }}</h3>
        <ul>
          <li v-for="file in group.files" :key="file.href">
            <a :href="file.href">{{ file.label }}</a>
            <span v-if="file.note">{{ file.note }}</span>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

import downloadIcon from '../../../../build/icons/download.svg?raw';
import { data as downloads } from '../../../data/version.data.mts';
import {
  detectSystem,
  getDaysSince,
  type System,
} from '../../../utils/downloads.ts';
import { useDocsText } from '../text.ts';
import AppIcon from './AppIcon.vue';

// The downloads, with the one for the visitor's computer first. Its text is
// in docs/locales: no code nor HTML in the page Crowdin translates.

const SNAP_STORE = 'https://snapcraft.io/meeting-media-manager';
const MICROSOFT_STORE = 'https://apps.microsoft.com/detail/9PDC5BZ593BM';

const { text } = useDocsText();

const lastVersionFor = computed(() =>
  text.value.downloadLastVersion.replace('{version}', downloads.legacyVersion),
);

const systems = computed(() => [
  {
    files: [
      { href: downloads.win64, label: text.value.windows64Bit },
      { href: MICROSOFT_STORE, label: 'Microsoft Store' },
      {
        href: downloads.winPortable,
        label: text.value.windowsPortable,
        note: text.value.windowsPortableNote,
      },
      {
        href: downloads.win32,
        label: text.value.windows32Bit,
        note: lastVersionFor.value,
      },
    ],
    name: 'Windows',
  },
  {
    files: [
      { href: downloads.macUniversal, label: text.value.macUniversal },
      {
        href: downloads.macLegacy,
        label: 'macOS 12 (Monterey)',
        note: lastVersionFor.value,
      },
    ],
    name: 'macOS',
  },
  {
    files: [
      { href: downloads.linux, label: text.value.linux },
      ...(downloads.linuxArm64
        ? [{ href: downloads.linuxArm64, label: text.value.linuxArm64 }]
        : []),
      { href: SNAP_STORE, label: 'Snap Store' },
    ],
    name: 'Linux',
  },
]);

// Only in the visitor's browser: the page is built without knowing either.
const system = ref<System>();
const days = ref<number>();
onMounted(async () => {
  days.value = getDaysSince(downloads.publishedAt);
  system.value = await detectSystem(navigator);
});

const onPhone = computed(() => system.value === 'phone');

const recommended = computed(() => {
  switch (system.value) {
    case 'linux':
      return { href: downloads.linux, system: text.value.linux };
    case 'linuxArm64':
      return downloads.linuxArm64
        ? { href: downloads.linuxArm64, system: text.value.linuxArm64 }
        : undefined;
    case 'mac':
      return { href: downloads.macUniversal, system: text.value.macUniversal };
    case 'win32':
      // 32-bit Windows can only run the last version that supports it.
      return { href: downloads.win32, system: text.value.windows32Bit };
    case 'win64':
      return { href: downloads.win64, system: text.value.windows64Bit };
    default:
      return undefined;
  }
});

const released = computed(() => {
  if (days.value === undefined) return '';
  if (days.value === 0) return text.value.releasedToday;
  if (days.value === 1) return text.value.released1DayAgo;
  return text.value.releasedXDaysAgo.replace('{days}', String(days.value));
});
</script>

<style scoped>
.downloads__recommended {
  align-items: center;
  background: var(--m3-canvas);
  border-radius: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 16px 24px;
  justify-content: space-between;
  margin: 24px 0 16px;
  padding: 24px 28px;
}

.downloads__recommended strong {
  display: block;
  font-size: 19px;
}

.downloads__recommended span:not(.app-icon) {
  color: var(--vp-c-text-2);
  font-size: 14px;
}

.downloads__recommended a {
  align-items: center;
  background: var(--vp-button-brand-bg);
  border-radius: 99px;
  box-shadow: 0 3px 10px rgb(48 117 242 / 35%);
  color: var(--vp-button-brand-text);
  display: inline-flex;
  font-weight: 600;
  gap: 8px;
  padding: 10px 24px;
  text-decoration: none;
}

.downloads__recommended a:hover {
  background: var(--vp-button-brand-hover-bg);
}

.downloads__phone {
  background: var(--m3-canvas);
  border-radius: 14px;
  padding: 20px 24px;
}

.downloads__version {
  color: var(--vp-c-text-2);
  font-size: 14px;
}

.downloads__systems {
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
}

.downloads__systems section {
  background: var(--m3-card);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  box-shadow: var(--m3-shadow);
  padding: 18px 22px;
}

.downloads__systems h3 {
  margin: 0 0 8px;
}

.downloads__systems ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.downloads__systems li {
  line-height: 1.5;
  margin: 10px 0 0;
}

.downloads__systems li span {
  color: var(--vp-c-text-2);
  display: block;
  font-size: 13px;
}
</style>
