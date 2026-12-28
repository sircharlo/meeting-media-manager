import type { Component } from 'vue';
import type * as VueRouter from 'vue-router';

import { flushPromises, shallowMount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import DialogFileImport from 'components/dialog/DialogFileImport.vue';
import { errorCatcher } from 'src/helpers/error-catcher';
import { createTemporaryNotification } from 'src/helpers/notifications';
import { useCurrentStateStore } from 'stores/current-state';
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
