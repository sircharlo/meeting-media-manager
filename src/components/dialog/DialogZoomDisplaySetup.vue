<template>
  <!-- Before a meeting with someone on Zoom: helps put Zoom's window full
       screen on the TV, behind the media display, which hiding it then
       shows (see zoom-display-setup.ts). Over the whole main window, like
       the Zoom automation overlay: M³ hides the media display meanwhile,
       and the user looks at the TV. -->
  <BaseDialog
    v-model="open"
    :dialog-id="DIALOG_ID"
    maximized
    no-backdrop-dismiss
    no-esc-dismiss
    persistent
    transition-hide="fade"
    transition-show="fade"
  >
    <q-card class="zoom-display-setup column no-wrap items-center text-center">
      <template v-if="finale">
        <DoneCheck v-if="finale === 'ready'" :size="64" variant="solid" />
        <q-icon v-else color="primary" name="mmm-fullscreen" size="64px" />
        <div class="text-h5 text-weight-medium q-mt-lg">
          {{ t(FINALES[finale].title) }}
        </div>
        <p class="zoom-display-setup__text q-mt-md">
          {{ t(FINALES[finale].explain) }}
        </p>
        <q-btn
          class="q-mt-md"
          :label="t('close')"
          no-caps
          outline
          @click="closeFinale"
        />
      </template>

      <template v-else-if="step === 'ask'">
        <q-icon color="primary" name="mmm-video-meeting" size="64px" />
        <div class="text-h5 text-weight-medium q-mt-lg">
          {{
            t(
              meeting === 'we'
                ? 'zoom-display-setup-ask-we'
                : 'zoom-display-setup-ask-mw',
            )
          }}
        </div>
        <p class="zoom-display-setup__text q-mt-md">
          {{ t('zoom-display-setup-ask-explain') }}
        </p>
        <div class="zoom-display-setup__actions">
          <q-btn
            color="primary"
            :label="t('yes')"
            :loading="checking"
            no-caps
            unelevated
            @click="answerYes"
          />
          <q-btn
            :disable="checking"
            :label="t('no')"
            no-caps
            outline
            @click="answerNo"
          />
        </div>
        <q-btn
          class="q-mt-lg"
          :label="t('zoom-display-setup-dont-ask')"
          no-caps
          outline
          size="sm"
          @click="confirmTurnOff = true"
        />
      </template>

      <!-- Which parts are presented from Zoom: each gets its two steps in
           today's media list (see zoom-part-steps.ts). -->
      <template v-else-if="step === 'parts'">
        <q-icon color="primary" name="mmm-video-meeting" size="64px" />
        <div class="text-h5 text-weight-medium q-mt-lg">
          {{
            t(meeting === 'we' ? 'zoom-parts-title-we' : 'zoom-parts-title-mw')
          }}
        </div>
        <p class="zoom-display-setup__text q-mt-md">
          {{ t('zoom-parts-explain') }}
        </p>
        <ZoomPartPicker
          v-model="parts"
          dark
          :day="today"
          :options="partOptions"
        />
        <div class="zoom-display-setup__actions">
          <q-btn
            color="primary"
            :disable="!parts.length"
            :label="t('continue')"
            :loading="checking"
            no-caps
            unelevated
            @click="confirmParts"
          />
          <q-btn
            :disable="checking"
            :label="t('zoom-parts-skip')"
            no-caps
            outline
            @click="continueToTvCheck"
          />
        </div>
      </template>

      <!-- A part whose section has other parts: which of its media are the
           part's, for its steps to go around them. -->
      <template v-else-if="step === 'part-media' && mediaQuestion">
        <q-icon color="primary" name="mmm-media" size="64px" />
        <div class="zoom-display-setup__part-name text-subtitle1 q-mt-lg">
          {{ mediaQuestion.name }}
        </div>
        <div class="text-h5 text-weight-medium">
          {{ t('zoom-part-media-title') }}
        </div>
        <p class="zoom-display-setup__text q-mt-md">
          {{ t('zoom-part-media-explain') }}
        </p>
        <div class="zoom-display-setup__media">
          <ZoomPartToggle
            v-for="item in mediaQuestion.candidates"
            :key="item.uniqueId"
            :disable="takenMedia.has(item.uniqueId)"
            :on="pickedMedia.includes(item.uniqueId)"
            @toggle="toggleMedia(item.uniqueId)"
          >
            <template #before>
              <img
                v-if="thumbnailOf(item)"
                alt=""
                class="zoom-display-setup__thumb"
                :src="thumbnailOf(item)"
              />
            </template>
            {{ labelOf(item) }}
            <template v-if="takenMedia.has(item.uniqueId)" #side>
              {{
                t('zoom-part-media-taken', {
                  part: takenMedia.get(item.uniqueId),
                })
              }}
            </template>
          </ZoomPartToggle>
        </div>
        <div class="zoom-display-setup__actions">
          <q-btn
            color="primary"
            :disable="!pickedMedia.length"
            :label="t('continue')"
            :loading="checking"
            no-caps
            unelevated
            @click="answerMedia(pickedMedia)"
          />
          <q-btn
            :disable="checking"
            :label="t('zoom-part-media-none')"
            no-caps
            outline
            @click="answerMedia([])"
          />
          <q-btn
            :disable="checking"
            flat
            :label="t('back')"
            no-caps
            @click="backFromMedia"
          />
        </div>
      </template>

      <!-- Zoom shows the meeting in one window: the participants can't be
           put full screen on the TV on their own. -->
      <template v-else-if="step === 'dual-window'">
        <q-icon color="primary" name="mmm-window" size="64px" />
        <div class="text-h5 text-weight-medium q-mt-lg">
          {{ t('zoom-display-setup-dual-window-title') }}
        </div>
        <div
          v-if="stillSingle"
          class="zoom-display-setup__note zoom-display-setup__note--warning row no-wrap items-center q-mt-md"
        >
          <q-icon name="mmm-warning" size="20px" />
          <span class="q-ml-sm text-left">
            {{ t('zoom-display-setup-dual-window-still-off') }}
          </span>
        </div>
        <p class="zoom-display-setup__text q-mt-md">
          {{ t('zoom-display-setup-dual-window-explain') }}
        </p>
        <p class="zoom-display-setup__text">
          {{ t('zoom-display-setup-dual-window-how') }}
        </p>
        <div class="zoom-display-setup__actions">
          <q-btn
            color="primary"
            :label="t('zoom-display-setup-dual-window-check')"
            :loading="checking"
            no-caps
            unelevated
            @click="checkDualWindowAgain"
          />
          <q-btn
            :disable="checking"
            :label="t('zoom-display-setup-dual-window-skip')"
            no-caps
            outline
            @click="goOnWithoutDualWindow"
          />
        </div>
      </template>

      <template v-else-if="step === 'single-window'">
        <q-icon color="warning" name="mmm-warning" size="64px" />
        <div class="text-h5 text-weight-medium q-mt-lg">
          {{ t('zoom-display-setup-single-window-title') }}
        </div>
        <p class="zoom-display-setup__text q-mt-md">
          {{ t('zoom-display-setup-single-window-explain') }}
        </p>
        <div class="zoom-display-setup__actions">
          <q-btn
            color="primary"
            :label="t('continue')"
            no-caps
            unelevated
            @click="step = 'explain'"
          />
          <q-btn
            :label="t('back')"
            no-caps
            outline
            @click="step = 'dual-window'"
          />
        </div>
      </template>

      <template v-else-if="step === 'explain'">
        <q-icon color="primary" name="mmm-media-display-inactive" size="64px" />
        <div class="text-h5 text-weight-medium q-mt-lg">
          {{ t('zoom-display-setup-explain-title') }}
        </div>
        <p class="zoom-display-setup__text q-mt-md">
          {{
            t(
              augmented
                ? 'zoom-display-setup-explain-auto'
                : 'zoom-display-setup-explain',
            )
          }}
        </p>
        <p v-if="!singleWindow" class="zoom-display-setup__tip text-caption">
          {{ t('zoom-display-setup-dual-window-tip') }}
        </p>
        <div class="zoom-display-setup__actions">
          <q-btn
            color="primary"
            icon="mmm-media-display-inactive"
            :label="t('zoom-display-setup-hide-media')"
            no-caps
            unelevated
            @click="reveal"
          />
          <q-btn
            :label="t('back')"
            no-caps
            outline
            @click="step = today ? 'parts' : 'ask'"
          />
        </div>
      </template>

      <template v-else-if="step === 'placing'">
        <LiquidSpinner color="primary" size="64px" />
        <div class="text-h5 text-weight-medium q-mt-lg">
          {{ t('zoom-display-setup-placing') }}
        </div>
      </template>

      <template v-else-if="step === 'check'">
        <q-icon
          color="primary"
          name="mmm-picture-for-zoom-participants"
          size="64px"
        />
        <div class="text-h5 text-weight-medium q-mt-lg">
          {{ t('zoom-display-setup-check-title') }}
        </div>
        <div
          v-if="placementNote"
          class="zoom-display-setup__note row no-wrap items-center q-mt-md"
          :class="`zoom-display-setup__note--${placementNote.tone}`"
        >
          <q-icon :name="placementNote.icon" size="20px" />
          <span class="q-ml-sm text-left">{{ t(placementNote.key) }}</span>
        </div>
        <p v-else class="zoom-display-setup__text q-mt-md">
          {{ t('zoom-display-setup-check-explain') }}
        </p>
        <div class="zoom-display-setup__actions">
          <q-btn
            color="primary"
            :label="t('yes')"
            no-caps
            unelevated
            @click="allSet"
          />
          <q-btn :label="t('no')" no-caps outline @click="step = 'fix'" />
        </div>
        <q-btn
          v-if="canRetry"
          class="q-mt-md"
          :label="t('try-again')"
          no-caps
          outline
          @click="retry"
        />
      </template>

      <template v-else-if="step === 'fix'">
        <q-icon color="primary" name="mmm-fullscreen" size="64px" />
        <div class="text-h5 text-weight-medium q-mt-lg">
          {{ t('zoom-display-setup-fix-title') }}
        </div>
        <p class="zoom-display-setup__text q-mt-md">
          {{ t('zoom-display-setup-fix-explain') }}
        </p>
        <div class="zoom-display-setup__actions">
          <q-btn
            color="primary"
            :label="t('zoom-display-setup-fix-done')"
            no-caps
            unelevated
            @click="allSet"
          />
          <q-btn
            v-if="augmented"
            :label="t('zoom-display-setup-fix-retry')"
            no-caps
            outline
            @click="retry"
          />
          <q-btn
            :label="t('zoom-display-setup-fix-skip')"
            no-caps
            outline
            @click="finish(!stepParts.length, 'later')"
          />
        </div>
      </template>

      <template v-else>
        <DoneCheck :size="64" variant="solid" />
        <div class="text-h5 text-weight-medium q-mt-lg">
          {{ t('zoom-display-setup-done-title') }}
        </div>
        <p class="zoom-display-setup__text q-mt-md">
          {{
            t(
              stepParts.length
                ? 'zoom-display-setup-done-steps'
                : 'zoom-display-setup-done-explain',
            )
          }}
        </p>
        <div v-if="stepParts.length" class="zoom-display-setup__steps">
          <div
            v-for="name in stepParts"
            :key="name"
            class="zoom-display-setup__step-line"
          >
            <span class="zoom-display-setup__step-part">{{ name }}</span>
            <span class="row no-wrap items-center">
              <q-icon
                class="q-mr-xs"
                name="mmm-media-display-inactive"
                size="18px"
              />
              {{ t('hide-media-display') }}
              <span class="q-mx-sm">→</span>
              <q-icon
                class="q-mr-xs"
                name="mmm-media-display-active"
                size="18px"
              />
              {{ t('show-media-display') }}
            </span>
          </div>
        </div>
        <!-- With part steps, those are the reminder: no tour of the media
             display buttons then. -->
        <div v-if="stepParts.length" class="zoom-display-setup__actions">
          <q-btn
            color="primary"
            :label="t('close')"
            no-caps
            unelevated
            @click="finish(false, 'ready')"
          />
        </div>
        <div v-else class="zoom-display-setup__actions">
          <q-btn
            color="primary"
            :label="t('zoom-display-setup-show-me')"
            no-caps
            unelevated
            @click="finish(true, 'ready')"
          />
          <q-btn
            :label="t('close')"
            no-caps
            outline
            @click="finish(false, 'ready')"
          />
        </div>
      </template>
    </q-card>
  </BaseDialog>
  <ConfirmDialog
    v-model="confirmTurnOff"
    :cancel-label="t('zoom-display-setup-turn-off-cancel')"
    confirm-color="negative"
    :confirm-label="t('zoom-display-setup-turn-off-confirm')"
    dialog-id="zoom-display-setup-turn-off"
    icon="mmm-warning"
    icon-color="warning"
    :message="t('zoom-display-setup-turn-off-message')"
    persistent
    :title="t('zoom-display-setup-turn-off-title')"
    @cancel="confirmTurnOff = false"
    @confirm="dontAskAgain"
  />
