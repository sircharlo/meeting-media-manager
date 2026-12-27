// The Electron API shim and the page's own BroadcastChannels first: the
// app's modules read the one, and open the others, as they load.
import '../_harness/electron-api-shim';
import '../_harness/page-channels';

const { startDemo } = await import('../_harness/start-demo');
const { default: MainWindowScene } = await import('./MainWindowScene.vue');
await startDemo(MainWindowScene, { tv: false });
