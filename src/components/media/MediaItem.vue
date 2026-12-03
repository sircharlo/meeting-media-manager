<template>
  <q-item
    v-show="!media.hidden"
    ref="mediaItem"
    :class="{
      'hover-reveal-group': true,
      'items-center': true,
      'justify-center': true,
      'media-filter-filename-match': filenameOnlyMatchesMediaFilter,
      'media-filter-match-target': matchesMediaFilter,
      'q-px-sm': child,
      'sortable-selected': props.selected,
    }"
    clickable
    :data-id="media.uniqueId"
    :style="{
      'padding: 8px 6px': child,
      'flex-direction': 'column',
    }"
    @contextmenu="selectOnContextMenu"
    @keydown.enter.space.prevent="(evt: KeyboardEvent) => emit('click', evt)"
    @mouseup.left.passive="(evt: MouseEvent) => emit('click', evt)"
  >
    <div
      class="row full-width items-center justify-center"
      :class="{
        'group-child-drag-handle': child,
        'section-drag-handle': !child,
      }"
    >
      <div class="col-shrink">
        <div
          class="q-pr-none rounded-borders overflow-hidden relative-position media-thumbnail-frame"
          :style="{
            opacity: !fileIsAvailable && !streamIsAvailable ? 0.64 : undefined,
          }"
        >
          <MediaItemDownloadOverlay :progress="thumbnailProgress" />
          <template v-if="media.isImage">
            <!-- Panning and wheel/pinch zoom are ours, not the library's
                 (see startThumbnailPan and zoomThumbnailWithWheel): it only
                 renders the zoom/pan and handles Ctrl/Shift + double-click -->
            <VueZoomable
              v-if="media.isImage"
              :button-pan-step="15"
              :button-zoom-step="0.2"
              class="thumbnail-pan-viewport"
              :class="{
                'thumbnail-pan-viewport--zoomed': isThumbnailZoomed,
                'thumbnail-pan-viewport--panning': isPanningThumbnail,
              }"
              :dbl-click-zoom-step="0.35"
              :enable-control-button="false"
              :initial-pan-x="0"
              :initial-pan-y="0"
              :initial-zoom="1"
              :max-zoom="5"
              :min-zoom="1"
              :mouse-enabled="false"
              :pan="mediaPan"
              :pan-enabled="false"
              :selector="'#' + randomId"
              :style="{ width: thumbnailWidth, height: thumbnailHeight }"
              :wheel-enabled="false"
              :zoom="mediaZoom"
              :zoom-enabled="control || shift"
              @click.capture="swallowClickAfterThumbnailPan"
              @lostpointercapture="cancelThumbnailPan"
              @pointercancel="cancelThumbnailPan"
              @pointerdown="startThumbnailPan"
              @pointermove="moveThumbnailPan"
              @pointerup="endThumbnailPan"
              @wheel="zoomThumbnailWithWheel"
              @zoom="
                mediaZoom = $event.zoom;
                setPan($event.pan.x, $event.pan.y);
              "
            >
              <div
                :id="randomId"
                class="media-image-container"
                style="
                  width: 100%;
                  height: 100%;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                "
              >
                <q-img
                  ref="mediaImage"
                  fit="contain"
                  :ratio="16 / 9"
                  :src="mediaThumbnailUrl"
                  :width="thumbnailWidth"
                  @error="imageLoadingError"
                >
                  <template #loading>
                    <LiquidSpinner
                      v-if="!isDemoMode"
                      color="white"
                      size="40px"
                    />
                  </template>
                  <q-badge
                    v-if="media.duration"
                    class="q-mt-sm q-ml-sm cursor-pointer rounded-borders-sm bg-semi-black"
                    style="padding: 5px"
                    @click="showMediaDurationPopup()"
                  >
                    <q-icon
                      class="q-mr-xs"
                      color="white"
                      :name="
                        !!hoveringMediaItem || customDurationIsSet
                          ? 'mmm-edit'
                          : media.isAudio
                            ? 'mmm-music-note'
                            : 'mmm-play'
                      "
                    />
                    {{
                      customDurationIsSet
                        ? formatTime(appliedCustomDuration.min ?? 0) + ' - '
                        : ''
                    }}
                    {{
                      formatTime(appliedCustomDuration.max ?? media.duration)
                    }}
                    <q-tooltip :delay="500">
                      {{ t('set-custom-durations') }}
                    </q-tooltip>
                  </q-badge>
                </q-img>
              </div>
            </VueZoomable>

            <!-- pointerdown.stop on the controls: holding one down and
                 moving even slightly would otherwise also arm the row's
                 reorder drag, since the whole thumbnail is its handle -->
            <transition
              appear
              enter-active-class="animated fadeIn"
              leave-active-class="animated fadeOut"
              mode="out-in"
              name="fade"
            >
              <!-- Hold-to-pan arrows (the showImagePanButtons setting), at
                   the top, clear of the zoom controls at the bottom. No
                   context menu from a long press on a touch screen. -->
              <div
                v-if="showPanArrows"
                class="absolute-top-right q-mr-xs q-mt-xs row"
                @contextmenu.prevent.stop
                @pointerdown.stop
              >
                <div
                  class="bg-semi-black row rounded-borders thumbnail-pan-arrows"
                >
                  <template
                    v-for="(direction, index) in PAN_DIRECTIONS"
                    :key="direction"
                  >
                    <q-separator
                      v-if="index > 0"
                      class="bg-grey-8 q-my-xs"
                      vertical
                    />
                    <q-badge
                      color="transparent"
                      style="padding: 5px; cursor: pointer"
                      @pointercancel="stopArrowPan"
                      @pointerdown="startArrowPan($event, direction)"
                      @pointerleave="stopArrowPan"
                      @pointerup="stopArrowPan"
                    >
                      <q-icon color="white" :name="`mmm-${direction}`" />
                    </q-badge>
                  </template>
                </div>
              </div>
            </transition>
            <transition
              appear
              enter-active-class="animated fadeIn"
              leave-active-class="animated fadeOut"
              mode="out-in"
              name="fade"
            >
              <div
                v-if="isThumbnailZoomed"
                class="absolute-bottom-left q-ml-xs q-mb-xs row"
                @pointerdown.stop
              >
                <q-badge
                  class="q-mr-xs thumbnail-zoom-control"
                  color="warning"
                  style="padding: 5px; cursor: pointer"
                  @click="zoomReset(true)"
                >
                  <q-icon color="white" name="mmm-reset" />
                  <q-tooltip :delay="500">{{ t('reset-zoom') }}</q-tooltip>
                </q-badge>
              </div>
            </transition>
            <transition
              appear
              enter-active-class="animated fadeIn"
              leave-active-class="animated fadeOut"
              mode="out-in"
              name="fade"
            >
              <div
                v-if="hoveringMediaItem"
                class="absolute-bottom-right q-mr-xs q-mb-xs row"
                @pointerdown.stop
              >
                <div
                  class="bg-semi-black row rounded-borders thumbnail-zoom-control"
                >
                  <q-badge
                    color="transparent"
                    :disabled="!isThumbnailZoomed || undefined"
                    style="padding: 5px; cursor: pointer"
                    @mousedown="startZoom('out')"
                    @mouseleave="stopZoom"
                    @mouseup="stopZoom"
                  >
                    <q-icon color="white" name="mmm-minus" />
                    <q-tooltip :delay="500">{{ t('zoom-out') }}</q-tooltip>
                  </q-badge>
                  <q-separator class="bg-grey-8 q-my-xs" vertical />
                  <q-badge
                    color="transparent"
                    :disabled="!mediaZoom || mediaZoom > 4.99 || undefined"
                    style="padding: 5px; cursor: pointer"
                    @mousedown="startZoom('in')"
                    @mouseleave="stopZoom"
                    @mouseup="stopZoom"
                  >
                    <q-icon color="white" name="mmm-plus" />
                    <q-tooltip :delay="500">{{ t('zoom-in') }}</q-tooltip>
                  </q-badge>
                </div>
              </div>
            </transition>
          </template>

          <div
            v-else
            class="media-thumbnail-container relative-position"
            :style="{ width: thumbnailWidth }"
          >
            <q-img
              v-if="!showAudioThumbnailFallback"
              ref="mediaImage"
              fit="contain"
              :ratio="16 / 9"
              :src="mediaThumbnailUrl"
              :width="thumbnailWidth"
              @error="imageLoadingError"
            >
              <template #loading>
                <LiquidSpinner v-if="!isDemoMode" color="white" size="40px" />
              </template>
            </q-img>
            <div
              v-else
              class="media-audio-thumbnail-fallback"
              :style="{ width: thumbnailWidth }"
            >
              <q-icon color="white" name="mmm-music-note" size="2.5rem" />
            </div>
            <q-badge
              v-if="media.duration"
              class="absolute-top-left q-mt-sm q-ml-sm cursor-pointer rounded-borders-sm bg-semi-black"
              style="padding: 5px"
              @click="showMediaDurationPopup()"
            >
              <q-icon
                class="q-mr-xs"
                color="white"
                :name="
                  !!hoveringMediaItem || customDurationIsSet
                    ? 'mmm-edit'
                    : media.isAudio
                      ? 'mmm-music-note'
                      : 'mmm-play'
                "
              />
              {{
                customDurationIsSet
                  ? formatTime(appliedCustomDuration.min ?? 0) + ' - '
                  : ''
              }}
              {{ formatTime(appliedCustomDuration.max ?? media.duration) }}
              <q-tooltip :delay="500">
                {{ t('set-custom-durations') }}
              </q-tooltip>
            </q-badge>
            <BaseDialog
              v-model="mediaDurationPopup"
              :dialog-id="'media-duration-popup-' + props.media.uniqueId"
              persistent
            >
              <q-card class="round-card">
                <q-card-section
                  class="row items-center no-wrap text-bigger text-semibold text-primary q-pb-none"
                >
                  <div class="icon-chip q-mr-sm">
                    <q-icon name="mmm-time" size="xs" />
                  </div>
                  {{ t('set-custom-durations') }}
                </q-card-section>
                <q-card-section>
                  {{
                    t(
                      'use-the-slider-below-to-adjust-the-start-and-end-time-of-this-media-item',
                    )
                  }}
                </q-card-section>
                <q-card-section>
                  <div class="text-subtitle1 q-pb-sm">
                    {{ displayMediaTitle }}
                  </div>
                  <div class="row items-center q-mt-lg">
                    <div class="col-shrink q-pr-md time-duration">
                      <q-input
                        v-model="customDurationMinUserInput"
                        class="bg-accent-100 text-center"
                        dense
                        outlined
                        style="width: 4.5em"
                        @update:model-value="
                          if ($event && media.duration) {
                            let val = Math.max(
                              Math.min(
                                timeToSeconds($event.toString()),
                                media.duration,
                              ),
                              0,
                            );
                            if (val >= media.duration) val = 0;
                            customDurationMinUserInput = formatTime(val);
                            draftCustomDuration.min = val;
                          }
                        "
                      />
                    </div>
                    <div class="col flex">
                      <q-range
                        v-model="draftCustomDuration"
                        :max="media.duration"
                        :min="0"
                        :step="0.1"
                        @update:model-value="
                          customDurationMinUserInput = formatTime($event.min);
                          customDurationMaxUserInput = formatTime($event.max);
                        "
                      />
                    </div>
                    <div class="col-shrink q-pl-md time-duration">
                      <q-input
                        v-model="customDurationMaxUserInput"
                        class="bg-accent-100 text-center"
                        dense
                        outlined
                        style="width: 4.5em"
                        @update:model-value="
                          if ($event && media.duration) {
                            let val = Math.max(
                              Math.min(
                                timeToSeconds($event.toString()),
                                media.duration,
                              ),
                              0,
                            );
                            customDurationMaxUserInput = formatTime(val);
                            draftCustomDuration.max = val;
                          }
                        "
                      />
                    </div>
                  </div>
                </q-card-section>
                <q-card-actions align="right">
                  <q-btn
                    color="negative"
                    flat
                    :label="t('reset')"
                    @click="resetMediaDuration()"
                  />
                  <q-btn
                    flat
                    :label="t('cancel')"
                    @click="cancelMediaDuration()"
                  />
                  <q-btn
                    color="primary"
                    flat
                    :label="t('save')"
                    @click="saveMediaDuration()"
                  />
                </q-card-actions>
              </q-card>
            </BaseDialog>
          </div>
        </div>
      </div>
      <div class="col">
        <div class="row items-center">
          <div v-if="showContentTag" :class="mediaTagClasses" side>
            <div
              class="media-tag"
              :class="{
                'media-tag--icon-only': !tagValueText,
                'media-tag--song': tagVariant === 'song',
              }"
              @dblclick="openEditTagDialog"
            >
              <div
                class="media-tag__icon text-white"
                :class="TAG_ICON_CLASSES[tagVariant]"
                :style="
                  tagVariant === 'paragraph' ? paragraphCapStyle : undefined
                "
              >
                <q-icon :name="tagIconName" />
              </div>
              <div
                v-if="showTagValue"
                class="media-tag__value"
                :class="TAG_VALUE_CLASSES[tagVariant]"
                :style="[
                  { fontSize: tagValueFontSize },
                  tagVariant === 'paragraph' ? paragraphValueStyle : {},
                ]"
              >
                {{ tagValueText }}
              </div>
              <q-icon
                class="media-tag__edit-badge cursor-pointer"
                name="mmm-edit"
                size="10px"
                @click="openEditTagDialog"
              />
              <q-tooltip v-if="contentTagTooltipText" :delay="500">
                {{ contentTagTooltipText }}
              </q-tooltip>
            </div>
          </div>
          <div
            :class="{
              'q-px-md': true,
              col: true,
              'relative-position': true,

              'text-grey': !fileIsAvailable && !streamIsAvailable,
            }"
          >
            <q-input
              v-if="isEditingTitle"
              ref="titleInput"
              v-model="mediaTitle"
              dense
              @blur="finishTitleEdit()"
              @keyup.enter="finishTitleEdit()"
              @keyup.esc="finishTitleEdit()"
            />
            <div
              v-else-if="isTiny"
              class="text-chip ellipsis fades-under-hover-actions"
              @dblclick="startTitleEdit()"
            >
              {{ displayMediaTitle }}
              <q-tooltip :delay="500">{{ displayMediaTitle }}</q-tooltip>
            </div>
            <div
              v-else
              :class="[
                'fades-under-hover-actions',
                ($q.screen.gt.xs || !media.tag) &&
                (displayMediaTitle.match(/\s/g) || []).length
                  ? 'ellipsis-3-lines'
                  : 'ellipsis',
              ]"
              @dblclick="startTitleEdit()"
            >
              <q-badge
                v-if="
                  media.pubMediaId &&
                  media.source === 'additional' &&
                  !fileIsAvailable &&
                  !streamIsAvailable
                "
                class="q-mr-sm bg-primary-semi-transparent"
                :label="media.pubMediaId"
                rounded
                text-color="white"
              />
              <!-- eslint-disable-next-line vue/no-v-html -->
              <span v-html="highlightedDisplayMediaTitle"></span>
              <q-tooltip v-if="!$q.screen.gt.xs" :delay="1000">
                {{ displayMediaTitle }}
              </q-tooltip>
            </div>
            <div
              v-if="shownNote"
              class="media-item__note row items-start no-wrap text-caption fades-under-hover-actions"
              @dblclick="openNoteDialog()"
            >
              <q-icon
                class="media-item__note-icon q-mr-xs"
                name="mmm-note"
                size="14px"
              />
              <!-- eslint-disable vue/no-v-html -- escaped, see highlightMediaFilterTerms -->
              <span
                class="media-item__note-text"
                :class="isTiny ? 'ellipsis' : 'ellipsis-2-lines'"
                v-html="highlightedNote"
              ></span>
              <!-- eslint-enable vue/no-v-html -->
              <q-tooltip :delay="500" max-width="360px">
                {{ shownNote }}
              </q-tooltip>
            </div>
            <div
              v-if="!fileIsAvailable && !streamIsAvailable"
              class="text-caption fades-under-hover-actions"
            >
              {{ t('media-item-missing-explain') }}
            </div>
            <div
              v-else-if="isConverting"
              class="text-caption fades-under-hover-actions"
            >
              {{ conversionCaption }}
            </div>
            <div
              v-else-if="playbackProblem"
              class="media-cannot-play row items-center no-wrap text-caption fades-under-hover-actions"
            >
              <q-icon
                class="q-mr-xs"
                color="notice-warning"
                name="mmm-warning"
              />
              <span class="ellipsis">
                {{
                  t(
                    playbackProblem.missing === 'sound'
                      ? 'media-no-sound-here'
                      : 'media-cannot-play-here',
                  )
                }}
              </span>
              <q-tooltip :delay="500">
                <div>
                  {{
                    t(
                      playbackProblem.missing === 'sound'
                        ? 'media-no-sound-here-explain'
                        : 'media-cannot-play-here-explain',
                    )
                  }}
                </div>
                <div v-if="describeCodec(playbackProblem.codec)">
                  {{
                    t('media-format', {
                      format: describeCodec(playbackProblem.codec),
                    })
                  }}
                </div>
              </q-tooltip>
            </div>
            <!-- No color of their own: the drag handle and "..." button take
                 the title's, from the parent they share, so they read as
                 well as it does on a selected or hovered row. The accent's
                 shade (accent-400) nearly vanished into the selection. -->
            <div
              class="hover-actions-overlay hover-reveal absolute-right row items-center no-wrap q-mr-sm"
            >
              <q-icon
                v-if="currentSettings?.showMediaDragHandle"
                :class="[
                  'media-drag-handle',
                  child ? 'group-child-drag-handle' : 'section-drag-handle',
                  'q-mr-xs',
                ]"
                name="mmm-drag-n-drop"
                size="sm"
              >
                <q-tooltip v-if="!isDragging" :delay="500">
                  {{ t('drag-to-reorder') }}
                </q-tooltip>
              </q-icon>
              <q-btn
                ref="moreButton"
                :aria-label="t('more-options')"
                class="q-mr-xs"
                dense
                flat
                icon="mmm-dots"
                round
                size="sm"
                @click="
                  () => {
                    menuTarget = moreButton?.$el;
                    contextMenu = true;
                  }
                "
              >
                <q-tooltip v-if="!contextMenu && !isDragging" :delay="500">
                  {{ t('more-options') }}
                </q-tooltip>
              </q-btn>
            </div>
          </div>
          <div class="col-shrink">
            <div class="row q-gutter-sm items-center q-mr-sm">
              <q-icon
                v-if="currentSongIsDuplicated"
                class="q-mr-sm"
                color="notice-warning"
                name="mmm-warning"
                size="sm"
              >
                <q-tooltip :delay="500">
                  {{ t('this-song-is-duplicated') }}
                </q-tooltip>
              </q-icon>
              <q-btn
                v-if="
                  media.source === 'additional' &&
                  !fileIsAvailable &&
                  !streamIsAvailable
                "
                :aria-label="t('locate-missing-media')"
                class="btn-tonal"
                color="primary"
                flat
                icon="mmm-folder-open"
                round
                size="sm"
                @click.stop="locateMissingFile"
              >
                <q-tooltip :delay="500">
                  {{ t('locate-missing-media') }}
                </q-tooltip>
              </q-btn>
              <q-icon
                v-if="repeat || isSlideshowLooping"
                color="warning"
                name="mmm-repeat"
                size="sm"
              >
                <q-tooltip :delay="500">
                  {{ repeatTooltip }}
                </q-tooltip>
              </q-icon>
              <q-icon
                v-if="isSlideshowMasterVideo"
                color="negative"
                name="mmm-volume-off"
                size="sm"
              >
                <q-tooltip :delay="500">
                  {{ t('muted-slideshow-video') }}
                </q-tooltip>
              </q-icon>
              <q-btn
                v-if="playbackRate !== 1"
                class="btn-tonal"
                color="negative"
                flat
                icon="mmm-playback-speed"
                round
                size="sm"
                @click.stop="changePlaybackRate(0, true)"
              >
                <q-tooltip :delay="500">
                  {{ t('playback-rate') }}
                </q-tooltip>
              </q-btn>
            </div>
          </div>
        </div>
        <!-- The slider stays on screen while it fades out, but its QSlider is
             already unmounted: a click then would crash Quasar's handler
             (MMM-V2-3NW), so the fading slider ignores the pointer. -->
        <transition
          appear
          enter-active-class="animated fadeIn"
          leave-active-class="animated fadeOut no-pointer-events"
          mode="out-in"
          name="fade"
        >
          <div
            v-if="
              isCurrentlyPlaying &&
              (media.duration ||
                (imageDuration && media.isImage && isInRepeatedSection))
            "
            class="absolute duration-slider"
          >
            <div class="row flex-center">
              <div
                class="col-shrink text-caption text-accent-400 q-mx-sm text-left media-item__time"
              >
                {{
                  formatTime(
                    Math.max(
                      mediaElapsed - (appliedCustomDuration.min || 0),
                      0,
                    ),
                  )
                }}
              </div>
              <div class="col" style="height: 28px">
                <q-slider
                  v-model="mediaElapsed"
                  color="primary"
                  :inner-max="appliedCustomDuration.max"
                  :inner-min="appliedCustomDuration.min"
                  inner-track-color="accent-400"
                  label
                  :label-color="
                    mediaPlaying.action === 'pause' ? undefined : 'accent-400'
                  "
                  :label-value="
                    mediaPlaying.action === 'pause'
                      ? formatTime(mediaElapsed)
                      : t('pause-to-adjust-time')
                  "
                  :max="media.duration || imageDuration"
                  :min="0"
                  :readonly="mediaPlaying.action !== 'pause'"
                  :step="0.1"
                  :thumb-size="
                    mediaPlaying.action === 'pause' ? undefined : '0'
                  "
                  track-color="negative"
                />
              </div>
              <div
                class="col-shrink text-caption text-accent-400 q-mx-sm text-right media-item__time"
              >
                {{
                  '-' +
                  formatTime(
                    Math.max(
                      (appliedCustomDuration.max ||
                        media.duration ||
                        imageDuration) - mediaElapsed,
                      0,
                    ),
                  )
                }}
              </div>
            </div>
          </div>
        </transition>
      </div>
      <div v-if="showSourceTag" class="col-shrink q-mr-sm">
        <q-icon color="accent-400" :name="sourceIconName" size="sm">
          <q-tooltip v-if="sourceTooltipText" :delay="500">
            {{ sourceTooltipText }}
          </q-tooltip>
        </q-icon>
      </div>
      <template v-if="shouldShowPlayButton">
        <div
          v-if="!isCurrentlyPlaying"
          class="col-shrink"
          style="align-content: center"
        >
          <template v-if="!media.markers || media.markers.length <= 1">
            <div class="row items-center q-gutter-xs">
              <!-- Duration dropdown for images in repeated sections -->
              <q-select
                v-if="media.isImage && isInRepeatedSection"
                v-model="imageDuration"
                dense
                :display-value="
                  imageDuration < 60
                    ? imageDuration + 's'
                    : imageDuration / 60 + 'm'
                "
                :options="imageDurationOptions"
                outlined
                style="min-width: 80px"
                @update:model-value="updateImageDuration"
              >
                <q-tooltip :delay="1000">
                  {{ t('image-duration-explain') }}
                </q-tooltip>
              </q-select>

              <!-- No sound here, or it failed to play once: it still plays,
                   and can be converted. -->
              <q-btn
                v-if="canConvertBesidePlay"
                color="primary"
                flat
                icon="mmm-movie"
                round
                @click="convertMedia"
              >
                <q-tooltip :delay="500">
                  {{ t('convert-media-to-play') }}
                </q-tooltip>
              </q-btn>
              <!-- No picture here: playing would only show black, so converting
                   takes the play button's place until it's done. -->
              <q-btn
                v-if="needsConversionToPlay"
                color="primary"
                :disable="isConverting"
                icon="mmm-movie"
                :loading="isConverting"
                rounded
                @click="convertMedia"
              >
                <template #loading>
                  <LiquidSpinner />
                </template>
                <q-tooltip :delay="500">
                  {{
                    isConverting
                      ? conversionCaption
                      : t('convert-media-to-play')
                  }}
                </q-tooltip>
              </q-btn>
              <q-btn
                v-else
                ref="playButton"
                :class="{ 'media-item__play--ready': playIconJustReady }"
                :color="
                  fileIsAvailable || streamIsAvailable ? 'primary' : 'grey'
                "
                :disable="
                  (mediaPlaying.url !== '' &&
                    (isVideo(mediaPlaying.url) || isAudio(mediaPlaying.url))) ||
                  (!fileIsAvailable && !streamIsAvailable)
                "
                :icon="playButtonIcon"
                rounded
                :unelevated="!fileIsAvailable && !streamIsAvailable"
                @click="setMediaPlaying(media)"
              >
                <q-tooltip :delay="1000">
                  {{ playButtonTooltip }}
                </q-tooltip>
              </q-btn>
            </div>
          </template>
          <template v-else>
            <q-btn
              ref="playButton"
              :color="fileIsAvailable || streamIsAvailable ? 'primary' : 'grey'"
              :disable="
                (mediaPlaying.url !== '' &&
                  (isVideo(mediaPlaying.url) || isAudio(mediaPlaying.url))) ||
                (!fileIsAvailable && !streamIsAvailable)
              "
              icon="mmm-play-sign-language"
              :outline="markersPanelOpen"
              push
              rounded
              :unelevated="!fileIsAvailable && !streamIsAvailable"
              @click="markersPanelOpen = !markersPanelOpen"
            >
              <q-tooltip :delay="500">
                {{ t('choose-a-clip') }}
              </q-tooltip>
            </q-btn>
          </template>
        </div>
        <template v-else>
          <div class="col-shrink items-center justify-center flex">
            <q-btn
              v-if="
                isImage(mediaPlaying.url) && obsConnectionState === 'connected'
              "
              :color="currentSceneType === 'media' ? 'negative' : 'primary'"
              icon="mmm-picture-for-zoom-participants"
              rounded
              @click="
                sendObsSceneEvent(
                  currentSceneType === 'media' ? 'camera' : 'media',
                )
              "
            >
              <q-tooltip :delay="1000">
                {{
                  t(
                    currentSceneType === 'media'
                      ? 'hide-image-for-zoom-participants'
                      : 'show-image-for-zoom-participants',
                  )
                }}
              </q-tooltip>
            </q-btn>
            <q-btn
              v-if="mediaPlaying.action === 'pause'"
              ref="pauseResumeButton"
              class="btn-tonal"
              color="primary"
              flat
              icon="mmm-play"
              rounded
              @click="mediaPlaying.action = 'play'"
            >
              <q-tooltip :delay="1000">
                {{ t('resume') }}
              </q-tooltip>
            </q-btn>
            <q-btn
              v-else-if="
                localFile &&
                media.duration &&
                (mediaPlaying.action === 'play' || !mediaPlaying.action)
              "
              ref="pauseResumeButton"
              class="btn-tonal"
              color="negative"
              flat
              icon="mmm-pause"
              rounded
              @click="mediaPlaying.action = 'pause'"
            >
              <q-tooltip :delay="1000">
                {{ t('pause') }}
              </q-tooltip>
            </q-btn>
            <q-btn
              v-if="mediaPlaying.action !== '' || mediaPlaying.action === ''"
              ref="stopButton"
              :class="{ 'q-ml-sm': stopButtonHasPrecedingButton }"
              color="negative"
              :icon="
                !localFile && mediaPlaying.currentPosition === 0
                  ? undefined
                  : 'mmm-stop'
              "
              rounded
              @click="
                media.isVideo || media.isAudio
                  ? (mediaToStop = media.uniqueId)
                  : stopMedia()
              "
            >
              <LiquidSpinner
                v-if="!localFile && mediaPlaying.currentPosition === 0"
                size="xs"
              />
              <q-tooltip :delay="1000">
                {{ t('stop') }}
              </q-tooltip>
            </q-btn>
          </div>
        </template>
      </template>
      <q-menu
        v-model="contextMenu"
        context-menu
        style="overflow-x: hidden"
        :target="menuTarget"
        touch-position
      >
        <q-list role="menu">
          <template v-if="selectedMediaItems && multipleMediaItemsSelected">
            <q-item-label header>
              {{ t('selected-media-items') }} ({{
                selectedMediaItems?.length || 0
              }})
            </q-item-label>
            <q-item
              v-if="slideshowVideoPair"
              v-close-popup
              clickable
              :disable="!!mediaPlaying.url"
              @click="playSlideshowVideo()"
            >
              <q-item-section avatar>
                <q-icon name="mmm-play" />
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ t('play-video-with-audio') }}</q-item-label>
                <q-item-label caption>
                  {{ t('play-video-with-audio-explain') }}
                </q-item-label>
              </q-item-section>
            </q-item>
            <MediaMoveMenuItem :media-ids="selectedMediaItems" />
            <q-item
              v-if="canDeleteSelected"
              v-close-popup
              clickable
              :disable="isCurrentlyPlaying"
              @click="confirmDeleteSelectedMedia()"
            >
              <q-item-section avatar>
                <q-icon color="negative" name="mmm-delete-smart" />
              </q-item-section>
              <q-item-section>
                <q-item-label>
                  {{
                    t('delete-selected-media', selectedMediaItems?.length || 0)
                  }}
                </q-item-label>
                <q-item-label caption>
                  {{ t('delete-selected-media-explain') }}
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              v-close-popup
              clickable
              :disable="isCurrentlyPlaying"
              @click="hideSelectedMedia"
            >
              <q-item-section avatar>
                <q-icon name="mmm-file-hidden" />
              </q-item-section>
              <q-item-section>
                <q-item-label>
                  {{
                    t('hide-selected-media', selectedMediaItems?.length || 0)
                  }}
                </q-item-label>
                <q-item-label caption>
                  {{ t('hide-selected-media-explain') }}
                </q-item-label>
              </q-item-section>
            </q-item>
          </template>
          <template v-else>
            <q-item-label class="media-item__menu-title ellipsis" header>
              {{ displayMediaTitle }}
            </q-item-label>
            <!--
              UX-6 (full-audit-2026-09-04.md / full-audit backlog): Move up/
              Move down are the keyboard/screen-reader equivalent to the
              pointer-only drag handle - placed here (rather than as
              always-visible row buttons, unlike MediaDivider.vue/
              MediaGroup.vue) since this menu is already a keyboard-
              focusable trigger and a media list can be dense enough that
              two more always-visible icons per row would add real clutter.
              They share one "Move" submenu with the other sections to move
              the item to. Covers both top-level items and a group's own
              children (MediaGroup.vue passes the same can-move-up/
              can-move-down/@move contract for its children, reordering
              only within the group - see moveChildItem there), which never
              leave their group, so they get no sections to move to.
            -->
            <MediaMoveMenuItem
              :can-move-down="canMoveDown"
              :can-move-up="canMoveUp"
              :media-ids="child ? [] : [media.uniqueId]"
              reorder
              @move="(delta) => emit('move', delta)"
            />
            <q-item
              v-close-popup
              clickable
              :disable="isCurrentlyPlaying"
              @click="emit('update:hidden', true)"
            >
              <q-item-section avatar>
                <q-icon name="mmm-file-hidden" />
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ t('hide-from-list') }}</q-item-label>
                <q-item-label caption>
                  {{ t('hide-from-list-explain') }}
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              v-close-popup
              clickable
              :disable="isCurrentlyPlaying"
              @click="startTitleEdit()"
            >
              <q-item-section avatar>
                <q-icon name="mmm-edit" />
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ t('rename') }}</q-item-label>
                <q-item-label caption>{{ t('rename-explain') }}</q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              v-if="notesEnabled"
              v-close-popup
              clickable
              @click="openNoteDialog()"
            >
              <q-item-section avatar>
                <q-icon name="mmm-note" />
              </q-item-section>
              <q-item-section>
                <q-item-label>
                  {{ media.note ? t('media-note-edit') : t('media-note-add') }}
                </q-item-label>
                <q-item-label caption>
                  {{ t('media-note-explain') }}
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              v-if="canConvert"
              v-close-popup
              clickable
              @click="convertMedia"
            >
              <q-item-section avatar>
                <q-icon name="mmm-movie" />
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ t('convert-media-to-play') }}</q-item-label>
                <q-item-label caption>
                  {{ t('convert-media-to-play-explain') }}
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              v-if="isConverting"
              v-close-popup
              clickable
              @click="cancelConversion"
            >
              <q-item-section avatar>
                <q-icon name="mmm-clear" />
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ t('cancel-media-conversion') }}</q-item-label>
              </q-item-section>
            </q-item>
            <q-item v-close-popup clickable @click="openEditTagDialog">
              <q-item-section avatar>
                <q-icon name="mmm-tag" />
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ t('change-tag') }}</q-item-label>
                <q-item-label caption>
                  {{ t('change-tag-explain') }}
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-item v-if="media.duration" clickable @click="repeat = !repeat">
              <q-item-section avatar>
                <q-icon :name="repeat ? 'mmm-repeat-off' : 'mmm-repeat'" />
              </q-item-section>
              <q-item-section>
                <q-item-label>
                  {{
                    repeat
                      ? t('stop-repeat-media-item')
                      : t('repeat-media-item')
                  }}
                </q-item-label>
                <q-item-label caption>
                  {{
                    repeat
                      ? t('stop-repeat-media-item-explain')
                      : t('repeat-media-item-explain')
                  }}
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              v-if="
                currentSettings?.enablePlaybackSpeedControl &&
                isCurrentlyPlaying &&
                (media.isVideo || media.isAudio) &&
                mediaPlaying.action
              "
              clickable
            >
              <q-item-section avatar>
                <q-icon name="mmm-playback-speed" />
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ t('playback-speed') }}</q-item-label>
              </q-item-section>
              <q-item-section side>
                <div class="row items-center no-wrap">
                  <q-btn
                    color="grey-7"
                    dense
                    :disable="playbackRate <= 0.5"
                    flat
                    icon="mmm-minus"
                    round
                    size="sm"
                    @click.stop="changePlaybackRate(-0.5)"
                  >
                    <q-tooltip :delay="500">
                      {{ t('decrease-playback-speed') }}
                    </q-tooltip>
                  </q-btn>
                  <!-- //NOSONAR: a mouse shortcut - the item's own playback-speed button resets the rate too, and the -/+ buttons here are keyboard-reachable --><span
                    class="text-caption text-weight-bold"
                    style="min-width: 36px; text-align: center"
                    @click.stop="changePlaybackRate(0, true)"
                  >
                    x{{ playbackRate.toFixed(1) }}
                  </span>
                  <q-btn
                    color="grey-7"
                    dense
                    :disable="playbackRate >= 15"
                    flat
                    icon="mmm-plus"
                    round
                    size="sm"
                    @click.stop="changePlaybackRate(0.5)"
                  >
                    <q-tooltip :delay="500">
                      {{ t('increase-playback-speed') }}
                    </q-tooltip>
                  </q-btn>
                </div>
              </q-item-section>
            </q-item>
            <q-item
              v-if="
                media.source === 'additional' &&
                !fileIsAvailable &&
                !streamIsAvailable
              "
              v-close-popup
              clickable
              @click="locateMissingFile"
            >
              <q-item-section avatar>
                <q-icon color="primary" name="mmm-folder-open" />
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ t('locate-missing-media') }}</q-item-label>
                <q-item-label caption>
                  {{ t('locate-missing-media-explain') }}
                </q-item-label>
              </q-item-section>
            </q-item>
            <q-item
              v-if="media.source === 'additional'"
              v-close-popup
              clickable
              :disable="isCurrentlyPlaying"
              @click="mediaToDelete = media.uniqueId"
            >
              <q-item-section avatar>
                <q-icon color="negative" name="mmm-delete" />
              </q-item-section>
              <q-item-section>
                <q-item-label>{{ t('delete-media') }}</q-item-label>
                <q-item-label caption>
                  {{ t('delete-media-explain') }}
                </q-item-label>
              </q-item-section>
            </q-item>
          </template>
        </q-list>
      </q-menu>
    </div>
    <div class="row full-width items-center justify-center">
      <q-slide-transition>
        <div
          v-show="markersPanelOpen"
          ref="markersPanel"
          class="q-mt-md full-width"
        >
          <q-list bordered class="q-mb-lg">
            <q-item class="clip" clickable @click="onPlayEntireFileClick()">
              <q-item-section>{{ t('entireFile') }}</q-item-section>
            </q-item>
          </q-list>
          <q-list bordered class="q-mb-lg" separator>
            <q-item
              v-for="marker in media.markers"
              :key="marker.VideoMarkerId"
              :active="
                (startSelectedMarker &&
                  startSelectedMarker.VideoMarkerId === marker.VideoMarkerId) ||
                (endSelectedMarker &&
                  endSelectedMarker.VideoMarkerId === marker.VideoMarkerId)
              "
              :class="{
                'bg-accent-200': playedMarkerIds.has(marker.VideoMarkerId),
                'bg-accent-100':
                  startSelectedMarker &&
                  startSelectedMarker.VideoMarkerId === marker.VideoMarkerId,
                'bg-accent-100-transparent':
                  isBetweenSelectedAndHovered(marker),
                clip: true,
              }"
              clickable
              @click="onMarkerClick(marker)"
              @mouseenter="hoveredMarker = marker"
              @mouseleave="hoveredMarker = null"
            >
              <q-item-section>
                <q-item-label>{{ marker.Label }}</q-item-label>
                <q-item-label caption>
                  {{ getMarkerDuration(marker) }}
                </q-item-label>
              </q-item-section>
              <q-item-section side>
                <q-btn
                  v-if="
                    hoveredMarker === marker &&
                    (!startSelectedMarker ||
                      (startSelectedMarker &&
                        !endSelectedMarker &&
                        startSelectedMarker.VideoMarkerId ===
                          marker.VideoMarkerId))
                  "
                  class="btn-tonal"
                  color="primary"
                  flat
                  push
                  rounded
                  size="sm"
                  @click.stop="playMarkerOnly(marker)"
                >
                  <q-icon name="mmm-play" />
                  <q-icon name="mmm-numeric-1" />
                  <q-tooltip>{{ t('play-only-this-clip') }}</q-tooltip>
                </q-btn>
              </q-item-section>
              <q-item-section
                v-if="playedMarkerIds.has(marker.VideoMarkerId)"
                side
              >
                <q-icon name="mmm-check" size="xs">
                  <q-tooltip>{{ t('clip-played') }}</q-tooltip>
                </q-icon>
              </q-item-section>
              <q-item-section
                v-if="
                  hoveredMarker !== startSelectedMarker &&
                  hoveredMarker !== endSelectedMarker &&
                  isBetweenSelectedAndHovered(marker)
                "
                side
              >
                <q-icon name="mmm-play" size="xs">
                  <q-tooltip>{{
                    t('all-clips-with-this-icon-will-play')
                  }}</q-tooltip>
                </q-icon>
              </q-item-section>
            </q-item>
          </q-list>
          <q-separator />
        </div>
      </q-slide-transition>
    </div>
  </q-item>

  <BaseDialog
    v-model="mediaEditTagDialog"
    :dialog-id="'media-edit-tag-dialog-' + props.media.uniqueId"
  >
    <q-card class="modal-confirm round-card tag-edit-card">
      <q-card-section
        class="row items-center no-wrap text-bigger text-semibold text-primary q-pb-none"
      >
        <div class="icon-chip q-mr-sm">
          <q-icon name="mmm-tag" size="xs" />
        </div>
        {{ t('change-tag') }}
      </q-card-section>
      <q-card-section class="items-center">
        <q-btn-toggle
          v-model="mediaTag.type"
          class="full-width q-mb-md tag-type-toggle"
          :options="tagTypes"
          spread
          toggle-color="primary"
          unelevated
        />
        <div class="row items-center no-wrap q-gutter-sm">
          <div class="col text-smaller text-dark-grey">
            {{
              mediaTag.type
                ? tagTypes.find((option) => option.value === mediaTag.type)
                    ?.label
                : ''
            }}
          </div>
          <div class="text-smaller text-dark-grey text-center tag-preview-slot">
            {{ t('preview') }}
          </div>
        </div>
        <div class="row items-start no-wrap q-gutter-sm">
          <q-input
            ref="tagValueInput"
            v-model="mediaTag.value"
            class="col bg-accent-100 tag-value-input"
            dense
            :disable="!mediaTag.type"
            outlined
          />
          <div class="tag-preview-slot">
            <div
              v-if="mediaTag.type && mediaTag.value"
              class="media-tag"
              :class="{ 'media-tag--song': mediaTag.type === 'song' }"
            >
              <div
                class="media-tag__icon text-white"
                :class="mediaTag.type === 'song' ? 'bg-accent-400' : undefined"
                :style="
                  mediaTag.type === 'paragraph' ? paragraphCapStyle : undefined
                "
              >
                <q-icon
                  :name="
                    mediaTag.type === 'song'
                      ? 'mmm-music-note'
                      : 'mmm-paragraph'
                  "
                />
              </div>
              <div
                class="media-tag__value"
                :class="mediaTag.type === 'song' ? 'bg-accent-200' : undefined"
                :style="
                  mediaTag.type === 'paragraph' ? paragraphValueStyle : {}
                "
              >
                {{ mediaTag.value }}
              </div>
            </div>
            <div v-else class="media-tag-ghost" />
          </div>
        </div>
      </q-card-section>
      <q-card-actions align="right">
        <q-btn flat :label="t('cancel')" @click="cancelEditTag" />
        <q-btn color="primary" flat :label="t('save')" @click="saveEditTag" />
      </q-card-actions>
    </q-card>
  </BaseDialog>
  <DialogMediaItemNote
    v-if="notesEnabled"
    v-model="noteDialogOpen"
    :dialog-id="'media-note-' + props.media.uniqueId"
    :media-title="displayMediaTitle"
    :note="media.note"
    @save="saveNote"
  />
  <ConfirmDialog
    v-model="mediaStopPending"
    :confirm-label="t('stop')"
    :dialog-id="'media-stop-pending-' + props.media.uniqueId"
    icon="mmm-stop"
    :message="t('sureStopVideo')"
    persistent
    :title="t('stop-media')"
    @cancel="mediaToStop = ''"
    @confirm="stopMedia()"
  />
  <ConfirmDialog
    v-model="mediaDeletePending"
    :confirm-label="t('delete')"
    :dialog-id="'media-delete-pending-' + props.media.uniqueId"
    icon="mmm-delete"
    :message="
      t('are-you-sure-delete', {
        mediaToDelete:
          props.media.title ||
          (props.media.fileUrl ? getBasename(props.media.fileUrl) : ''),
      })
    "
    persistent
    :title="t('delete-media')"
    @cancel="mediaToDelete = ''"
    @confirm="deleteMedia()"
  />
  <ConfirmDialog
    v-model="replayMarkerConfirmPending"
    :confirm-label="t('confirm')"
    :dialog-id="'media-replay-marker-pending-' + props.media.uniqueId"
    icon="mmm-play"
    icon-color="primary"
    :message="t('play-only-this-clip-question')"
    persistent
    :title="t('confirm')"
    @cancel="pendingReplayMarker = null"
    @confirm="confirmReplayMarker"
  />
  <ConfirmDialog
    v-model="entireFileConfirmPending"
    :confirm-label="t('play-entire-file')"
    :dialog-id="'media-play-entire-file-pending-' + props.media.uniqueId"
    icon="mmm-play"
    icon-color="primary"
    :message="t('entireFile-question')"
    persistent
    :title="t('confirm')"
    @cancel="entireFileConfirmPending = false"
    @confirm="confirmPlayEntireFile"
  />
  <ConfirmDialog
    v-model="deleteSelectedMediaConfirmPending"
    :confirm-label="t('delete')"
    :dialog-id="'media-delete-selected-pending-' + props.media.uniqueId"
    icon="mmm-delete"
    :message="
      t('delete-selected-media-confirmation', {
        count: deletableSelectedMediaItems?.length || 0,
      })
    "
    persistent
    :title="t('confirm')"
    @cancel="deleteSelectedMediaConfirmPending = false"
    @confirm="doDeleteSelectedMedia"
  />