</template>

<script setup lang="ts">
import type { DateInfo, MediaItem, MediaSectionWithConfig } from 'src/types';

import { useEventListener } from '@vueuse/core';
import BaseDialog from 'components/dialog/BaseDialog.vue';
import ConfirmDialog from 'components/dialog/ConfirmDialog.vue';
import ZoomPartPicker from 'components/dialog/ZoomPartPicker.vue';
import ZoomPartToggle from 'components/dialog/ZoomPartToggle.vue';
import DoneCheck from 'components/ui/DoneCheck.vue';
import LiquidSpinner from 'components/ui/LiquidSpinner.vue';
import { storeToRefs } from 'pinia';
import { isCoWeek } from 'src/helpers/date';
import { errorCatcher } from 'src/helpers/error-catcher';
import { wasSetUpThisSession } from 'src/helpers/feature-nudges';
import { MEDIA_LIST_RESTORED_EVENT } from 'src/helpers/media-undo';
import { ZOOM_MEDIA_SHARE_STOPPED_EVENT } from 'src/helpers/zoom';
import {
  askZoomDisplaySetup,
  canPlaceZoomForDisplaySetup,
  confirmZoomOnTv,
  finishZoomDisplaySetup,
  getDueZoomDisplaySetup,
  hasMeetingStarted,
  hasZoomSecondWindow,
  isMediaOnItsOwnScreen,
  keepZoomSecondWindowOnTv,
  restoreMediaAfterZoomDisplaySetup,
  retryZoomDisplayPlacement,
  revealZoomForDisplaySetup,
  turnOffZoomDisplaySetup,
  type ZoomDisplayPlacement,
} from 'src/helpers/zoom-display-setup';
import {
  countZoomPartsInSection,
  formatZoomPartName,
  getInitialZoomParts,
  getWorkbookPartMedia,
  getZoomPartCandidates,
  getZoomPartMediaRange,
  getZoomPartOptions,
  getZoomStepCoveredMedia,
  getZoomStepParts,
  syncZoomPartSteps,
  type ZoomPartChoice,
} from 'src/helpers/zoom-part-steps';
import { isZoomCheckStillToCome } from 'src/helpers/zoom-startup-check';
import { log } from 'src/shared/vanilla';
import { correctDate } from 'src/utils/correct-time';
import { datesAreSame } from 'src/utils/date';
import { SCREEN_PRIORITY, useAttentionStore } from 'stores/attention';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { isDemoModeActive } from 'stores/demo-mode';
import { useJwStore } from 'stores/jw';
import { useZoomDisplaySetupStore } from 'stores/zoom-display-setup';
import { useZoomStateStore } from 'stores/zoom-state';
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRoute } from 'vue-router';

