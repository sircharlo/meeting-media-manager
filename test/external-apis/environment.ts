import { builtinEnvironments, type Environment } from 'vitest/runtime';

/** Node's own, which happy-dom replaces. */
export interface NodeNetwork {
  AbortSignal: typeof AbortSignal;
  fetch: typeof fetch;
}

// happy-dom, with Node's fetch kept: happy-dom's own caches answers, so asking
// again wouldn't tell whether an answer is still wrong.
const environment: Environment = {
  ...builtinEnvironments['happy-dom'],
  name: 'external-apis',
  setup: (global, options) => {
    const nodeNetwork: NodeNetwork = {
      AbortSignal: global.AbortSignal,
      fetch: global.fetch,
    };
    global.nodeNetwork = nodeNetwork;
    return builtinEnvironments['happy-dom'].setup(global, options);
  },
};

export default environment;
