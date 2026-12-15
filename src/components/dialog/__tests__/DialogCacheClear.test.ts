import type * as Cleanup from 'src/helpers/cleanup';

import { flushPromises, mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import ConfirmDialog from 'components/dialog/ConfirmDialog.vue';
import { useCurrentStateStore } from 'stores/current-state';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import DialogCacheClear from '../DialogCacheClear.vue';

const {
  createTemporaryNotificationMock,
  deleteCacheFilesMock,
  errorCatcherMock,
} = vi.hoisted(() => ({
  createTemporaryNotificationMock: vi.fn(),
  deleteCacheFilesMock: vi.fn<typeof Cleanup.deleteCacheFiles>(),
  errorCatcherMock: vi.fn(),
}));

vi.mock('src/helpers/cleanup', async (importOriginal) => ({
  ...(await importOriginal<typeof Cleanup>()),
  deleteCacheFiles: deleteCacheFilesMock,
}));

vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: errorCatcherMock,
}));

vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: createTemporaryNotificationMock,
}));

installQuasarPlugin();
installPinia();

const checkingText = 'Checking 1 of 2 meeting dates';

const mountDialog = async () => {
  const wrapper = mount(DialogCacheClear, {
    props: {
      cacheAnalysis: null,
      cacheClearType: 'all',
      dialogId: 'cache-clear',
      modelValue: true,
    },
  });
  await flushPromises();
  return { confirmDialog: wrapper.getComponent(ConfirmDialog), wrapper };
};

describe('DialogCacheClear', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.body.innerHTML = '';
  });

  it('says which meetings are still being checked while the clear waits for them', async () => {
    let finishClear = () => {
      /* empty */
    };
    deleteCacheFilesMock.mockImplementation(
      () =>
        new Promise((resolve) => {
          finishClear = () =>
            resolve({ bytesFreed: 1000, itemsDeleted: 2, mode: 'all' });
        }),
    );
    const { confirmDialog, wrapper } = await mountDialog();
    const store = useCurrentStateStore();
    store.meetingCheckStatus = {
      '20261217': 'complete',
      '20261219': 'checking',
    };
    await flushPromises();
    expect(document.body.textContent).not.toContain(checkingText);

    confirmDialog.vm.$emit('confirm');
    await flushPromises();
    expect(confirmDialog.props('loading')).toBe(true);
    expect(document.body.textContent).toContain(checkingText);

    store.meetingCheckStatus = {
      '20261217': 'complete',
      '20261219': 'complete',
    };
    await flushPromises();
    expect(document.body.textContent).not.toContain('meeting dates');

    finishClear();
    await flushPromises();
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);
    expect(createTemporaryNotificationMock).toHaveBeenCalledOnce();
    wrapper.unmount();
  });

  it('drops a clear that is still waiting when cancelled, without an error', async () => {
    deleteCacheFilesMock.mockImplementation(
      (_type, signal) =>
        new Promise((_resolve, reject) => {
          signal?.addEventListener('abort', () => reject(signal.reason));
        }),
    );
    const { confirmDialog, wrapper } = await mountDialog();

    confirmDialog.vm.$emit('confirm');
    await flushPromises();
    confirmDialog.vm.$emit('cancel');
    await flushPromises();

    expect(deleteCacheFilesMock.mock.calls[0]?.[1]?.aborted).toBe(true);
    expect(wrapper.emitted('update:modelValue')).toEqual([[false]]);
    expect(confirmDialog.props('loading')).toBe(false);
    expect(errorCatcherMock).not.toHaveBeenCalled();
    expect(createTemporaryNotificationMock).not.toHaveBeenCalled();
    wrapper.unmount();
  });

  it('still reports a deletion that failed, even after Cancel', async () => {
    const error = new Error('deletion failed');
    let failClear = () => {
      /* empty */
    };
    deleteCacheFilesMock.mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          failClear = () => reject(error);
        }),
    );
    const { confirmDialog, wrapper } = await mountDialog();

    confirmDialog.vm.$emit('confirm');
    await flushPromises();
    confirmDialog.vm.$emit('cancel');
    failClear();
    await flushPromises();

    expect(errorCatcherMock).toHaveBeenCalledExactlyOnceWith(error);
    wrapper.unmount();
  });
});