/**
 * The closing screen: 'ready' once Zoom's window was confirmed full screen
 * on the TV, 'later' when the user skipped making it so.
 */
type Finale = 'later' | 'ready';

/** A part whose section has other parts: which of its media are its own? */
interface MediaQuestion {
  candidates: MediaItem[];
  choice: ZoomPartChoice;
  name: string;
  section: MediaSectionWithConfig;
}

interface PlacementNote {
  icon: string;
  key: string;
  tone: 'positive' | 'warning';
}

type Step =
  | 'ask'
  | 'check'
  | 'done'
  | 'dual-window'
  | 'explain'
  | 'fix'
  | 'part-media'
  | 'parts'
  | 'placing'
  | 'single-window';

const DIALOG_ID = 'zoom-display-setup';
// Its turn to show, in the attention store.
const SCREEN_REQUEST = 'zoom-display-question';
// How long the closing screen stays, unless closed sooner.
const FINALE_MS = 5000;

const FINALES: Record<Finale, { explain: string; title: string }> = {
  later: {
    explain: 'zoom-display-setup-later-explain',
    title: 'zoom-display-setup-later-title',
  },
  ready: {
    explain: 'zoom-display-setup-ready-explain',
    title: 'zoom-display-setup-ready-title',
  },
};
// Lets startup settle first: the Zoom startup check asks its own question
// then (see zoom-meeting-day.ts), and this one waits for it.
const FIRST_TRY_DELAY_MS = 15_000;
const TRY_INTERVAL_MS = 30_000;

