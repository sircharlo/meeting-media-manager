// The Electron API shim first: the app's modules read it as they load.
import '../_harness/electron-api-shim';

const { startDemo } = await import('../_harness/start-demo');
const { default: ZoomDisplaySetupScene } =
  await import('./ZoomDisplaySetupScene.vue');
await startDemo(ZoomDisplaySetupScene);
