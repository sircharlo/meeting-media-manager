import type { DateInfo, MediaItem } from 'src/types';

import { mount } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { useZoomOnTvStore } from 'stores/zoom-on-tv';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import MediaGroup from '../MediaGroup.vue';
import MediaItemRow from '../MediaItem.vue';
import MediaList from '../MediaList.vue';
import MediaSectionHeader from '../MediaSectionHeader.vue';

const meetingDay = vi.hoisted(() => ({ midweek: true }));

vi.mock('src/helpers/date', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  isCoWeek: () => false,
  isMwMeetingDay: () => meetingDay.midweek,
  isWeMeetingDay: () => !meetingDay.midweek,
}));

installQuasarPlugin();
installPinia({ stubActions: false });

const CONG_ID = 'cong-1';

const item = (uniqueId: string, paragraph: number): MediaItem => ({
  sortOrderOriginal: paragraph,
  source: 'dynamic',
  title: uniqueId,
  type: 'media',
  uniqueId,
});

const group = (
  uniqueId: string,
  paragraph: number,
  cbs = false,
): MediaItem => ({
  ...item(uniqueId, paragraph),
  cbs,
  children: [item(`${uniqueId}-1`, 0)],
  extractCaption: uniqueId,
});

const day = () => {
  const selected = useCurrentStateStore().selectedDateObject;
  if (!selected) throw new Error('No day');
  return selected;
};

const mountList = () => {
  const [mediaList] = day().mediaSections;
  if (!mediaList) throw new Error('No section');
  return mount(MediaList, {
    global: {
      stubs: {
        DialogAddDivider: true,
        EmptyState: true,
        MediaGroup: true,
        MediaItem: true,
        MediaPartMenu: true,
        MediaSectionHeader: true,
      },
    },
    props: { mediaList, openImportMenu: vi.fn() },
  });
};

const headings = (wrapper: ReturnType<typeof mountList>) =>
  wrapper.findAll('.media-part-heading').map((heading) => heading.text());

const expanded = (wrapper: ReturnType<typeof mountList>) =>
  wrapper.findAllComponents(MediaGroup).map((g) => g.props('expanded'));

const PROGRAM: DateInfo['program'] = {
  lang: 'E',
  meeting: 'mw',
  parts: [
    { begin: 10, end: 12, minutes: 15, part: 'lac-1', title: '7. A Talk' },
    { begin: 13, end: 15, minutes: 30, part: 'cbs', title: '8. A Study' },
  ],
};

beforeEach(() => {
  useCongregationSettingsStore().congregations = {
    [CONG_ID]: { ...defaultSettings },
  };
  const currentState = useCurrentStateStore();
  currentState.currentCongregation = CONG_ID;
  currentState.selectedDate = '2026/11/18';
  useJwStore().lookupPeriod = {
    [CONG_ID]: [
      {
        date: new Date(2026, 10, 18),
        mediaSections: [
          {
            config: { uniqueId: 'lac' },
            items: [
              item('a', 11),
              item('b', 12),
              group('cited', 12),
              group('study', 14, true),
            ],
          },
        ],
        status: 'complete',
      } as DateInfo,
    ],
  };
});

describe('MediaList meeting parts', () => {
  it("shows a part's title once, when the program arrives", async () => {
    const wrapper = mountList();
    expect(headings(wrapper)).toEqual([]);
    expect(wrapper.findAll('.media-part')).toHaveLength(0);

    day().program = PROGRAM;
    await nextTick();

    // The study too, though all its media is in one group.
    expect(headings(wrapper)).toEqual([
      expect.stringMatching(/^7\. A Talk.*15 min\.$/),
      expect.stringMatching(/^8\. A Study.*30 min\.$/),
    ]);
    expect(wrapper.findAll('.media-part')).toHaveLength(4);
  });

  it("shows the study's paragraphs as headings, following a changed tag", async () => {
    const [section] = day().mediaSections;
    if (!section) throw new Error('No section');
    section.config.uniqueId = 'wt';
    section.items = [
      { ...item('song', 1), tag: { type: 'song', value: 16 } },
      { ...item('a', 2), tag: { type: 'paragraph', value: 6 } },
      { ...item('b', 3), tag: { type: 'paragraph', value: '9, 11' } },
      { ...item('closing', 34), tag: { type: 'song', value: 154 } },
      item('box-1', 79),
      item('box-2', 80),
    ];
    const wrapper = mountList();

    expect(headings(wrapper)).toEqual([
      'Paragraph 6',
      'Paragraphs 9, 11',
      'Boxes and other media',
    ]);
    const rows = wrapper.findAllComponents(MediaItemRow);
    // The row leaves out the number that its heading gives.
    expect(rows.map((row) => row.props('paragraphInHeading'))).toEqual([
      false,
      true,
      true,
      false,
      false,
      false,
    ]);

    rows[1]?.vm.$emit('update:tag', { type: 'paragraph', value: 7 });
    await nextTick();
    expect(headings(wrapper)).toEqual([
      'Paragraph 7',
      'Paragraphs 9, 11',
      'Boxes and other media',
    ]);
  });

  it("lists the media without headings when the program can't be used", () => {
    day().program = {
      ...PROGRAM,
      parts: 'broken',
    } as unknown as DateInfo['program'];
    const wrapper = mountList();
    expect(headings(wrapper)).toEqual([]);
    expect(wrapper.get('.sortable-media').element.children).toHaveLength(4);
  });

  it('has one element per item, as the drag and drop needs', async () => {
    day().program = PROGRAM;
    const wrapper = mountList();
    await nextTick();
    expect(wrapper.get('.sortable-media').element.children).toHaveLength(4);
  });

  it('opens only the study, then keeps the groups as they were left', async () => {
    const wrapper = mountList();
    expect(expanded(wrapper)).toEqual([false, true]);

    const [cited, study] = wrapper.findAllComponents(MediaGroup);
    cited?.vm.$emit('update:expanded', true);
    study?.vm.$emit('update:expanded', false);
    await nextTick();
    wrapper.unmount();

    expect(expanded(mountList())).toEqual([true, false]);
  });
});

