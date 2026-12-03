import type { DateInfo, MediaItem as MediaItemType } from 'src/types';

import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';

import MediaItem from '../media/MediaItem.vue';

installQuasarPlugin();
installPinia();

const CONGREGATION = 'test-cong';
const NOTE = 'Show when the speaker says “harvest”';

// Operator notes: a cue under the item's title, for the operator only, while
// the "Notes on media items" setting is on.
describe('MediaItem notes', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });
  enableAutoUnmount(afterEach);

  let item: MediaItemType;

  const enableNotes = (enabled: boolean) => {
    useCongregationSettingsStore().congregations[CONGREGATION] = {
      ...defaultSettings,
      enableMediaItemNotes: enabled,
    };
  };

  beforeEach(() => {
    const currentState = useCurrentStateStore();
    const jwStore = useJwStore();
    currentState.currentCongregation = CONGREGATION;
    currentState.selectedDate = '2026-12-06';
    jwStore.lookupPeriod[CONGREGATION] = [
      {
        date: new Date('2026-12-06T00:00:00'),
        mediaSections: [
          {
            config: { uniqueId: 'pt' },
            items: [
              {
                title: 'A field ready for harvest',
                type: 'media',
                uniqueId: 'picture-1',
              },
            ],
          },
        ],
        status: 'complete',
      } as DateInfo,
    ];
    // The store's own (reactive) item, as the media list passes it.
    const stored =
      jwStore.lookupPeriod[CONGREGATION]?.[0]?.mediaSections[0]?.items?.[0];
    if (!stored) throw new Error('No item');
    item = stored;
    enableNotes(true);
  });

  const mountItem = (mediaFilterTerms?: string[]) =>
    mount(MediaItem, {
      attachTo: document.body,
      props: { media: item, mediaFilterTerms, repeat: false },
    });

  const findMenuItem = (label: string) =>
    [...document.body.querySelectorAll<HTMLElement>('.q-item__label')]
      .find((el) => el.textContent?.trim() === label)
      ?.closest<HTMLElement>('[role="menuitem"]');

  const findButton = (label: string) =>
    [...document.body.querySelectorAll<HTMLButtonElement>('button')].find(
      (button) => button.textContent?.trim() === label,
    );

  const openMenu = async (wrapper: ReturnType<typeof mountItem>) => {
    await wrapper.get('button[aria-label="More options"]').trigger('click');
    await nextTick();
    await nextTick();
  };

  const openNoteDialog = async (
    wrapper: ReturnType<typeof mountItem>,
    label: string,
  ) => {
    await openMenu(wrapper);
    findMenuItem(label)?.click();
    await flushPromises();
  };

  const typeNote = async (text: string) => {
    const textarea = document.body.querySelector('textarea');
    if (!textarea) throw new Error('No note field');
    textarea.value = text;
    textarea.dispatchEvent(new Event('input'));
    await nextTick();
  };

  const noteText = (wrapper: ReturnType<typeof mountItem>) =>
    wrapper.get('.media-item__note-text').text();

  const itemClasses = (wrapper: ReturnType<typeof mountItem>) =>
    wrapper.get('[data-id="picture-1"]').classes();

  it('shows the note under the title, which stays the same', () => {
    item.note = NOTE;

    const wrapper = mountItem();

    expect(noteText(wrapper)).toBe(NOTE);
    expect(item.title).toBe('A field ready for harvest');
  });

  it('hides notes and their menu entry while the setting is off, keeping them', async () => {
    item.note = NOTE;
    enableNotes(false);

    const wrapper = mountItem();
    await openMenu(wrapper);

    expect(wrapper.find('.media-item__note').exists()).toBe(false);
    expect(findMenuItem('Edit note')).toBeUndefined();
    expect(findMenuItem('Add a note')).toBeUndefined();
    expect(item.note).toBe(NOTE);
  });

  it('adds a note from the menu', async () => {
    const wrapper = mountItem();
    expect(wrapper.find('.media-item__note').exists()).toBe(false);

    await openNoteDialog(wrapper, 'Add a note');
    await typeNote(`  ${NOTE}\n`);
    findButton('Save')?.click();
    await flushPromises();

    expect(item.note).toBe(NOTE);
    expect(noteText(wrapper)).toBe(NOTE);
  });

  it('edits and removes a note', async () => {
    item.note = NOTE;
    const wrapper = mountItem();

    await openNoteDialog(wrapper, 'Edit note');
    expect(document.body.querySelector('textarea')?.value).toBe(NOTE);
    await typeNote('After the second scripture');
    findButton('Save')?.click();
    await flushPromises();
    expect(noteText(wrapper)).toBe('After the second scripture');

    await openNoteDialog(wrapper, 'Edit note');
    findButton('Remove note')?.click();
    await flushPromises();
    expect(item).not.toHaveProperty('note');
    expect(wrapper.find('.media-item__note').exists()).toBe(false);
  });

  it('keeps the note as it was when the dialog is cancelled', async () => {
    item.note = NOTE;
    const wrapper = mountItem();

    await openNoteDialog(wrapper, 'Edit note');
    await typeNote('Something else');
    findButton('Cancel')?.click();
    await flushPromises();

    expect(item.note).toBe(NOTE);
  });

  it('finds an item by its note in the media list search, while notes are shown', async () => {
    item.note = 'Second scripture';

    const wrapper = mountItem(['scripture']);

    expect(itemClasses(wrapper)).toContain('media-filter-match-target');
    expect(itemClasses(wrapper)).not.toContain('media-filter-filename-match');
    expect(wrapper.get('.media-item__note-text').html()).toContain(
      '<span class="media-filter__highlight">scripture</span>',
    );

    enableNotes(false);
    await nextTick();
    expect(itemClasses(wrapper)).not.toContain('media-filter-match-target');
  });
});
