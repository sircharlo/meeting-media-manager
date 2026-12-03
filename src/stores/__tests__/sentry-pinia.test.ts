import type * as SentryCore from '@sentry/core';

import { createPinia, defineStore, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { computed, createApp, ref } from 'vue';

import { createSentryPiniaPlugin } from '../sentry-pinia';

const { addBreadcrumb, processors } = vi.hoisted(() => ({
  addBreadcrumb: vi.fn(),
  processors: [] as ((event: SentryCore.Event) => SentryCore.Event)[],
}));

vi.mock('@sentry/core', async (importOriginal) => ({
  ...(await importOriginal<typeof SentryCore>()),
  addBreadcrumb,
  getGlobalScope: () => ({
    addEventProcessor: (
      processor: (event: SentryCore.Event) => SentryCore.Event,
    ) => processors.push(processor),
  }),
}));

// Like the media window's position reports and a media item's lookups.
const usePlayerStore = defineStore('player', () => {
  const position = ref(0);
  const problems = ref<string[]>([]);
  const problemFor = (path: string) => problems.value.includes(path);
  const setPosition = (value: number) => {
    position.value = value;
  };
  return { position, problemFor, problems, setPosition };
});

const useOtherStore = defineStore('other', () => ({ value: ref('x') }));

const setUp = () => {
  const pinia = createPinia();
  pinia.use(
    createSentryPiniaPlugin({
      actionTransformer: (action) => (action === 'problemFor' ? null : action),
      // Reads everything, as the redaction does.
      stateTransformer: (state) => JSON.parse(JSON.stringify(state)),
    }),
  );
  // Pinia only applies plugins once installed into an app.
  createApp({}).use(pinia);
  setActivePinia(pinia);
  return usePlayerStore();
};

/** What the plugin's event processor makes of an event about to be sent. */
const send = (event: SentryCore.Event) => {
  const [processor] = processors;
  if (!processor) throw new Error('No event processor was added');
  return processor(event);
};

beforeEach(() => {
  addBreadcrumb.mockClear();
  processors.length = 0;
});

describe('createSentryPiniaPlugin', () => {
  it("doesn't make a computed that calls an action track the stores' state", () => {
    const store = setUp();
    let evaluations = 0;
    const hasProblem = computed(() => {
      evaluations++;
      return store.problemFor('a.mp4');
    });

    expect(hasProblem.value).toBe(false);
    store.setPosition(12.5);
    store.setPosition(13);
    expect(hasProblem.value).toBe(false);
    expect(evaluations).toBe(1);

    // Its own dependencies still count.
    store.problems.push('a.mp4');
    expect(hasProblem.value).toBe(true);
    expect(evaluations).toBe(2);
  });

  it('leaves a breadcrumb for each action the transformer names', () => {
    const store = setUp();

    store.setPosition(4);
    store.problemFor('a.mp4');

    expect(addBreadcrumb).toHaveBeenCalledTimes(1);
    expect(addBreadcrumb).toHaveBeenCalledWith({
      category: 'pinia.action',
      level: 'info',
      message: 'Store: player | Action: setPosition',
    });
  });

  it("sends the stores' state, as the transformer gives it, when an event is sent", () => {
    const store = setUp();
    useOtherStore();
    store.setPosition(7);

    // One processor for the app's Pinia, whatever the number of stores.
    expect(processors).toHaveLength(1);
    const event = send({ contexts: { os: { name: 'Windows' } } });

    expect(event.contexts).toEqual({
      os: { name: 'Windows' },
      state: {
        state: {
          type: 'pinia',
          value: {
            other: { value: 'x' },
            player: { position: 7, problems: [] },
          },
        },
      },
    });
  });

  it('reads the state when the event is sent, not at the last action', () => {
    const store = setUp();
    store.setPosition(1);
    store.position = 99;

    const event = send({});

    expect(event.contexts?.state?.state).toMatchObject({
      value: { player: { position: 99 } },
    });
  });
});