</template>

<script setup lang="ts">
import type {
  DownloadProgressItem,
  MediaItem,
  SeekRequest,
  Tag,
  VideoMarker,
} from 'src/types';

import {
  onClickOutside,
  useBroadcastChannel,
  useElementHover,
  useEventListener,
  useMagicKeys,
  useTimeoutFn,
  useTimeoutPoll,
  watchImmediate,
  whenever,
} from '@vueuse/core';
import BaseDialog from 'components/dialog/BaseDialog.vue';
import ConfirmDialog from 'components/dialog/ConfirmDialog.vue';
import DialogMediaItemNote from 'components/dialog/DialogMediaItemNote.vue';
import MediaItemDownloadOverlay from 'components/media/MediaItemDownloadOverlay.vue';
import MediaMoveMenuItem from 'components/media/MediaMoveMenuItem.vue';
import LiquidSpinner from 'components/ui/LiquidSpinner.vue';
import { storeToRefs } from 'pinia';
import { type QBtn, type QImg, type QInput, QItem, useQuasar } from 'quasar';
import { useMediaSectionRepeat } from 'src/composables/useMediaSectionRepeat';
import { TINY_SCREEN_WIDTH } from 'src/constants/general';
import { FOOTNOTE_TARGET_PARAGRAPH } from 'src/constants/jw';
import { errorCatcher } from 'src/helpers/error-catcher';
import { getRendererPlatform, getThumbnailUrl } from 'src/helpers/fs';
import {
  copyToDatedAdditionalMedia,
  createMediaItemFromPath,
  downloadFileIfNeeded,
} from 'src/helpers/jw-media';
import {
  cancelMediaConversion,
  canConvertMediaItem,
  checkMediaPlayback,
  requestMediaConversion,
} from 'src/helpers/media-conversion';
import { setMediaItemNote } from 'src/helpers/media-item-notes';
import {
  getSectionAccentColor,
  mixWithWhite,
  withAlpha,
} from 'src/helpers/media-sections';
import { trackMediaListChange } from 'src/helpers/media-undo';
import { toggleMediaWindowVisibility } from 'src/helpers/mediaPlayback';
import { triggerMediaWindowAutoHide } from 'src/helpers/mediaWindowAutoHide';
import { createTemporaryNotification } from 'src/helpers/notifications';
import {
  getThumbnailZoomPan,
  lockToDominantAxis,
  PAN_DIRECTIONS,
  panArrowOffset,
  type PanDirection,
  saveThumbnailZoomPan,
} from 'src/helpers/thumbnail-zoom-pan';
import {
  automateZoomMediaSharing,
  stopZoomSharingAfterMedia,
  triggerZoomScreenShare,
} from 'src/helpers/zoom';
import {
  isExpectedNetworkPathAccessError,
  isInaccessiblePathError,
} from 'src/shared/filesystem-errors';
import { log, uuid } from 'src/shared/vanilla';
import { getFileSizeIfExists, isFileUrl } from 'src/utils/fs';
import {
  describeCodec,
  getFileNameMaskFromPubMediaId,
  isAudio,
  isImage,
  isVideo,
} from 'src/utils/media';
import { sendObsSceneEvent } from 'src/utils/obs';
import { formatTime, timeToSeconds } from 'src/utils/time';
import { useCurrentStateStore } from 'stores/current-state';
import { useDemoModeStore } from 'stores/demo-mode';
import { useJwStore } from 'stores/jw';
import {
  isActiveConversion,
  useMediaConversionStore,
} from 'stores/media-conversion';
import { useObsStateStore } from 'stores/obs-state';
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useTemplateRef,
  watch,
} from 'vue';
import { useI18n } from 'vue-i18n';
import VueZoomable from 'vue-zoomable';

