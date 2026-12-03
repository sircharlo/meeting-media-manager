<template>
  <BaseDialog v-model="model" :dialog-id="dialogId" @show="focusNote">
    <q-card class="modal-confirm round-card media-note-card">
      <q-card-section
        class="row items-center no-wrap text-bigger text-semibold text-primary q-pb-none"
      >
        <div class="icon-chip q-mr-sm">
          <q-icon name="mmm-note" size="xs" />
        </div>
        {{ note ? t('media-note-edit') : t('media-note-add') }}
      </q-card-section>
      <q-card-section>
        <div class="text-smaller text-dark-grey ellipsis q-mb-sm">
          {{ mediaTitle }}
        </div>
        <q-input
          ref="noteInput"
          v-model="draft"
          autogrow
          class="bg-accent-100"
          counter
          dense
          :maxlength="MEDIA_ITEM_NOTE_MAX_LENGTH"
          outlined
          :placeholder="t('media-note-placeholder')"
          type="textarea"
          @keydown.enter.exact.prevent="save"
        />
        <div class="text-smaller text-dark-grey q-mt-sm">
          {{ t('media-note-private') }}
        </div>
      </q-card-section>
      <q-card-actions align="right">
        <q-btn
          v-if="note"
          color="negative"
          flat
          :label="t('media-note-remove')"
          @click="remove"
        />
        <q-space />
        <q-btn flat :label="t('cancel')" @click="model = false" />
        <q-btn color="primary" flat :label="t('save')" @click="save" />
      </q-card-actions>
    </q-card>
  </BaseDialog>
</template>

<script setup lang="ts">
import type { QInput } from 'quasar';

import BaseDialog from 'components/dialog/BaseDialog.vue';
import { MEDIA_ITEM_NOTE_MAX_LENGTH } from 'src/constants/media';
import { ref, useTemplateRef, watch } from 'vue';
import { useI18n } from 'vue-i18n';

const props = defineProps<{
  dialogId: string;
  /** The item's title, to show which item the note is for. */
  mediaTitle: string;
  /** The item's current note, if any. */
  note?: string;
}>();

const emit = defineEmits<{
  /** The note to save: an empty one removes it. */
  save: [note: string];
}>();

const model = defineModel<boolean>({ required: true });

const { t } = useI18n();

const draft = ref('');
const noteInput = useTemplateRef<QInput>('noteInput');

const focusNote = () => {
  noteInput.value?.focus();
};

const save = () => {
  emit('save', draft.value);
  model.value = false;
};

const remove = () => {
  emit('save', '');
  model.value = false;
};

// Each opening starts from the saved note, so a draft that was cancelled
// doesn't come back.
watch(
  model,
  (open) => {
    if (open) draft.value = props.note ?? '';
  },
  { immediate: true },
);
</script>

<style scoped>
.media-note-card {
  min-width: 320px;
}
</style>