const PLACEMENT_NOTES: Record<ZoomDisplayPlacement, PlacementNote> = {
  failed: {
    icon: 'mmm-warning',
    key: 'zoom-display-setup-placement-failed',
    tone: 'warning',
  },
  'full-screen': {
    icon: 'mmm-check',
    key: 'zoom-display-setup-placement-full-screen',
    tone: 'positive',
  },
  'no-meeting': {
    icon: 'mmm-warning',
    key: 'zoom-display-setup-placement-no-meeting',
    tone: 'warning',
  },
  'no-second-window': {
    icon: 'mmm-warning',
    key: 'zoom-display-setup-placement-no-second-window',
    tone: 'warning',
  },
  'not-full-screen': {
    icon: 'mmm-warning',
    key: 'zoom-display-setup-placement-not-full-screen',
    tone: 'warning',
  },
};

// Worth another try once the user fixed what was missing.
const RETRYABLE = new Set<ZoomDisplayPlacement>([
  'failed',
  'no-meeting',
  'no-second-window',
]);

const { t } = useI18n();
const route = useRoute();

const store = useZoomDisplaySetupStore();
const { meeting } = storeToRefs(store);
const currentState = useCurrentStateStore();
const { currentCongregation } = storeToRefs(currentState);
const congregationSettings = useCongregationSettingsStore();
const attention = useAttentionStore();
const zoomState = useZoomStateStore();

