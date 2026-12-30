<template>
  <!-- First, before the buttons: it describes the selected week. -->
  <div
    v-if="specialWeek"
    class="special-week-chip"
    :class="[
      `special-week-chip--${specialWeek.kind}`,
      { 'special-week-chip--icon-only': !$q.screen.gt.sm },
    ]"
  >
    <span
      v-if="specialWeekGlyph"
      aria-hidden="true"
      class="jw-icon special-week-chip__glyph"
    >
      {{ specialWeekGlyph }}
    </span>
    <q-icon v-else :name="specialWeekFallbackIcon" size="18px" />
    <span v-if="$q.screen.gt.sm" class="special-week-chip__label">
      {{ specialWeekChipLabel }}
    </span>
    <q-tooltip :delay="300" max-width="320px">
      <div class="text-weight-bold">
        {{ specialWeekTitle }} ({{ specialWeekRange }})
      </div>
      <div v-for="line in specialWeekMessage" :key="line">{{ line }}</div>
      <template v-if="specialWeekHiddenNames.length">
        <div class="special-week-chip__hidden-title">
          {{ t('special-week-hidden-items') }}
        </div>
        <ul class="special-week-chip__hidden-list">
          <li
            v-for="name in specialWeekHiddenNames"
            :key="name"
            class="ellipsis"
          >
            {{ name }}
          </li>
        </ul>
      </template>
    </q-tooltip>
  </div>
  <transition
    appear
    enter-active-class="animated fadeIn"
    leave-active-class="animated fadeOut"
    mode="out-in"
    name="fade"
  >
    <q-btn
      v-if="mediaSortCanBeReset"
      color="white-transparent"
      :disable="mediaIsPlaying"
      unelevated
      @click="resetSort"
    >
      <q-icon
        :class="{ 'q-mr-sm': $q.screen.gt.md }"
        name="mmm-reset-order"
        size="xs"
      />
      {{ $q.screen.gt.md ? t('reset-sort-order') : '' }}
      <q-tooltip v-if="!$q.screen.gt.md" :delay="1000">
        {{ t('reset-sort-order') }}
      </q-tooltip>
    </q-btn>
  </transition>
  <!-- Section: {{ section }} -->
  <q-btn
    v-if="canEditCustomSections"
    color="white-transparent"
    :disable="mediaIsPlaying"
    unelevated
    @click="openCustomSectionEdit"
  >
    <q-icon
      :class="{ 'q-mr-sm': $q.screen.gt.md }"
      name="mmm-label-sort"
      size="xs"
    />
    {{ $q.screen.gt.md ? t('edit-sections') : '' }}
    <q-tooltip v-if="!$q.screen.gt.md" :delay="1000">
      {{ t('edit-sections') }}
    </q-tooltip>
  </q-btn>
  <q-btn v-if="selectedDate" color="white-transparent" unelevated>
    <q-icon
      :class="{ 'q-mr-sm': $q.screen.gt.sm }"
      name="mmm-add-media"
      size="xs"
    />
    {{ $q.screen.gt.sm ? t('extra-media') : '' }}
    <q-tooltip v-if="!$q.screen.gt.sm" :delay="1000">
      {{ t('extra-media') }}
    </q-tooltip>
    <q-menu
      ref="importMenu"
      :offset="[0, 11]"
      @before-show="handleImportMenuBeforeShow"
    >
      <q-list class="list-primary" role="menu">
        <q-item-label v-if="placeTitle" class="text-weight-bold" header>
          {{ t('add-to-place', { place: placeTitle }) }}
        </q-item-label>
        <q-item-label header>{{ t('from-jw-org') }}</q-item-label>
        <q-item
          v-close-popup
          clickable
          :disable="!online"
          @click="
            () => {
              openSongPicker(section);
            }
          "
        >
          <q-item-section avatar>
            <q-icon color="primary" name="mmm-music-note" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ t('song') }}</q-item-label>
            <q-item-label caption>{{ t('from-songbook') }}</q-item-label>
          </q-item-section>
        </q-item>
        <q-item
          v-close-popup
          clickable
          :disable="!online"
          @click="
            () => {
              openRemoteVideo();
            }
          "
        >
          <q-item-section avatar>
            <q-icon color="primary" name="mmm-movie" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ t('video') }}</q-item-label>
            <q-item-label caption>
              {{ t('latest-videos-from-jw-org') }}
            </q-item-label>
          </q-item-section>
        </q-item>
        <q-item
          v-close-popup
          clickable
          :disable="!online"
          @click="
            () => {
              openPublicationMedia();
            }
          "
        >
          <q-item-section avatar>
            <q-icon color="primary" name="mmm-bookshelf" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ t('publication-media') }}</q-item-label>
            <q-item-label caption>{{
              t('publication-media-explain')
            }}</q-item-label>
          </q-item-section>
        </q-item>
        <q-item
          v-close-popup
          clickable
          :disable="!online"
          @click="
            () => {
              openStudyBible();
            }
          "
        >
          <q-item-section avatar>
            <q-icon color="primary" name="mmm-bible" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ t('study-bible') }}</q-item-label>
            <q-item-label caption>{{ t('study-bible-media') }}</q-item-label>
          </q-item-section>
        </q-item>
        <q-item
          v-close-popup
          clickable
          :disable="!online"
          @click="
            () => {
              openBible();
            }
          "
        >
          <q-item-section avatar>
            <q-icon
              color="primary"
              :name="
                currentLangObject?.isSignLanguage
                  ? 'mmm-play-sign-language'
                  : 'mmm-audio-bible'
              "
            />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{
              currentLangObject?.isSignLanguage
                ? t('sign-language-bible')
                : t('audio-bible')
            }}</q-item-label>
            <q-item-label caption>{{
              currentLangObject?.isSignLanguage
                ? t('sign-language-bible-media')
                : t('audio-bible-media')
            }}</q-item-label>
          </q-item-section>
        </q-item>
        <q-item-label header>{{ t('from-local-computer') }}</q-item-label>
        <q-item
          v-close-popup
          clickable
          @click="
            () => {
              openPublicTalkMediaPicker();
            }
          "
        >
          <q-item-section avatar>
            <q-icon color="primary" name="mmm-lectern" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ t('pt-media') }}</q-item-label>
            <q-item-label caption>{{ t('media-from-s34mp') }}</q-item-label>
          </q-item-section>
        </q-item>
        <template
          v-for="[icon, name] in [
            ['mmm-local-media', 'images-videos'],
            ['mmm-jwpub', 'jwpub-file'],
            ['mmm-jwlplaylist', 'jw-playlist'],
          ]"
          :key="name"
        >
          <q-item
            v-close-popup
            clickable
            @click="
              () => {
                openFileImportDialog();
              }
            "
          >
            <q-item-section avatar>
              <q-icon color="primary" :name="icon" />
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ t(name ? name : '') }}</q-item-label>
              <q-item-label caption>{{ t(name + '-explain') }}</q-item-label>
            </q-item-section>
          </q-item>
        </template>
        <template v-if="selectedDayHasMeeting">
          <q-item-label header>{{ t('for-remote-participants') }}</q-item-label>
          <q-item
            v-if="canRunZoomSetupAgain()"
            v-close-popup
            clickable
            @click="runZoomDisplaySetupAgain"
          >
            <q-item-section avatar>
              <q-icon
                color="primary"
                name="mmm-picture-for-zoom-participants"
              />
            </q-item-section>
            <q-item-section>
              <q-item-label>{{
                t('zoom-display-setup-run-again')
              }}</q-item-label>
              <q-item-label caption>
                {{ t('zoom-display-setup-run-again-explain') }}
              </q-item-label>
            </q-item-section>
          </q-item>
          <q-item v-close-popup clickable @click="showZoomParts = true">
            <q-item-section avatar>
              <q-icon color="primary" name="mmm-video-meeting" />
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ t('zoom-parts') }}</q-item-label>
              <q-item-label caption>
                {{ t('zoom-parts-menu-explain') }}
              </q-item-label>
            </q-item-section>
          </q-item>
        </template>
        <template
          v-if="
            additionalMediaForSelectedDayExists ||
            someItemsHiddenForSelectedDate
          "
        >
          <q-item-label header>{{ t('dangerZone') }}</q-item-label>
          <q-item
            v-if="someItemsHiddenForSelectedDate"
            v-close-popup
            clickable
            @click="
              showHiddenMediaForSelectedDate(
                currentCongregation,
                selectedDateObject,
              )
            "
          >
            <q-item-section avatar>
              <q-icon color="primary" name="mmm-eye" />
            </q-item-section>
            <q-item-section>
              <q-item-label>{{ t('show-hidden-media') }}</q-item-label>
              <q-item-label caption>
                {{ t('show-hidden-media-explain') }}
              </q-item-label>
            </q-item-section>
          </q-item>
          <q-item
            v-if="additionalMediaForSelectedDayExists"
            v-close-popup
            clickable
            :disable="mediaIsPlaying"
            @click="mediaDeleteAllPending = true"
          >
            <q-item-section avatar>
              <q-icon color="negative" name="mmm-delete" />
            </q-item-section>
            <q-item-section>
              <q-item-label>
                {{ t('delete-all-additional-media') }}
              </q-item-label>
              <q-item-label caption>
                {{ t('this-will-only-delete-media-for-this-day') }}
              </q-item-label>
            </q-item-section>
          </q-item>
        </template>
      </q-list>
    </q-menu>
  </q-btn>
  <ConfirmDialog
    v-model="mediaDeleteAllPending"
    :confirm-label="t('delete')"
    :dialog-id="dialogId"
    icon="mmm-delete"
    :message="t('are-you-sure-delete-all')"
    persistent
    :title="t('delete-all-additional-media')"
    @cancel="mediaDeleteAllPending = false"
    @confirm="
      deleteAllAdditionalMedia();
      mediaDeleteAllPending = false;
    "
  />
  <q-btn color="white-transparent" :disable="mediaIsPlaying" unelevated>
    <q-icon
      :class="{ 'q-mr-sm': $q.screen.gt.xs }"
      name="mmm-calendar-month"
      size="xs"
    />
    <q-tooltip v-if="!$q.screen.gt.xs" :delay="1000">
      {{ calendarDateLabel }}
    </q-tooltip>
    {{ $q.screen.gt.xs ? calendarDateLabel : '' }}
    <q-popup-proxy v-model="datePickerActive" :offset="[0, 11]">
      <WeekCalendar
        v-model="selectedDate"
        :day-statuses="dayStatuses"
        :max="lookupBounds?.max"
        :min="lookupBounds?.min"
        :special-weeks="specialWeeks"
      />
    </q-popup-proxy>
  </q-btn>

  <!-- Pinyin songs toggle -->
  <q-btn
    v-if="
      currentSettings?.lang === 'CHS' &&
      currentSettings?.enablePinyinSongs &&
      currentSettings?.pinyinSongFolder
    "
    :color="currentState.pinyinActive ? 'white-transparent' : 'primary'"
    unelevated
    @click="currentState.pinyinActive = !currentState.pinyinActive"
  >
    <q-icon
      :class="{ 'q-mr-sm': $q.screen.gt.md }"
      name="mmm-pinyin"
      size="xs"
    />
    {{ $q.screen.gt.md ? t('enablePinyinSongs') : '' }}
    <q-tooltip v-if="!$q.screen.gt.md" :delay="1000">
      {{ t('enablePinyinSongs') }}
    </q-tooltip>
  </q-btn>

  <!-- Dialog Components -->
  <DialogCustomSectionEdit
    v-model="showCustomSectionEdit"
    :dialog-id="'header-calendar-custom-section-edit'"
  />
  <DialogSectionPicker
    v-model="showSectionPicker"
    dialog-id="header-calendar-section-picker"
    :files="pendingFiles"
    @section-selected="handleSectionSelected"
  />
  <DialogRemoteVideo
    v-model="showRemoteVideo"
    :dialog-id="'header-calendar-remote-video'"
    :section="section"
    @import="(data) => handleImport('remote-video', data)"
  />
  <DialogStudyBible
    v-model="showStudyBible"
    :dialog-id="'header-calendar-study-bible'"
    :section="section"
    @import="(data) => handleImport('study-bible', data)"
  />
  <DialogBible
    v-model="showBible"
    :dialog-id="'header-calendar-bible'"
    :section="section"
    @import="(data) => handleImport('bible', data)"
  />
  <DialogSongPicker
    v-model="showSongPicker"
    :dialog-id="'header-calendar-song-picker'"
    :section="section"
    @import="(data) => handleImport('song', data)"
  />
  <DialogPublicTalkMediaPicker
    v-model="showPublicTalkMediaPicker"
    :dialog-id="'header-calendar-pt-media-picker'"
    :section="section"
    @import="(data) => handleImport('pt-media', data)"
  />
  <DialogPublicationMedia
    v-model="showPublicationMedia"
    :dialog-id="'header-calendar-publication-media'"
    :section="section"
    @import="(data) => handleImport('publication-media', data)"
  />
  <DialogJwPlaylist
    v-model="showJwPlaylist"
    :dialog-id="'header-calendar-jw-playlist'"
    :jw-playlist-path="jwPlaylistPath"
    :section="section"
    @import="(data) => handleImport('jw-playlist', data)"
  />
  <DialogZoomParts
    v-model="showZoomParts"
    dialog-id="header-calendar-zoom-parts"
  />
