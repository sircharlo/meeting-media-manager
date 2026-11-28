import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  __testables,
  closePairing,
  CODE_PERIOD_MS,
  getPairingState,
  GUESSING_ALERT_FAILURES,
  openPairing,
  setPairingListeners,
  tryPairing,
} from '../remote-view-pairing';

const openCode = () => {
  const state = openPairing();
  if (!state.open) throw new Error('Pairing did not open');
  return state;
};

const wrongCode = (code: string) => (code === '000000' ? '111111' : '000000');

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  __testables.reset();
  vi.useRealTimers();
});

describe('remote view pairing', () => {
  it('accepts no code while M3 shows none', () => {
    expect(tryPairing('10.0.0.5', { code: '123456' })).toEqual({
      error: 'closed',
    });
  });

  it('accepts the code with or without its space', () => {
    const { code } = openCode();
    expect(tryPairing('10.0.0.5', { code })).toEqual({ ok: true });
    expect(
      tryPairing('10.0.0.6', { code: `${code.slice(0, 3)} ${code.slice(3)}` }),
    ).toEqual({ ok: true });
  });

  it('changes the code every minute, and keeps the previous one working for a minute', () => {
    const changes: string[] = [];
    setPairingListeners({
      onChange: (state) => {
        if (state.open) changes.push(state.code);
      },
    });
    const first = openCode().code;

    vi.advanceTimersByTime(CODE_PERIOD_MS);
    const second = getPairingState();
    if (!second.open) throw new Error('Closed');
    expect(changes.at(-1)).toBe(second.code);
    // Read at the desk, typed at the lectern a little later.
    expect(tryPairing('10.0.0.5', { code: first })).toEqual({ ok: true });

    vi.advanceTimersByTime(CODE_PERIOD_MS);
    expect(tryPairing('10.0.0.6', { code: first })).toMatchObject({
      error: 'wrong',
    });
  });

  it('makes a device wait after 5 wrong codes in a minute', () => {
    const { code } = openCode();
    for (let i = 0; i < 4; i++) {
      expect(tryPairing('10.0.0.5', { code: wrongCode(code) })).toMatchObject({
        error: 'wrong',
        triesLeft: 4 - i,
      });
    }
    expect(tryPairing('10.0.0.5', { code: wrongCode(code) })).toMatchObject({
      error: 'locked',
    });
    // Even the right code waits; other devices don't.
    expect(tryPairing('10.0.0.5', { code })).toMatchObject({
      error: 'locked',
    });
    expect(tryPairing('10.0.0.9', { code })).toEqual({ ok: true });

    vi.advanceTimersByTime(60_000);
    const fresh = getPairingState();
    if (!fresh.open) throw new Error('Closed');
    expect(tryPairing('10.0.0.5', { code: fresh.code })).toEqual({ ok: true });
  });

  it('warns M3 when many wrong codes come in, naming where most came from', () => {
    const alerts: { address: string; failures: number }[] = [];
    setPairingListeners({ onGuessing: (alert) => alerts.push(alert) });
    const { code } = openCode();
    for (let i = 0; i < GUESSING_ALERT_FAILURES; i++) {
      const address = i < 6 ? '10.0.0.66' : `10.0.0.${70 + i}`;
      tryPairing(address, { code: wrongCode(code) });
    }
    expect(alerts).toEqual([
      { address: '10.0.0.66', failures: GUESSING_ALERT_FAILURES },
    ]);
  });

  it('ignores what is not a code', () => {
    openCode();
    expect(tryPairing('10.0.0.5', null)).toMatchObject({ error: 'wrong' });
    expect(tryPairing('10.0.0.5', { code: 123_456 })).toMatchObject({
      error: 'wrong',
    });
    expect(tryPairing('10.0.0.5', { code: 'abcdef' })).toMatchObject({
      error: 'wrong',
    });
  });

  it('stops pairing when M3 closes its screen, or after half an hour', () => {
    openCode();
    closePairing();
    expect(getPairingState()).toEqual({ open: false });

    openCode();
    vi.advanceTimersByTime(30 * 60_000);
    expect(getPairingState()).toEqual({ open: false });
  });
});
