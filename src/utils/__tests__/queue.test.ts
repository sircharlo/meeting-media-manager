import { describe, expect, it } from 'vitest';

import { createSharedLock } from '../queue';

/** A task that runs until it's finished by hand, noting when it starts and ends. */
const controlledTask = (name: string, events: string[]) => {
  let finish: () => void = () => undefined;
  const done = new Promise<void>((resolve) => {
    finish = resolve;
  });
  const run = async () => {
    events.push(`${name} start`);
    await done;
    events.push(`${name} end`);
    return name;
  };
  return { finish, run };
};

const settle = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 0);
  });

describe('createSharedLock', () => {
  it('runs shared tasks side by side', async () => {
    const lock = createSharedLock();
    const events: string[] = [];
    const a = controlledTask('a', events);
    const b = controlledTask('b', events);

    const results = Promise.all([lock.shared(a.run), lock.shared(b.run)]);
    await settle();
    expect(events).toEqual(['a start', 'b start']);

    a.finish();
    b.finish();
    expect(await results).toEqual(['a', 'b']);
  });

  it('runs an exclusive task once the shared ones running are done, and holds back new ones', async () => {
    const lock = createSharedLock();
    const events: string[] = [];
    const a = controlledTask('a', events);
    const retry = controlledTask('retry', events);
    const b = controlledTask('b', events);

    const first = lock.shared(a.run);
    await settle();
    const alone = lock.exclusive(retry.run);
    await settle();
    const next = lock.shared(b.run);
    await settle();
    // The retry waits for a; b waits for the retry.
    expect(events).toEqual(['a start']);

    a.finish();
    await first;
    await settle();
    expect(events).toEqual(['a start', 'a end', 'retry start']);

    retry.finish();
    expect(await alone).toBe('retry');
    await settle();
    expect(events.at(-1)).toBe('b start');

    b.finish();
    expect(await next).toBe('b');
  });

  it('runs exclusive tasks one at a time, in order, even when one fails', async () => {
    const lock = createSharedLock();
    const events: string[] = [];
    const first = controlledTask('first', events);
    const second = controlledTask('second', events);

    const failing = lock.exclusive(async () => {
      events.push('failing');
      throw new Error('read failed');
    });
    const one = lock.exclusive(first.run);
    const two = lock.exclusive(second.run);

    await expect(failing).rejects.toThrow('read failed');
    await settle();
    expect(events).toEqual(['failing', 'first start']);

    first.finish();
    await one;
    await settle();
    expect(events).toEqual([
      'failing',
      'first start',
      'first end',
      'second start',
    ]);

    second.finish();
    expect(await two).toBe('second');

    // And shared tasks run again afterwards.
    expect(await lock.shared(async () => 'shared')).toBe('shared');
  });
});
