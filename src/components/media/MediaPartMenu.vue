<template>
  <!--
    What can be done with all the media of a part at once. Opened by a
    right-click anywhere on the part's title, or by the "..." button (which
    points menuTarget at itself while it's open), same as a media item's menu.
  -->
  <q-btn
    ref="moreButton"
    :aria-label="
      t('zoom-step-label', { action: t('more-options'), part: title })
    "
    class="part-menu-button q-ml-xs"
    :class="{ 'part-menu-button--open': contextMenu }"
    dense
    flat
    icon="mmm-dots"
    round
    size="sm"
    @click.stop="openFromButton"
  >
    <q-tooltip v-if="!contextMenu" :delay="500">
      {{ t('more-options') }}
    </q-tooltip>
  </q-btn>
  <q-menu
    v-model="contextMenu"
    context-menu
    style="overflow-x: hidden"
    :target="menuTarget"
    touch-position
  >
    <q-list role="menu">
      <q-item-label class="ellipsis" header>{{ title }}</q-item-label>
      <q-item v-close-popup clickable @click="addMedia">
        <q-item-section avatar>
          <q-icon name="mmm-add-media" />
        </q-item-section>
        <q-item-section>
          <q-item-label>
            {{ t(place.part ? 'add-media-to-part' : 'add-media-here') }}
          </q-item-label>
        </q-item-section>
      </q-item>
      <q-item
        v-close-popup
        clickable
        :disable="!media.shown.length"
        @click="moveMedia"
      >
        <q-item-section avatar>
          <q-icon name="mmm-drag-n-drop" />
        </q-item-section>
        <q-item-section>
          <q-item-label>
            {{ t(place.part ? 'move-part-media' : 'move-place-media') }}
          </q-item-label>
          <q-item-label caption>
            {{
              t(
                'media-items-count',
                { count: media.shown.length },
                media.shown.length,
              )
            }}
          </q-item-label>
        </q-item-section>
      </q-item>
      <q-separator />
      <q-item
        v-close-popup
        clickable
        :disable="!media.shown.length || isPlaying"
        @click="hideMedia"
      >
        <q-item-section avatar>
          <q-icon name="mmm-file-hidden" />
        </q-item-section>
        <q-item-section>
          <q-item-label>
            {{ t(place.part ? 'hide-part-media' : 'hide-place-media') }}
          </q-item-label>
          <q-item-label caption>
            {{
              t(
                place.part
                  ? 'hide-part-media-explain'
                  : 'hide-from-list-explain',
              )
            }}
          </q-item-label>
        </q-item-section>
      </q-item>
      <q-item
        v-if="media.hidden.length"
        v-close-popup
        clickable
        @click="showMediaAgain(media.hidden)"
      >
        <q-item-section avatar>
          <q-icon name="mmm-eye" />
        </q-item-section>
        <q-item-section>
          <q-item-label>
            {{ t('show-place-hidden-media', { count: media.hidden.length }) }}
          </q-item-label>
        </q-item-section>
      </q-item>
      <template v-if="zoomPart && canShowZoomParts(day)">
        <q-separator />
        <q-item v-close-popup clickable @click="toggleZoom">
          <q-item-section avatar>
            <q-icon
              :name="live ? 'mmm-media-display-active' : 'mmm-video-meeting'"
            />
          </q-item-section>
          <q-item-section>
            <q-item-label>
              {{ t(live ? 'show-media-display' : 'zoom-on-tv-show') }}
            </q-item-label>
            <q-item-label v-if="!live" caption>
              {{ t('zoom-on-tv-show-explain') }}
            </q-item-label>
          </q-item-section>
        </q-item>
      </template>
    </q-list>
  </q-menu>
</template>

<script setup lang="ts">
import type { QBtn } from 'quasar';
import type { ZoomPartEntry } from 'src/helpers/zoom-parts';
import type {
  DateInfo,
  MediaItem,
  MediaPlace,
  MediaSectionIdentifier,
} from 'src/types';

import { storeToRefs } from 'pinia';
import {
  getListedPlaceMedia,
  type ListedPlace,
  MOVE_MEDIA_EVENT,
  showMediaAgain,
} from 'src/helpers/media-place';
import { trackMediaListChange } from 'src/helpers/media-undo';
import {
  canShowZoomParts,
  showMediaDisplayAgain,
  showZoomPart,
} from 'src/helpers/zoom-on-tv';
import { useCurrentStateStore } from 'stores/current-state';
import { computed, ref, shallowRef, useTemplateRef, watch } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps<{
  day: DateInfo;
  live?: boolean;
  place: ListedPlace;
  sectionId: MediaSectionIdentifier;
  title: string;
  /** The part, when it can be shown from Zoom. */
  zoomPart?: ZoomPartEntry;
}>();

const { t } = useI18n();
const { mediaPlaying } = storeToRefs(useCurrentStateStore());

const contextMenu = ref(false);
const menuTarget = ref<boolean | HTMLElement>(true);
const moreButton = useTemplateRef<QBtn>('moreButton');

const openFromButton = () => {
  menuTarget.value = moreButton.value?.$el ?? true;
  contextMenu.value = true;
};

// Read when the menu opens, and left as is while it closes.
const media = shallowRef<{ hidden: MediaItem[]; shown: MediaItem[] }>({
  hidden: [],
  shown: [],
});

const isPlaying = computed(
  () =>
    !!mediaPlaying.value.url &&
    media.value.shown.some((item) =>
      [item, ...(item.children ?? [])].some(
        ({ uniqueId }) => uniqueId === mediaPlaying.value.uniqueId,
      ),
    ),
);

/** Where media added here goes: with nothing, after all the paragraphs. */
const getPlaceToAddTo = (): MediaPlace => {
  if (props.place.part) return { part: props.place.part };
  if (props.place.paragraphs) return { paragraphs: props.place.paragraphs };
  return { at: 'end' };
};

const addMedia = () => {
  globalThis.dispatchEvent(
    new CustomEvent('openImportMenu', {
      detail: {
        place: getPlaceToAddTo(),
        section: props.sectionId,
        title: props.title,
      },
    }),
  );
};

const moveMedia = () => {
  globalThis.dispatchEvent(
    new CustomEvent<string[]>(MOVE_MEDIA_EVENT, {
      detail: media.value.shown.map(({ uniqueId }) => uniqueId),
    }),
  );
};

const hideMedia = () => {
  const { shown } = media.value;
  trackMediaListChange('hide', () => {
    for (const item of shown) item.hidden = true;
  });
};

const toggleZoom = () => {
  if (props.live) showMediaDisplayAgain();
  else if (props.zoomPart) showZoomPart(props.day, props.zoomPart);
};

watch(contextMenu, (isOpen) => {
  if (isOpen) {
    media.value = getListedPlaceMedia(props.day, props.sectionId, props.place);
  } else {
    menuTarget.value = true;
  }
});
</script>
