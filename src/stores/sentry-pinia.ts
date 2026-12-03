import type { Pinia, PiniaPlugin } from 'pinia';

import {
  addBreadcrumb,
  type Event,
  getClient,
  getGlobalScope,
  setNormalizationDepthOverrideHint,
} from '@sentry/core';

interface SentryPiniaOptions {
  /** The name to record for an action, or null to leave no breadcrumb. */
  actionTransformer: (action: string) => null | string;
  /** The state to send with a report (e.g. with private values redacted). */
  stateTransformer: (state: State) => State;
}

type State = Record<string, unknown>;

/**
 * Adds every store's state, as `stateTransformer` gives it, to an event, in
 * the same "state" context as `@sentry/vue`'s plugin.
 * @param event The event about to be sent
 * @param pinia The app's Pinia
 * @param stateTransformer Turns the stores' state into what is sent
 * @returns The event
 */
const addPiniaState = (
  event: Event,
  pinia: Pinia,
  stateTransformer: SentryPiniaOptions['stateTransformer'],
) => {
  try {
    const states: State = {};
    for (const storeId of Object.keys(pinia.state.value)) {
      states[storeId] = pinia.state.value[storeId];
    }
    const state = {
      ...event.contexts?.state,
      state: { type: 'pinia', value: stateTransformer(states) },
    };
    // Deeper than the default, like @sentry/vue's plugin: the stores'
    // settings sit a few levels down.
    const normalizeDepth = getClient()?.getOptions().normalizeDepth || 3;
    setNormalizationDepthOverrideHint(state, 3 + normalizeDepth);
    event.contexts = { ...event.contexts, state };
  } catch {
    // Sent without the state rather than not at all.
  }
  return event;
};

/**
 * Sentry's Pinia integration: a breadcrumb for each action, and the stores'
 * state with each report.
 *
 * `@sentry/vue`'s createSentryPiniaPlugin read, transformed and stored the
 * whole state after every action instead, synchronously, inside the action.
 * An action called from a computed or a render (each media item's
 * problemFor/jobForItem lookups) therefore made that computed track every
 * value the redaction read: during playback, each position update had every
 * media item re-evaluate its lookups, and redact the whole state twice. Here
 * an action only leaves its breadcrumb, and the state is read when an event
 * is about to be sent.
 * @param options How to name actions, and what state to send
 * @returns The Pinia plugin
 */
export const createSentryPiniaPlugin = (
  options: SentryPiniaOptions,
): PiniaPlugin => {
  const piniasWithState = new WeakSet<Pinia>();

  return ({ pinia, store }) => {
    if (!piniasWithState.has(pinia)) {
      piniasWithState.add(pinia);
      getGlobalScope().addEventProcessor((event) =>
        addPiniaState(event, pinia, options.stateTransformer),
      );
    }

    store.$onAction(({ after, name }) => {
      after(() => {
        const action = options.actionTransformer(name);
        if (action === null) return;
        addBreadcrumb({
          category: 'pinia.action',
          level: 'info',
          message: `Store: ${store.$id} | Action: ${action}`,
        });
      });
    });
  };
};