</template>
<script setup lang="ts">
import type { QMenu } from 'quasar';
import type {
  CalendarDayStatus,
  DateInfo,
  DialogImportPayload,
  DocumentItem,
  MediaItem,
  MediaItemsMediatorFile,
  MediaItemsMediatorItem,
  MediaLink,
  MediaPlace,
  MediaSectionIdentifier,
  MultimediaItem,
  PublicationFetcher,
  SpecialWeekKind,
} from 'src/types';

import { useEventListener, watchImmediate } from '@vueuse/core';
import ConfirmDialog from 'components/dialog/ConfirmDialog.vue';
import DialogBible from 'components/dialog/DialogBible.vue';
import DialogCustomSectionEdit from 'components/dialog/DialogCustomSectionEdit.vue';
import DialogJwPlaylist from 'components/dialog/DialogJwPlaylist.vue';
import DialogPublicationMedia from 'components/dialog/DialogPublicationMedia.vue';
import DialogPublicTalkMediaPicker from 'components/dialog/DialogPublicTalkMediaPicker.vue';
import DialogRemoteVideo from 'components/dialog/DialogRemoteVideo.vue';
import DialogSectionPicker from 'components/dialog/DialogSectionPicker.vue';
import DialogSongPicker from 'components/dialog/DialogSongPicker.vue';
import DialogStudyBible from 'components/dialog/DialogStudyBible.vue';
import DialogZoomParts from 'components/dialog/DialogZoomParts.vue';
import WeekCalendar from 'components/header/WeekCalendar.vue';
import { storeToRefs } from 'pinia';
import { useLocale } from 'src/composables/useLocale';
import { useSpecialWeek } from 'src/composables/useSpecialWeek';
import { SORTER } from 'src/constants/general';
import {
  isCoWeek,
  isMemorialDay,
  isMwMeetingDay,
  isWeMeetingDay,
} from 'src/helpers/date';
import { errorCatcher } from 'src/helpers/error-catcher';
import { getJwIconFromKeyword } from 'src/helpers/fonts';
import {
  addJwpubDocumentMediaToFiles,
  createMediaItemFromPath,
  downloadAdditionalRemoteVideo,
  getJwMediaInfo,
  getPubMediaLinks,
} from 'src/helpers/jw-media';
import { forgetMovedPlace, hasMovedPlace } from 'src/helpers/media-order';
import { addMediaInPlace } from 'src/helpers/media-place';
import { trackMediaListChange } from 'src/helpers/media-undo';
import { findVersionsOfVideo } from 'src/helpers/media-versions';
import { withPendingSectionImport } from 'src/helpers/pending-section-imports';
import { getSpecialWeek } from 'src/helpers/special-weeks';
import {
  getZoomDisplaySetupToRunAgain,
  runZoomDisplaySetupAgain,
} from 'src/helpers/zoom-display-setup';
import { convertImageIfNeeded } from 'src/utils/converters';
import { correctDate } from 'src/utils/correct-time';
import { datesAreSame, formatDate, getLocalDate } from 'src/utils/date';
import { useCurrentStateStore } from 'stores/current-state';
import { useDemoModeStore } from 'stores/demo-mode';
import { useJwStore } from 'stores/jw';
import { computed, ref, useTemplateRef } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const jwStore = useJwStore();
const dialogId = 'media-delete-all-dialog';
const {
  addToAdditionMediaMap,
  clearAdditionalMediaForSelectedDate,
  showHiddenMediaForSelectedDate,
} = jwStore;
const { lookupPeriod } = storeToRefs(jwStore);

