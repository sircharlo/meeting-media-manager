import type PQueue from 'p-queue';

export const createQueue = async (concurrency: number): Promise<PQueue> => {
  const { default: PQueue } = await import('p-queue');
  return new PQueue({ concurrency });
};

/**
 * Lets tasks run side by side (`shared`) except one that must run alone
 * (`exclusive`): it waits for the shared tasks already running, and the
 * ones that start meanwhile wait for it. Exclusive tasks run one at a time,
 * in the order they were asked for.
 */
export const createSharedLock = () => {
  let running = 0;
  let exclusiveRunning = false;
  let exclusiveTurns: Promise<unknown> = Promise.resolve();
  let waitingShared: (() => void)[] = [];
  let sharedDrained: (() => void) | undefined;

  const shared = async <T>(task: () => Promise<T>): Promise<T> => {
    if (exclusiveRunning) {
      // Counted in by the exclusive task as it lets this one go.
      await new Promise<void>((resolve) => {
        waitingShared.push(resolve);
      });
    } else {
      running += 1;
    }
    try {
      return await task();
    } finally {
      running -= 1;
      if (!running) sharedDrained?.();
    }
  };

  const releaseWaitingShared = () => {
    exclusiveRunning = false;
    const released = waitingShared;
    waitingShared = [];
    // Counted now, so that a next exclusive task waits for them too.
    running += released.length;
    for (const resolve of released) resolve();
  };

  const exclusive = <T>(task: () => Promise<T>): Promise<T> => {
    const turn = exclusiveTurns.then(async () => {
      exclusiveRunning = true;
      try {
        if (running) {
          await new Promise<void>((resolve) => {
            sharedDrained = resolve;
          });
        }
        sharedDrained = undefined;
        return await task();
      } finally {
        releaseWaitingShared();
      }
    });
    exclusiveTurns = turn.catch(() => undefined);
    return turn;
  };

  return { exclusive, shared };
};
