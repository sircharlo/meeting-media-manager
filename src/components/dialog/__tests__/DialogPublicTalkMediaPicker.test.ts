import { flushPromises, mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import DialogPublicTalkMediaPicker from '../DialogPublicTalkMediaPicker.vue';

const { errorCatcher, notify, replace, stage } = vi.hoisted(() => ({
  errorCatcher: vi.fn(),
  notify: vi.fn(),
  replace: vi.fn<(staged: string, output: string) => Promise<void>>(),
  stage: vi.fn<(path: string) => Promise<string | undefined>>(),
}));

vi.mock('src/helpers/error-catcher', () => ({ errorCatcher }));
vi.mock('src/helpers/jw-media', () => ({
  replaceUnzippedJwpub: replace,
  stageUserJwpubForRead: stage,
}));
vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: notify,
}));
vi.mock('src/utils/fs', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getPublicationsPath: async () => '/pubs',
}));
vi.mock('src/utils/sqlite', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  findDb: async () => undefined,
}));

installQuasarPlugin();
installPinia({ stubActions: false });

const browse = async () => {
  vi.spyOn(globalThis.electronApi, 'openFileDialog').mockResolvedValue({
    canceled: false,
    filePaths: ['/usb/S-34.jwpub'],
  });
  const wrapper = mount(DialogPublicTalkMediaPicker, {
    attachTo: document.body,
    props: { dialogId: 's34-test', modelValue: true, section: undefined },
  });
  await flushPromises();
  Array.from(document.querySelectorAll('button'))
    .find((el) => el.textContent?.includes('Browse'))
    ?.click();
  await vi.waitFor(() => expect(stage).toHaveBeenCalled());
  await flushPromises();
  return wrapper;
};

const isLoading = () => !!document.querySelector('.col-grow.text-caption');

describe('DialogPublicTalkMediaPicker', () => {
  beforeEach(() => {
    // The real one would make the folder on this computer.
    vi.spyOn(globalThis.electronApi.fs, 'ensureDir').mockResolvedValue(
      undefined,
    );
    stage.mockResolvedValue('/tmp/import/S-34.jwpub');
  });

  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
    vi.clearAllMocks();
  });

  // MMM-V2-3QW: nothing said so, and the picker kept loading.
  it('says that a damaged file has to be copied or downloaded again', async () => {
    replace.mockRejectedValue(
      new Error(
        "Error invoking remote method 'unzip': Error: invalid local file header signature: 0x0",
      ),
    );

    const wrapper = await browse();

    expect(notify).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        caption: expect.stringContaining('Copy or download it again'),
        message: "“S-34.jwpub” can't be opened",
        type: 'negative',
      }),
    );
    await vi.waitFor(() => expect(isLoading()).toBe(false));
    wrapper.unmount();
  });

  it('names the file when it fails for another reason', async () => {
    const error = new Error('Something else');
    replace.mockRejectedValue(error);

    const wrapper = await browse();

    expect(notify).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({
        caption: 'S-34.jwpub',
        message: 'There was an error processing this file',
      }),
    );
    expect(errorCatcher).toHaveBeenCalledWith(error, expect.anything());
    await vi.waitFor(() => expect(isLoading()).toBe(false));
    wrapper.unmount();
  });

  it('stops loading when the file could not be read at all', async () => {
    stage.mockResolvedValue(undefined);

    const wrapper = await browse();

    await vi.waitFor(() => expect(isLoading()).toBe(false));
    expect(replace).not.toHaveBeenCalled();
    wrapper.unmount();
  });

  it('unpacks the chosen file into the S-34 folder', async () => {
    replace.mockResolvedValue(undefined);

    const wrapper = await browse();

    expect(replace).toHaveBeenCalledExactlyOnceWith(
      '/tmp/import/S-34.jwpub',
      expect.stringMatching(/^\/pubs\/S-34_/),
    );
    expect(notify).not.toHaveBeenCalled();
    wrapper.unmount();
  });
});
