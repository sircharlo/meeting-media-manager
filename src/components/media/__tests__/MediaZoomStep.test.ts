import { mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import {
  createZoomPartPair,
  getZoomPartLook,
  zoomStepRuns,
} from 'src/helpers/zoom-part-steps';
import { afterEach, describe, expect, it, vi } from 'vitest';

import MediaZoomStep from '../MediaZoomStep.vue';

const { toggleMediaWindowVisibility } = vi.hoisted(() => ({
  toggleMediaWindowVisibility: vi.fn(),
}));

vi.mock('src/helpers/mediaPlayback', () => ({ toggleMediaWindowVisibility }));

installQuasarPlugin();
installPinia();

afterEach(() => {
  zoomStepRuns.clear();
  toggleMediaWindowVisibility.mockClear();
});

// The text a row shows there, without its icons' names (the tests render
// icons as ligature text).
const textOf = (row: VueWrapper, selector: string) => {
  const element = row.get(selector).element.cloneNode(true) as HTMLElement;
  element.querySelectorAll('.q-icon').forEach((icon) => icon.remove());
  return (element.textContent ?? '').replaceAll(/\s+/g, ' ').trim();
};

const iconsIn = (row: VueWrapper, selector: string) =>
  row.findAll(`${selector} .q-icon`).map((icon) => icon.text());

describe('MediaZoomStep', () => {
  it('leads with the part at its hide step, with the display at its show step', () => {
    const [hide, show] = createZoomPartPair({
      part: 'zoom-part-a',
      partName: 'Interview',
    });
    const hideRow = mount(MediaZoomStep, { props: { step: hide } });
    const showRow = mount(MediaZoomStep, { props: { step: show } });

    expect(textOf(hideRow, '.media-zoom-step__title')).toBe('Interview');
    expect(textOf(hideRow, '.media-zoom-step__caption')).toBe(
      'Hide media display · Shows Zoom on the TV',
    );
    expect(textOf(showRow, '.media-zoom-step__title')).toBe(
      'Show media display',
    );
    expect(textOf(showRow, '.media-zoom-step__caption')).toBe(
      'Interview · Shows the media display again',
    );
    expect(hideRow.get('.media-zoom-step').attributes('aria-label')).toBe(
      'Hide media display: Interview',
    );
    expect(showRow.get('.media-zoom-step').attributes('aria-label')).toBe(
      'Show media display: Interview',
    );
  });

  it('shows the part on Zoom at its hide step, the yeartext at its show step', () => {
    const [hide, show] = createZoomPartPair({ part: 'ayfm-2' });
    const hideRow = mount(MediaZoomStep, { props: { step: hide } });
    const showRow = mount(MediaZoomStep, { props: { step: show } });

    // Two students side by side, in Zoom's gallery.
    expect(hideRow.findAll('.media-zoom-step-tile__video')).toHaveLength(2);
    expect(hideRow.find('.media-zoom-step-tile__badge').exists()).toBe(false);
    // The yeartext, and the part as a badge, with its number.
    expect(showRow.findAll('.media-zoom-step-tile__line')).toHaveLength(3);
    expect(showRow.find('.media-zoom-step-tile__badge').exists()).toBe(true);
    expect(textOf(showRow, '.media-zoom-step-tile__number')).toBe(
      String(getZoomPartLook('ayfm-2').number),
    );
  });

  it('shows the Bible reading as a brother holding his open Bible', () => {
    const [hide, show] = createZoomPartPair({ part: 'bible-reading' });
    const hideRow = mount(MediaZoomStep, { props: { step: hide } });
    const showRow = mount(MediaZoomStep, { props: { step: show } });

    expect(hideRow.find('.media-zoom-step-tile__tie').exists()).toBe(true);
    expect(hideRow.findAll('.media-zoom-step-tile__cover')).toHaveLength(2);
    // Without the JW icon font, the part's own icon stands in for its glyph.
    expect(iconsIn(showRow, '.media-zoom-step-tile__badge')).toEqual([
      'mmm-bible',
    ]);
  });

  it('greys a step out once run, with a check, then points at its show step', async () => {
    const [hide, show] = createZoomPartPair({
      part: 'zoom-part-a',
      partName: 'Interview',
    });
    const hideRow = mount(MediaZoomStep, { props: { step: hide } });
    const showRow = mount(MediaZoomStep, { props: { step: show } });
    expect(showRow.text()).not.toContain('Next');

    await hideRow.get('.media-zoom-step').trigger('click');

    expect(toggleMediaWindowVisibility).toHaveBeenCalledWith(false);
    expect(hideRow.get('.media-zoom-step').classes()).toContain(
      'media-zoom-step--done',
    );
    expect(hideRow.find('.done-check').exists()).toBe(true);
    expect(textOf(hideRow, '.media-zoom-step__caption')).toMatch(
      /^Hide media display · Done at /,
    );
    expect(showRow.text()).toContain('Next');
    expect(showRow.get('.media-zoom-step').classes()).toContain(
      'media-zoom-step--next',
    );

    await showRow.get('.media-zoom-step').trigger('click');

    expect(toggleMediaWindowVisibility).toHaveBeenLastCalledWith(true);
    expect(showRow.text()).not.toContain('Next');
    expect(showRow.get('.media-zoom-step').classes()).toContain(
      'media-zoom-step--done',
    );
    expect(textOf(showRow, '.media-zoom-step__caption')).toMatch(
      /^Interview · Done at /,
    );
  });

  it('points at a show step again once its hide step runs again', async () => {
    const [hide, show] = createZoomPartPair({
      part: 'zoom-part-b',
      partName: 'Q&A',
    });
    const hideRow = mount(MediaZoomStep, { props: { step: hide } });
    const showRow = mount(MediaZoomStep, { props: { step: show } });
    zoomStepRuns.set(hide.uniqueId, 1);
    zoomStepRuns.set(show.uniqueId, 2);
    await showRow.vm.$nextTick();
    expect(showRow.get('.media-zoom-step').classes()).toContain(
      'media-zoom-step--done',
    );

    await hideRow.get('.media-zoom-step').trigger('click');

    expect(showRow.get('.media-zoom-step').classes()).toContain(
      'media-zoom-step--next',
    );
    expect(showRow.get('.media-zoom-step').classes()).not.toContain(
      'media-zoom-step--done',
    );
    expect(textOf(showRow, '.media-zoom-step__caption')).toBe(
      'Q&A · Shows the media display again',
    );
  });

  it("removes the part's steps, and moves only where it's allowed", async () => {
    const [hide] = createZoomPartPair({ part: 'gems' });
    const row = mount(MediaZoomStep, {
      props: { canMoveDown: false, canMoveUp: true, step: hide },
    });

    expect(
      row.get('button[aria-label="Move down"]').attributes('disabled'),
    ).toBeDefined();
    await row.get('button[aria-label="Move up"]').trigger('click');
    await row
      .get(`button[aria-label="Remove this part's steps"]`)
      .trigger('click');

    expect(row.emitted('move')).toEqual([[-1]]);
    expect(row.emitted('remove')).toEqual([[hide.zoomStep.pairId]]);
    expect(toggleMediaWindowVisibility).not.toHaveBeenCalled();
  });
});
