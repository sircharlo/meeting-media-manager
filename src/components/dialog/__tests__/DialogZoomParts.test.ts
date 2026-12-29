import type * as DateHelpers from 'src/helpers/date';
import type { DateInfo } from 'src/types';

import { mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import DialogZoomParts from '../DialogZoomParts.vue';

// The selected day is a weekend meeting day.
vi.mock('src/helpers/date', async (importOriginal) => ({
  ...(await importOriginal<typeof DateHelpers>()),
  isCoWeek: () => false,
  isMwMeetingDay: () => false,
  isWeMeetingDay: () => true,
}));

installQuasarPlugin();
installPinia();

const CONG_ID = 'cong-1';

const picked = () => useCurrentStateStore().selectedDateObject?.zoomParts;

let opened: undefined | { unmount: () => void };

/** Opens the dialog, as the only one. */
const open = async () => {
  opened?.unmount();
  document.body.innerHTML = '';
  opened = mount(DialogZoomParts, {
    attachTo: document.body,
    props: { dialogId: 'test-zoom-parts', modelValue: true },
  });
  await nextTick();
  await nextTick();
};

/** Clicks the dialog's button with this label. */
const click = async (label: string) => {
  const found = [...document.body.querySelectorAll<HTMLElement>('button')].find(
    (element) => element.textContent?.trim().endsWith(label),
  );
  if (!found) {
    throw new Error(`No "${label}" button`);
  }
  found.click();
  await nextTick();
};

beforeEach(() => {
  const currentState = useCurrentStateStore();
  currentState.currentCongregation = CONG_ID;
  currentState.selectedDate = '2026/12/27';
  useJwStore().lookupPeriod = {
    [CONG_ID]: [
      {
        date: new Date(2026, 11, 27),
        mediaSections: [],
        status: 'complete',
      } as DateInfo,
    ],
  };
});

// BaseDialog (q-dialog) teleports its content to document.body.
afterEach(() => {
  opened?.unmount();
  opened = undefined;
  document.body.innerHTML = '';
});

describe('DialogZoomParts', () => {
  it('starts with the public talk on the weekend, and keeps it on Save', async () => {
    await open();

    expect(document.body.textContent).toContain('1 part picked');
    expect(picked()).toBeUndefined();
    await click('Save');

    expect(picked()).toEqual([{ part: 'public-talk', section: 'pt' }]);
  });

  it('forgets a part unticked, but not on Cancel', async () => {
    await open();
    await click('Save');

    await open();
    await click('Clear');
    await click('Cancel');
    expect(picked()).toHaveLength(1);

    await open();
    await click('Clear');
    await click('Save');
    expect(picked()).toEqual([]);
  });
});