const { control, shift } = useMagicKeys();

const currentState = useCurrentStateStore();
const {
  currentCongregation,
  currentLangObject,
  currentSettings,
  mediaPlaying,
  mediaWindowVisible,
  selectedDateObject,
} = storeToRefs(currentState);

const currentlySpotlit = computed(
  () =>
    props.selectedMediaItems?.length === 1 &&
    props.selectedMediaItems[0] === props.media.uniqueId,
);

const multipleMediaItemsSelected = computed(() => {
  return (props.selectedMediaItems?.length ?? 0) >= 2;
});

const selectedMediaForDay = computed(() => {
  if (!props.selectedMediaItems || !selectedDateObject.value) return [];

  const mediaItemsForDay = Object.values(
    selectedDateObject.value.mediaSections,
  ).flatMap((sectionMedia) =>
    (sectionMedia.items ?? []).flatMap((item) => [
      item,
      ...(item.children ?? []),
    ]),
  );

  return props.selectedMediaItems
    .map((selectedId) =>
      mediaItemsForDay.find((item) => item.uniqueId === selectedId),
    )
    .filter((item): item is MediaItem => !!item);
});

const canProvideSlideshowAudio = (media: MediaItem) => {
  const url = media.fileUrl ?? media.streamUrl ?? '';
  return !!media.isAudio || !!media.isVideo || isAudio(url) || isVideo(url);
};

