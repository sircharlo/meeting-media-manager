<template>
  <BaseDialog
    v-model="dialogValue"
    :dialog-id="dialogId"
    @show="refreshScrollFades"
  >
    <q-card class="about-dialog round-card">
      <div class="about-dialog__header">
        <div class="about-dialog__brand">
          <q-img
            v-if="isBetaVersion"
            loading="lazy"
            src="~assets/img/beta-logo.svg"
            width="40px"
          >
            <template #loading>
              <LiquidSpinner color="primary" size="28px" />
            </template>
          </q-img>
          <q-img v-else loading="lazy" src="~assets/img/logo.svg" width="40px">
            <template #loading>
              <LiquidSpinner color="primary" size="28px" />
            </template>
          </q-img>
          <div class="about-dialog__titles">
            <div class="about-dialog__name text-semibold text-subtitle1">
              {{ t('meeting-media-manager') }}
            </div>
            <div
              class="row items-center q-gutter-x-xs text-caption text-dark-grey"
            >
              <span>v{{ appVersion }}</span>
              <span v-if="isBetaVersion" class="feature-tag">
                {{ t('beta') }}
              </span>
            </div>
          </div>
        </div>
        <q-btn
          :aria-label="t('close')"
          dense
          flat
          icon="mmm-clear"
          round
          size="sm"
          @click="handleHide"
        >
          <q-tooltip :delay="500">{{ t('close') }}</q-tooltip>
        </q-btn>
      </div>

      <div class="about-dialog__content">
        <p class="text-body2 text-dark-grey q-my-none">
          {{ t('app-description') }}
        </p>

        <div v-if="featureSlides.length > 0" class="whats-new">
          <div class="whats-new__heading text-body2 text-semibold">
            {{ t('here-are-some-of-the-newest-features') }}
          </div>
          <q-carousel
            ref="carousel"
            v-model="spotlitFeature"
            animated
            class="whats-new__carousel"
            infinite
            transition-next="slide-left"
            transition-prev="slide-right"
          >
            <q-carousel-slide
              v-for="(feature, index) in featureSlides"
              :key="`${feature.version}-${index}`"
              class="whats-new__slide"
              :name="index + 1"
            >
              <div class="feature-card feature-spotlight">
                <div class="feature-spotlight__header">
                  <div
                    v-if="feature.title"
                    class="feature-spotlight__title text-semibold text-subtitle1"
                  >
                    {{ feature.title }}
                  </div>
                  <span class="feature-tag">{{ feature.version }}</span>
                </div>
                <div
                  :ref="(el) => setScrollArea(el, index)"
                  class="feature-carousel__scroll feature-spotlight__text"
                  :class="{
                    'feature-spotlight__text--fade': fadeBelow[index],
                  }"
                  @scroll.passive="updateScrollFade(index, $event)"
                >
                  <template
                    v-for="(segment, segmentIndex) in feature.segments"
                    :key="segmentIndex"
                  >
                    <strong v-if="segment.kind === 'bold'">{{
                      segment.text
                    }}</strong>
                    <code v-else-if="segment.kind === 'code'">{{
                      segment.text
                    }}</code>
                    <template v-else>{{ segment.text }}</template>
                  </template>
                </div>
              </div>
            </q-carousel-slide>
          </q-carousel>
          <div class="whats-new__nav row items-center justify-between">
            <div class="whats-new__counter text-caption text-dark-grey">
              {{ spotlitFeature }} / {{ featureSlides.length }}
            </div>
            <div class="row q-gutter-x-xs">
              <q-btn
                :aria-label="t('previous')"
                class="btn-tonal"
                color="primary"
                dense
                flat
                icon="mmm-arrow-back"
                round
                size="sm"
                @click="carousel?.previous()"
              >
                <q-tooltip :delay="500">{{ t('previous') }}</q-tooltip>
              </q-btn>
              <q-btn
                :aria-label="t('next')"
                class="btn-tonal"
                color="primary"
                dense
                flat
                icon="mmm-arrow-forward"
                round
                size="sm"
                @click="carousel?.next()"
              >
                <q-tooltip :delay="500">{{ t('next') }}</q-tooltip>
              </q-btn>
            </div>
          </div>
        </div>

        <p class="text-body2 text-dark-grey q-my-none">
          {{ t('app-issues-debug-package') }}
        </p>

        <div class="row q-gutter-x-sm">
          <q-btn
            class="btn-tonal col"
            color="primary"
            flat
            no-caps
            @click="openDebugPackage"
          >
            <div class="row items-center no-wrap full-width">
              <q-icon class="q-mr-sm" name="mmm-tools" size="18px" />
              <span class="col text-left">{{ t('debug-package') }}</span>
            </div>
          </q-btn>
          <q-btn
            class="btn-tonal col"
            color="primary"
            flat
            no-caps
            @click="reportProblem"
          >
            <div class="row items-center no-wrap full-width">
              <q-icon class="q-mr-sm" name="mmm-github" size="18px" />
              <span class="col text-left">{{ t('report-a-problem') }}</span>
              <q-icon class="q-ml-sm" name="mmm-arrow-outward" size="16px" />
            </div>
          </q-btn>
        </div>

        <NoticeBanner
          v-if="suggestingDebugPackage"
          :actions="[
            {
              label: t('debug-package-suggestion-send'),
              onClick: openDebugPackage,
            },
            {
              label: t('debug-package-suggestion-skip'),
              onClick: () => openBugReport(),
            },
          ]"
          dense
          type="info"
        >
          {{ t('debug-package-suggestion') }}
        </NoticeBanner>

        <div class="row q-gutter-x-sm">
          <q-btn
            class="btn-tonal col"
            color="primary"
            flat
            no-caps
            @click="openExternal('repo')"
          >
            <div class="row items-center no-wrap full-width">
              <q-icon class="q-mr-sm" name="mmm-github" size="18px" />
              <span class="col text-left">{{ t('github-repo') }}</span>
              <q-icon class="q-ml-sm" name="mmm-arrow-outward" size="16px" />
            </div>
          </q-btn>
          <q-btn
            class="btn-tonal col"
            color="primary"
            flat
            no-caps
            @click="openExternal('docs')"
          >
            <div class="row items-center no-wrap full-width">
              <q-icon class="q-mr-sm" name="mmm-guide" size="18px" />
              <span class="col text-left">{{ t('user-guide') }}</span>
              <q-icon class="q-ml-sm" name="mmm-arrow-outward" size="16px" />
            </div>
          </q-btn>
        </div>
      </div>
      <DialogDebugPackage
        v-model="debugPackageOpen"
        dialog-id="debug-package-dialog"
      />
    </q-card>
  </BaseDialog>
