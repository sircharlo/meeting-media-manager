import type * as DateHelpers from 'src/helpers/date';
import type { DateInfo, MediaItem } from 'src/types';

import { mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { isZoomStep } from 'src/helpers/zoom-part-steps';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import DialogZoomPartSteps from '../DialogZoomPartSteps.vue';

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

const media = (uniqueId: string, extra: Partial<MediaItem> = {}) => ({
  sortOrderOriginal: 1,
  title: uniqueId,
  type: 'media' as const,
  uniqueId,
  ...extra,
});

const song = (uniqueId: string) =>
  media(uniqueId, { tag: { type: 'song', value: '1' } });

/** A section's items, steps written as `hide:<part>` / `show:<part>`. */
const layout = (sectionId: string) =>
  (
    useCurrentStateStore().selectedDateObject?.mediaSections.find(
      (section) => section.config.uniqueId === sectionId,
    )?.items ?? []
  ).map((item) =>
    isZoomStep(item)
      ? `${item.zoomStep.action}:${item.zoomStep.part}`
      : item.uniqueId,
  );

let opened: undefined | { unmount: () => void };

/** Opens the dialog, as the only one. */
const open = async () => {
  opened?.unmount();
  document.body.innerHTML = '';
  opened = mount(DialogZoomPartSteps, {
    attachTo: document.body,
    props: { dialogId: 'test-zoom-part-steps', modelValue: true },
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
        mediaSections: [
          {
            config: { uniqueId: 'pt' },
            items: [song('opening'), media('talk')],
          },
          {
            config: { uniqueId: 'wt' },
            items: [song('wt-song'), media('study'), song('closing')],
          },
        ],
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

describe('DialogZoomPartSteps', () => {
  it("starts with the public talk on the weekend, and puts its steps around the talk's media", async () => {
    await open();

    expect(document.body.textContent).toContain(
      '1 part picked · M³ will add 2 steps',
    );
    await click('Save');

    expect(layout('pt')).toEqual([
      'opening',
      'hide:public-talk',
      'talk',
      'show:public-talk',
    ]);
    expect(layout('wt')).toEqual(['wt-song', 'study', 'closing']);
  });

  it('removes the steps of a part unticked, and leaves the list alone on Cancel', async () => {
    await open();
    await click('Save');

    await open();
    await click('Clear');
    await click('Cancel');
    expect(layout('pt')).toContain('hide:public-talk');

    await open();
    await click('Clear');
    await click('Save');
    expect(layout('pt')).toEqual(['opening', 'talk']);
  });
});