const canProvideSlideshowVideo = (media: MediaItem) => {
  const url = media.fileUrl ?? media.streamUrl ?? '';
  return !!media.isVideo || isVideo(url);
};

const slideshowVideoPair = computed(() => {
  if (selectedMediaForDay.value.length !== 2) return null;

  const [firstMedia, secondMedia] = selectedMediaForDay.value;
  if (!firstMedia || !secondMedia) return null;

  const bothCanProvideAudio =
    canProvideSlideshowAudio(firstMedia) &&
    canProvideSlideshowAudio(secondMedia);
  const selectedVideoItems = selectedMediaForDay.value.filter((item) =>
    canProvideSlideshowVideo(item),
  );

  if (!bothCanProvideAudio || !selectedVideoItems.length) return null;

  if (canProvideSlideshowVideo(props.media)) {
    const audioMedia = selectedMediaForDay.value.find(
      (item) => item.uniqueId !== props.media.uniqueId,
    );
    if (!audioMedia) return null;
    return { audioMedia, videoMedia: props.media };
  }

  if (selectedVideoItems.length !== 1) return null;

  const [videoMedia] = selectedVideoItems;
  const audioMedia = selectedMediaForDay.value.find(
    (item) => item.uniqueId !== videoMedia?.uniqueId,
  );
  if (!audioMedia || !videoMedia) return null;

  return { audioMedia, videoMedia };
});

const deletableSelectedMediaItems = computed(() => {
  if (!props.selectedMediaItems || !selectedDateObject.value) return [];
  const mediaItemsForDay = Object.values(
    selectedDateObject.value.mediaSections,
  ).flatMap((sectionMedia) =>
    sectionMedia.items?.filter((item) => item.source === 'additional'),
  );

  return props.selectedMediaItems
    ?.map((selectedId) =>
      mediaItemsForDay.find((item) => item?.uniqueId === selectedId),
    )
    ?.filter((item) => item?.source === 'additional')
    .map((item) => item?.uniqueId)
    .filter((id): id is string => !!id);
});

const canDeleteSelected = computed(() => {
  return deletableSelectedMediaItems.value.length >= 1;
});

const jwStore = useJwStore();
const { deleteMediaItems, hideMediaItems, removeFromAdditionMediaMap } =
  jwStore;

const obsState = useObsStateStore();
const { currentSceneType, obsConnectionState } = storeToRefs(obsState);

const mediaDurationPopup = ref(false);
const mediaToStop = ref('');
const mediaStopPending = computed({
  get: () => !!mediaToStop.value,
  set: (value) => {
    if (!value) mediaToStop.value = '';
  },
});
const mediaToDelete = ref('');
const mediaDeletePending = computed({
  get: () => !!mediaToDelete.value,
  set: (value) => {
    if (!value) mediaToDelete.value = '';
  },
});

// Section repeat functionality
const {
  getSectionRepeatSettings,
  isSectionRepeating,
  updateSectionRepeatInterval,
} = useMediaSectionRepeat();

// Image duration control for repeated sections
const imageDuration = ref(10); // Default 10 seconds

// Initialize image duration from section settings
const initializeImageDuration = () => {
  if (props.media.originalSection) {
    const sectionSettings = getSectionRepeatSettings(
      props.media.originalSection,
    );
    if (sectionSettings?.repeatInterval) {
      imageDuration.value = sectionSettings.repeatInterval;
    }
  }
};
const imageDurationOptions = [
  { label: '10s', value: 10 },
  { label: '30s', value: 30 },
  { label: '1m', value: 60 },
  { label: '5m', value: 300 },
  { label: '10m', value: 600 },
];

// Check if this media item is in a repeated section
const isInRepeatedSection = computed(() => {
  if (!props.media.originalSection) return false;
  return isSectionRepeating(props.media.originalSection);
});

// Image progress for repeated sections
const imageProgressPercentage = ref(0);
const imageStartTime = ref<null | number>(null);

const props = defineProps<{
  canMoveDown?: boolean;
  canMoveUp?: boolean;
  child?: boolean;
  isDragging?: boolean;
  media: MediaItem;
  mediaFilterTerms?: string[];
  selected?: boolean;
  selectedMediaItems?: string[];
}>();

const demoMode = useDemoModeStore();
// Live demo-mode flag: true when launched with M3_DEMO_MODE or when a dev
// enables demo mode at runtime via the Demo menu. The UI tweaks below
// (spinner hiding, play icons, synthetic-file availability) react to it.
const isDemoMode = computed(() => demoMode.enabled);

const repeat = defineModel<boolean | undefined>('repeat', { required: true });

const emit = defineEmits<{
  (e: 'update:hidden', value: boolean): void;
  (e: 'update:tag', value: Tag): void;
  (e: 'update:customDuration' | 'update:title', value: string): void;
  (e: 'update:relink', value: Partial<MediaItem>): void;
  (e: 'click', value: Event): void;
  (e: 'move', delta: number): void;
}>();

const mediaItem = useTemplateRef<QItem>('mediaItem');
const hoveringMediaItem = useElementHover(() => mediaItem.value?.$el, {
  delayEnter: 300,
  delayLeave: 0,
});

const moreButton = useTemplateRef<QBtn>('moreButton');
const contextMenu = ref(false);
const menuTarget = ref<boolean | string | undefined>(true);

// A right-click on an item outside the selection hands the contextmenu event
// up the usual click path, where MediaCalendarPage's handleMediaItemClick
// makes this item the whole selection. Without it, the multi-selection menu
// opened for an item that wasn't part of the selection.
const selectOnContextMenu = (event: MouseEvent) => {
  if (props.selected) return;
  emit('click', event);
};

const isEditingTitle = ref(false);
const titleInput = ref<HTMLInputElement>();
const mediaTitle = ref(props.media.title);
const discoveredThumbnailUrl = ref('');
const failedThumbnailUrl = ref('');

const { basename, dirname, fileUrlToPath, fs, openFileDialog } =
  globalThis.electronApi;

const { pathExists } = fs;
const PATH_ACCESS_WARNING_THROTTLE_MS = 30_000;

let lastPathAccessWarningAt = 0;

const displayMediaTitle = computed(() => {
  // When editing, use the local mediaTitle to avoid reactivity delays
  if (isEditingTitle.value) {
    return mediaTitle.value || '';
  }
  return (
    props.media.title ||
    (props.media.fileUrl && basename(props.media.fileUrl)) || // NOSONAR: '' means not set
    (props.media.extractCaption ?? '')
  );
});

const hasMediaFilterTerms = computed(
  () => (props.mediaFilterTerms?.length ?? 0) > 0,
);

const displayMediaFilename = computed(() => {
  const filename = (props.media as MediaItem & { filename?: string }).filename;
  if (filename) return filename;
  if (!props.media.fileUrl) return '';
  return basename(props.media.fileUrl);
});

const getDisplayableThumbnailUrl = (thumbnailUrl?: string) => {
  if (!thumbnailUrl) return '';
  if (thumbnailUrl.startsWith('?')) return '';
  if (thumbnailUrl === failedThumbnailUrl.value) return '';
  return thumbnailUrl;
};

const mediaIsAudio = computed(() => {
  return !!props.media.isAudio || isAudio(props.media.fileUrl ?? '');
});

const mediaThumbnailUrl = computed(() => {
  const discoveredUrl = getDisplayableThumbnailUrl(
    discoveredThumbnailUrl.value,
  );
  if (discoveredUrl) return discoveredUrl;
  if (props.media.isImage) return props.media.fileUrl ?? '';

  const explicitUrl = getDisplayableThumbnailUrl(props.media.thumbnailUrl);
  if (explicitUrl) return explicitUrl;

  // No thumbnail known yet: point q-img at the underlying file itself so its
  // native spinner shows immediately. The file isn't a valid <img> source,
  // so it errors out quickly, and @error routes into imageLoadingError ->
  // findThumbnailUrl(), which does the real lookup (embedded picture/video
  // metadata, then a frame-grab) once the file exists on disk.
  return mediaIsAudio.value
    ? ''
    : getDisplayableThumbnailUrl(props.media.fileUrl);
});

