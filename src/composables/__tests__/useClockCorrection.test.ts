import { mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { clockState } from 'src/utils/correct-time';
import { useAppSettingsStore } from 'stores/app-settings';
import { useDemoModeStore } from 'stores/demo-mode';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, nextTick } from 'vue';

import { useClockCorrection } from '../useClockCorrection';

const notifications = vi.hoisted(() => ({
  createTemporaryNotification:
    vi.fn<(props: { message: string; type: string }) => unknown>(),
}));
vi.mock('src/helpers/notifications', () => notifications);

installQuasarPlugin();
installPinia();

const MINUTE = 60_000;
const dismiss = vi.fn();
const setClockCorrection = vi.fn();
let wrapper: undefined | VueWrapper;

const start = () => {
  wrapper = mount(
    defineComponent({
      setup: () => {
        useClockCorrection();
        return () => null;
      },
    }),
  );
};

const learn = async (correctionMs: number, tooFarOff = false) => {
  clockState.value = { correctionMs, tooFarOff };
  await nextTick();
};

const messages = () =>
  notifications.createTemporaryNotification.mock.calls.map(
    ([props]) => props.message,
  );

const types = () =>
  notifications.createTemporaryNotification.mock.calls.map(
    ([props]) => props.type,
  );

beforeEach(() => {
  vi.clearAllMocks();
  notifications.createTemporaryNotification.mockReturnValue(dismiss);
  vi.spyOn(globalThis.electronApi, 'setClockCorrection').mockImplementation(
    setClockCorrection,
  );
  useAppSettingsStore().correctClock = true;
});

afterEach(() => {
  wrapper?.unmount();
  useDemoModeStore().enabled = false;
  clockState.value = { correctionMs: 0, tooFarOff: false };
  vi.restoreAllMocks();
});

describe('useClockCorrection', () => {
  it('is on from the start, and follows the setting', async () => {
    start();
    expect(setClockCorrection.mock.calls).toEqual([[true]]);

    useAppSettingsStore().correctClock = false;
    await nextTick();
    expect(setClockCorrection).toHaveBeenLastCalledWith(false);
  });

  it('is off in demo mode, whose clock is made up', async () => {
    useDemoModeStore().enabled = true;
    start();
    expect(setClockCorrection.mock.calls).toEqual([[false]]);

    useDemoModeStore().enabled = false;
    await nextTick();
    expect(setClockCorrection).toHaveBeenLastCalledWith(true);
  });

  it.each([4 * MINUTE + 8000, -(4 * MINUTE + 8000)])(
    'says how many minutes the clock is off (%i ms)',
    async (correctionMs) => {
      start();
      await learn(correctionMs);
      expect(messages()).toHaveLength(1);
      expect(messages()[0]).toContain('4 min off');
      // M³ took care of it: nothing to do.
      expect(types()).toEqual(['info']);
    },
  );

  it.each([
    [30_177, '30 s off'],
    [-89_600, '90 s off'],
    [2 * MINUTE, '2 min off'],
  ])('counts in seconds below two minutes (%i ms)', async (ms, offBy) => {
    start();
    await learn(ms);
    expect(messages()).toHaveLength(1);
    expect(messages()[0]).toContain(offBy);
  });

  it('says nothing when the clock is right', async () => {
    start();
    await learn(0);
    expect(messages()).toEqual([]);
  });

  it('tells when the clock is too far off to be corrected', async () => {
    start();
    await learn(0, true);
    expect(messages()).toHaveLength(1);
    expect(messages()[0]).toContain('time zone');
    expect(types()).toEqual(['warning']);
  });

  it('says it once, and takes it back once the clock is right', async () => {
    start();
    await learn(4 * MINUTE);
    await learn(5 * MINUTE);
    expect(messages()).toHaveLength(1);
    expect(dismiss).not.toHaveBeenCalled();

    await learn(0);
    expect(dismiss).toHaveBeenCalledOnce();
    expect(messages()).toHaveLength(1);
  });
});