const { dateLocale } = useLocale();

const currentState = useCurrentStateStore();
const { getMeetingType } = currentState;
const demoMode = useDemoModeStore();
const {
  currentCongregation,
  currentLangObject,
  currentSettings,
  mediaIsPlaying,
  online,
  selectedDate,
  selectedDateObject,
  selectedDayMeetingType,
  someItemsHiddenForSelectedDate,
} = storeToRefs(currentState);

const section = ref<MediaSectionIdentifier | undefined>();
// Where in that section, when a part's own menu asked for it, and its title.
const placeToAddTo = ref<MediaPlace | undefined>();
const placeTitle = ref('');
const datePickerActive = ref(false);

// Screenshot reproducibility: the demo congregation's meeting day is always
// "today" (see src/helpers/demo-mode.ts), so the label would differ on
// every run — freeze only the displayed text, leaving selectedDate and the
// rest of the calendar logic untouched. Live so it also applies when a dev
// enables demo mode at runtime via the Demo menu.
const calendarDateLabel = computed(() => {
  if (demoMode.enabled) return 'September 1, 1914';
  return (
    getLocalDate(
      selectedDate.value,
      dateLocale.value,
      currentSettings.value?.localDateFormat,
    ) || t('select-a-date')
  );
});

// Dialog state refs
const showCustomSectionEdit = ref(false);
const showRemoteVideo = ref(false);
const showStudyBible = ref(false);
const showBible = ref(false);
const showPublicationMedia = ref(false);
const showSongPicker = ref(false);
const showPublicTalkMediaPicker = ref(false);
const showJwPlaylist = ref(false);
const showZoomParts = ref(false);

