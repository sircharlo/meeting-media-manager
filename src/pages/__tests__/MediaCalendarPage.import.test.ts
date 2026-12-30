import type { DateInfo, MediaPlace } from 'src/types';
import type { Component } from 'vue';
import type * as VueRouter from 'vue-router';

import { flushPromises, shallowMount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import DialogFileImport from 'components/dialog/DialogFileImport.vue';
import DialogJwpubMediaPicker from 'components/dialog/DialogJwpubMediaPicker.vue';
import DialogSectionPicker from 'components/dialog/DialogSectionPicker.vue';
import { errorCatcher } from 'src/helpers/error-catcher';
import { MOVE_MEDIA_EVENT } from 'src/helpers/media-place';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: vi.fn(),
}));

vi.mock('vue-router', async (importOriginal) => ({
  ...(await importOriginal<typeof VueRouter>()),
  useRoute: () => ({ path: '/media-calendar', query: {} }),
  useRouter: () => ({ push: vi.fn() }),
}));

installQuasarPlugin();
installPinia();

// As the main process rejects, wrapped by the IPC invoke.
const INCOMPLETE_ZIP_ERROR =
  "Error invoking remote method 'unzip': Error: End of central directory record signature not found. Either not a zip file, or file is truncated.";

const damagedNotice = (name: string) =>
  expect.objectContaining({
    caption:
      'It may be damaged, or only partly downloaded or copied. Copy or download it again before the meeting.',
    message: `“${name}” can't be opened`,
    type: 'negative',
  });

const unzip = vi.fn();
let MediaCalendarPage: Component;
let wrapper: ReturnType<typeof shallowMount> | undefined;

const importFile = async (file: string) => {
  wrapper = shallowMount(MediaCalendarPage, {
    global: { stubs: { QPage: { template: '<div><slot /></div>' } } },
  });
  globalThis.dispatchEvent(
    new CustomEvent('openFileImportDialog', { detail: {} }),
  );
  await flushPromises();
  expect(wrapper.findComponent(DialogFileImport).props('modelValue')).toBe(
    true,
  );
  globalThis.dispatchEvent(
    new CustomEvent('localFiles-browsed', { detail: { files: [file] } }),
  );
};

const openDialog = async (section?: string) => {
  globalThis.dispatchEvent(
    new CustomEvent('openFileImportDialog', { detail: { section } }),
  );
  await flushPromises();
};

/** Drops a file on the import dialog. */
const drop = async () => {
  wrapper?.findComponent(DialogFileImport).vm.$emit('drop', {
    dataTransfer: { files: ['/downloads/notes.unsupported'] },
    preventDefault: vi.fn(),
    stopPropagation: vi.fn(),
  });
  await flushPromises();
};

const isSectionPickerOpen = () =>
  wrapper?.findComponent(DialogSectionPicker).props('modelValue');

const expectImportDialogClosed = () =>
  vi.waitFor(() =>
    expect(wrapper?.findComponent(DialogFileImport).props('modelValue')).toBe(
      false,
    ),
  );

// Imported here rather than at the top: a module it imports uses a store as
// it loads. Once, before the tests: compiling the page takes a while.
beforeAll(async () => {
  MediaCalendarPage = (await import('../MediaCalendarPage.vue')).default;
}, 120_000);

