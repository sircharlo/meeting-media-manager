<template>
  <q-btn
    :aria-label="t('media-versions-compare')"
    class="btn-tonal"
    :color="needsALook ? 'notice-warning' : 'primary'"
    :disable="locked"
    flat
    icon="mmm-media-language"
    round
    size="sm"
    @click.stop="open = true"
  >
    <q-tooltip :delay="500">
      <div class="text-weight-medium">
        {{ t('media-versions-in-use', { language: languageInUse }) }}
      </div>
      <div>
        {{
          t(
            needsALook
              ? 'media-versions-other-film-available'
              : 'media-also-in-language',
            { language: otherLanguage },
          )
        }}
      </div>
    </q-tooltip>
  </q-btn>
  <MediaVersionsDialog
    v-if="mounted"
    v-model="open"
    :dialog-id="'media-versions-' + media.uniqueId"
    :locked="locked"
    :switching="switching"
    :title="title"
    :versions="versions"
    @use="useVersion"
  />
</template>

<script setup lang="ts">
import type { MediaItem, MediaVersionKind, MediaVersions } from 'src/types';

import { watchImmediate } from '@vueuse/core';
import MediaVersionsDialog from 'components/media/MediaVersionsDialog.vue';
import { errorCatcher } from 'src/helpers/error-catcher';
import { getLanguageName } from 'src/helpers/language-variants';
import { switchMediaVersion } from 'src/helpers/media-version-switch';
import { isVersionChosen } from 'src/helpers/media-versions';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps<{
  /** The video is playing: its version can't be changed. */
  locked?: boolean;
  media: MediaItem;
  title: string;
  versions: MediaVersions;
}>();

const emit = defineEmits<{
  /** What changes in the item with the other version. */
  relink: [changes: Partial<MediaItem>];
}>();

/** Whether the comparison is open: the item's menu opens it too. */
const open = defineModel<boolean>({ required: true });

const { t } = useI18n();

const languageInUse = computed(() =>
  getLanguageName(props.versions[props.versions.using].lang),
);
const otherLanguage = computed(() =>
  getLanguageName(
    props.versions[props.versions.using === 'local' ? 'standard' : 'local']
      .lang,
  ),
);

// Two different films, and nobody has picked one yet.
const needsALook = computed(
  () => !props.versions.sameFilm && !isVersionChosen(props.versions),
);

const switching = ref(false);
// Mounted once first opened, not for every item in the list.
const mounted = ref(false);

const useVersion = async (kind: MediaVersionKind) => {
  if (switching.value || props.locked) return;
  switching.value = true;
  try {
    const changes = await switchMediaVersion(props.media, kind);
    if (changes) emit('relink', changes);
  } catch (error) {
    createTemporaryNotification({
      message: t('media-version-switch-failed'),
      type: 'negative',
    });
    errorCatcher(error, {
      contexts: {
        fn: { key: props.versions.key, kind, name: 'useVersion' },
      },
    });
  } finally {
    switching.value = false;
  }
};

watchImmediate(open, (isOpen) => {
  if (isOpen) mounted.value = true;
});
</script>