// Today, with its meeting: the Zoom display setup can be gone through again
// (read as the menu opens).
const canRunZoomSetupAgain = () => {
  const date = selectedDateObject.value?.date;
  return (
    !!date &&
    datesAreSame(date, correctDate()) &&
    !!getZoomDisplaySetupToRunAgain()
  );
};

// The selected day has a meeting, whose parts may be presented from Zoom.
const selectedDayHasMeeting = computed(() => {
  const date = selectedDateObject.value?.date;
  return !!date && (isMwMeetingDay(date) || isWeMeetingDay(date));
});
const jwPlaylistPath = ref('');
const showSectionPicker = ref(false);
const pendingFiles = ref<(File | string)[]>([]);
type PendingImport =
  | { data: DialogImportPayload; type: 'jw-playlist' }
  | {
      data: {
        customDuration: { max: number; min: number };
        files: MediaItemsMediatorFile[] | MediaLink[];
        title: string;
      };
      type: 'bible';
    }
  | { data: { dbPath: string; doc: DocumentItem }; type: 'pt-media' }
  | {
      data: {
        files: MediaItemsMediatorFile[] | MediaLink[];
        songTrack: number;
        thumbnail?: string;
        title: string;
      };
      type: 'song';
    }
  | { data: { items: MultimediaItem[] }; type: 'study-bible' }
  | {
      data: {
        mediaItemLinks: MediaItemsMediatorFile[] | MediaLink[];
        thumbnailUrl?: string;
        title?: string;
        video?: MediaItemsMediatorItem;
      };
      type: 'remote-video';
    }
  | {
      data:
        | { dbPath: string; doc: DocumentItem; type: 'jwpub' }
        | { media: MediaLink; type: 'media' };
      type: 'publication-media';
    };

const pendingImport = ref<null | PendingImport>(null);

const openFileImportDialog = () => {
  globalThis.dispatchEvent(
    new CustomEvent<{
      place?: MediaPlace;
      section: MediaSectionIdentifier | undefined;
    }>('openFileImportDialog', {
      detail: { place: placeToAddTo.value, section: section.value },
    }),
  );
};

const lookupDays = computed(
  () => lookupPeriod.value?.[currentCongregation.value] ?? [],
);

// The date picker's selectable range: every day M³ holds for this
// congregation, which is whole weeks from this week's Monday.
const lookupBounds = computed(() => {
  const times = lookupDays.value
    .map((day) => new Date(day.date).getTime())
    .filter((time) => !Number.isNaN(time));
  if (!times.length) return undefined;
  return {
    max: new Date(Math.max(...times)),
    min: new Date(Math.min(...times)),
  };
});

const hasAddedMedia = (day: DateInfo) =>
  day.mediaSections?.some((sectionMedia) =>
    sectionMedia.items?.some((media) => media.source !== 'dynamic'),
  ) ?? false;

// A meeting day of the circuit overseer's visit or the Memorial week takes
// the week's colour, unless fetching its media failed.
const getDayStatus = (day: DateInfo): CalendarDayStatus | undefined => {
  const addedMedia = hasAddedMedia(day);
  const isEventDay = !!getMeetingType(day.date) || isMemorialDay(day.date);
  if (!isEventDay && !addedMedia) return undefined;
  if (day.status === 'error') return 'error';
  const specialWeek = isEventDay ? getSpecialWeek(day.date) : undefined;
  if (specialWeek) return specialWeek.kind;
  if (day.status === 'complete' || isMemorialDay(day.date)) return 'ready';
  return addedMedia ? 'added' : 'pending';
};

// The date picker's special weeks, keyed by their Monday.
const specialWeeks = computed(() => {
  const weeks: Partial<Record<string, SpecialWeekKind>> = {};
  try {
    for (const day of lookupDays.value) {
      const week = getSpecialWeek(day.date);
      if (week) weeks[formatDate(week.monday, 'YYYY/MM/DD')] = week.kind;
    }
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'specialWeeks' } } });
  }
  return weeks;
});

const {
  chipLabel: specialWeekChipLabel,
  hiddenNames: specialWeekHiddenNames,
  messageLines: specialWeekMessage,
  range: specialWeekRange,
  specialWeek,
  title: specialWeekTitle,
} = useSpecialWeek();

// The JW icons font draws the chip's icon, like the section headers'. It
// can't load in demo mode (no network), so a bundled icon stands in there.
const specialWeekGlyph = computed(() => {
  if (!specialWeek.value || demoMode.enabled) return '';
  return getJwIconFromKeyword(
    specialWeek.value.kind === 'co' ? 'circuit-overseer' : 'memorial',
  );
});

const specialWeekFallbackIcon = computed(() =>
  specialWeek.value?.kind === 'co' ? 'mmm-lectern' : 'mmm-calendar-month',
);