beforeEach(() => {
  vi.clearAllMocks();
  unzip.mockReset();
  globalThis.electronApi.unzip = unzip;
  globalThis.electronApi.getLocalPathFromFileObject = (file) => String(file);
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

// MMM-V2-3F9
describe('MediaCalendarPage - importing a damaged zip', () => {
  it('names the file, says to get it again, and does not report it', async () => {
    unzip.mockRejectedValue(new Error(INCOMPLETE_ZIP_ERROR));

    await importFile('/downloads/pictures.zip');
    await expectImportDialogClosed();

    expect(createTemporaryNotification).toHaveBeenCalledExactlyOnceWith(
      damagedNotice('pictures.zip'),
    );
    expect(errorCatcher).not.toHaveBeenCalled();
    // No placeholder stays in the media list for a file that never comes.
    expect(useCurrentStateStore().pendingSectionImports).toEqual([]);
  });

  it('still reports any other unzip failure', async () => {
    const error = new Error(
      "Error invoking remote method 'unzip': Error: EIO: i/o error, read",
    );
    unzip.mockRejectedValue(error);

    await importFile('/downloads/pictures.zip');
    await expectImportDialogClosed();

    expect(createTemporaryNotification).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        caption: 'pictures.zip',
        message: 'There was an error processing this file',
      }),
    );
    expect(errorCatcher).toHaveBeenCalledExactlyOnceWith(
      error,
      expect.objectContaining({
        contexts: { fn: expect.objectContaining({ name: 'addToFiles' }) },
      }),
    );
  });
});

describe('MediaCalendarPage - dropping a file on the import dialog', () => {
  beforeEach(() => {
    const currentState = useCurrentStateStore();
    currentState.currentCongregation = 'cong-1';
    currentState.selectedDate = '2026/11/18';
    useJwStore().lookupPeriod = {
      'cong-1': [
        {
          date: new Date(2026, 10, 18),
          mediaSections: [
            { config: { uniqueId: 'tgw' }, items: [] },
            { config: { uniqueId: 'lac' }, items: [] },
          ],
          status: 'complete',
        } as DateInfo,
      ],
    };
    wrapper = shallowMount(MediaCalendarPage, {
      global: { stubs: { QPage: { template: '<div><slot /></div>' } } },
    });
  });

  it("keeps the section whose add button opened it, and doesn't ask for one", async () => {
    await openDialog('lac');
    await drop();

    expect(isSectionPickerOpen()).toBe(false);
    expect(wrapper?.findComponent(DialogFileImport).props('section')).toBe(
      'lac',
    );
  });

  it('asks for the section when it was opened without one', async () => {
    await openDialog();
    await drop();

    expect(isSectionPickerOpen()).toBe(true);
  });

  it('keeps the part whose menu opened it, for the files chosen in it', async () => {
    const place: MediaPlace = {
      part: { begin: 1, end: 5, minutes: 5, part: 'lac-1', title: 'A Part' },
    };
    globalThis.dispatchEvent(
      new CustomEvent('openFileImportDialog', {
        detail: { place, section: 'lac' },
      }),
    );
    await flushPromises();
    globalThis.dispatchEvent(
      new CustomEvent('localFiles-browsed', {
        detail: { files: ['/downloads/notes.unsupported'], section: 'lac' },
      }),
    );
    await flushPromises();

    expect(isSectionPickerOpen()).toBe(false);
    expect(
      wrapper?.findComponent(DialogJwpubMediaPicker).props('place'),
    ).toEqual(place);
  });

  it('moves media to the part chosen for it', async () => {
    const day = useCurrentStateStore().selectedDateObject;
    day?.mediaSections[0]?.items?.push({
      source: 'additional',
      title: 'a',
      type: 'media',
      uniqueId: 'a',
    });
    globalThis.dispatchEvent(
      new CustomEvent(MOVE_MEDIA_EVENT, { detail: ['a'] }),
    );
    await flushPromises();
    const picker = wrapper
      ?.findAllComponents(DialogSectionPicker)
      .find((dialog) => dialog.props('moving'));
    expect(picker?.props('modelValue')).toBe(true);

    picker?.vm.$emit('section-selected', 'lac', { at: 'end' });

    expect(day?.mediaSections.map(({ items }) => items?.length)).toEqual([
      0, 1,
    ]);
  });

  it('forgets the section of an earlier add once the dialog is closed', async () => {
    await openDialog('lac');
    wrapper
      ?.findComponent(DialogFileImport)
      .vm.$emit('update:modelValue', false);
    await flushPromises();
    await drop();

    expect(isSectionPickerOpen()).toBe(true);
  });
});
