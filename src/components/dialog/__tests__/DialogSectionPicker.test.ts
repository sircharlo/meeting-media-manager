import type * as DateHelpers from 'src/helpers/date';
import type { DateInfo, MediaItem } from 'src/types';

import { mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import DialogSectionPicker from '../DialogSectionPicker.vue';

const mocks = vi.hoisted(() => ({ weekend: false }));

vi.mock('src/helpers/date', async (importOriginal) => ({
  ...(await importOriginal<typeof DateHelpers>()),
  isCoWeek: () => false,
  isMeetingDay: () => true,
  isMwMeetingDay: () => !mocks.weekend,
  isWeMeetingDay: () => mocks.weekend,
}));

installQuasarPlugin();
installPinia();

const CONG_ID = 'cong-1';

const PROGRAM: DateInfo['program'] = {
  lang: 'E',
  meeting: 'mw',
  parts: [
    { begin: 1, end: 5, minutes: 10, part: 'treasures', title: '1. A Talk' },
    { begin: 6, end: 9, minutes: 4, part: 'ayfm-1', title: '2. A Visit' },
  ],
};

let wrapper: ReturnType<typeof mount> | undefined;

const open = async (
  sections: string[],
  changes: { items?: MediaItem[]; program?: DateInfo['program'] } = {},
) => {
  useJwStore().lookupPeriod = {
    [CONG_ID]: [
      {
        date: new Date(2026, 10, 18),
        mediaSections: sections.map((uniqueId) => ({
          config: { uniqueId },
          items: uniqueId === 'wt' ? (changes.items ?? []) : [],
        })),
        program: changes.program,
        status: 'complete',
      } as DateInfo,
    ],
  };
  wrapper = mount(DialogSectionPicker, {
    attachTo: document.body,
    props: { dialogId: 'test-section-picker', files: [], modelValue: true },
  });
  await nextTick();
  await nextTick();
};

const buttons = () => [
  ...document.body.querySelectorAll<HTMLElement>('.section-picker-card button'),
];
const labels = () => buttons().map((button) => button.textContent?.trim());
const preselected = () =>
  document.body
    .querySelector('.section-picker-card [data-autofocus]')
    ?.textContent?.trim();

const press = (key: string) =>
  globalThis.dispatchEvent(new KeyboardEvent('keydown', { key }));

beforeEach(() => {
  mocks.weekend = false;
  const currentState = useCurrentStateStore();
  currentState.currentCongregation = CONG_ID;
  currentState.selectedDate = '2026/11/18';
});

// BaseDialog (q-dialog) teleports its content to document.body.
afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = '';
});

describe('DialogSectionPicker', () => {
  it('lists the parts between the beginning and the end of their section', async () => {
    await open(['tgw', 'ayfm'], { program: PROGRAM });

    expect(labels()).toEqual([
      expect.stringContaining('At the beginning'),
      expect.stringContaining('1. A Talk'),
      expect.stringContaining('At the end'),
      expect.stringContaining('At the beginning'),
      expect.stringContaining('2. A Visit'),
      expect.stringContaining('At the end'),
    ]);
    expect(preselected()).toContain('1. A Talk');

    buttons()[5]?.click();
    expect(wrapper?.emitted('section-selected')).toEqual([
      ['ayfm', { at: 'end' }],
    ]);
  });

  it("chooses a part by its number, and nothing by another part's", async () => {
    await open(['tgw', 'ayfm'], { program: PROGRAM });

    press('9');
    expect(wrapper?.emitted('section-selected')).toBeUndefined();
    press('2');
    expect(wrapper?.emitted('section-selected')).toEqual([
      ['ayfm', { part: PROGRAM?.parts?.[1] }],
    ]);
  });

  it('lists the sections when the workbook was not read', async () => {
    await open(['tgw', 'ayfm']);

    expect(buttons()).toHaveLength(2);
    buttons()[1]?.click();
    expect(wrapper?.emitted('section-selected')).toEqual([['ayfm', undefined]]);
  });

  it('has the public talk selected on weekends, and takes any paragraph', async () => {
    mocks.weekend = true;
    await open(['pt', 'wt']);
    expect(preselected()).toMatch(/public talk/i);

    const input = document.body.querySelector<HTMLInputElement>(
      '#section-picker-paragraph',
    );
    if (!input) throw new Error('No paragraph field');
    input.value = '8';
    input.dispatchEvent(new Event('input'));
    await nextTick();
    document.body
      .querySelector('.section-picker-card form')
      ?.dispatchEvent(new Event('submit', { cancelable: true }));

    expect(wrapper?.emitted('section-selected')).toEqual([
      ['wt', { paragraphs: '8' }],
    ]);
  });
});