// A date's first entry, the one the page shows (see selectedDateObject), in
// case the lookup period still holds a later duplicate of it.
const dayStatuses = computed(() => {
  const statuses: Partial<Record<string, CalendarDayStatus>> = {};
  const seen = new Set<string>();
  try {
    for (const day of lookupDays.value) {
      const key = formatDate(day.date, 'YYYY/MM/DD');
      if (seen.has(key)) continue;
      seen.add(key);
      const status = getDayStatus(day);
      if (status) statuses[key] = status;
    }
  } catch (error) {
    errorCatcher(error, { contexts: { fn: { name: 'dayStatuses' } } });
  }
  return statuses;
});

const additionalMediaForSelectedDayExists = computed(() => {
  if (!selectedDateObject.value?.mediaSections) return false;
  const allMedia: MediaItem[] = [];
  Object.values(selectedDateObject.value.mediaSections).forEach(
    (sectionMedia) => {
      allMedia.push(...(sectionMedia.items || []));
    },
  );
  return allMedia.some((media) => media.source !== 'dynamic');
});

const mediaDeleteAllPending = ref(false);

const importMenu = useTemplateRef<QMenu>('importMenu');
// Set alongside `section` whenever openImportMenu is given a real section,
// so handleImportMenuBeforeShow (bound to the menu's own @before-show, not
// a click handler on the anchor button - that fought Quasar's own
// anchor-click show/hide toggle and broke opening the menu) can tell "this
// open already has a known section" apart from "this open came from the
// generic top-of-page button, which has no section wiring of its own", and
// only clear `section` in the latter case.
let sectionExplicitlySet = false;

const openImportMenu = (
  newSection?: MediaSectionIdentifier,
  place?: MediaPlace,
  title = '',
) => {
  // Always reflects exactly what triggered this open: a specific section's
  // own "add media" button sets it, the generic (not-tied-to-any-section)
  // trigger passes nothing and correctly clears any section left over from
  // a previous open. Doing this once, here, rather than each menu item
  // clearing it again on click (as this used to), is what lets a
  // specific-section open skip the redundant section-picker prompt below.
  section.value = newSection;
  placeToAddTo.value = place;
  placeTitle.value = title;
  sectionExplicitlySet = !!newSection;
  importMenu.value?.show();
};

const handleImportMenuBeforeShow = () => {
  if (sectionExplicitlySet) {
    sectionExplicitlySet = false;
    return;
  }
  section.value = undefined;
  placeToAddTo.value = undefined;
  placeTitle.value = '';
};

useEventListener<CustomEvent<{ section: MediaSectionIdentifier | undefined }>>(
  globalThis,
  'openSongPicker',
  (e) => {
    placeToAddTo.value = undefined;
    openSongPicker(e.detail?.section);
  },
  { passive: true },
);
useEventListener<
  CustomEvent<{
    place?: MediaPlace;
    section: MediaSectionIdentifier | undefined;
    title?: string;
  }>
>(
  globalThis,
  'openImportMenu',
  (e) => openImportMenu(e.detail?.section, e.detail?.place, e.detail?.title),
  { passive: true },
);
useEventListener<
  CustomEvent<{
    jwPlaylistPath: string;
    place?: MediaPlace;
    section: MediaSectionIdentifier | undefined;
  }>
>(
  globalThis,
  'openJwPlaylistPicker',
  (e) => {
    openJwPlaylistPicker(
      e.detail?.section,
      e.detail?.jwPlaylistPath,
      e.detail?.place,
    );
  },
  { passive: true },
);

const mediaSortCanBeReset = computed<boolean>(() => {
  if (
    !selectedDateObject.value?.mediaSections ||
    !(
      selectedDayMeetingType.value &&
      selectedDateObject.value?.status === 'complete'
    )
  )
    return false;

  const allMedia: MediaItem[] = Object.values(
    selectedDateObject.value.mediaSections,
  ).flatMap((section) => section.items || []);

  const nonHiddenMedia = allMedia.filter((item) => !item.hidden);

  const hasSectionChange =
    selectedDateObject.value?.mediaSections?.some((section) =>
      section.items?.some((item) => {
        // Check if the item itself has a different original section
        const itemHasSectionChange =
          item.originalSection &&
          item.originalSection !== section.config.uniqueId;

        // Check if any children have a different original section
        const childHasSectionChange = item.children?.some(
          (child) =>
            child.originalSection &&
            child.originalSection !== section.config.uniqueId,
        );

        return itemHasSectionChange || childHasSectionChange; // NOSONAR: false falls back too
      }),
    ) ?? false;

  if (hasSectionChange || allMedia.some(hasMovedPlace)) {
    return true;
  }

  const watchedMediaToConsider = nonHiddenMedia.filter(
    (item) => item.source === 'watched',
  );

  for (let i = 0; i < watchedMediaToConsider.length - 1; i++) {
    const firstTitle = watchedMediaToConsider[i]?.title ?? '';
    const secondTitle = watchedMediaToConsider[i + 1]?.title ?? '';
    if (SORTER.compare(firstTitle, secondTitle) > 0) {
      return true; // Array is not sorted
    }
  }

  const mediaToConsider = [
    ...(selectedDateObject.value?.mediaSections
      ?.find((section) => section.config.uniqueId === 'tgw')
      ?.items?.filter((item) => !item.hidden) || []),
    ...(selectedDateObject.value?.mediaSections
      ?.find((section) => section.config.uniqueId === 'ayfm')
      ?.items?.filter((item) => !item.hidden) || []),
    ...(selectedDateObject.value?.mediaSections
      ?.find((section) => section.config.uniqueId === 'lac')
      ?.items?.filter((item) => !item.hidden) || []),
    ...(selectedDateObject.value?.mediaSections
      ?.find((section) => section.config.uniqueId === 'wt')
      ?.items?.filter((item) => !item.hidden) || []),
  ];

  for (let i = 0; i < mediaToConsider.length - 1; i++) {
    const firstSortOrder = mediaToConsider[i]?.sortOrderOriginal ?? 0;
    const secondSortOrder = mediaToConsider[i + 1]?.sortOrderOriginal ?? 0;
    if (firstSortOrder > secondSortOrder) {
      return true; // Array is not sorted
    }
  }

  // A group's children can now be reordered independently of their parent
  // group (dragging within an expanded group) - none of the checks above
  // look inside `children` at all, so that kind of change was invisible to
  // this button. Every media source that populates `children` also gives
  // each child its own `sortOrderOriginal`, same as top-level items.
  const hasChildOrderChange =
    selectedDateObject.value?.mediaSections?.some((section) =>
      section.items?.some((item) => {
        const children = item.children;
        if (!children || children.length < 2) return false;
        for (let i = 0; i < children.length - 1; i++) {
          const firstOrder = children[i]?.sortOrderOriginal ?? 0;
          const secondOrder = children[i + 1]?.sortOrderOriginal ?? 0;
          if (firstOrder > secondOrder) return true;
        }
        return false;
      }),
    ) ?? false;

  if (hasChildOrderChange) {
    return true;
  }

  return false; // Array is sorted
});

