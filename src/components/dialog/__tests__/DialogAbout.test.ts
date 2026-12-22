import type * as FsUtils from 'src/utils/fs';

import { flushPromises, mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import DialogAbout from '../DialogAbout.vue';

const { fetchReleaseNotesMock } = vi.hoisted(() => ({
  fetchReleaseNotesMock: vi.fn<() => Promise<string>>(),
}));

vi.mock('src/utils/api', () => ({
  fetchReleaseNotes: fetchReleaseNotesMock,
}));

vi.mock('src/utils/fs', async (importOriginal) => ({
  ...(await importOriginal<typeof FsUtils>()),
  wasUpdateInstalled: vi.fn(async () => false),
}));

installQuasarPlugin();
installPinia();

interface Feature {
  text: string;
  title: string;
  version: string;
}

const parseReleaseNotes = async (releaseNotes: string) => {
  fetchReleaseNotesMock.mockResolvedValue(releaseNotes);
  const wrapper = mount(DialogAbout, {
    props: { dialogId: 'about', modelValue: false },
  });
  await flushPromises();
  const features = (wrapper.vm as unknown as { parsedFeatures: Feature[] })
    .parsedFeatures;
  wrapper.unmount();
  return features;
};

describe('DialogAbout release notes', () => {
  it('splits each bullet into its bold title and its text', async () => {
    const features = await parseReleaseNotes(
      [
        '## v26.10.1',
        '- ✨ **Plain colon**: First feature.',
        // French typography: a narrow no-break space before the colon.
        '- 🇫🇷 **Espace avant**\u202F: texte français.',
        '- **全角コロン**：日本語のテキスト',
        '- **No colon** text right after',
        '-   **Spaced title**   :   padded text   ',
        '- **Bold** with **more bold** later',
        '- A bullet without a title',
      ].join('\n'),
    );

    expect(features).toEqual([
      { text: 'First feature.', title: 'Plain colon', version: 'v26.10.1' },
      {
        text: 'texte français.',
        title: 'Espace avant',
        version: 'v26.10.1',
      },
      { text: '日本語のテキスト', title: '全角コロン', version: 'v26.10.1' },
      { text: 'text right after', title: 'No colon', version: 'v26.10.1' },
      { text: 'padded text', title: 'Spaced title', version: 'v26.10.1' },
      {
        text: 'with **more bold** later',
        title: 'Bold',
        version: 'v26.10.1',
      },
      {
        text: 'A bullet without a title',
        title: '',
        version: 'v26.10.1',
      },
    ]);
  });

  it('skips non-version sections and prefixes bare versions with "v"', async () => {
    const features = await parseReleaseNotes(
      [
        '## UPCOMING VERSION',
        '- **Unreleased**: not shown yet',
        '## 26.9.0',
        '- **Released**: shown',
      ].join('\n'),
    );

    expect(features).toEqual([
      { text: 'shown', title: 'Released', version: 'v26.9.0' },
    ]);
  });

  it('keeps an unclosed bold marker as plain text', async () => {
    const features = await parseReleaseNotes(
      ['## v1.0.0', '- **Unclosed title: text', '- ****: empty title'].join(
        '\n',
      ),
    );

    expect(features).toEqual([
      { text: '**Unclosed title: text', title: '', version: 'v1.0.0' },
      // `.+?` needs at least one character, so "****" isn't an empty title:
      // the title runs to the next "**" ("**: empty title" has none).
      { text: '****: empty title', title: '', version: 'v1.0.0' },
    ]);
  });

  it('renders inline bold text without markdown markers', async () => {
    fetchReleaseNotesMock.mockResolvedValue(
      ['## v1.0.0', '- ✨ **Title**: Use **this setting** now.'].join('\n'),
    );
    const wrapper = mount(DialogAbout, {
      attachTo: document.body,
      props: { dialogId: 'about', modelValue: true },
    });
    await flushPromises();

    const text = document.body.querySelector('.feature-spotlight__text');
    expect(text?.textContent).toBe('Use this setting now.');
    expect(
      Array.from(text?.querySelectorAll('strong') ?? []).map(
        (bold) => bold.textContent,
      ),
    ).toEqual(['this setting']);
    expect(document.body.textContent).not.toContain('**');
    wrapper.unmount();
  });

  it('shows code as code and links as their text, in titles too', async () => {
    fetchReleaseNotesMock.mockResolvedValue(
      [
        '## v1.0.0',
        '- ✨ **Support for `.m4a`**: Play `.m4a` files, as [the guide](https://example.com/guide) says. A [bracket] stays.',
      ].join('\n'),
    );
    const wrapper = mount(DialogAbout, {
      attachTo: document.body,
      props: { dialogId: 'about', modelValue: true },
    });
    await flushPromises();

    expect(
      document.body.querySelector('.feature-spotlight__title')?.textContent,
    ).toBe('Support for .m4a');
    const text = document.body.querySelector('.feature-spotlight__text');
    expect(text?.textContent).toBe(
      'Play .m4a files, as the guide says. A [bracket] stays.',
    );
    expect(
      Array.from(text?.querySelectorAll('code') ?? []).map(
        (code) => code.textContent,
      ),
    ).toEqual(['.m4a']);
    wrapper.unmount();
  });

  it('shows the bottom fade only while more text is below', async () => {
    fetchReleaseNotesMock.mockResolvedValue(
      ['## v1.0.0', '- ✨ **Title**: A long feature description.'].join('\n'),
    );
    const wrapper = mount(DialogAbout, {
      attachTo: document.body,
      props: { dialogId: 'about', modelValue: true },
    });
    await flushPromises();

    const text = document.body.querySelector<HTMLElement>(
      '.feature-spotlight__text',
    );
    if (!text) throw new Error('Feature text not rendered');
    let scrollTop = 0;
    Object.defineProperty(text, 'clientHeight', {
      configurable: true,
      value: 200,
    });
    Object.defineProperty(text, 'scrollHeight', {
      configurable: true,
      value: 500,
    });
    Object.defineProperty(text, 'scrollTop', {
      configurable: true,
      get: () => scrollTop,
      set: (value: number) => {
        scrollTop = value;
      },
    });

    // A scroll event, not a window resize: Quasar's Screen plugin answers a
    // resize with a timer that can outlive the test environment.
    text.dispatchEvent(new Event('scroll'));
    await flushPromises();
    expect(text.classList.contains('feature-spotlight__text--fade')).toBe(true);

    scrollTop = 300;
    text.dispatchEvent(new Event('scroll'));
    await flushPromises();
    expect(text.classList.contains('feature-spotlight__text--fade')).toBe(
      false,
    );
    wrapper.unmount();
  });
});

describe('DialogAbout problem reports', () => {
  const openBugReport = vi.fn();
  // The test setup's, which unstubAllGlobals() takes away.
  const setupApi = globalThis.electronApi;

  // A fresh session each time: the suggestion is once a session.
  const openAbout = async () => {
    vi.resetModules();
    const helpers = await import('src/helpers/debug-package');
    const { default: FreshAbout } = await import('../DialogAbout.vue');
    fetchReleaseNotesMock.mockResolvedValue('');
    const wrapper = mount(FreshAbout, {
      attachTo: document.body,
      props: { dialogId: 'about', modelValue: true },
    });
    await flushPromises();
    return { helpers, wrapper };
  };

  const click = async (label: string) => {
    const button = Array.from(document.querySelectorAll('button')).find((el) =>
      el.textContent?.includes(label),
    );
    if (!button) throw new Error(`No "${label}" button`);
    button.click();
    await flushPromises();
  };

  beforeEach(() => {
    openBugReport.mockClear();
    vi.stubGlobal('electronApi', { ...setupApi, openBugReport });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  it('suggests a debug package once, then reports right away', async () => {
    const { wrapper } = await openAbout();

    await click('Report a problem');
    expect(openBugReport).not.toHaveBeenCalled();
    expect(document.body.textContent).toContain('send one first?');

    await click('Report without one');
    expect(openBugReport).toHaveBeenCalledWith(undefined);
    expect(document.body.textContent).not.toContain('send one first?');

    await click('Report a problem');
    expect(openBugReport).toHaveBeenCalledTimes(2);
    expect(document.body.textContent).not.toContain('send one first?');
    wrapper.unmount();
  });

  it("doesn't suggest one once one was sent, and gives its code", async () => {
    const { helpers, wrapper } = await openAbout();
    helpers.sentDebugPackageCode.value = 'K7M2QX';

    await click('Report a problem');

    expect(openBugReport).toHaveBeenCalledWith('K7M2QX');
    expect(document.body.textContent).not.toContain('send one first?');
    wrapper.unmount();
  });
});