describe('MediaList parts shown from Zoom', () => {
  const rows = (wrapper: ReturnType<typeof mountList>) =>
    wrapper.findAll('.media-part-heading--alone').map((row) => row.text());
  const zoomButton = (wrapper: ReturnType<typeof mountList>, part: string) =>
    wrapper.get(`button[aria-label$=": ${part}"]`);
  const settings = () => {
    const values = useCongregationSettingsStore().congregations[CONG_ID];
    if (!values) throw new Error('No settings');
    return values;
  };

  beforeEach(() => {
    meetingDay.midweek = true;
    useZoomOnTvStore().reset();
    useCurrentStateStore().mediaWindowVisible = true;
    settings().enableMediaDisplayButton = true;
    settings().zoomEnable = true;
    day().program = {
      ...PROGRAM,
      parts: [
        { begin: 1, end: 9, minutes: 5, part: 'lac-1', title: '6. No Media' },
        { begin: 10, end: 12, minutes: 10, part: 'lac-2', title: '7. A Talk' },
        { begin: 13, end: 15, minutes: 30, part: 'cbs', title: '8. A Study' },
      ],
    } as DateInfo['program'];
  });

  it('lists every part, one element per item still, each with its button', () => {
    const wrapper = mountList();
    expect(rows(wrapper)).toEqual([expect.stringContaining('6. No Media')]);
    expect(wrapper.findAll('.zoom-part-button')).toHaveLength(3);
    const { children } = wrapper.get('.sortable-media').element;
    expect(children).toHaveLength(4);
    // Before the media of the part after it.
    expect(children[0]?.textContent).toMatch(/6\. No Media.*7\. A Talk/);
  });

  it('lists every part without Zoom too, with no buttons', () => {
    settings().zoomEnable = false;
    const wrapper = mountList();
    expect(rows(wrapper)).toEqual([expect.stringContaining('6. No Media')]);
    expect(wrapper.findAll('.zoom-part-button')).toHaveLength(0);
    expect(headings(wrapper)).toHaveLength(3);
  });

  it("shows Zoom on the TV, then the media display again, from a part's title", async () => {
    const wrapper = mountList();
    await zoomButton(wrapper, '7. A Talk').trigger('click');

    expect(useCurrentStateStore().mediaWindowVisible).toBe(false);
    expect(useZoomOnTvStore().live?.part).toBe('lac-2');
    expect(wrapper.get('.media-part-heading.zoom-on-tv').text()).toContain(
      '7. A Talk',
    );
    // The band's other items are marked with it.
    expect(wrapper.findAll('.media-part--on-tv')).toHaveLength(3);

    const button = zoomButton(wrapper, '7. A Talk');
    expect(button.text()).toContain('Show media display');
    await button.trigger('click');
    expect(useCurrentStateStore().mediaWindowVisible).toBe(true);
    expect(wrapper.find('.zoom-on-tv').exists()).toBe(false);
    expect(wrapper.text()).toContain('Done at');
  });

  it("without the workbook, lists the parts picked and leaves the others to the header's menu", async () => {
    delete day().program;
    const wrapper = mountList();
    const header = wrapper.getComponent(MediaSectionHeader);
    expect(rows(wrapper)).toEqual([]);
    expect(header.props('otherZoomParts')?.map(({ part }) => part)).toContain(
      'lac-1',
    );

    day().zoomParts = [{ part: 'lac-1', section: 'lac' }];
    await nextTick();
    expect(rows(wrapper)).toHaveLength(1);
    expect(
      header.props('otherZoomParts')?.map(({ part }) => part),
    ).not.toContain('lac-1');
  });

  it('gives the header the button of a part that is its whole section', async () => {
    meetingDay.midweek = false;
    const [section] = day().mediaSections;
    if (!section) throw new Error('No section');
    section.config.uniqueId = 'pt';
    const wrapper = mountList();
    const header = wrapper.getComponent(MediaSectionHeader);
    expect(header.props('zoomPart')?.part).toBe('public-talk');
    expect(rows(wrapper)).toEqual([]);

    useZoomOnTvStore().start(day(), { part: 'public-talk', section: 'pt' });
    await nextTick();
    expect(wrapper.classes()).toContain('media-section--on-tv');
    expect(header.props('isZoomOnTv')).toBe(true);
  });

  it('lists the media without buttons when the parts cannot be read', () => {
    day().zoomParts = 'broken' as unknown as DateInfo['zoomParts'];
    const wrapper = mountList();
    expect(wrapper.findAll('.zoom-part-button')).toHaveLength(0);
    expect(headings(wrapper)).toHaveLength(2);
  });
});