// Puts every item of the day back in its own section, in its original order.
const resetDayOrder = () => {
  if (!selectedDateObject.value?.mediaSections) return;

  // First, move items back to their original sections based on originalSection
  const itemsToMove: {
    fromSection: MediaSectionIdentifier;
    item: MediaItem;
    toSection: MediaSectionIdentifier;
  }[] = [];

  selectedDateObject.value.mediaSections.forEach((sectionData) => {
    if (!sectionData?.items || !sectionData.config) return;

    sectionData.items.forEach((item) => {
      forgetMovedPlace(item);
      // If item has originalSection and it's different from current section, it needs to be moved
      if (
        item.originalSection &&
        item.originalSection !== sectionData.config.uniqueId
      ) {
        itemsToMove.push({
          fromSection: sectionData.config.uniqueId,
          item,
          toSection: item.originalSection,
        });
      }

      // Check if any children have originalSection different from current section
      if (item.children?.length) {
        if (item.children.length < 1) return;
        const child = item.children[0]; // Check the first child for originalSection
        if (!child) return;
        if (
          child.originalSection &&
          child.originalSection !== sectionData.config.uniqueId
        ) {
          itemsToMove.push({
            fromSection: sectionData.config.uniqueId,
            item,
            toSection: child.originalSection,
          });
        }
      }
    });
  });

  // Move items to their original sections
  itemsToMove.forEach(({ fromSection, item, toSection }) => {
    // Remove from current section
    const fromSectionData = selectedDateObject.value?.mediaSections.find(
      (section) => section.config.uniqueId === fromSection,
    );
    if (fromSectionData?.items) {
      fromSectionData.items = fromSectionData.items.filter(
        (i) => i.uniqueId !== item.uniqueId,
      );
    }

    // Add to original section
    let toSectionData = selectedDateObject.value?.mediaSections.find(
      (section) => section.config.uniqueId === toSection,
    );
    if (!toSectionData && selectedDateObject.value) {
      toSectionData = {
        config: { uniqueId: toSection },
        items: [],
      };
      selectedDateObject.value.mediaSections.push(toSectionData);
    }
    if (toSectionData?.items) {
      toSectionData.items.push(item);
    }
  });

  // The user's own media goes back to the end of the part it was added to.
  const getOriginalOrder = (item: MediaItem) =>
    (item.partParagraph ?? item.sortOrderOriginal)?.toString() ?? '0';

  // Then sort each section by sortOrderOriginal
  const sectionsToSort = [
    'tgw',
    'ayfm',
    'lac',
    'wt',
    'circuit-overseer',
  ] as const;

  sectionsToSort.forEach((sectionId) => {
    const sectionMedia = selectedDateObject.value?.mediaSections.find(
      (section) => section.config.uniqueId === sectionId,
    );
    if (!sectionMedia?.items?.length) return;
    // Sort by sortOrderOriginal
    sectionMedia.items.sort((a, b) =>
      SORTER.compare(getOriginalOrder(a), getOriginalOrder(b)),
    );
  });

  // Also restore any group's children to their original order - dragging
  // within an expanded group reorders `children` independently of its
  // parent item, so resetting the top-level sections above doesn't touch it.
  selectedDateObject.value?.mediaSections.forEach((sectionMedia) => {
    sectionMedia.items?.forEach((item) => {
      if (!item.children?.length) return;
      item.children.sort((a, b) =>
        SORTER.compare(
          a?.sortOrderOriginal?.toString() ?? '0',
          b?.sortOrderOriginal?.toString() ?? '0',
        ),
      );
    });
  });

  globalThis.dispatchEvent(new CustomEvent('reset-sort-order'));
};

const resetSort = () => {
  trackMediaListChange('reset-order', resetDayOrder);
};

const deleteAllAdditionalMedia = () => {
  trackMediaListChange('delete', () => {
    clearAdditionalMediaForSelectedDate(
      currentCongregation.value,
      selectedDateObject.value,
    );
  });
};

const openCustomSectionEdit = () => {
  showCustomSectionEdit.value = true;
};

const handleSectionSelected = async (
  selectedSection: MediaSectionIdentifier,
  place?: MediaPlace,
) => {
  section.value = selectedSection;
  placeToAddTo.value = place;
  showSectionPicker.value = false;

  if (pendingImport.value) {
    await processPendingImport(selectedSection, place);
    pendingImport.value = null;
  }
};

// Wrapper functions that check for section specification
const openRemoteVideo = () => {
  showRemoteVideo.value = true;
};

const openStudyBible = () => {
  showStudyBible.value = true;
};

const openBible = () => {
  showBible.value = true;
};

const openSongPicker = (newSection?: MediaSectionIdentifier) => {
  if (newSection) section.value = newSection;
  showSongPicker.value = true;
};

const openPublicTalkMediaPicker = () => {
  showPublicTalkMediaPicker.value = true;
};

const openPublicationMedia = () => {
  showPublicationMedia.value = true;
};

