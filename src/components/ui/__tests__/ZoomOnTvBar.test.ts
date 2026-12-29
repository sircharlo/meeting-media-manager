import type { DateInfo } from 'src/types';

import { mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { showZoomPart } from 'src/helpers/zoom-on-tv';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { useZoomDisplaySetupStore } from 'stores/zoom-display-setup';
import { useZoomOnTvStore } from 'stores/zoom-on-tv';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import ZoomOnTvBar from '../ZoomOnTvBar.vue';

vi.mock('src/helpers/date', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  isCoWeek: () => false,
  isMwMeetingDay: () => true,
  isWeMeetingDay: () => false,
}));

installQuasarPlugin();
installPinia({ stubActions: false });

const CONG_ID = 'cong-1';
const FIRST = { part: 'ayfm-1', section: 'ayfm' };
const SECOND = { part: 'ayfm-2', section: 'ayfm' };

let wrapper: undefined | VueWrapper;
let day: DateInfo;

const text = () => wrapper?.text() ?? '';
const setVisible = async (visible: boolean) => {
  useCurrentStateStore().mediaWindowVisible = visible;
  await nextTick();
};

beforeEach(() => {
  vi.useFakeTimers();
  useCongregationSettingsStore().congregations = {
    [CONG_ID]: {
      ...defaultSettings,
      enableMediaDisplayButton: true,
      zoomEnable: true,
    },
  };
  const currentState = useCurrentStateStore();
  currentState.currentCongregation = CONG_ID;
  currentState.mediaWindowVisible = true;
  currentState.mediaPlaying.url = '';
  useZoomDisplaySetupStore().close();
  useZoomOnTvStore().reset();
  useJwStore().lookupPeriod = {
    [CONG_ID]: [
      {
        date: new Date(),
        mediaSections: [],
        program: {
          lang: 'E',
          meeting: 'mw',
          parts: [
            { begin: 1, end: 1, minutes: 3, part: 'ayfm-1', title: '4. First' },
            { begin: 2, end: 2, minutes: 5, part: 'ayfm-2', title: '5. Next' },
          ],
        },
        status: 'complete',
        zoomParts: [FIRST, SECOND],
      },
    ],
  };
  day = useJwStore().lookupPeriod[CONG_ID]?.[0] as DateInfo;
  wrapper = mount(ZoomOnTvBar);
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  vi.useRealTimers();
});

describe('ZoomOnTvBar', () => {
  it('shows only while Zoom is on the TV, with the part and its time', async () => {
    expect(text()).toBe('');
    showZoomPart(day, FIRST);
    await nextTick();
    expect(text()).toContain('Zoom is on the TV');

    await vi.advanceTimersByTimeAsync(12_000);
    expect(text()).toContain('4. First · 00:12 of 3 min.');

    await wrapper?.get('.zoom-on-tv-bar__show').trigger('click');
    expect(text()).toBe('');
    expect(useCurrentStateStore().mediaWindowVisible).toBe(true);
  });

  it('goes on to the next part presented from Zoom', async () => {
    showZoomPart(day, FIRST);
    await nextTick();
    const next = wrapper?.get('.zoom-on-tv-bar__next');
    expect(next?.text()).toBe('Go on to 5. Next');
    await next?.trigger('click');
    expect(text()).toContain('5. Next · 00:00 of 5 min.');
    expect(wrapper?.find('.zoom-on-tv-bar__next').exists()).toBe(false);
  });

  it('says that media of the part is on for now, and that Zoom comes back', async () => {
    showZoomPart(day, FIRST);
    await nextTick();
    useCurrentStateStore().mediaPlaying.url = 'file:///a.jpg';
    await setVisible(true);
    await vi.advanceTimersByTimeAsync(2000);
    expect(text()).toContain('Media is on the TV for now');
    expect(text()).toContain('Zoom comes back when it stops · 4. First');
  });

  it('goes once the media display is shown some other way', async () => {
    showZoomPart(day, FIRST);
    await nextTick();
    await setVisible(true);
    await vi.advanceTimersByTimeAsync(1000);
    expect(text()).toBe('');
    expect(useZoomOnTvStore().live).toBeNull();
    expect(useZoomOnTvStore().getDoneAt(day, 'ayfm-1')).toBeGreaterThan(0);
  });

  it('says when the media display is hidden without a part', async () => {
    await setVisible(false);
    expect(text()).toContain('The media display is hidden');
    expect(text()).toContain('For 00:00');
  });

  it('leaves the Zoom display setup and its tour alone', async () => {
    const setup = useZoomDisplaySetupStore();
    setup.open('mw');
    await setVisible(false);
    expect(text()).toBe('');
    setup.close();
    setup.startTour();
    await nextTick();
    expect(text()).toBe('');
    setup.endTour();
    await nextTick();
    expect(text()).toContain('The media display is hidden');
  });

  it('says nothing without Zoom, and forgets the parts of another profile', async () => {
    const settings = useCongregationSettingsStore().congregations[CONG_ID];
    if (!settings) throw new Error('No settings');
    settings.zoomEnable = false;
    await setVisible(false);
    expect(text()).toBe('');

    showZoomPart(day, FIRST);
    useCurrentStateStore().currentCongregation = 'cong-2';
    await nextTick();
    expect(useZoomOnTvStore().live).toBeNull();
  });
});
