import type { ClockState } from 'src/types';

import { flushPromises } from '@vue/test-utils';
import { clockState } from 'src/utils/correct-time';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

vi.mock('src/helpers/error-catcher', () => ({ errorCatcher: vi.fn() }));

const RIGHT: ClockState = { correctionMs: 0, tooFarOff: false };
const SLOW: ClockState = { correctionMs: 240_000, tooFarOff: false };

let sendState: (state: ClockState) => void = () => undefined;
const getClockState = vi.fn(async () => RIGHT);

const boot = async () => {
  const { default: run } = await import('../clock');
  await (run as unknown as () => Promise<void>)();
};

beforeEach(() => {
  clockState.value = RIGHT;
  vi.stubGlobal('electronApi', {
    getClockState,
    onClockStateChanged: (callback: typeof sendState) => {
      sendState = callback;
      return () => undefined;
    },
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  clockState.value = RIGHT;
});

it('learns what is known already, as the timer window opens', async () => {
  getClockState.mockResolvedValueOnce(SLOW);
  await boot();
  await flushPromises();
  expect(clockState.value).toEqual(SLOW);
});

it('follows what the main process finds out later', async () => {
  await boot();
  await flushPromises();
  sendState(SLOW);
  expect(clockState.value).toEqual(SLOW);
  sendState(RIGHT);
  expect(clockState.value).toEqual(RIGHT);
});

it("goes by the computer's clock when the main process can't tell", async () => {
  getClockState.mockRejectedValueOnce(new Error('no handler'));
  await boot();
  await flushPromises();
  expect(clockState.value).toEqual(RIGHT);
});