// Where in its section a playlist's media goes, when the user chose it before
// M³ opened the playlist.
let playlistPlace: MediaPlace | undefined;

const openJwPlaylistPicker = (
  newSection?: MediaSectionIdentifier,
  playlistPath?: string,
  place?: MediaPlace,
) => {
  playlistPlace = place;
  if (newSection) section.value = newSection;
  jwPlaylistPath.value = playlistPath ?? '';
  showJwPlaylist.value = true;
};

const canEditCustomSections = computed(() => {
  return !!(
    !selectedDayMeetingType.value &&
    selectedDateObject.value?.mediaSections?.some(
      (section) => !!section.items?.length,
    )
  );
});

const handleImport = async (
  type: PendingImport['type'],
  data: PendingImport['data'],
) => {
  pendingImport.value = { data, type } as PendingImport;
  const date = selectedDateObject.value?.date;
  const isNormalWeMeeting = isWeMeetingDay(date) && !isCoWeek(date);
  if (
    !section.value &&
    (selectedDateObject.value?.mediaSections?.length ?? 0) > 1 &&
    // The public talk's media can only be for the public talk.
    !(isNormalWeMeeting && type === 'pt-media')
  ) {
    showSectionPicker.value = true;
  } else {
    let targetSection = section.value;
    if (!targetSection && isNormalWeMeeting) targetSection = 'pt';
    targetSection ??=
      selectedDateObject.value?.mediaSections?.[0]?.config.uniqueId ??
      'imported-media';
    await processPendingImport(
      targetSection,
      type === 'jw-playlist' ? playlistPlace : placeToAddTo.value,
    );
    pendingImport.value = null;
  }
};

// How many MediaItems this import is expected to add once it resolves, so
// the number of skeletons shown matches reality for multi-item imports
// (study Bible selections, JW Playlist files) instead of always just one.
const getPendingImportCount = (importItem: PendingImport): number => {
  switch (importItem.type) {
    case 'jw-playlist':
      return importItem.data.items.length || 1;
    case 'study-bible':
      return importItem.data.items.length || 1;
    default:
      return 1;
  }
};

const processPendingImport = async (
  targetSection: MediaSectionIdentifier,
  place?: MediaPlace,
) => {
  if (!pendingImport.value) return;
  const importItem = pendingImport.value;

  // Tracks this section as having add-media operation(s) in flight, so
  // MediaList can show skeleton placeholders for the gap between picking
  // media and it actually landing in the store (which can involve a network
  // fetch, e.g. downloading a thumbnail, before the item exists to render).
  await withPendingSectionImport(
    targetSection,
    getPendingImportCount(importItem),
    async () => {
      try {
        await addMediaInPlace(
          selectedDateObject.value,
          targetSection,
          place,
          () => importPendingMediaItem(importItem, targetSection),
        );
      } catch (error) {
        errorCatcher(error);
      }
    },
  );
};

const addImportedMediaItems = (
  items: MediaItem[],
  targetSection: MediaSectionIdentifier,
) => {
  if (!items.length) return;

  addToAdditionMediaMap(
    items,
    targetSection,
    currentCongregation.value,
    selectedDateObject.value,
    isCoWeek(selectedDateObject.value?.date),
  );
};

const importBibleMedia = async (
  importItem: Extract<PendingImport, { type: 'bible' }>,
  targetSection: MediaSectionIdentifier,
) => {
  await downloadAdditionalRemoteVideo({
    customDuration: importItem.data.customDuration,
    mediaItemLinks: importItem.data.files,
    meetingDate: selectedDate.value,
    section: targetSection,
    song: false,
    thumbnailUrl: undefined,
    title: importItem.data.title,
  });
};

const importJwPlaylistMedia = (
  importItem: Extract<PendingImport, { type: 'jw-playlist' }>,
  targetSection: MediaSectionIdentifier,
) => {
  if (!importItem.data.items.length) return;

  jwStore.addToAdditionMediaMap(
    importItem.data.items,
    targetSection,
    currentCongregation.value,
    selectedDateObject.value,
    isCoWeek(selectedDateObject.value?.date),
  );
};

const importPendingMediaItem = async (
  importItem: PendingImport,
  targetSection: MediaSectionIdentifier,
) => {
  switch (importItem.type) {
    case 'bible':
      await importBibleMedia(importItem, targetSection);
      break;
    case 'jw-playlist':
      importJwPlaylistMedia(importItem, targetSection);
      break;
    case 'pt-media':
      await importPublicTalkMedia(importItem, targetSection);
      break;
    case 'publication-media':
      await importPublicationMedia(importItem, targetSection);
      break;
    case 'remote-video':
      await importRemoteVideo(importItem, targetSection);
      break;
    case 'song':
      await importSongMedia(importItem, targetSection);
      break;
    case 'study-bible':
      await importStudyBibleMedia(importItem, targetSection);
      break;
  }
};

const importPublicTalkMedia = async (
  importItem: Extract<PendingImport, { type: 'pt-media' }>,
  targetSection: MediaSectionIdentifier,
) => {
  await addJwpubDocumentMediaToFiles(
    importItem.data.dbPath,
    importItem.data.doc,
    targetSection,
    {
      issue: currentCongregation.value,
      langwritten: '',
      pub: 'S-34',
    },
  );
  // Best-effort: show the chosen public talk title under the section header,
  // just like the Watchtower title. Persisted via the section config in
  // lookupPeriod; never blocks the import itself.
  try {
    const title = importItem.data.doc?.Title?.trim();
    if (title && selectedDateObject.value?.mediaSections) {
      const sectionData = selectedDateObject.value.mediaSections.find(
        (section) => section.config.uniqueId === targetSection,
      );
      if (sectionData) sectionData.config.documentTitle = title;
    }
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'importPublicTalkMediaTitle' } },
    });
  }
};

