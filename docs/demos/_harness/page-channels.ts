// The app's windows talk over BroadcastChannels, by name: the media list
// tells the media window where to seek, say. In a demo, those "windows" are
// one page (see media-window.ts), and a channel's messages stay in it, as
// they stay in one M³: two demos open on the site at once (the docs page's,
// and the one it opened in a new tab) never play each other's media. Loaded
// before the app's modules (see each demo's main.ts), which open channels.

const page = globalThis.crypto.randomUUID();

class PageBroadcastChannel extends BroadcastChannel {
  constructor(name: string) {
    super(`${name} ${page}`);
  }
}

globalThis.BroadcastChannel = PageBroadcastChannel;
