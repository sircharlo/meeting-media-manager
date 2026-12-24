import { mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { createZoomPartPair, zoomStepRuns } from 'src/helpers/zoom-part-steps';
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

describe('MediaZoomStep', () => {
  it('says what each step does, for which part', () => {
    const [hide, show] = createZoomPartPair({ part: 'ayfm-2' });
    const hideRow = mount(MediaZoomStep, { props: { step: hide } });
    const showRow = mount(MediaZoomStep, { props: { step: show } });

    expect(hideRow.text()).toContain('Hide media display');
    expect(hideRow.text()).toContain('Student part 2 · Shows Zoom on the TV');
    expect(showRow.text()).toContain('Show media display');
    expect(showRow.text()).toContain(
      'Student part 2 · Shows the media display again',
    );
  });

  it('hides the media display, then points at its show step', async () => {
    const [hide, show] = createZoomPartPair({
      part: 'zoom-part-a',
      partName: 'Interview',
    });
    const hideRow = mount(MediaZoomStep, { props: { step: hide } });
    const showRow = mount(MediaZoomStep, { props: { step: show } });
    expect(showRow.text()).not.toContain('Next');

    await hideRow.get('.media-zoom-step').trigger('click');

    expect(toggleMediaWindowVisibility).toHaveBeenCalledWith(false);
    expect(hideRow.text()).toContain('Interview · Done at');
    expect(showRow.text()).toContain('Next');

    await showRow.get('.media-zoom-step').trigger('click');

    expect(toggleMediaWindowVisibility).toHaveBeenLastCalledWith(true);
    expect(showRow.text()).not.toContain('Next');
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