// The closing screen, once a setup the user went through is over (after its
// tour, if any). Not after "No": nothing was set up then.
const finale = ref<Finale | null>(null);
// The closing screen to show once the tour ends.
let finaleAfterTour: Finale | null = null;
let finaleTimer: ReturnType<typeof setTimeout> | undefined;

// Only the user's answers (or the meeting starting) close it; the closing
// screen also goes by itself.
const open = computed({
  get: () => meeting.value !== null || finale.value !== null,
  set: () => undefined,
});

const step = ref<Step>('ask');
// Whether M³ puts Zoom's window on the TV itself, for this setup.
const augmented = ref(false);
// What M³ did with Zoom's window (null: left to the user).
const placement = ref<null | ZoomDisplayPlacement>(null);

const placementNote = computed(() =>
  placement.value ? PLACEMENT_NOTES[placement.value] : null,
);
const canRetry = computed(
  () => augmented.value && !!placement.value && RETRYABLE.has(placement.value),
);

const closeFinale = () => {
  clearTimeout(finaleTimer);
  finale.value = null;
};

const showFinale = (kind: Finale) => {
  clearTimeout(finaleTimer);
  finale.value = kind;
  finaleTimer = setTimeout(closeFinale, FINALE_MS);
};

/** Ends the setup, with its tour or not, then its closing screen, if any. */
const finish = (tour: boolean, finaleKind: Finale | null = null) => {
  finishZoomDisplaySetup({ tour });
  if (tour) finaleAfterTour = finaleKind;
  else if (finaleKind) showFinale(finaleKind);
};

// Looking at how many windows Zoom shows the meeting in.
const checking = ref(false);
// Looked again, and Zoom still shows the meeting in a single window.
const stillSingle = ref(false);
// The user goes on without Zoom's Dual window: Zoom's meeting window itself
// goes on the TV, put there by the user.
const singleWindow = ref(false);

const hasSecondWindow = async () => {
  checking.value = true;
  try {
    return await hasZoomSecondWindow();
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'hasZoomSecondWindow' } } });
    return null;
  } finally {
    checking.value = false;
  }
};

// With the Zoom Meeting Manager on, M³ sees Zoom's windows: in a single
// window, Zoom's Dual window is turned on first. When M³ can't tell (no
// meeting open yet, say), the setup goes on, and says so after placing.
const continueToTvCheck = async () => {
  augmented.value = canPlaceZoomForDisplaySetup();
  if (augmented.value && (await hasSecondWindow()) === false) {
    step.value = 'dual-window';
    return;
  }
  step.value = 'explain';
};

const checkDualWindowAgain = async () => {
  const second = await hasSecondWindow();
  stillSingle.value = second === false;
  if (second !== false) step.value = 'explain';
};

// Then the user puts Zoom's window on the TV, as without the Zoom Meeting
// Manager.
const goOnWithoutDualWindow = () => {
  log('Zoom display setup: going on without Dual window', 'zoom', 'info');
  singleWindow.value = true;
  augmented.value = false;
  step.value = 'single-window';
};

// ---------------------------------------------------------------------------
// The parts presented from Zoom, and their steps in today's media list
// ---------------------------------------------------------------------------

const jwStore = useJwStore();

// Today's meeting day, while the setup is open: its media list gets the
// steps. Without one (its media not fetched yet), no parts are asked for.
const today = ref<DateInfo>();
const parts = ref<ZoomPartChoice[]>([]);

const partOptions = computed(() =>
  meeting.value
    ? getZoomPartOptions(meeting.value, {
        coWeek: isCoWeek(today.value?.date ?? correctDate()),
        day: today.value,
      })
    : [],
);

const findToday = () => {
  const congId = currentCongregation.value;
  if (!congId) return undefined;
  const now = correctDate();
  return jwStore.lookupPeriod[congId]?.find((day) =>
    datesAreSame(day.date, now),
  );
};

const answerYes = () => {
  today.value = findToday();
  if (!today.value || !meeting.value) {
    void continueToTvCheck();
    return;
  }
  parts.value = getInitialZoomParts(
    today.value.mediaSections,
    meeting.value,
    partOptions.value,
  );
  step.value = 'parts';
};

// Which media go with each part whose section has other parts, part by
// part: by the part, the media picked.
const mediaQuestions = ref<MediaQuestion[]>([]);
const questionIndex = ref(0);
const mediaAnswers = new Map<string, string[]>();
const pickedMedia = ref<string[]>([]);

const mediaQuestion = computed(() => mediaQuestions.value[questionIndex.value]);

const nameOf = (choice: Pick<ZoomPartChoice, 'part' | 'partName'>) =>
  formatZoomPartName(t, choice, today.value);