</template>
<script setup lang="ts">
import { watchImmediate, whenever } from '@vueuse/core';
import BaseDialog from 'components/dialog/BaseDialog.vue';
import DialogDebugPackage from 'components/dialog/DialogDebugPackage.vue';
import LiquidSpinner from 'components/ui/LiquidSpinner.vue';
import NoticeBanner from 'components/ui/NoticeBanner.vue';
import { storeToRefs } from 'pinia';
import { QCarousel } from 'quasar';
import {
  sentDebugPackageCode,
  shouldSuggestDebugPackage,
} from 'src/helpers/debug-package';
import { fetchReleaseNotes } from 'src/utils/api';
import { wasUpdateInstalled } from 'src/utils/fs';
import { camelToKebabCase, sleep } from 'src/utils/general';
import { useCurrentStateStore } from 'stores/current-state';
import {
  type ComponentPublicInstance,
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from 'vue';
import { useI18n } from 'vue-i18n';

const { openExternal } = globalThis.electronApi;

interface FeatureSegment {
  kind: 'bold' | 'code' | 'text';
  text: string;
}

interface Props {
  dialogId: string;
  modelValue: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  hide: [];
  'update:modelValue': [value: boolean];
}>();

const dialogValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

const handleHide = () => {
  emit('hide');
};

const debugPackageOpen = ref(false);
const suggestingDebugPackage = ref(false);

const openDebugPackage = () => {
  suggestingDebugPackage.value = false;
  debugPackageOpen.value = true;
};

const openBugReport = (code?: string) => {
  suggestingDebugPackage.value = false;
  globalThis.electronApi.openBugReport(code);
};

// Suggests a debug package first, once a session, and never once one was
// sent: the report then gets its code.
const reportProblem = () => {
  if (shouldSuggestDebugPackage()) suggestingDebugPackage.value = true;
  else openBugReport(sentDebugPackageCode.value);
};

const { locale, t } = useI18n();
const appVersion = import.meta.env.version;
const isBetaVersion = import.meta.env.IS_BETA;

const checkLastVersion = async (congId: string) => {
  if (await wasUpdateInstalled(congId)) {
    await sleep(1000);

    if (releaseNotes.value) {
      releaseNotesExpansionItem.value = true;
    }
  }
};

const { currentCongregation } = storeToRefs(useCurrentStateStore());

const releaseNotes = ref('');
const releaseNotesExpansionItem = ref(false);
const parsedFeatures = ref<{ text: string; title: string; version: string }[]>(
  [],
);
const spotlitFeature = ref(1);

const carousel = ref<QCarousel>();

// Older release notes prefix bullets with a variety of emoji (flags, tools, etc.),
// not just ✨, before the bold title - strip any of them so the title still parses.
const LEADING_EMOJI =
  /^(?:\p{Extended_Pictographic}\uFE0F?|\p{Regional_Indicator})+\s*/u;

// The release-notes file also contains a "## UPCOMING VERSION" section
// (synced from the changelog for early Crowdin translation). Skip it and any
// other non-version header (e.g. its translated heading in other locales) so
// unreleased changes aren't shown in the About dialog.
const VERSION_HEADER_PATTERN = /^v?\d+\.\d+\.\d+/;

const SECTION_HEADER_PATTERN = /^## (.+)$/;
const BOLD_TITLE_PATTERN = /^\*\*(.+?)\*\*/u;
// French typography puts a (narrow) non-breaking space before the colon
// ("**Title** : text"), and CJK locales use a full-width colon ("**Title**：text").
const TITLE_SEPARATOR_PATTERN = /^[:：]/u;

// Splits "**Title**: text" into its bold title and the text after it,
// allowing optional whitespace around an ASCII or full-width colon.
// String ops instead of one regex: chaining optional whitespace, an optional
// colon and a catch-all group backtracks super-linearly.
const parseFeatureLine = (raw: string) => {
  const titleMatch = BOLD_TITLE_PATTERN.exec(raw);
  if (!titleMatch) return { text: raw.trim(), title: '' };

  const rest = raw.slice(titleMatch[0].length).trimStart();
  return {
    text: rest.replace(TITLE_SEPARATOR_PATTERN, '').trim(),
    title: (titleMatch[1] ?? '').trim(),
  };
};

const parseReleaseNotes = () => {
  const md = releaseNotes.value;
  if (!md) return;

  parsedFeatures.value = [];
  const lines = md.split('\n');
  let currentVersion = '';

  for (const line of lines) {
    const versionMatch = SECTION_HEADER_PATTERN.exec(line);
    if (versionMatch) {
      currentVersion = versionMatch[1] ?? '';
      if (!VERSION_HEADER_PATTERN.test(currentVersion)) {
        currentVersion = '';
      } else if (!currentVersion.startsWith('v')) {
        currentVersion = `v${currentVersion}`;
      }
    } else if (currentVersion && line.startsWith('- ')) {
      const raw = line.replace(/^-\s*/, '').replace(LEADING_EMOJI, '');
      parsedFeatures.value.push({
        ...parseFeatureLine(raw),
        version: currentVersion,
      });
    }
  }
};

const loadReleaseNotes = async () => {
  const result = await fetchReleaseNotes(camelToKebabCase(locale.value));
  releaseNotes.value = result ?? '';
  parseReleaseNotes();
};

// Besides links, release notes use inline **bold** and `code`.
const INLINE_MARKDOWN_PATTERN = /\*\*([^*]+)\*\*|`([^`]+)`/gu;

const toSegment = ([, bold, code]: RegExpMatchArray): FeatureSegment =>
  bold === undefined
    ? { kind: 'code', text: code ?? '' }
    : { kind: 'bold', text: bold };

/**
 * A [link](url) shows as its text: the dialog opens nothing from a feature.
 * Found by searching rather than a regex, which would backtrack (S8786).
 */
const linksAsText = (text: string) => {
  let shown = '';
  let rest = text;
  for (;;) {
    const middle = rest.indexOf('](');
    const open = rest.lastIndexOf('[', middle);
    const close = rest.indexOf(')', middle);
    if (middle < 0 || open < 0 || close < 0) return shown + rest;
    shown += rest.slice(0, open) + rest.slice(open + 1, middle);
    rest = rest.slice(close + 1);
  }
};

// Shows a feature's inline Markdown as such rather than its markers.
// Anything else, such as an unclosed marker, stays as it was written.
const parseInlineMarkdown = (markdown: string): FeatureSegment[] => {
  const text = linksAsText(markdown);
  const segments: FeatureSegment[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(INLINE_MARKDOWN_PATTERN)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      segments.push({ kind: 'text', text: text.slice(lastIndex, index) });
    }
    segments.push(toSegment(match));
    lastIndex = index + match[0].length;
  }

  if (lastIndex < text.length) {
    segments.push({ kind: 'text', text: text.slice(lastIndex) });
  }

  return segments;
};

const featureSlides = computed(() =>
  parsedFeatures.value.map((feature) => ({
    ...feature,
    segments: parseInlineMarkdown(feature.text),
    // Titles are bold already: their Markdown only needs to go.
    title: parseInlineMarkdown(feature.title)
      .map((segment) => segment.text)
      .join(''),
  })),
);

// Only long descriptions scroll; the bottom fade is on only while there is
// more text below, so the last line stays fully visible at the end.
const fadeBelow = ref<Record<number, boolean>>({});
const scrollAreas = new Map<number, HTMLElement>();

const updateFade = (index: number, element: HTMLElement) => {
  const moreBelow =
    element.scrollHeight - element.scrollTop - element.clientHeight > 1;
  if (fadeBelow.value[index] !== moreBelow) {
    fadeBelow.value[index] = moreBelow;
  }
};

const refreshScrollFades = () => {
  for (const [index, element] of scrollAreas) updateFade(index, element);
};

const setScrollArea = (
  element: ComponentPublicInstance | Element | null,
  index: number,
) => {
  if (element instanceof HTMLElement) {
    scrollAreas.set(index, element);
    updateFade(index, element);
  } else {
    scrollAreas.delete(index);
  }
};

const updateScrollFade = (index: number, event: Event) => {
  const element = event.target;
  if (element instanceof HTMLElement) updateFade(index, element);
};

whenever(dialogValue, () => {
  spotlitFeature.value = 1;
  void nextTick(refreshScrollFades);
});

watch(spotlitFeature, () => {
  void nextTick(refreshScrollFades);
});

watch(currentCongregation, (val) => {
  if (val) void checkLastVersion(val);
});

watchImmediate(locale, () => {
  void loadReleaseNotes();
});

onMounted(() => {
  globalThis.addEventListener('resize', refreshScrollFades);
});

onBeforeUnmount(() => {
  globalThis.removeEventListener('resize', refreshScrollFades);
});
</script>

<style scoped lang="scss">
.about-dialog {
  display: flex;
  flex-direction: column;
  max-height: 75vh;
  width: min(92vw, 540px);
}

.about-dialog__header {
  align-items: center;
  display: flex;
  flex: 0 0 auto;
  gap: 12px;
  justify-content: space-between;
  padding: 18px 20px 12px;
}

.about-dialog__brand {
  align-items: center;
  display: flex;
  gap: 12px;
  min-width: 0;
}

.about-dialog__titles {
  min-width: 0;
}

.about-dialog__name {
  line-height: 1.25;
}

.about-dialog__content {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 14px;
  min-height: 0;
  overflow-y: auto;
  padding: 0 20px 20px;
}

// The heading, card and arrows are the content's own flex items, so in a
// short window the card gets smaller (its text scrolls in it), down to 160px,
// before the dialog itself has to scroll, and nothing else gets squeezed.
.whats-new {
  display: contents;
}

// 8px from the card, against the content's 14px gap.
.whats-new__heading {
  margin-bottom: -6px;
}

.whats-new__carousel {
  flex: 0 1 280px;
  min-height: 160px;
}

.whats-new__nav {
  margin-top: -6px;
}

.whats-new__slide {
  padding: 0;
}

.feature-spotlight {
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
}

.feature-spotlight__header {
  align-items: center;
  display: flex;
  flex: 0 0 auto;
  gap: 10px;
  min-width: 0;
}

.feature-spotlight__header .feature-tag {
  margin-left: auto;
}

.feature-spotlight__title {
  flex: 1 1 auto;
  line-height: 1.3;
  min-width: 0;
}

.feature-spotlight__text {
  flex: 1 1 auto;
  font-size: 0.9rem;
  line-height: 1.6;
  min-height: 0;
  overflow-y: auto;
  padding-right: 6px;
}

.feature-spotlight__text strong {
  font-weight: 650;
}

.feature-spotlight__text code {
  background: color-mix(in srgb, currentColor 8%, transparent);
  border-radius: 4px;
  font-size: 0.85em;
  padding: 1px 4px;
}

.feature-spotlight__text--fade {
  mask-image: linear-gradient(to bottom, #000 calc(100% - 28px), transparent);
}

.whats-new__counter {
  font-variant-numeric: tabular-nums;
}
</style>