const showAudioThumbnailFallback = computed(() => {
  return mediaIsAudio.value && !mediaThumbnailUrl.value;
});

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeRegExp(value: string): string {
  return value.replaceAll(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
}

function textMatchesMediaFilter(value: string): boolean {
  const terms = props.mediaFilterTerms ?? [];
  if (!terms.length) return false;

  const searchableText = value.toLocaleLowerCase();
  return terms.every((term) => searchableText.includes(term));
}

// The operator's note on the item, shown under its title while notes are
// on (turning them off only hides them).
const notesEnabled = computed(
  () => !!currentSettings.value?.enableMediaItemNotes,
);
const shownNote = computed(() =>
  notesEnabled.value ? (props.media.note ?? '') : '',
);
const noteDialogOpen = ref(false);

const openNoteDialog = () => {
  noteDialogOpen.value = true;
};

const saveNote = (note: string) => {
  setMediaItemNote(selectedDateObject.value, props.media.uniqueId, note);
};

const titleMatchesMediaFilter = computed(() =>
  textMatchesMediaFilter(displayMediaTitle.value),
);

const filenameMatchesMediaFilter = computed(() =>
  textMatchesMediaFilter(displayMediaFilename.value),
);

const noteMatchesMediaFilter = computed(() =>
  textMatchesMediaFilter(shownNote.value),
);

const matchesMediaFilter = computed(
  () =>
    hasMediaFilterTerms.value &&
    (titleMatchesMediaFilter.value ||
      filenameMatchesMediaFilter.value ||
      noteMatchesMediaFilter.value),
);

// The file name isn't shown, so a match there highlights the whole item.
const filenameOnlyMatchesMediaFilter = computed(
  () =>
    filenameMatchesMediaFilter.value &&
    !titleMatchesMediaFilter.value &&
    !noteMatchesMediaFilter.value,
);

function highlightMediaFilterTerms(text: string): string {
  const terms = props.mediaFilterTerms ?? [];
  const uniqueTerms = [...new Set(terms)]
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
  if (!uniqueTerms.length) return escapeHtml(text);

  const termPattern = uniqueTerms.map((term) => escapeRegExp(term)).join('|');
  const matcher = new RegExp(`(${termPattern})`, 'gi');
  return escapeHtml(text).replace(
    matcher,
    '<span class="media-filter__highlight">$1</span>',
  );
}

const highlightedDisplayMediaTitle = computed(() =>
  highlightMediaFilterTerms(displayMediaTitle.value),
);

const highlightedNote = computed(() =>
  highlightMediaFilterTerms(shownNote.value),
);

const mediaEditTagDialog = ref(false);
const { t } = useI18n();

const mediaTag = ref<Tag>({
  ...(props.media.tag || {
    type: '',
    value: '',
  }),
});

const tagValueInput = ref<QInput>();

// Re-derive from the item's current saved tag on every open, rather than
// only once at component setup, so a stale edit left over from a previous
// (possibly cancelled) session - or a tag that changed underneath this item
// after mount - doesn't linger in the dialog.
const openEditTagDialog = () => {
  mediaTag.value = {
    ...(props.media.tag || {
      type: '',
      value: '',
    }),
  };
  mediaEditTagDialog.value = true;
};

// Explicit Save/Cancel (rather than applying edits live) so Cancel can
// discard the in-progress draft: `mediaTag` only ever gets re-derived from
// the item's actual saved tag when the dialog is opened
// (openEditTagDialog above), so simply closing without emitting on Cancel
// is enough to "revert" - next open starts fresh from the real saved value.
const saveEditTag = () => {
  emit('update:tag', {
    type: mediaTag.value.type,
    // Kept even when type is empty (tag switched to "None" and saved) -
    // every read site (tagVariant, tagValueText, showContentTag, etc.)
    // already gates on `type` first, so a value sitting unused alongside an
    // empty type is inert. Keeping it means picking a type again later
    // (here or on a future open) restores the last value typed instead of
    // starting blank.
    value: mediaTag.value.value,
  });
  mediaEditTagDialog.value = false;
};

const cancelEditTag = () => {
  mediaEditTagDialog.value = false;
};

const tagTypes = [
  {
    icon: 'mmm-clear',
    label: t('none'),
    value: '',
  },
  {
    icon: 'mmm-music-note',
    label: t('song'),
    value: 'song',
  },
  {
    icon: 'mmm-paragraph',
    label: t('paragraph'),
    value: 'paragraph',
  },
];

const $q = useQuasar();
const isTiny = computed(() => $q.screen.width < TINY_SCREEN_WIDTH);
const thumbnailWidth = computed(() => (isTiny.value ? '100px' : '150px'));
const thumbnailHeight = computed(() => (isTiny.value ? '56px' : '84px'));
// Always left-aligned/vertically-centered, same as on wide screens - no
// longer stacks full-width+centered below the `xs` breakpoint, so the tag
// stays consistent at every width instead of jumping to a different layout.
const mediaTagClasses = {
  'col-shrink': true,
  'q-pl-md': true,
  'q-pr-none': true,
};

type TagVariant = 'neutral' | 'paragraph' | 'song' | 'warn';

const tagVariant = computed((): TagVariant => {
  if (props.media.tag?.type === 'song') {
    return currentSongIsDuplicated.value ? 'warn' : 'song';
  }
  if (props.media.tag?.type === 'paragraph') return 'paragraph';
  return 'neutral';
});

// A paragraph tag takes its section's color instead (see below). A song that
// appears more than once gets the warning's solid fill, with white text.
const TAG_ICON_CLASSES: Partial<Record<TagVariant, string>> = {
  neutral: 'bg-accent-300',
  song: 'bg-accent-400',
  warn: 'bg-notice-warning',
};

const TAG_VALUE_CLASSES: Partial<Record<TagVariant, string>> = {
  song: 'bg-accent-200',
  warn: 'bg-notice-warning text-white',
};

// Paragraph tags borrow the color of the meeting section the item belongs
// to (the same one behind that section's colored left-edge bar), rather
// than a fixed color, so they read as part of that section at a glance.
const paragraphSectionColor = computed(() =>
  getSectionAccentColor(
    props.media.originalSection,
    selectedDateObject.value?.mediaSections,
  ),
);

const paragraphCapStyle = computed(() => ({
  backgroundColor: paragraphSectionColor.value,
}));

const paragraphValueStyle = computed(() => {
  const color = paragraphSectionColor.value;
  return $q.dark.isActive
    ? {
        backgroundColor: withAlpha(color, 0.3),
        color: mixWithWhite(color, 0.55),
      }
    : { backgroundColor: withAlpha(color, 0.16), color };
});

// Shared by both tags: mirrors the file-fetch/availability gate that used
// to guard the single combined tag before it was split in two.
const sourceTagFetchOk = computed(() => {
  return (
    props.media.source !== 'dynamic' &&
    !currentSettings.value?.disableMediaFetching &&
    fileIsAvailable.value
  );
});

// The provenance badge (watched / fetched-as-additional). Independent of
// the content tag below so both can appear side by side, e.g. an
// additional-media song.
const showSourceTag = computed(() => {
  if (props.media.source !== 'watched' && props.media.source !== 'additional') {
    return false;
  }
  if (!sourceTagFetchOk.value) return false;
  if (isDemoMode.value && !props.media.tag?.type) return false;
  return true;
});

const sourceIconName = computed(() =>
  props.media.source === 'watched' ? 'mmm-watched-media' : 'mmm-add-media',
);

const sourceTooltipText = computed(() => {
  if (props.media.source === 'watched') return t('watched-media-item-explain');
  if (props.media.source === 'additional') return t('extra-media-item-explain');
  return null;
});

// The content tag (song/paragraph number, or a plain fetched-media marker
// when there's no tag at all). Skip the plain-marker fallback when the
// source tag is already showing, so a watched/additional item with no real
// tag doesn't get a second, redundant badge next to the thumbnail.
const showContentTag = computed(() => {
  if (props.media.tag?.type) return true;
  if (isDemoMode.value || showSourceTag.value) return false;
  return sourceTagFetchOk.value;
});

const tagIconName = computed(() => {
  if (props.media.tag?.type === 'paragraph') {
    return props.media.tag.value !== FOOTNOTE_TARGET_PARAGRAPH
      ? 'mmm-paragraph'
      : 'mmm-footnote';
  }
  return 'mmm-music-note';
});

const contentTagTooltipText = computed(() => {
  if (currentSongIsDuplicated.value) return t('this-song-is-duplicated');

  if (props.media.tag?.type === 'song') return t('song-media-item-explain');

  if (props.media.tag?.type === 'paragraph') {
    if (props.media.tag.value === FOOTNOTE_TARGET_PARAGRAPH) {
      return t('footnote-media-item-explain');
    }

    const value = props.media.tag.value?.toString() ?? '';
    return t(
      /^\d+$/.test(value)
        ? 'paragraph-media-item-explain'
        : 'paragraphs-media-item-explain',
      { value },
    );
  }

  return null;
});

// Footnote tags drop the "Footnote" text section and keep only the `*`
// marker: the translated label varies a lot in length across locales and
// says little beyond what the icon already conveys, so the icon section
// stretches to the full tag height instead (its flex centering keeps the
// marker vertically centered).
const isFootnoteTag = computed(
  () =>
    props.media.tag?.type === 'paragraph' &&
    props.media.tag.value === FOOTNOTE_TARGET_PARAGRAPH,
);

const tagValueText = computed(() => {
  if (!props.media.tag?.type) return null;
  if (isFootnoteTag.value) return t('footnote');
  return props.media.tag.value?.toString() ?? null;
});

// Only the footnote tag hides its value at full size (unlike
// media-tag--icon-only, which shrinks the whole chip); everything else
// keeps its text section.
const showTagValue = computed(
  () => !isFootnoteTag.value && !!tagValueText.value,
);

// Song/paragraph numbers are usually 1-2 digits, but paragraph ranges
// ("88-93") or translated footnote labels can run longer than the fixed-width
// tag comfortably fits at full size, so shrink the text instead of clipping it.
const tagValueFontSize = computed(() => {
  const length = tagValueText.value?.length ?? 0;
  if (length <= 3) return '13px';
  return '10.5px';
});

const startTitleEdit = () => {
  isEditingTitle.value = true;
  // Initialize mediaTitle with current title when starting to edit
  mediaTitle.value = props.media.title || '';
  void nextTick(() => {
    if (titleInput.value) {
      titleInput.value.focus();
    }
  });
};

// End editing - emit the updated title
const finishTitleEdit = () => {
  isEditingTitle.value = false;
  // Use nextTick to ensure the input disappears first, then emit
  void nextTick(() => {
    emit('update:title', mediaTitle.value);
  });
};

// A trim end of 0 means "to the end": that's how the media window plays it
// (it never stops at 0), and imported playlists with an unknown length save
// one when only the start is trimmed.
const getTrimEnd = (max?: number) => max || props.media.duration; // NOSONAR: 0 means to the end

const updateMediaCustomDuration = (customDuration?: {
  max: number;
  min: number;
}) => {
  emit('update:customDuration', JSON.stringify(customDuration || ''));
  draftCustomDuration.value = {
    max: getTrimEnd(customDuration?.max),
    min: customDuration?.min ?? 0,
  };
};

// The actually-applied trim range (badge text, live playback slider) -
// sourced from the persisted prop, not the popup's in-progress draft below,
// so editing (typing or dragging) doesn't visibly "live apply" anywhere
// outside the popup before Save is clicked.
const appliedCustomDuration = computed(() => ({
  max: getTrimEnd(props.media.customDuration?.max),
  min: props.media.customDuration?.min ?? 0,
}));

const customDurationIsSet = computed(() => {
  return (
    props.media.duration &&
    props.media.customDuration &&
    (appliedCustomDuration.value.min > 0 ||
      (appliedCustomDuration.value.max ?? 0) < props.media.duration)
  );
});

// The duration popup's own working copy while it's open - only persisted
// (via updateMediaCustomDuration, which emits update:customDuration) when
// Save is clicked. Cancel just discards whatever's in here.
const draftCustomDuration = ref({
  max: props.media.duration
    ? getTrimEnd(props.media.customDuration?.max)
    : undefined,
  min: props.media.duration
    ? (props.media.customDuration?.min ?? 0)
    : undefined,
});

const customDurationMinUserInput = ref(
  formatTime(draftCustomDuration.value.min),
);

const customDurationMaxUserInput = ref(
  formatTime(draftCustomDuration.value.max),
);

const getBasename = (fileUrl: string) => {
  if (!fileUrl) return '';
  return basename(fileUrl);
};

const notifyPathAccessWarning = () => {
  const now = Date.now();
  if (now - lastPathAccessWarningAt < PATH_ACCESS_WARNING_THROTTLE_MS) return;

  lastPathAccessWarningAt = now;
  createTemporaryNotification({
    caption: t('path-probe-network-warning-caption'),
    group: 'pathProbeNetworkWarning',
    message: t('path-probe-network-warning-message'),
    timeout: 15_000,
    type: 'negative',
  });
};

// The file is checked every second at first, then every minute (see
// localFilePollInterval): an error that keeps coming back is reported once.
let fileCheckErrorReported = false;

const reportFileCheckError = (error: unknown, filePath: string) => {
  if (fileCheckErrorReported) return;
  fileCheckErrorReported = true;
  errorCatcher(error, {
    contexts: {
      fn: {
        args: { filePath },
        name: 'MediaItem.fileIsLocal',
      },
    },
  });
};

const fileIsLocal = async () => {
  const filePath = fileUrlToPath(props.media.fileUrl);
  try {
    const localSize = await getFileSizeIfExists(filePath);
    if (localSize === null) return false;
    // A remote file of known size is only local once all of it is there.
    return (
      props.media.filesize === undefined || localSize === props.media.filesize
    );
  } catch (error) {
    if (
      isExpectedNetworkPathAccessError(error, filePath, getRendererPlatform())
    ) {
      notifyPathAccessWarning();
    } else if (!isInaccessiblePathError(error)) {
      // Out of reach (no permission, say) is missing, as it was when this
      // checked whether the file existed first.
      reportFileCheckError(error, filePath);
    }
    return false;
  }
};

const localFile = ref(false);
let localFileCheckId = 0;

const getPlaybackUrl = (media: MediaItem) => {
  if (media.uniqueId === props.media.uniqueId && localFile.value) {
    return media.fileUrl ?? '';
  }

  return media.streamUrl ?? media.fileUrl ?? '';
};

// Poll quickly at first (a download or manual fix is often seconds away),
// then back off to a slow heartbeat rather than hammering pathExists/stat
// once a second forever for a file that isn't coming back on its own. Reset
// to the fast phase whenever a cache clear might have changed something (see
// the lastCacheClearAt watch below).
const LOCAL_FILE_POLL_FAST_INTERVAL_MS = 1000;
const LOCAL_FILE_POLL_SLOW_INTERVAL_MS = 60_000;
const LOCAL_FILE_POLL_FAST_ATTEMPTS = 30;

let localFilePollAttempts = 0;
const localFilePollInterval = computed(() =>
  localFilePollAttempts < LOCAL_FILE_POLL_FAST_ATTEMPTS
    ? LOCAL_FILE_POLL_FAST_INTERVAL_MS
    : LOCAL_FILE_POLL_SLOW_INTERVAL_MS,
);

// Additional-media items picked from the website (songs, videos) keep the remote
// streamUrl they were originally fetched from, unlike a plain locally
// imported file. When one of those goes missing, redownload it straight back
// to its original path instead of only ever offering the manual
// "locate missing file" picker. Throttled independently of the (much
// cheaper) pathExists poll above so a persistently missing file doesn't
// retry the actual network request every second.
const REDOWNLOAD_MIN_INTERVAL_MS = 15_000;
let redownloadInFlight = false;
let lastRedownloadAttemptAt = 0;

// Call whenever a file that was missing is confirmed restored at `fileUrl`
// (auto-redownload above, or a manual locateMissingFile relink below), to
// make the thumbnail catch up. For images, the file itself doubles as its
// own thumbnail (see mediaThumbnailUrl) - if the restored copy landed at the
// exact same path as before (e.g. relinking to a same-named backup, or
// redownloading in place), that src string never actually changes, so
// neither Vue nor the browser would retry loading it on their own; force a
// fresh request with a cache-busting query string. Non-image items instead
// fall back through to the explicit thumbnailUrl / fileUrl error cycle,
// which naturally re-triggers findThumbnailUrl() once the (possibly new)
// fileUrl/thumbnailUrl prop lands and the file exists.
const refreshThumbnailAfterFileRestored = (
  fileUrl?: string,
  isImage?: boolean,
) => {
  discoveredThumbnailUrl.value =
    isImage && fileUrl ? `${fileUrl}?restored=${Date.now()}` : '';
  failedThumbnailUrl.value = '';
};

// The thumbnail image (when the website provided a distinct one, e.g. a song's
// still image) lives next to the main file and can go missing along with
// it. Only worth attempting once the main file redownload above already
// succeeded - it's a small nice-to-have alongside restoring playback, not
// worth its own independent poll/trigger.
const redownloadMissingThumbnailIfNeeded = async () => {
  if (!props.media.thumbnailStreamUrl || !isFileUrl(props.media.thumbnailUrl)) {
    return;
  }
  const thumbnailPath = fileUrlToPath(props.media.thumbnailUrl);
  if (!thumbnailPath || (await pathExists(thumbnailPath))) return;

  await downloadFileIfNeeded({
    dir: dirname(thumbnailPath),
    filename: basename(thumbnailPath),
    url: props.media.thumbnailStreamUrl,
  });
};

const attemptAdditionalMediaRedownload = async () => {
  if (redownloadInFlight) return;
  if (props.media.source !== 'additional' || !props.media.streamUrl) return;
  if (Date.now() - lastRedownloadAttemptAt < REDOWNLOAD_MIN_INTERVAL_MS) return;

  const filePath = fileUrlToPath(props.media.fileUrl);
  if (!filePath) return;

  lastRedownloadAttemptAt = Date.now();
  redownloadInFlight = true;
  try {
    const result = await downloadFileIfNeeded({
      dir: dirname(filePath),
      filename: basename(filePath),
      url: props.media.streamUrl,
    });
    if (result.error || !result.path) return;

    await redownloadMissingThumbnailIfNeeded();

    // updateLocalFile() below picks up the false -> true transition and
    // handles the thumbnail refresh itself.
    localFilePollAttempts = 0;
    await updateLocalFile();
  } catch (error) {
    errorCatcher(error, {
      contexts: {
        fn: {
          mediaId: props.media.uniqueId,
          name: 'attemptAdditionalMediaRedownload',
        },
      },
    });
  } finally {
    redownloadInFlight = false;
  }
};

const updateLocalFile = async () => {
  localFilePollAttempts++;
  const checkId = ++localFileCheckId;
  const isLocal = await fileIsLocal();
  if (checkId === localFileCheckId) {
    const wasLocal = localFile.value;
    localFile.value = isLocal;
    // Whether it plays depends on this computer: checked once a session.
    if (
      isLocal &&
      props.media.fileUrl &&
      (props.media.isVideo || props.media.isAudio)
    ) {
      void checkMediaPlayback(props.media.fileUrl, { notify: true });
    }
    // Catch-all for a file reappearing regardless of how: our own
    // auto-redownload, a manual locateMissingFile relink, or a completely
    // separate flow like dropping a same-named replacement onto the media
    // list (MediaCalendarPage.vue mutates the store item directly there,
    // with no way to reach this component's local thumbnail state). Keying
    // off the false -> true transition here means every recovery path gets
    // this for free instead of needing its own explicit refresh call.
    if (isLocal && !wasLocal) {
      refreshThumbnailAfterFileRestored(
        props.media.fileUrl,
        props.media.isImage,
      );
    }
  }
  if (!isLocal) {
    void attemptAdditionalMediaRedownload();
  }
};

const { pause, resume } = useTimeoutPoll(
  updateLocalFile,
  localFilePollInterval,
);

const locateMissingFile = async () => {
  try {
    const result = await openFileDialog(
      true,
      undefined,
      getFileNameMaskFromPubMediaId(props.media.pubMediaId),
    );
    const filePath = result?.filePaths[0];
    if (!filePath) return;

    const destPath = await copyToDatedAdditionalMedia(
      filePath,
      props.media.originalSection,
      false,
    );
    if (!destPath) return;

    const relinked = await createMediaItemFromPath(
      destPath,
      props.media.uniqueId,
    );
    if (!relinked) return;

    emit('update:relink', {
      duration: relinked.duration,
      fileUrl: relinked.fileUrl,
      isAudio: relinked.isAudio,
      isImage: relinked.isImage,
      isVideo: relinked.isVideo,
      thumbnailUrl: relinked.thumbnailUrl,
      title: relinked.title,
    });

    // The parent's @update:relink handler (MediaList.vue) mutates the same
    // reactive media object in place, so props.media.fileUrl already
    // reflects the relink by the time emit() returns. Re-run the poll now
    // so the false -> true transition (and thumbnail refresh) fires
    // immediately instead of waiting for the next scheduled tick.
    localFilePollAttempts = 0;
    await updateLocalFile();
  } catch (error) {
    errorCatcher(error, {
      contexts: { fn: { name: 'MediaItem.locateMissingFile' } },
    });
  }
};

const markersPanelOpen = ref(false);
const startSelectedMarker = ref<null | VideoMarker>(null);
const endSelectedMarker = ref<null | VideoMarker>(null);
const skipCustomDurationUpdateOnce = ref(false);
const hoveredMarker = ref<null | VideoMarker>(null);
const playedMarkerIds = ref<Set<number>>(new Set());
const markersPanel = ref<HTMLElement | null>(null);

const setMediaPlaying = async (
  media: MediaItem,
  signLanguage = false,
  marker?: VideoMarker,
) => {
  const shouldStartZoomManagerSharing =
    !mediaPlaying.value.url &&
    currentSettings.value?.zoomMeetingManagerEnable &&
    currentSettings.value?.zoomMeetingManagerAutomateMediaSharing;

  if (!mediaPlaying.value.url) {
    // Start one-shot workflows when media starts playing and no media was playing before
    triggerMediaWindowAutoHide(true);
    if (!shouldStartZoomManagerSharing) {
      triggerZoomScreenShare(true);
    }
  }
  // Media already shown (a picture, say) is replaced as is, not stopped
  // first: the media window then crossfades from one to the other, instead
  // of fading out to the yeartext and back in.
  if (signLanguage) {
    if (marker) {
      updateMediaCustomDuration(getMarkerTimes(marker));
    } else if (!skipCustomDurationUpdateOnce.value) {
      updateMediaCustomDuration();
    }
  }
  skipCustomDurationUpdateOnce.value = false;
  await updateLocalFile();

  mediaPlaying.value = {
    action:
      isImage(props.media.fileUrl) ||
      !currentSettings.value?.beginPlaybackPaused
        ? 'play'
        : 'pause',
    currentPosition: 0,
    currentPositionUpdatedAt: 0,
    duration: 0,
    pan: calculatedPan.value,
    playbackConfirmedToken: 0,
    playbackRate: playbackRate.value,
    playToken: 0,
    seekTo: 0,
    shouldLoop: false,
    slideshowAudioUrl: '',
    subtitlesUrl: media.subtitlesUrl ?? '',
    uniqueId: media.uniqueId,
    url: getPlaybackUrl(media),
    zoom: mediaZoom.value,
  };

  toggleMediaWindowVisibility(true);

  void nextTick(() => {
    globalThis.dispatchEvent(new CustomEvent('scrollToSelectedMedia'));
  });

  if (shouldStartZoomManagerSharing) {
    const sharingStarted = await automateZoomMediaSharing(true);
    if (!sharingStarted) {
      log('Zoom media sharing did not start', 'zoom', 'warn', {
        mediaTitle: media.title,
        uniqueId: media.uniqueId,
      });
    }
  }
};

const playSlideshowVideo = async () => {
  const pair = slideshowVideoPair.value;
  if (!pair) return;

  if (!mediaPlaying.value.url) {
    triggerMediaWindowAutoHide(true);
    triggerZoomScreenShare(true);
  }

  await updateLocalFile();

  mediaPlaying.value = {
    action: 'play',
    currentPosition: 0,
    currentPositionUpdatedAt: 0,
    duration: 0,
    pan: { x: 0, y: 0 },
    playbackConfirmedToken: 0,
    playbackRate: 1,
    playToken: 0,
    seekTo: 0,
    shouldLoop: true,
    slideshowAudioUrl: getPlaybackUrl(pair.audioMedia),
    subtitlesUrl: pair.videoMedia.subtitlesUrl ?? '',
    uniqueId: pair.videoMedia.uniqueId,
    url: getPlaybackUrl(pair.videoMedia),
    zoom: 1,
  };

  toggleMediaWindowVisibility(true);

  void nextTick(() => {
    globalThis.dispatchEvent(new CustomEvent('scrollToSelectedMedia'));
  });
};

const getMarkerTimes = (m: VideoMarker) => {
  const max =
    (m.StartTimeTicks + m.DurationTicks - (m.EndTransitionDurationTicks || 0)) /
    10_000 /
    1000;
  const min = m.StartTimeTicks / 10_000 / 1000;
  return { max, min };
};

const setRangeAndPlay = (min: number, max: number) => {
  updateMediaCustomDuration({ max, min });
  skipCustomDurationUpdateOnce.value = true;
  void setMediaPlaying(props.media, true);
  // mark all markers in this range as played
  if (props.media.markers?.length) {
    props.media.markers.forEach((m) => {
      const { max: mMax, min: mMin } = getMarkerTimes(m);
      if (mMin >= min && mMax <= max) {
        playedMarkerIds.value.add(m.VideoMarkerId);
      }
    });
  }
  startSelectedMarker.value = null;
  endSelectedMarker.value = null;
};

const pendingReplayMarker = ref<null | VideoMarker>(null);
const replayMarkerConfirmPending = computed({
  get: () => !!pendingReplayMarker.value,
  set: (value) => {
    if (!value) pendingReplayMarker.value = null;
  },
});

const playMarkerOnly = (marker: VideoMarker) => {
  const playMarker = () => {
    const { max, min } = getMarkerTimes(marker);
    setRangeAndPlay(min, max);
    playedMarkerIds.value.add(marker.VideoMarkerId);
  };
  if (!playedMarkerIds.value.has(marker.VideoMarkerId)) {
    playMarker();
    return;
  }
  pendingReplayMarker.value = marker;
};

const confirmReplayMarker = () => {
  const marker = pendingReplayMarker.value;
  pendingReplayMarker.value = null;
  if (!marker) return;
  const { max, min } = getMarkerTimes(marker);
  setRangeAndPlay(min, max);
  playedMarkerIds.value.add(marker.VideoMarkerId);
};

const entireFileConfirmPending = ref(false);

const onPlayEntireFileClick = () => {
  entireFileConfirmPending.value = true;
};

const confirmPlayEntireFile = () => {
  entireFileConfirmPending.value = false;
  void setMediaPlaying(props.media, true);
};

const getMarkerDuration = (marker: VideoMarker) => {
  try {
    const { max, min } = getMarkerTimes(marker);
    return formatTime(max - min);
  } catch (error) {
    errorCatcher(error);
    return '';
  }
};

const { post: postRepeat } = useBroadcastChannel<string, boolean>({
  name: 'repeat',
});

// Listen for requests to get current media window variables
const { data: getCurrentMediaWindowVariables } = useBroadcastChannel<
  string,
  string
>({
  name: 'get-current-media-window-variables',
});

const imageLoadingError = () => {
  failedThumbnailUrl.value = mediaThumbnailUrl.value;
  void findThumbnailUrl();
};

const onMarkerClick = (marker: VideoMarker) => {
  if (!startSelectedMarker.value) {
    startSelectedMarker.value = marker;
    endSelectedMarker.value = null;
    return;
  }
  if (!endSelectedMarker.value) {
    if (startSelectedMarker.value.VideoMarkerId === marker.VideoMarkerId) {
      playMarkerOnly(marker);
      return;
    }
    const aStart = startSelectedMarker.value.StartTimeTicks;
    const bStart = marker.StartTimeTicks;
    const first = aStart <= bStart ? startSelectedMarker.value : marker;
    const last = aStart <= bStart ? marker : startSelectedMarker.value;
    const firstTimes = getMarkerTimes(first);
    const lastTimes = getMarkerTimes(last);
    endSelectedMarker.value = last;
    setRangeAndPlay(firstTimes.min, lastTimes.max);
    return;
  }
  startSelectedMarker.value = marker;
  endSelectedMarker.value = null;
};

const isBetweenSelectedAndHovered = (marker: VideoMarker) => {
  if (!startSelectedMarker.value || !hoveredMarker.value) return false;
  const a = startSelectedMarker.value.StartTimeTicks;
  const b = hoveredMarker.value.StartTimeTicks;
  const m = marker.StartTimeTicks;
  return (m >= Math.min(a, b) && m <= Math.max(a, b)) as boolean;
};

// Cancel selection on click outside the markers panel
onClickOutside(markersPanel, () => {
  if (
    markersPanelOpen.value &&
    startSelectedMarker.value &&
    !endSelectedMarker.value
  ) {
    startSelectedMarker.value = null;
    endSelectedMarker.value = null;
  }
});

// Cancel selection on Escape
useEventListener(
  globalThis,
  'keydown',
  (e: KeyboardEvent) => {
    if (
      e.key === 'Escape' &&
      markersPanelOpen.value &&
      startSelectedMarker.value
    ) {
      startSelectedMarker.value = null;
      endSelectedMarker.value = null;
    }
  },
  { passive: true },
);

// runThumbnailCheck schedules its own retries via setTimeout rather than
// awaiting them, so the chain outlives the initial findThumbnailUrl() call.
// Without this guard, every @error firing (e.g. one per second from the
// local-file poll above re-swapping the <q-img> src) would spawn another
// independent 30-retry chain on top of whichever ones are already running.
let thumbnailLookupInProgress = false;

async function findThumbnailUrl() {
  if (thumbnailLookupInProgress) return;
  thumbnailLookupInProgress = true;

  let fileRetryCount = 0;
  let thumbnailRetryCount = 0;

  const checkThumbnail = async () => {
    const filePath = fileUrlToPath(props.media.fileUrl);
    const fileExists = await pathExists(filePath);

    if (!fileExists) {
      if (fileRetryCount < 30) {
        fileRetryCount++;
        scheduleThumbnailCheck(); // Retry after 2 seconds
        return;
      }
      thumbnailLookupInProgress = false;
      return;
    }

    const thumbnailUrl = getDisplayableThumbnailUrl(
      await getThumbnailUrl(props.media.fileUrl),
    );
    if (!discoveredThumbnailUrl.value) {
      discoveredThumbnailUrl.value = thumbnailUrl;
    }
    const retryLimit = mediaIsAudio.value ? 0 : 5;
    if (!discoveredThumbnailUrl.value && thumbnailRetryCount < retryLimit) {
      thumbnailRetryCount++;
      scheduleThumbnailCheck(); // Retry after 2 seconds
      return;
    }
    thumbnailLookupInProgress = false;
  };

  // A failed check (e.g. a malformed file URL) must end the lookup instead of
  // leaving thumbnailLookupInProgress stuck, which would block every later
  // lookup for this item.
  const runThumbnailCheck = async () => {
    try {
      await checkThumbnail();
    } catch (error) {
      thumbnailLookupInProgress = false;
      errorCatcher(error, { contexts: { fn: { name: 'findThumbnailUrl' } } });
    }
  };

  const scheduleThumbnailCheck = () => {
    setTimeout(() => {
      void runThumbnailCheck();
    }, 2000);
  };

  // Run immediately
  await runThumbnailCheck();
}

const showMediaDurationPopup = () => {
  try {
    draftCustomDuration.value = {
      max: getTrimEnd(props.media.customDuration?.max),
      min: props.media.customDuration?.min ?? 0,
    };
    customDurationMinUserInput.value = formatTime(
      draftCustomDuration.value.min,
    );
    customDurationMaxUserInput.value = formatTime(
      draftCustomDuration.value.max,
    );
    mediaDurationPopup.value = true;
  } catch (error) {
    errorCatcher(error);
  }
};

const resetMediaDuration = () => {
  try {
    mediaDurationPopup.value = false;
    updateMediaCustomDuration();
    customDurationMinUserInput.value = formatTime(
      draftCustomDuration.value.min,
    );
    customDurationMaxUserInput.value = formatTime(
      draftCustomDuration.value.max,
    );
  } catch (error) {
    errorCatcher(error);
  }
};

const saveMediaDuration = () => {
  try {
    // Neither dragging the range slider nor typing into the min/max fields
    // persists on its own anymore (draftCustomDuration is popup-local) -
    // Save is the only thing that actually applies whatever the draft
    // currently holds, regardless of how it got there.
    if (
      draftCustomDuration.value.min !== undefined &&
      draftCustomDuration.value.max !== undefined
    ) {
      updateMediaCustomDuration({
        max: draftCustomDuration.value.max,
        min: draftCustomDuration.value.min,
      });
    }
    mediaDurationPopup.value = false;
  } catch (error) {
    errorCatcher(error);
  }
};

const cancelMediaDuration = () => {
  mediaDurationPopup.value = false;
};

const { post } = useBroadcastChannel<SeekRequest, SeekRequest>({
  name: 'seek-to',
});

const playbackRate = ref(1);

const { post: postPlaybackRate } = useBroadcastChannel<number, number>({
  name: 'playback-rate',
});

const updatePlaybackRate = (newPlaybackRate: number) => {
  playbackRate.value = newPlaybackRate;
  mediaPlaying.value.playbackRate = newPlaybackRate;
  postPlaybackRate(newPlaybackRate);
};

const changePlaybackRate = (delta: number, reset = false) => {
  if (reset) {
    updatePlaybackRate(1);
    return;
  }
  const newRate = Math.round((playbackRate.value + delta) * 10) / 10;
  updatePlaybackRate(Math.min(15, Math.max(0.5, newRate)));
};

const seekTo = (newSeekTo: null | number) => {
  if (newSeekTo !== null) {
    post({ position: newSeekTo, requestedAt: Date.now() });
    if (!mediaWindowVisible.value) {
      toggleMediaWindowVisibility(true);
    }
  }
};

const zoomReset = (forced = false) => {
  if (mediaZoom.value < 1.05 || forced) {
    // Reset zoom and pan to initial state
    mediaZoom.value = 1;
    mediaPan.value = { x: 0, y: 0 };
  }
};

function stopMedia(forOtherMediaItem = false) {
  mediaPlaying.value = {
    action: '',
    currentPosition: 0,
    currentPositionUpdatedAt: 0,
    duration: 0,
    pan: { x: 0, y: 0 },
    playbackConfirmedToken: 0,
    playbackRate: 1,
    playToken: 0,
    seekTo: 0,
    shouldLoop: false,
    slideshowAudioUrl: '',
    subtitlesUrl: '',
    uniqueId: '',
    url: '',
    zoom: 1,
  };
  mediaToStop.value = '';
  void updateLocalFile();
  updatePlaybackRate(1);

  if (!forOtherMediaItem) {
    // Stop one-shot workflows when media is stopped (unless it's a media switch instead of a stop)
    triggerMediaWindowAutoHide(false);
    stopZoomSharingAfterMedia();
    void nextTick(() => {
      globalThis.dispatchEvent(new CustomEvent<undefined>('shortcutMediaNext'));
    });
  }
}

const isCurrentlyPlaying = computed(() => {
  return (
    (mediaPlaying.value.url === props.media.fileUrl ||
      mediaPlaying.value.url === props.media.streamUrl) &&
    mediaPlaying.value.uniqueId === props.media.uniqueId
  );
});

const mediaPlaybackUrls = computed(() => {
  return [props.media.fileUrl, props.media.streamUrl].filter(
    (url): url is string => !!url,
  );
});

const isSlideshowMasterVideo = computed(() => {
  return (
    !!mediaPlaying.value.slideshowAudioUrl &&
    mediaPlaying.value.uniqueId === props.media.uniqueId
  );
});

const isSlideshowLinkedAudio = computed(() => {
  return (
    !!mediaPlaying.value.slideshowAudioUrl &&
    mediaPlaying.value.uniqueId !== props.media.uniqueId &&
    mediaPlaybackUrls.value.includes(mediaPlaying.value.slideshowAudioUrl)
  );
});

const isSlideshowLooping = computed(() => {
  return isSlideshowMasterVideo.value || isSlideshowLinkedAudio.value;
});

const repeatTooltip = computed(() => {
  return isSlideshowLooping.value ? t('slideshow-audio-loop') : t('repeat');
});

const playButtonIcon = computed(() => {
  if (isSlideshowLinkedAudio.value) return 'mmm-link';
  if (isDemoMode.value) return 'mmm-play';
  return localFile.value ? 'mmm-play' : 'mmm-stream-play';
});

// This item's own download, while there is one (or was, this session).
const currentDownload = computed(() => {
  const { fileUrl } = props.media;
  if (!fileUrl || !isFileUrl(fileUrl)) return undefined;
  return currentState.downloadsByFilename.get(basename(fileUrlToPath(fileUrl)));
});

// A file this computer can't play (see helpers/media-conversion), and its
// conversion into one it can.
const conversionStore = useMediaConversionStore();
const playbackProblem = computed(() =>
  props.media.fileUrl && isFileUrl(props.media.fileUrl)
    ? conversionStore.problemFor(fileUrlToPath(props.media.fileUrl))
    : null,
);
const conversionJob = computed(() =>
  conversionStore.jobForItem(props.media.uniqueId),
);
const isConverting = computed(() => isActiveConversion(conversionJob.value));
const canConvert = computed(
  () =>
    !!playbackProblem.value &&
    !isConverting.value &&
    canConvertMediaItem(props.media),
);
// Its picture can't show here: it gets a Convert button instead of Play.
// Not when that was only seen while playing it: that may not happen again.
const needsConversionToPlay = computed(
  () =>
    playbackProblem.value?.missing === 'picture' &&
    !playbackProblem.value.fromPlayback &&
    canConvertMediaItem(props.media),
);
// It still plays (without sound, or after failing to play once): Convert
// sits beside Play.
const canConvertBesidePlay = computed(
  () => canConvert.value && !needsConversionToPlay.value,
);
const convertMedia = () => {
  requestMediaConversion([props.media]);
};
const cancelConversion = () => {
  if (conversionJob.value) void cancelMediaConversion(conversionJob.value.id);
};
// Shown over the thumbnail like a download: sloshing until there's a
// percentage, then filling up, then a moment of green once it plays here.
const thumbnailProgress = computed<DownloadProgressItem | undefined>(() => {
  const job = conversionJob.value;
  if (!job || !(isConverting.value || job.status === 'done')) {
    return currentDownload.value;
  }
  const percent = job.status === 'converting' ? job.percent : null;
  return {
    complete: job.status === 'done',
    filename: job.title,
    loaded: percent ?? 0,
    total: percent === null ? 0 : 100,
  };
});
const conversionCaption = computed(() => {
  const percent = conversionJob.value?.percent;
  if (conversionJob.value?.status === 'queued') {
    return t('media-conversion-queued');
  }
  return percent === null || percent === undefined
    ? t('media-converting')
    : t('media-converting-percent', { percent: Math.floor(percent) });
});

// The play button pops a little when its file has just finished arriving.
const playIconJustReady = ref(false);
const { start: settlePlayIcon } = useTimeoutFn(
  () => {
    playIconJustReady.value = false;
  },
  600,
  { immediate: false },
);

const playButtonTooltip = computed(() => {
  if (isSlideshowLinkedAudio.value) return t('linked-slideshow-audio');
  if (!fileIsAvailable.value && streamIsAvailable.value) {
    return t('play-while-downloading');
  }
  if (!fileIsAvailable.value && !streamIsAvailable.value) {
    return t('media-item-missing-explain');
  }
  return t('play');
});

const stopButtonHasPrecedingButton = computed(() => {
  return (
    (isImage(mediaPlaying.value.url) &&
      obsConnectionState.value === 'connected') ||
    mediaPlaying.value.action === 'pause' ||
    !!(
      localFile.value &&
      props.media.duration &&
      (mediaPlaying.value.action === 'play' || !mediaPlaying.value.action)
    )
  );
});

// Restored when this row is rebuilt, e.g. after a move to another section -
// see thumbnail-zoom-pan.ts.
const savedZoomPan = getThumbnailZoomPan(props.media.uniqueId);
const mediaPan = ref<{ x: number; y: number }>(
  savedZoomPan?.pan ?? { x: 0, y: 0 },
);
const mediaZoom = ref(savedZoomPan?.zoom ?? 1);

const zoomTimeout = ref<NodeJS.Timeout | null>(null);
const zoomAnimationFrame = ref<null | number>(null);

const isThumbnailZoomed = computed(() => mediaZoom.value > 1.01);

// Keeps the zoomed image covering the whole thumbnail: at zoom z it can move
// at most half its overflow, size * (z - 1) / 2, either way - so not at all
// at zoom 1. Every zoom change goes through here too, since zooming out
// shrinks that range and would otherwise leave the image pushed past its
// edge, showing the empty frame behind it.
const setPan = (x: number, y: number) => {
  const zoom = mediaZoom.value;
  const imageWidth = mediaImage.value?.$el?.clientWidth ?? 0;
  const imageHeight = mediaImage.value?.$el?.clientHeight ?? 0;

  if (zoom <= 1 || imageWidth <= 0 || imageHeight <= 0) {
    mediaPan.value = { x: 0, y: 0 };
    return;
  }

  const maxPanX = (imageWidth * (zoom - 1)) / 2;
  const maxPanY = (imageHeight * (zoom - 1)) / 2;
  mediaPan.value = {
    x: Math.max(-maxPanX, Math.min(maxPanX, x || 0)),
    y: Math.max(-maxPanY, Math.min(maxPanY, y || 0)),
  };
};

// Drag-to-pan for a zoomed-in thumbnail. The whole thumbnail is also the
// row's reorder drag handle, so a press on a zoomed one is claimed here:
// stopPropagation keeps it from formkit's node-level pointerdown, which is
// what arms a reorder drag, and preventDefault suppresses the compatibility
// mouse events, so the row's mouseup-driven selection can't fire at the end
// of a pan either. A press that never moves far enough to pan is handed
// back to the row as its usual click. At zoom 1 there's nothing to pan, so
// the press goes through untouched and the thumbnail drags the row as before.
const PAN_DRAG_THRESHOLD_PX = 3;
const isPanningThumbnail = ref(false);
let thumbnailPanDrag: null | {
  panAtStart: { x: number; y: number };
  pointerId: number;
  startX: number;
  startY: number;
} = null;
// The click the browser still fires once a pan's press is released, kept
// from reaching anything clickable under it (the duration badge). Cleared on
// the next press in case that click never came (released elsewhere).
let swallowNextThumbnailClick = false;

const startThumbnailPan = (event: PointerEvent) => {
  swallowNextThumbnailClick = false;
  if (!isThumbnailZoomed.value || !event.isPrimary || event.button !== 0) {
    return;
  }
  event.stopPropagation();
  event.preventDefault();
  (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  thumbnailPanDrag = {
    panAtStart: { ...mediaPan.value },
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
  };
};

const moveThumbnailPan = (event: PointerEvent) => {
  const drag = thumbnailPanDrag;
  if (drag?.pointerId !== event.pointerId) return;
  const deltaX = event.clientX - drag.startX;
  const deltaY = event.clientY - drag.startY;
  if (
    !isPanningThumbnail.value &&
    Math.hypot(deltaX, deltaY) < PAN_DRAG_THRESHOLD_PX
  ) {
    return;
  }
  isPanningThumbnail.value = true;
  // With Shift held (the enableImagePanAxisLock setting), along one axis
  // only. Read on every move, so pressing or letting go of Shift mid-drag
  // takes effect at once. Shift + click (range selection), Shift + wheel and
  // Shift + double-click (zoom) don't move the pointer, so they're unchanged.
  const move =
    event.shiftKey && currentSettings.value?.enableImagePanAxisLock
      ? lockToDominantAxis(deltaX, deltaY)
      : { x: deltaX, y: deltaY };
  setPan(drag.panAtStart.x + move.x, drag.panAtStart.y + move.y);
};

const cancelThumbnailPan = (event: PointerEvent) => {
  if (thumbnailPanDrag?.pointerId !== event.pointerId) return;
  thumbnailPanDrag = null;
  isPanningThumbnail.value = false;
};

const endThumbnailPan = (event: PointerEvent) => {
  if (thumbnailPanDrag?.pointerId !== event.pointerId) return;
  const panned = isPanningThumbnail.value;
  cancelThumbnailPan(event);
  if (panned) {
    swallowNextThumbnailClick = true;
  } else {
    emit('click', event);
  }
};

const swallowClickAfterThumbnailPan = (event: MouseEvent) => {
  if (!swallowNextThumbnailClick) return;
  swallowNextThumbnailClick = false;
  event.stopPropagation();
};

// Hold-to-pan arrows on a zoomed-in thumbnail, while it's pointed at (the
// showImagePanButtons setting): for moving it in a straight line, which is
// easy to miss by dragging. A press moves it 5px, then holding it down keeps
// it going, 1.5px a frame, from half a second on.
const PAN_ARROW_FIRST_STEP_PX = 5;
const PAN_ARROW_STEP_PX = 1.5;
const PAN_ARROW_HOLD_DELAY_MS = 500;

const showPanArrows = computed(
  () =>
    !!currentSettings.value?.showImagePanButtons &&
    isThumbnailZoomed.value &&
    hoveringMediaItem.value,
);

let panArrowTimeout: null | ReturnType<typeof setTimeout> = null;
let panArrowFrame: null | number = null;

const panByArrow = (direction: PanDirection, step: number) => {
  const offset = panArrowOffset(direction, step);
  setPan(mediaPan.value.x + offset.x, mediaPan.value.y + offset.y);
};

const stopArrowPan = () => {
  if (panArrowTimeout !== null) {
    clearTimeout(panArrowTimeout);
    panArrowTimeout = null;
  }
  if (panArrowFrame !== null) {
    cancelAnimationFrame(panArrowFrame);
    panArrowFrame = null;
  }
};

// Pointer events rather than mouse ones, so an arrow can be held on a touch
// screen too. preventDefault suppresses the compatibility mouse events, so
// the row's mouseup-driven selection doesn't fire on release.
const startArrowPan = (event: PointerEvent, direction: PanDirection) => {
  if (event.button !== 0) return;
  event.preventDefault();
  stopArrowPan();
  panByArrow(direction, PAN_ARROW_FIRST_STEP_PX);
  panArrowTimeout = setTimeout(() => {
    panArrowTimeout = null;
    const step = () => {
      panByArrow(direction, PAN_ARROW_STEP_PX);
      panArrowFrame = requestAnimationFrame(step);
    };
    step();
  }, PAN_ARROW_HOLD_DELAY_MS);
};

onBeforeUnmount(stopArrowPan);

const MAX_WHEEL_ZOOM = 5;
const MAX_WHEEL_ZOOM_STEP = 0.1;

// Zooms toward the pointer: the point of the image under it stays put.
const zoomThumbnailAt = (
  targetZoom: number,
  clientX: number,
  clientY: number,
  viewport: HTMLElement,
) => {
  const oldZoom = mediaZoom.value;
  const newZoom = Math.max(1, Math.min(MAX_WHEEL_ZOOM, targetZoom));
  if (newZoom === oldZoom) return;

  const rect = viewport.getBoundingClientRect();
  const imageCenterX = rect.left + rect.width / 2 + mediaPan.value.x;
  const imageCenterY = rect.top + rect.height / 2 + mediaPan.value.y;
  const growth = (newZoom - oldZoom) / oldZoom;
  mediaZoom.value = newZoom;
  setPan(
    mediaPan.value.x + growth * (imageCenterX - clientX),
    mediaPan.value.y + growth * (imageCenterY - clientY),
  );
};

// Ctrl/Shift + mouse wheel, and touchpad pinch, which Chromium delivers as
// wheel events with ctrlKey set but no Ctrl key actually down. vue-zoomable's
// own wheel zoom can't take pinches: it only zooms while useMagicKeys sees a
// real Ctrl/Shift key held, and it steps a fixed amount per event, far too
// fast for a pinch's stream of tiny ones. This zooms in proportion to the
// delta instead - a pinch's deltaY is -100 * ln(scale), so the image follows
// the fingers - capped at about 10% per event so a mouse wheel notch stays
// the same small step. A plain wheel or two-finger scroll still scrolls the
// list.
const zoomThumbnailWithWheel = (event: WheelEvent) => {
  if (!event.ctrlKey && !event.shiftKey) return;
  event.preventDefault();
  // Shift + wheel arrives as a horizontal scroll on some setups.
  const delta = event.deltaY === 0 ? event.deltaX : event.deltaY;
  const step = Math.max(
    -MAX_WHEEL_ZOOM_STEP,
    Math.min(MAX_WHEEL_ZOOM_STEP, -delta / 100),
  );
  zoomThumbnailAt(
    mediaZoom.value * Math.exp(step),
    event.clientX,
    event.clientY,
    event.currentTarget as HTMLElement,
  );
};

const zoom = (type: 'in' | 'out', factor = 1.1) => {
  if (type === 'in' && mediaZoom.value < 9.99) {
    mediaZoom.value = Math.min(mediaZoom.value * factor, 10);
  }
  if (type === 'out' && mediaZoom.value > 1.01) {
    mediaZoom.value = Math.max(mediaZoom.value / factor, 1);
  }
  setPan(mediaPan.value.x, mediaPan.value.y);
};

const startZoom = (type: 'in' | 'out') => {
  stopZoom();
  zoom(type, 1.2); // Initial big step

  zoomTimeout.value = setTimeout(() => {
    let currentFactor = 1.02;
    const minFactor = 1.002;
    const decay = 1; //0.95;

    const animate = () => {
      zoom(type, currentFactor);
      if (currentFactor > minFactor) {
        currentFactor = 1 + (currentFactor - 1) * decay;
      }
      zoomAnimationFrame.value = requestAnimationFrame(animate);
    };
    animate();
  }, 500);
};

const stopZoom = () => {
  if (zoomTimeout.value) {
    clearTimeout(zoomTimeout.value);
    zoomTimeout.value = null;
  }
  if (zoomAnimationFrame.value) {
    cancelAnimationFrame(zoomAnimationFrame.value);
    zoomAnimationFrame.value = null;
  }
};

const calculatedPan = computed(() => {
  return {
    x:
      ((mediaPan.value.x ?? 0) / (mediaImage.value?.$el?.clientWidth ?? 0)) *
      (1 / (mediaZoom.value ?? 1)),
    y:
      ((mediaPan.value.y ?? 0) / (mediaImage.value?.$el?.clientHeight ?? 0)) *
      (1 / (mediaZoom.value ?? 1)),
  };
});

// Passed on to the media window at most once a frame, with the latest zoom
// and pan: it eases toward each one on a spring (see MediaPlayerPage.vue), so
// a steady stream of them is what keeps its motion smooth and close behind
// the thumbnail.
let zoomPanUpdateFrame: null | number = null;
const updateZoomPan = () => {
  if (zoomPanUpdateFrame !== null) return;
  zoomPanUpdateFrame = requestAnimationFrame(() => {
    zoomPanUpdateFrame = null;
    if (!isCurrentlyPlaying.value) return;
    mediaPlaying.value.zoom = mediaZoom.value;
    mediaPlaying.value.pan = calculatedPan.value;
  });
};

const mediaImage = useTemplateRef<QImg>('mediaImage');
const randomId = ref('mediaImage-' + uuid());

function deleteMedia() {
  const uniqueId = mediaToDelete.value;
  if (!uniqueId) return;
  trackMediaListChange('delete', () => {
    removeFromAdditionMediaMap(
      uniqueId,
      currentCongregation.value,
      selectedDateObject.value,
    );
  });
  mediaToDelete.value = '';
}

const deleteSelectedMediaConfirmPending = ref(false);

const confirmDeleteSelectedMedia = () => {
  deleteSelectedMediaConfirmPending.value = true;
};

const doDeleteSelectedMedia = () => {
  deleteSelectedMediaConfirmPending.value = false;
  trackMediaListChange('delete', () => {
    deleteMediaItems(
      deletableSelectedMediaItems.value,
      currentCongregation.value,
      selectedDateObject.value,
    );
  });
};

const hideSelectedMedia = () => {
  trackMediaListChange('hide', () => {
    hideMediaItems(
      props.selectedMediaItems ?? [],
      currentCongregation.value,
      selectedDateObject.value,
    );
  });
};

onMounted(async () => {
  void updateLocalFile();
  initializeImageDuration();
  if (!mediaThumbnailUrl.value) await findThumbnailUrl();
});

const playButton = useTemplateRef<QBtn>('playButton');
const pauseResumeButton = useTemplateRef<QBtn>('pauseResumeButton');
const stopButton = useTemplateRef<QBtn>('stopButton');

useEventListener(
  globalThis,
  'shortcutMediaPauseResume',
  () => {
    if (pauseResumeButton.value) {
      pauseResumeButton.value.click();
    } else if (isImage(props.media.fileUrl) && stopButton.value) {
      stopButton.value.click();
    } else if (currentlySpotlit.value && playButton.value) {
      playButton.value.click();
    }
  },
  { passive: true },
);
useEventListener(
  globalThis,
  'shortcutMediaStop',
  () => {
    if (stopButton.value && currentlySpotlit.value) stopButton.value.click();
  },
  { passive: true },
);

globalThis.addEventListener('scrollToSelectedMedia', () => {
  if (
    props.selected &&
    mediaItem.value?.$el &&
    !currentLangObject.value?.isSignLanguage
  ) {
    mediaItem.value.$el.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }
});

const shouldShowPlayButton = computed(() => {
  return !!currentSettings.value?.enableMediaDisplayButton;
});

const currentSongIsDuplicated = computed(() => {
  const currentSong = props.media.tag?.value?.toString();
  if (!currentSong) return false;

  const songNumbers: MediaItem[] = [];
  if (selectedDateObject.value?.mediaSections) {
    Object.values(selectedDateObject.value.mediaSections).forEach(
      (sectionMedia) => {
        sectionMedia.items?.forEach((m) => {
          if (
            !m.hidden &&
            m.tag?.type === 'song' &&
            m.tag?.value?.toString() === currentSong
          ) {
            songNumbers.push(m);
          }
        });
      },
    );
  }

  return songNumbers.length > 1;
});

const fileIsAvailable = computed(() => {
  // Demo mode's placeholder items have no real file on disk by design —
  // treat them as available so the play button and "missing" messaging
  // don't make a synthetic screenshot look broken.
  if (isDemoMode.value) return true;
  return isFileUrl(props.media.fileUrl) && localFile.value;
});

const streamIsAvailable = computed(() => {
  return !!props.media.streamUrl;
});

// Image duration control functions
// const formatImageDuration = (seconds: number): string => {
//   if (seconds < 60) {
//     return `${seconds}s`;
//   } else if (seconds < 3600) {
//     const minutes = Math.floor(seconds / 60);
//     return `${minutes}m`;
//   } else {
//     const hours = Math.floor(seconds / 3600);
//     const minutes = Math.floor((seconds % 3600) / 60);
//     return `${hours}h${minutes}m`;
//   }
// };

const updateImageDuration = (newDuration: { label: string; value: number }) => {
  imageDuration.value = newDuration.value;
  // Update the section's repeat interval
  if (props.media.originalSection) {
    updateSectionRepeatInterval(props.media.originalSection, newDuration.value);
  }
};

// Broadcast channel for posting last end timestamp (for images)
const { post: postLastEndTimestamp } = useBroadcastChannel<number, number>({
  name: 'last-end-timestamp',
});

const imageElapsed = ref(0);

const mediaElapsed = computed({
  get: () => mediaPlaying.value.currentPosition || imageElapsed.value || 0,
  set: (val) => seekTo(val),
});

watch(playButtonIcon, (icon, previousIcon) => {
  if (icon !== 'mmm-play' || previousIcon !== 'mmm-stream-play') return;
  playIconJustReady.value = true;
  settlePlayIcon();
});

watch(
  () => [mediaZoom.value, mediaPan.value.x, mediaPan.value.y],
  () => {
    saveThumbnailZoomPan(props.media.uniqueId, {
      pan: mediaPan.value,
      zoom: mediaZoom.value,
    });
    if (!isCurrentlyPlaying.value) return;
    updateZoomPan();
  },
);

// The pan arrows can go away while one is held down (the zoom was reset, or
// the setting turned off), and then never get its pointerup.
watch(showPanArrows, (shown) => {
  if (!shown) stopArrowPan();
});

watch(contextMenu, (val) => {
  if (!val) menuTarget.value = true;
});

// Watch for image playing in repeated sections to update progress
watch(
  () => [isCurrentlyPlaying.value, isInRepeatedSection.value],
  ([isPlaying, inRepeatedSection]) => {
    if (isPlaying && inRepeatedSection && props.media.isImage) {
      // Start progress tracking
      imageStartTime.value = Date.now();
      imageProgressPercentage.value = 0;

      const updateProgress = () => {
        if (!imageStartTime.value || !isCurrentlyPlaying.value) {
          log(
            'Stopping updateProgress: imageStartTime or isCurrentlyPlaying falsy',
            'mediaPlayback',
            'debug',
          );
          return;
        }

        const elapsed = (Date.now() - imageStartTime.value) / 1000;
        const percentage = Math.min((elapsed / imageDuration.value) * 100, 100);
        imageProgressPercentage.value = percentage;

        if (percentage < 100) {
          requestAnimationFrame(updateProgress);
        } else {
          postLastEndTimestamp(Date.now());
          log('Image progress reached 100%', 'mediaPlayback');
        }
      };

      requestAnimationFrame(updateProgress);
    } else {
      // Reset progress
      imageStartTime.value = null;
      imageProgressPercentage.value = 0;
    }
  },
  { immediate: true },
);

// Update elapsed time for images
watch(
  () => [isCurrentlyPlaying.value, imageStartTime.value],
  ([isPlaying, startTime]) => {
    if (props.media.isImage && isPlaying && startTime) {
      const updateElapsed = () => {
        if (isCurrentlyPlaying.value && imageStartTime.value) {
          imageElapsed.value = (Date.now() - imageStartTime.value) / 1000;
          requestAnimationFrame(updateElapsed);
        }
      };
      updateElapsed();
    }
  },
  { immediate: true },
);

watchImmediate(
  () => [repeat.value, mediaPlaying.value.uniqueId],
  ([newMediaRepeat, newMediaPlayingUniqueId]) => {
    if (newMediaPlayingUniqueId !== props.media.uniqueId) return;
    postRepeat(!!newMediaRepeat || mediaPlaying.value.shouldLoop);
  },
);

watchImmediate(
  () => getCurrentMediaWindowVariables.value,
  () => {
    // Push current repeat state when requested (only if this media is currently playing)
    if (mediaPlaying.value.uniqueId === props.media.uniqueId) {
      postRepeat(!!repeat.value || mediaPlaying.value.shouldLoop);
    }
  },
);

watch(isCurrentlyPlaying, (playing) => {
  if (!playing && playbackRate.value !== 1) {
    updatePlaybackRate(1);
  }
});

// The poll above pauses itself once a local file is confirmed present (see
// the `whenever` below), so it won't notice a file that's deleted later
// (e.g. by cache auto-clear) while this item stays mounted. Re-arm it
// whenever a cache clear actually removed something.
watch(
  () => currentState.lastCacheClearAt,
  (clearedAt) => {
    if (!clearedAt) return;
    localFilePollAttempts = 0;
    resume();
  },
);

whenever(
  () => localFile.value,
  () => {
    pause();
  },
  { immediate: true },
);

// The tag value field is disabled until a type is chosen, so a plain
// `autofocus` prop only ever focuses it when a type is already set at
// mount time. Watching for the type becoming set - whether that's already
// true on open, or happens moments later via the option group - covers
// both cases.
watch(
  () => mediaEditTagDialog.value && !!mediaTag.value.type,
  (canFocus) => {
    if (!canFocus) return;
    void nextTick(() => tagValueInput.value?.focus());
  },
);
</script>

<style lang="scss" scoped>
.media-item__play--ready :deep(.q-icon) {
  animation: mmm-pop-in 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}

@media (prefers-reduced-motion: reduce) {
  .media-item__play--ready :deep(.q-icon) {
    animation: none;
  }
}

// The tag-type toggle's 3 segments now each carry both an icon and a label,
// spread to fill the card evenly - without a floor on the card's own width,
// a longer-locale label (e.g. German "Absatz") has less room to breathe
// before wrapping/crowding its segment.
.tag-edit-card {
  min-width: 320px;
}

// The item's name, at the top of its right-click menu: one line, as wide as
// the menu's own items make it (its length doesn't count toward the menu's
// width), and ending in "…" when it's longer.
.media-item__menu-title {
  contain: inline-size;
}

.media-filter-filename-match {
  background: rgba(255, 235, 112, 0.2);
}

// The operator's note: under the title, smaller and in italics, so it can't
// be taken for part of the title.
.media-item__note {
  font-style: italic;
  margin-top: 2px;
  opacity: 0.75;
  overflow-wrap: anywhere;
}

.media-item__note-icon {
  margin-top: 2px;
}

.media-filter-current-match {
  animation: media-filter-bounce 360ms ease;
}

@media (prefers-reduced-motion: reduce) {
  .media-filter-current-match {
    animation: none;
  }
}

.media-thumbnail-container,
.media-audio-thumbnail-fallback {
  aspect-ratio: 16 / 9;
  width: 150px;
}

.media-audio-thumbnail-fallback {
  align-items: center;
  display: flex;
  justify-content: center;
}

// A subtle diagonal wash instead of flat black - so the letterboxed edges
// around a contained image/video, and the audio fallback's own background,
// read as an intentional frame rather than a missing image. The black is
// set here rather than with Quasar's .bg-black, whose !important background
// shorthand would reset the gradient.
.media-thumbnail-frame {
  background-color: black;
  background-image: linear-gradient(
    155deg,
    rgba(255, 255, 255, 0.6),
    rgba(0, 0, 0, 0.8)
  );
}

// A zoomed-in thumbnail is panned by dragging it (it no longer drags the
// row - see startThumbnailPan), so it says so with the grab cursor.
.thumbnail-pan-viewport--zoomed {
  cursor: grab;
  touch-action: none;
  user-select: none;
}

.thumbnail-pan-viewport--panning {
  cursor: grabbing;
}

// The zoom, reset and pan buttons sit on the image itself, which can be
// anything from white to black: a light halo stands them out from a dark
// image and a dark one from a light image, so one of the two always shows.
.thumbnail-zoom-control,
.thumbnail-pan-arrows {
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.55),
    0 0 6px 2px rgba(0, 0, 0, 0.65);

  :deep(.q-icon) {
    filter: drop-shadow(0 0 1px rgba(0, 0, 0, 0.9));
  }
}

// Held down with a finger, an arrow keeps panning instead of the touch
// scrolling the list or selecting text.
.thumbnail-pan-arrows {
  touch-action: none;
  user-select: none;
}

.media-item__time {
  font-variant-numeric: tabular-nums;
  min-width: 40px;
  white-space: nowrap;
}

:deep(.media-filter__highlight) {
  background: #ffeb70;
  border-radius: 3px;
  color: #1d1d1d;
  display: inline-block;
  padding: 0 0.08em;
}

@keyframes media-filter-bounce {
  0% {
    transform: scale(1);
  }

  45% {
    transform: scale(1.025);
  }

  100% {
    transform: scale(1);
  }
}
</style>