// The names of the parts with steps in today's media list, in its order,
// for the closing screen: added now or earlier, they replace its tour.
const stepParts = computed(() =>
  [...getZoomStepParts(today.value?.mediaSections).values()].map(nameOf),
);

// A media item as the media list names it, as plain text: an extract's
// caption has markup (see MediaGroup), which the document parsed here
// neither runs nor loads.
const labelOf = (item: MediaItem) => {
  const raw = item.children?.length
    ? item.extractCaption || item.title // NOSONAR: '' means not set
    : item.title || item.extractCaption; // NOSONAR: '' means not set
  const fileName = item.fileUrl
    ? globalThis.electronApi.basename(item.fileUrl)
    : '';
  const html = raw || fileName; // NOSONAR: '' means not set
  return (
    new DOMParser().parseFromString(html, 'text/html').body.textContent ?? ''
  ).trim();
};

// An extract shows its first media's thumbnail.
const thumbnailOf = (item: MediaItem) =>
  item.thumbnailUrl ||
  item.children?.find((child) => child.thumbnailUrl)?.thumbnailUrl; // NOSONAR: '' means not set

// The media already the steps' of another part, by the part's name: those
// of the steps already in the list, and those picked for earlier parts.
const takenMedia = computed(() => {
  const taken = new Map<string, string>();
  const question = mediaQuestion.value;
  if (!question) return taken;
  for (const [id, zoomStep] of getZoomStepCoveredMedia(question.section)) {
    taken.set(id, nameOf(zoomStep));
  }
  for (const earlier of mediaQuestions.value.slice(0, questionIndex.value)) {
    if (earlier.section !== question.section) continue;
    const ids = getZoomPartMediaRange(
      question.section.items ?? [],
      mediaAnswers.get(earlier.choice.part) ?? [],
    );
    for (const id of ids) taken.set(id, earlier.name);
  }
  return taken;
});

/**
 * The question about a newly picked part's media, if it needs one: not
 * when its section has no media for it, nor when it's the section's only
 * part (its media are then its own, without asking), nor when the workbook
 * says what part each media goes with. The user's own media is still asked
 * about, with the part's media from the workbook already picked.
 */
const getMediaQuestion = (choice: ZoomPartChoice): MediaQuestion | null => {
  const section = today.value?.mediaSections.find(
    (s) => s.config.uniqueId === choice.section,
  );
  const candidates = getZoomPartCandidates(section, choice.part);
  if (!section || !candidates.length) return null;
  const count = countZoomPartsInSection(
    choice.section,
    partOptions.value,
    parts.value,
  );
  if (count <= 1) {
    mediaAnswers.set(
      choice.part,
      candidates.map((item) => item.uniqueId),
    );
    return null;
  }
  const question = { candidates, choice, name: nameOf(choice), section };
  const known = getWorkbookPartMedia(candidates, choice.part, today.value);
  if (!known) return question;
  if (!known.unknown.length) return null;
  mediaAnswers.set(
    choice.part,
    known.own.map((item) => item.uniqueId),
  );
  const offered = new Set([...known.own, ...known.unknown]);
  return {
    ...question,
    candidates: candidates.filter((item) => offered.has(item)),
  };
};

const showQuestion = (index: number) => {
  questionIndex.value = index;
  const part = mediaQuestions.value[index]?.choice.part;
  pickedMedia.value = (part && mediaAnswers.get(part)) || [];
};

const toggleMedia = (id: string) => {
  pickedMedia.value = pickedMedia.value.includes(id)
    ? pickedMedia.value.filter((picked) => picked !== id)
    : [...pickedMedia.value, id];
};

/** Puts the parts' steps in today's media list, then on to the TV. */
const applyParts = () => {
  const day = today.value;
  if (day) {
    const choices = parts.value.map((choice) => {
      const mediaIds = mediaAnswers.get(choice.part);
      return mediaIds ? { ...choice, mediaIds } : choice;
    });
    const { added, removed } = syncZoomPartSteps(
      day.mediaSections,
      choices,
      day,
    );
    log('Zoom display setup: part steps', 'zoom', 'info', { added, removed });
    if (added.length || removed.length) {
      globalThis.dispatchEvent(new CustomEvent(MEDIA_LIST_RESTORED_EVENT));
    }
  }
  void continueToTvCheck();
};

// The parts picked: the new ones' media asked about, if need be.
const confirmParts = () => {
  mediaAnswers.clear();
  const existing = getZoomStepParts(today.value?.mediaSections);
  mediaQuestions.value = parts.value
    .filter((choice) => !existing.has(choice.part))
    .map(getMediaQuestion)
    .filter((question): question is MediaQuestion => !!question);
  if (!mediaQuestions.value.length) {
    applyParts();
    return;
  }
  showQuestion(0);
  step.value = 'part-media';
};

