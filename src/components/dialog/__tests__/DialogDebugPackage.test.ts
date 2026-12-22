import type * as DebugPackageHelpers from 'src/helpers/debug-package';
import type {
  DebugPackagePreview,
  DebugPackageSendRequest,
  DebugPackageSendResult,
} from 'src/types';

import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { sentDebugPackageCode } from 'src/helpers/debug-package';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import DialogDebugPackage from '../DialogDebugPackage.vue';

vi.mock('src/helpers/debug-package', async (importOriginal) => ({
  ...(await importOriginal<typeof DebugPackageHelpers>()),
  collectDebugPackageData: vi.fn(async () => ({
    privateValues: [],
    settings: '{}',
    state: '{}',
    system: {},
  })),
}));

installQuasarPlugin();
installPinia();

const PREVIEW: DebugPackagePreview = {
  id: 'package-1',
  parts: [
    {
      category: 'system',
      content: '{\n  "os": "Windows 11"\n}',
      filename: 'system.json',
    },
    {
      category: 'logs',
      content: 'first line\nsecond line',
      filename: 'logs.txt',
    },
    { category: 'settings', content: '{}', filename: 'settings.json' },
    { category: 'state', content: '{}', filename: 'state.json' },
  ],
};

const api = {
  buildDebugPackage: vi.fn(async () => PREVIEW),
  discardDebugPackage: vi.fn(),
  openBugReport: vi.fn(),
  sendDebugPackage: vi.fn<
    (request: DebugPackageSendRequest) => Promise<DebugPackageSendResult>
  >(async () => ({ code: 'K7M2QX', ok: true, status: 'sent' })),
};

// The test setup's, which unstubAllGlobals() takes away.
const setupApi = globalThis.electronApi;

let wrapper: undefined | VueWrapper;

const text = () => document.body.textContent ?? '';

const buttons = () => Array.from(document.querySelectorAll('button'));

// By the button's label alone: an icon's name is in its text too.
const findButton = (label: string) => {
  const button = buttons().find(
    (el) => el.querySelector('.block')?.textContent?.trim() === label,
  );
  if (!button) {
    throw new Error(
      `No button labelled "${label}" in ${JSON.stringify(buttons().map((el) => el.textContent))}`,
    );
  }
  return button;
};

const click = async (label: string) => {
  findButton(label).click();
  await flushPromises();
};

const checkboxes = () =>
  Array.from(document.querySelectorAll<HTMLElement>('.q-checkbox'));

const open = async () => {
  wrapper = mount(DialogDebugPackage, {
    attachTo: document.body,
    props: { dialogId: 'debug-package', modelValue: true },
  });
  await flushPromises();
};

beforeEach(() => {
  vi.stubEnv('SENTRY_DSN', 'https://key@example.invalid/1');
  vi.stubGlobal('electronApi', { ...setupApi, ...api });
  sentDebugPackageCode.value = undefined;
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = '';
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe('DialogDebugPackage', () => {
  it('lists every part, all chosen, and shows exactly what one holds', async () => {
    await open();

    expect(text()).toContain('System information');
    expect(text()).toContain('Logs');
    expect(text()).toContain('Settings');
    expect(text()).toContain('What M³ was doing');
    expect(checkboxes().map((box) => box.getAttribute('aria-checked'))).toEqual(
      ['true', 'true', 'true', 'true'],
    );
    expect(text()).not.toContain('second line');

    const viewButtons = buttons().filter(
      (el) => el.querySelector('.block')?.textContent?.trim() === 'View',
    );
    viewButtons[1]?.click();
    await flushPromises();

    expect(text()).toContain('first line');
    expect(text()).toContain('second line');
  });

  it('sends the parts the user kept, then gives the code for the report', async () => {
    await open();
    checkboxes()[2]?.click();
    await flushPromises();

    await click('Send');

    expect(api.sendDebugPackage).toHaveBeenCalledWith({
      categories: ['system', 'logs', 'state'],
      description: '',
      id: 'package-1',
    });
    expect(text()).toContain('Sent to M³');
    expect(text()).toContain('K7M2QX');
    expect(sentDebugPackageCode.value).toBe('K7M2QX');

    await click('Report the problem on GitHub');

    expect(api.openBugReport).toHaveBeenCalledWith('K7M2QX');
  });

  it("can't send nothing", async () => {
    await open();
    for (const box of checkboxes()) {
      box.click();
      await flushPromises();
    }

    expect(findButton('Send').disabled).toBe(true);
  });

  it('says when this version of M³ has no way to send one', async () => {
    vi.stubEnv('SENTRY_DSN', '');
    await open();

    expect(text()).toContain("can't send debug packages");
    expect(findButton('Send').disabled).toBe(true);
  });

  it('prepares a new package when the old one is too old to send', async () => {
    api.sendDebugPackage.mockResolvedValueOnce({ error: 'expired', ok: false });
    await open();

    await click('Send');
    expect(text()).toContain('too old to send');

    await click('Try again');

    expect(api.buildDebugPackage).toHaveBeenCalledTimes(2);
    expect(api.discardDebugPackage).toHaveBeenCalledWith('package-1');
    expect(text()).not.toContain('too old to send');
  });

  it('forgets the package when the dialog closes', async () => {
    await open();

    await click('Cancel');
    await wrapper?.setProps({ modelValue: false });
    await flushPromises();

    expect(wrapper?.emitted('update:modelValue')).toEqual([[false]]);
    expect(api.discardDebugPackage).toHaveBeenCalledWith('package-1');
  });
});
