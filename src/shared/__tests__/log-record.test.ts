import { serializeLogRecord, stringifyLogValue } from 'src/shared/log-record';
import { describe, expect, it } from 'vitest';

describe('serializeLogRecord', () => {
  it('keeps a text message and its prefix as they are', () => {
    expect(
      serializeLogRecord({
        details: [],
        level: 'warn',
        message: 'Slow download',
        prefix: 'electronDownloads',
        time: 5,
      }),
    ).toEqual({
      level: 'warn',
      message: 'Slow download',
      prefix: 'electronDownloads',
      time: 5,
    });
  });

  it('writes an error with its code, stack and cause', () => {
    const cause = Object.assign(new Error('EACCES: permission denied'), {
      code: 'EACCES',
      syscall: 'open',
    });
    const error = new Error('Could not save', { cause });
    error.stack = 'Error: Could not save\n    at save (app.js:1:1)';
    const entry = serializeLogRecord({
      details: [],
      level: 'error',
      message: error,
      time: 1,
    });
    const written = JSON.parse(entry.message) as Record<string, unknown>;

    expect(written).toMatchObject({
      cause: {
        code: 'EACCES',
        message: 'EACCES: permission denied',
        syscall: 'open',
      },
      message: 'Could not save',
      name: 'Error',
    });
    expect(written.stack).toBe(error.stack);
  });

  it('writes one detail alone, and several as a list', () => {
    const one = serializeLogRecord({
      details: [{ count: 2 }],
      level: 'log',
      message: 'm',
      time: 1,
    });
    const several = serializeLogRecord({
      details: ['a', 3],
      level: 'log',
      message: 'm',
      time: 1,
    });

    expect(one.details).toBe('{"count":2}');
    expect(several.details).toBe('["a",3]');
  });

  it('cuts what is too long', () => {
    const entry = serializeLogRecord({
      details: ['x'.repeat(9_000)],
      level: 'log',
      message: 'y'.repeat(2_500),
      time: 1,
    });

    expect(entry.message).toBe(`${'y'.repeat(2_000)}… [500 more characters]`);
    expect(entry.details).toMatch(/… \[\d+ more characters\]$/);
    expect(entry.details?.length).toBeLessThan(8_100);
  });
});

describe('stringifyLogValue', () => {
  it("hides private keys' values", () => {
    expect(
      stringifyLogValue({
        congregationName: 'Smithtown',
        item: { note: 'For Jane', title: 'Family photo', type: 'divider' },
        obsPassword: 'hunter2',
      }),
    ).toBe(
      '{"congregationName":"[redacted]","item":{"note":"[redacted]","title":"[redacted]","type":"divider"},"obsPassword":"[redacted]"}',
    );
  });

  it('marks cycles, but not an object seen twice', () => {
    const shared = { id: 1 };
    const looped: Record<string, unknown> = { shared };
    looped.self = looped;

    expect(stringifyLogValue({ a: shared, b: shared })).toBe(
      '{"a":{"id":1},"b":{"id":1}}',
    );
    expect(stringifyLogValue(looped)).toBe(
      '{"shared":{"id":1},"self":"[circular]"}',
    );
  });

  it('shortens long lists, deep values, maps, sets and binary data', () => {
    const deep = { a: { b: { c: { d: { e: { f: 1 } } } } } };
    const written = JSON.parse(
      stringifyLogValue({
        bytes: new Uint8Array(8),
        deep,
        list: Array.from({ length: 52 }, (_, index) => index),
        map: new Map([['k', 'v']]),
        set: new Set(['s']),
      }),
    ) as Record<string, unknown>;

    expect(written.bytes).toBe('[Uint8Array, 8 bytes]');
    expect(written.deep).toEqual({ a: { b: { c: { d: '[…]' } } } });
    expect((written.list as unknown[]).at(-1)).toBe('[2 more]');
    expect(written.map).toEqual({ k: 'v' });
    expect(written.set).toEqual(['s']);
  });
});