const answerMedia = (ids: string[]) => {
  const question = mediaQuestion.value;
  if (question) mediaAnswers.set(question.choice.part, ids);
  if (questionIndex.value < mediaQuestions.value.length - 1) {
    showQuestion(questionIndex.value + 1);
    return;
  }
  applyParts();
};

const backFromMedia = () => {
  if (questionIndex.value > 0) {
    showQuestion(questionIndex.value - 1);
    return;
  }
  step.value = 'parts';
};

const answerNo = () => {
  log('Zoom display setup: nobody on Zoom for this meeting', 'zoom', 'info');
  finish(false);
};

// Turning the question off for good is confirmed first.
const confirmTurnOff = ref(false);

const dontAskAgain = () => {
  confirmTurnOff.value = false;
  turnOffZoomDisplaySetup();
};

const place = async (run: () => Promise<null | ZoomDisplayPlacement>) => {
  if (augmented.value) step.value = 'placing';
  try {
    placement.value = await run();
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'placeZoomForDisplay' } } });
    placement.value = augmented.value ? 'failed' : null;
  }
  step.value = 'check';
};

// Not placed by M³ once the user chose to go on without Dual window.
const reveal = () =>
  place(() => revealZoomForDisplaySetup({ place: augmented.value }));

const retry = () => place(retryZoomDisplayPlacement);

// The media display shows again, over Zoom's window, while the user reads.
// Zoom's window there, M³ keeps it there for the meeting, if M³ put it there.
const allSet = () => {
  confirmZoomOnTv();
  restoreMediaAfterZoomDisplaySetup();
  step.value = 'done';
};

// Today's question is still to be asked: not in the session the profile was
// set up in, nor before its quick-start tour (which points at the same
// buttons), nor in demo mode.
const isStillToAsk = (congId: string) =>
  !!getDueZoomDisplaySetup() &&
  !wasSetUpThisSession(congId) &&
  !!congregationSettings.quickStartTourSeen[congId] &&
  !isDemoModeActive();

// Only on the media calendar, with no Zoom check or automation and no
// media showing, once today's Zoom check is done (it asks its own question
// first) or nobody answered it. What else is on screen is left to the
// attention store: the question waits for its turn there (see tryToAsk).
const isGoodMoment = () =>
  route.name === 'media-calendar' &&
  !zoomState.checkRunning &&
  !zoomState.runActive &&
  !isZoomCheckStillToCome() &&
  !currentState.mediaPlaying.url;

// Whether the media window fills a screen of its own (a TV), as last seen:
// null until then.
let mediaOnItsOwnScreen: boolean | null = null;

// Until it's asked, the question keeps its place (see the attention store):
// what comes after it, today's song check first, doesn't open while it
// waits for today's Zoom check, nor in the moment before it asks. Not
// without a TV: there's nothing to set up then.
const updatePlace = () => {
  const congId = currentCongregation.value;
  const keeps =
    !!congId &&
    meeting.value === null &&
    mediaOnItsOwnScreen !== false &&
    isStillToAsk(congId);
  if (keeps) {
    attention.keepPlace(SCREEN_REQUEST, SCREEN_PRIORITY.zoomDisplayQuestion);
  } else {
    attention.releasePlace(SCREEN_REQUEST);
  }
};

let asking = false;

// Asks once it's its turn, if it still should by then.
const askWhenItsTurn = (congId: string) => {
  attention.request(SCREEN_REQUEST, {
    open: () => {
      if (meeting.value !== null || currentCongregation.value !== congId) {
        return false;
      }
      const due =
        isGoodMoment() && isStillToAsk(congId) && getDueZoomDisplaySetup();
      if (!due) return false;
      askZoomDisplaySetup(due);
      // Asked: the question holds the screen from now on.
      updatePlace();
    },
    priority: SCREEN_PRIORITY.zoomDisplayQuestion,
  });
};

const tryToAsk = async () => {
  const congId = currentCongregation.value;
  if (asking || meeting.value !== null || !congId) return;
  if (!isStillToAsk(congId)) {
    attention.withdraw(SCREEN_REQUEST);
    updatePlace();
    return;
  }
  asking = true;
  try {
    // Without a TV of its own, there's nothing to set up (and the setup is
    // asked again once the media window fills one).
    mediaOnItsOwnScreen = await isMediaOnItsOwnScreen();
    updatePlace();
    if (!mediaOnItsOwnScreen || currentCongregation.value !== congId) return;
    if (isGoodMoment()) askWhenItsTurn(congId);
    else attention.withdraw(SCREEN_REQUEST);
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'askZoomDisplaySetup' } } });
  } finally {
    asking = false;
  }
};