const importPublicationMedia = async (
  importItem: Extract<PendingImport, { type: 'publication-media' }>,
  targetSection: MediaSectionIdentifier,
) => {
  if (importItem.data.type === 'jwpub') {
    await addJwpubDocumentMediaToFiles(
      importItem.data.dbPath,
      importItem.data.doc,
      targetSection,
    );
    return;
  }

  await downloadAdditionalRemoteVideo({
    customDuration: undefined,
    mediaItemLinks: [importItem.data.media],
    meetingDate: selectedDate.value,
    onlyCreateItem: false,
    progressCategory: 'publication-media',
    section: targetSection,
    song: false,
    thumbnailUrl: importItem.data.media.trackImage.url,
    title: importItem.data.media.title,
  });
};

const importRemoteVideo = async (
  importItem: Extract<PendingImport, { type: 'remote-video' }>,
  targetSection: MediaSectionIdentifier,
) => {
  const { mediaItemLinks, thumbnailUrl, title, video } = importItem.data;
  const versions = video && (await findVersionsOfVideo(video));
  await downloadAdditionalRemoteVideo({
    mediaItemLinks,
    meetingDate: selectedDate.value,
    section: targetSection,
    song: false,
    thumbnailUrl: versions?.[versions.using].thumbnailUrl ?? thumbnailUrl,
    title,
    versions,
  });
};

const importSongMedia = async (
  importItem: Extract<PendingImport, { type: 'song' }>,
  targetSection: MediaSectionIdentifier,
) => {
  await downloadAdditionalRemoteVideo({
    // A song added to the circuit overseer section is always the closing
    // song, so it belongs at the end rather than pushed to the top
    appendToEnd: targetSection === 'circuit-overseer',
    mediaItemLinks: importItem.data.files,
    meetingDate: selectedDate.value,
    section: targetSection,
    song: importItem.data.songTrack,
    thumbnailUrl: importItem.data.thumbnail,
    title: importItem.data.title,
  });
};

const importStudyBibleMedia = async (
  importItem: Extract<PendingImport, { type: 'study-bible' }>,
  targetSection: MediaSectionIdentifier,
) => {
  const mediaItemsToAdd: MediaItem[] = [];

  for (const mediaItem of importItem.data.items) {
    const item = mediaItem.MimeType.includes('image')
      ? await createStudyBibleImageItem(mediaItem) // NOSONAR: sequential - bulk import, avoid flooding network/disk
      : await createStudyBibleVideoItem(mediaItem, targetSection); // NOSONAR: sequential - bulk import, avoid flooding network/disk

    if (item) mediaItemsToAdd.push(item);
  }

  addImportedMediaItems(mediaItemsToAdd, targetSection);
};

const createStudyBibleImageItem = async (
  mediaItem: Extract<
    PendingImport,
    { type: 'study-bible' }
  >['data']['items'][number],
) => {
  const filePath = await convertImageIfNeeded(mediaItem.FilePath);
  return await createMediaItemFromPath(filePath, undefined, {
    title: mediaItem.Label,
  });
};

const createStudyBibleVideoItem = async (
  mediaItem: Extract<
    PendingImport,
    { type: 'study-bible' }
  >['data']['items'][number],
  targetSection: MediaSectionIdentifier,
) => {
  const lang = currentSettings.value?.lang || 'E'; // NOSONAR: '' means not set
  const mediaLookup: PublicationFetcher = {
    booknum: mediaItem.BookNumber,
    docid: mediaItem.DocumentId || mediaItem.MepsDocumentId,
    fileformat: 'MP4',
    issue: mediaItem.IssueTagNumber,
    langwritten: lang,
    pub: mediaItem.KeySymbol,
    track: mediaItem.Track || undefined, // NOSONAR: 0 means not set
  };
  const mediaItemFiles = await getPubMediaLinks(mediaLookup);
  const { thumbnail, title } = await getJwMediaInfo(mediaLookup);
  const item = await downloadAdditionalRemoteVideo({
    customDuration: undefined,
    mediaItemLinks: mediaItemFiles?.files?.[lang]?.MP4 || [],
    meetingDate: selectedDate.value,
    onlyCreateItem: true,
    progressCategory: 'study-bible',
    section: targetSection,
    song: false,
    thumbnailUrl: thumbnail,
    title: title.replace(/^\d+\.\s*/, ''),
  });

  return item && typeof item !== 'string' ? item : null;
};

watchImmediate(
  () => selectedDateObject.value?.date,
  (newDate) => {
    // Set default section to pt (public talk) for normal WE meetings
    const isNormalWeMeeting = isWeMeetingDay(newDate) && !isCoWeek(newDate);
    section.value = isNormalWeMeeting ? 'pt' : undefined;
    placeToAddTo.value = undefined;
  },
);
</script>

<style lang="scss" scoped>
// A white pill on the blue header in both themes, so its text keeps the
// light theme's strong shades (see quasar.variables.scss).
.special-week-chip {
  align-items: center;
  background: white;
  border-radius: 999px;
  display: inline-flex;
  font-size: 14px;
  font-weight: 600;
  gap: 6px;
  height: 30px;
  padding: 0 12px 0 8px;
  vertical-align: middle;
}

.special-week-chip--icon-only {
  padding: 0 6px;
}

.special-week-chip--co {
  color: $co-week-strong;
}

.special-week-chip--memorial {
  color: $memorial-week-strong;
}

// A long name (some languages have no short one) ends in "…" rather than
// crowding the header: the tooltip names the week in full.
.special-week-chip__label {
  max-width: 14em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

// The tooltip's hidden media, as in the hidden-media notice's ⓘ
// (NoticeBanner.vue): a heading, then a bulleted list.
.special-week-chip__hidden-title {
  font-weight: 600;
  margin-top: 4px;
}

// The bullets go inside each line: its ellipsis (overflow: hidden) would
// clip ones drawn outside it.
.special-week-chip__hidden-list {
  list-style-position: inside;
  margin: 0;
  padding-inline-start: 0.25em;
}

.special-week-chip__glyph {
  font-size: 18px;
  line-height: 1;
}
</style>
