import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { computed } from 'vue';

import {
  clockState,
  correctDate,
  correctNow,
  toClockTime,
  toCorrectTime,
} from '../correct-time';

const NOW = new Date(2026, 11, 15, 18, 56).getTime();
const FOUR_MINUTES = 4 * 60_000;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(NOW);
});

afterEach(() => {
  vi.useRealTimers();
  clockState.value = { correctionMs: 0, tooFarOff: false };
});

describe('the correct time', () => {
  it("is the computer clock's while nothing is known against it", () => {
    expect(correctNow()).toBe(NOW);
    expect(correctDate()).toEqual(new Date(NOW));
  });

  it('makes up for a clock that is off, both ways', () => {
    clockState.value = { correctionMs: FOUR_MINUTES, tooFarOff: false };
    expect(correctNow()).toBe(NOW + FOUR_MINUTES);
    expect(correctDate()).toEqual(new Date(2026, 11, 15, 19, 0));
    expect(toClockTime(toCorrectTime(NOW))).toBe(NOW);

    clockState.value = { correctionMs: -FOUR_MINUTES, tooFarOff: false };
    expect(correctNow()).toBe(NOW - FOUR_MINUTES);
  });

  it('updates what is computed from it when the correction changes', () => {
    const shown = computed(() => correctDate().getMinutes());
    expect(shown.value).toBe(56);
    clockState.value = { correctionMs: FOUR_MINUTES, tooFarOff: false };
    expect(shown.value).toBe(0);
  });
});