const tick = () => {
  // Unanswered, the question makes way for the meeting once it starts
  // (not when opened again from a menu: the user asked for it then).
  if (meeting.value !== null && step.value === 'ask' && !store.again) {
    if (hasMeetingStarted()) {
      log('Zoom display setup: unanswered by meeting time', 'zoom', 'info');
      finish(false);
    }
    return;
  }
  void tryToAsk();
};

let firstTry: ReturnType<typeof setTimeout> | undefined;
let interval: ReturnType<typeof setInterval> | undefined;

onMounted(() => {
  // Its place is kept from the start, before the startup check asks its
  // question (see updatePlace).
  updatePlace();
  firstTry = setTimeout(tick, FIRST_TRY_DELAY_MS);
  interval = setInterval(tick, TRY_INTERVAL_MS);
});

onBeforeUnmount(() => {
  clearTimeout(firstTry);
  clearInterval(interval);
  clearTimeout(finaleTimer);
  attention.withdraw(SCREEN_REQUEST);
  attention.releasePlace(SCREEN_REQUEST);
});

// Zoom moves its second window while sharing: once M³'s own media share is
// over, M³ puts it back on the TV, if this meeting's setup put it there.
useEventListener(globalThis, ZOOM_MEDIA_SHARE_STOPPED_EVENT, () => {
  void keepZoomSecondWindowOnTv('share-stopped');
});

// A profile opened: its question keeps its place at once.
watch(currentCongregation, updatePlace);

// The media display hidden, the TV shows Zoom's window: still there?
watch(
  () => currentState.mediaWindowVisible,
  (visible) => {
    if (!visible) void keepZoomSecondWindowOnTv('media-hidden');
  },
);

// Zoom's done for now (the check, an automation): the question is asked
// right away, rather than at the next try. It still waits for its turn
// until the Zoom steps are all done (see zoom-meeting-day.ts).
watch(
  () => !zoomState.checkRunning && !zoomState.runActive,
  (idle) => {
    if (idle) tick();
  },
);

watch(meeting, (value) => {
  if (value === null) {
    // The question closed meanwhile (at meeting time): so does its
    // confirmation.
    confirmTurnOff.value = false;
    return;
  }
  // Each time it's asked, the setup starts over from the question.
  step.value = 'ask';
  augmented.value = false;
  placement.value = null;
  singleWindow.value = false;
  stillSingle.value = false;
  today.value = undefined;
  parts.value = [];
  mediaQuestions.value = [];
  mediaAnswers.clear();
  // Opened again from a menu: the user's answer is yes.
  if (store.again) answerYes();
});

// The tour is over, however it ended: then comes the closing screen.
watch(
  () => store.tourStep,
  (value, previous) => {
    if (value !== null || previous === null || !finaleAfterTour) return;
    const kind = finaleAfterTour;
    finaleAfterTour = null;
    showFinale(kind);
  },
);
</script>

<style lang="scss" scoped>
// Centered while it fits; in a short window (the parts picker is the tallest
// screen) it scrolls from its top instead of wrapping into a second column
// off the right edge (Quasar's .column wraps) or being cut off above.
.zoom-display-setup {
  background: rgba(10, 10, 14, 0.92);
  color: #fff;
  height: 100%;
  justify-content: safe center;
  overflow-y: auto;
  padding: 24px;
  width: 100%;
}

.zoom-display-setup__text {
  max-width: 560px;
  opacity: 0.9;
}

.zoom-display-setup__part-name {
  color: var(--q-primary);
  font-weight: 600;
}

.zoom-display-setup__tip {
  max-width: 520px;
  opacity: 0.7;
}

.zoom-display-setup__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  margin-top: 16px;
}

.zoom-display-setup__media {
  margin-top: 16px;
  max-height: 46vh;
  max-width: 560px;
  overflow-y: auto;
  width: 100%;
}

.zoom-display-setup__thumb {
  border-radius: 4px;
  flex: 0 0 auto;
  height: 36px;
  object-fit: cover;
  width: 64px;
}

.zoom-display-setup__steps {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 8px;
}

.zoom-display-setup__step-line {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
}

.zoom-display-setup__step-part {
  background: color-mix(in srgb, var(--q-primary) 25%, transparent);
  border-radius: 12px;
  font-size: 13px;
  padding: 2px 10px;
}

.zoom-display-setup__note {
  border-radius: 8px;
  max-width: 560px;
  padding: 10px 14px;

  &--positive {
    background: color-mix(in srgb, var(--q-positive) 22%, transparent);
  }

  &--warning {
    background: color-mix(in srgb, var(--q-warning) 22%, transparent);
  }
}
</style>
