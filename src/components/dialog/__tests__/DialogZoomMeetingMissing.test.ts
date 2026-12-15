import type * as ZoomHelpers from 'src/helpers/zoom';
import type * as ZoomMeetingDay from 'src/helpers/zoom-meeting-day';

import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import ConfirmDialog from 'components/dialog/ConfirmDialog.vue';
import { useZoomStateStore } from 'stores/zoom-state';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import DialogZoomMeetingMissing from '../DialogZoomMeetingMissing.vue';

const zoom = vi.hoisted(() => ({
  getZoomMeetingIdToOpen: vi.fn<() => null | string>(),
  getZoomMeetingState: vi.fn(async () => null),
  openMissingZoomMeeting: vi.fn(),
}));
vi.mock('src/helpers/zoom', async (importOriginal) => ({
  ...(await importOriginal<typeof ZoomHelpers>()),
  getZoomMeetingIdToOpen: zoom.getZoomMeetingIdToOpen,
  getZoomMeetingState: zoom.getZoomMeetingState,
}));
vi.mock('src/helpers/zoom-meeting-day', async (importOriginal) => ({
  ...(await importOriginal<typeof ZoomMeetingDay>()),
  openMissingZoomMeeting: zoom.openMissingZoomMeeting,
}));

const router = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock('vue-router', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  useRouter: () => router,
}));

installQuasarPlugin();
// The store's actions are what opens and closes it, so they must really run.
installPinia({ stubActions: false });

let wrapper: VueWrapper;

const mountWarning = async () => {
  wrapper = mount(DialogZoomMeetingMissing, {
    global: { stubs: { BaseDialog: true } },
  });
  useZoomStateStore().showMissingMeeting();
  await flushPromises();
  return wrapper.getComponent(ConfirmDialog);
};

describe('DialogZoomMeetingMissing', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    zoom.getZoomMeetingIdToOpen.mockReturnValue('1234567890');
  });

  afterEach(() => {
    vi.useRealTimers();
    useZoomStateStore().$reset();
    wrapper.unmount();
  });

  it('offers to open the meeting', async () => {
    const dialog = await mountWarning();
    expect(dialog.props('modelValue')).toBe(true);
    expect(dialog.props('confirmLabel')).toBe('Launch Zoom meeting');

    dialog.vm.$emit('confirm');
    expect(zoom.openMissingZoomMeeting).toHaveBeenCalledOnce();
    expect(router.push).not.toHaveBeenCalled();
  });

  it('offers the meeting ID setting when M³ has none to open', async () => {
    zoom.getZoomMeetingIdToOpen.mockReturnValue(null);
    const dialog = await mountWarning();
    expect(dialog.props('confirmLabel')).toBe('Go to Settings');

    dialog.vm.$emit('confirm');
    await flushPromises();
    expect(router.push).toHaveBeenCalledExactlyOnceWith(
      '/settings/zoomMeetingManagerMeetingId',
    );
    expect(zoom.openMissingZoomMeeting).not.toHaveBeenCalled();
    expect(dialog.props('modelValue')).toBe(false);
  });

  it('closes on Close, or once the meeting is open in Zoom', async () => {
    const dialog = await mountWarning();
    dialog.vm.$emit('cancel');
    await flushPromises();
    expect(dialog.props('modelValue')).toBe(false);

    const zoomState = useZoomStateStore();
    zoomState.showMissingMeeting();
    zoomState.setMeeting({ found: false, sharing: false });
    await flushPromises();
    expect(dialog.props('modelValue')).toBe(true);
    zoomState.setMeeting({ found: true, sharing: false });
    await flushPromises();
    expect(dialog.props('modelValue')).toBe(false);
  });

  it('looks at Zoom while it shows, but not during a run', async () => {
    vi.useFakeTimers();
    await mountWarning();
    const zoomState = useZoomStateStore();
    await vi.advanceTimersByTimeAsync(5000);
    expect(zoom.getZoomMeetingState).toHaveBeenCalledTimes(1);

    zoomState.runDepth = 1;
    await vi.advanceTimersByTimeAsync(10_000);
    expect(zoom.getZoomMeetingState).toHaveBeenCalledTimes(1);

    zoomState.runDepth = 0;
    await vi.advanceTimersByTimeAsync(5000);
    expect(zoom.getZoomMeetingState).toHaveBeenCalledTimes(2);

    zoomState.closeMissingMeeting();
    await vi.advanceTimersByTimeAsync(30_000);
    expect(zoom.getZoomMeetingState).toHaveBeenCalledTimes(2);
  });
});
