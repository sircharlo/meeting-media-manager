import type {
  DemoMediaDisplayMessage,
  DemoMediaWindowMessage,
} from './protocol';

// The docs page around a demo: same origin, the demo in an iframe there.
// Opened on its own (a link to it), the demo is its own parent, and nothing
// listens to what it says: it shows its own TV (see DemoTvDock.vue).

/** Whether the demo was opened on its own, not on a docs page. */
export const isOnItsOwn = () => globalThis.parent === globalThis.self;

/** Tells the docs page something (see protocol.ts). */
export const tellDocsPage = (
  message: DemoMediaDisplayMessage | DemoMediaWindowMessage,
) => {
  globalThis.parent.postMessage(message, globalThis.location.origin);
};

/** What the docs page tells the demo, from that page only. */
export const listenToDocsPage = (listener: (data: unknown) => void) => {
  globalThis.addEventListener('message', (event: MessageEvent<unknown>) => {
    if (event.origin !== globalThis.location.origin) return;
    if (event.source !== globalThis.parent) return;
    listener(event.data);
  });
};
