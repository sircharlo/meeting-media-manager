import type { DateInfo, MediaItem } from 'src/types';

import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import {
  cancelMediaWindowAutoHide,
  triggerMediaWindowAutoHide,
} from 'src/helpers/mediaWindowAutoHide';
import { createTemporaryNotification } from 'src/helpers/notifications';
import {
  canShowZoomParts,
  getNextZoomPart,
  getZoomPartAfterLive,
  showMediaDisplayAgain,
  showZoomPart,
  updateZoomPartForMedia,
} from 'src/helpers/zoom-on-tv';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { useZoomOnTvStore } from 'stores/zoom-on-tv';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('src/helpers/date', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  isCoWeek: () => false,
  isMwMeetingDay: () => true,
  isWeMeetingDay: () => false,
}));

vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: vi.fn(),
}));

installPinia({ stubActions: false });

const CONG_ID = 'cong-1';

const media = (
  uniqueId: string,
  extra: Partial<MediaItem> = {},
): MediaItem => ({
  title: uniqueId,
  type: 'media',
  uniqueId,
  ...extra,
});

/** Media of the workbook's paragraph. */
const partMedia = (uniqueId: string, paragraph: number) =>
  media(uniqueId, { sortOrderOriginal: paragraph, source: 'dynamic' });

const makeDay = (): DateInfo => ({
  date: new Date(),
  mediaSections: [
    {
      config: { uniqueId: 'ayfm' },
      items: [
        partMedia('first', 1),
        { ...partMedia('second', 2), children: [media('second-child')] },
        media('mine'),
      ],
    },
    {
      config: { uniqueId: 'lac' },
      items: [
        media('song', { tag: { type: 'song', value: 1 } }),
        media('elsewhere'),
      ],
    },
  ],
  program: {
    lang: 'E',
    meeting: 'mw',
    parts: [
      { begin: 1, end: 1, minutes: 3, part: 'ayfm-1', title: '4. First' },
      { begin: 2, end: 2, minutes: 5, part: 'ayfm-2', title: '5. Second' },
    ],
  },
  status: 'complete',
});

const FIRST = { part: 'ayfm-1', section: 'ayfm' };
const SECOND = { part: 'ayfm-2', section: 'ayfm' };

let day: DateInfo;
const visible = () => useCurrentStateStore().mediaWindowVisible;
const live = () => useZoomOnTvStore().live?.part;

/** Plays media as the media list does, then stops it. */
const play = (uniqueId: string) => {
  const over = updateZoomPartForMedia(uniqueId);
  triggerMediaWindowAutoHide(true, over);
  useCurrentStateStore().mediaWindowVisible = true;
  triggerMediaWindowAutoHide(false);
};

beforeEach(() => {
  vi.clearAllMocks();
  cancelMediaWindowAutoHide();
  useZoomOnTvStore().reset();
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
  useJwStore().lookupPeriod = { [CONG_ID]: [makeDay()] };
  day = useJwStore().lookupPeriod[CONG_ID]?.[0] as DateInfo;
});

describe('showing a part from Zoom', () => {
  it('hides the media display, then shows it again, and says when it was done', () => {
    const store = useZoomOnTvStore();
    showZoomPart(day, FIRST);
    expect(visible()).toBe(false);
    expect(store.isLive(day, 'ayfm-1')).toBe(true);

    showMediaDisplayAgain();
    expect(visible()).toBe(true);
    expect(live()).toBeUndefined();
    expect(store.getDoneAt(day, 'ayfm-1')).toBeGreaterThan(0);

    // Shown again, it isn't done anymore.
    showZoomPart(day, FIRST);
    expect(store.getDoneAt(day, 'ayfm-1')).toBeUndefined();
  });

  it('is over when another part is shown', () => {
    showZoomPart(day, FIRST);
    showZoomPart(day, SECOND);
    expect(live()).toBe('ayfm-2');
    expect(useZoomOnTvStore().getDoneAt(day, 'ayfm-1')).toBeGreaterThan(0);
    expect(visible()).toBe(false);
  });
});

describe('playing media during a part', () => {
  it.each(['first', 'mine', 'unknown'])(
    "goes back to Zoom after the part's media (%s)",
    (id) => {
      showZoomPart(day, FIRST);
      play(id);
      expect(visible()).toBe(false);
      expect(live()).toBe('ayfm-1');
      // The bar says it instead.
      expect(createTemporaryNotification).not.toHaveBeenCalled();
    },
  );

  it.each(['song', 'elsewhere', 'second', 'second-child'])(
    'ends the part for other media, and leaves the media display shown (%s)',
    (id) => {
      showZoomPart(day, FIRST);
      play(id);
      expect(visible()).toBe(true);
      expect(live()).toBeUndefined();
    },
  );

  it("doesn't hide the media display again once it was shown for good", () => {
    showZoomPart(day, FIRST);
    updateZoomPartForMedia('first');
    useCurrentStateStore().mediaWindowVisible = true;
    showMediaDisplayAgain();
    triggerMediaWindowAutoHide(false);
    expect(visible()).toBe(true);
  });

  it('still hides it again, and says so, when it was hidden without a part', () => {
    useCurrentStateStore().mediaWindowVisible = false;
    play('song');
    expect(visible()).toBe(false);
    expect(createTemporaryNotification).toHaveBeenCalledOnce();
  });
});

describe('the next part', () => {
  it("is the first one picked that isn't done, with none on the TV", () => {
    expect(getNextZoomPart(day)).toBeUndefined();
    day.zoomParts = [FIRST, SECOND];
    expect(getNextZoomPart(day)?.part).toBe('ayfm-1');
    showZoomPart(day, FIRST);
    expect(getNextZoomPart(day)).toBeUndefined();
    expect(getZoomPartAfterLive()?.part).toBe('ayfm-2');
    showMediaDisplayAgain();
    expect(getNextZoomPart(day)?.part).toBe('ayfm-2');
  });

  it('is only offered to go on to right after, and only today', () => {
    day.zoomParts = [FIRST, { part: 'lac-1', section: 'lac' }];
    showZoomPart(day, FIRST);
    expect(getZoomPartAfterLive()).toBeUndefined();
    showMediaDisplayAgain();
    day.date = new Date(2020, 0, 1);
    expect(getNextZoomPart(day)).toBeUndefined();
  });
});

describe('canShowZoomParts', () => {
  it('needs the media display, and Zoom set up or a part picked', () => {
    const settings = useCongregationSettingsStore().congregations[CONG_ID];
    if (!settings) throw new Error('No settings');
    expect(canShowZoomParts(day)).toBe(true);
    settings.zoomEnable = false;
    expect(canShowZoomParts(day)).toBe(false);
    settings.zoomEnable = true;
    // Parts are never from Zoom here: only a day with one picked has buttons.
    settings.zoomDisplaySetupHelp = false;
    expect(canShowZoomParts(day)).toBe(false);
    day.zoomParts = [FIRST];
    expect(canShowZoomParts(day)).toBe(true);
    settings.enableMediaDisplayButton = false;
    expect(canShowZoomParts(day)).toBe(false);
  });
});
