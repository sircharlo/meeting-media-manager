import { quasar, transformAssetUrls } from '@quasar/vite-plugin';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';

import baseConfig from '../../vitest.config.mjs';

// Zoom's windows differ too much for one suite: these work each system's own.
const SUITES_OF_THE_OTHER_SYSTEM =
  process.platform === 'darwin'
    ? [
        'test/zoom-live/zoom-edge.live.test.ts',
        'test/zoom-live/zoom-share.live.test.ts',
      ]
    : ['test/zoom-live/zoom-mac.live.test.ts'];

// The live Zoom test drives the real Zoom desktop app on this computer (see
// test/zoom-live/README.md). It is deliberately not one of the projects in
// the main Vitest config, so `yarn test:unit` and the regular CI never run
// it; only the daily Zoom compatibility check does.
export default defineConfig({
  define: baseConfig.define,
  plugins: [
    vue({
      features: { optionsAPI: false },
      template: { transformAssetUrls },
    }),
    quasar({ sassVariables: 'src/quasar-variables.scss' }),
  ],
  resolve: baseConfig.resolve,
  test: {
    // The self-test's failures come as one list of steps: show all of it.
    chaiConfig: { truncateThreshold: 0 },
    env: { VITEST: 'true' },
    environment: 'happy-dom',
    // Lets happy-dom's fetch reach the local helper and participants
    // servers, which send no CORS headers.
    environmentOptions: {
      happyDOM: { settings: { fetch: { disableSameOriginPolicy: true } } },
    },
    exclude: SUITES_OF_THE_OTHER_SYSTEM,
    fileParallelism: false,
    hookTimeout: 180_000,
    include: ['test/zoom-live/**/*.live.test.ts'],
    // The daily CI check (.github/workflows/zoom-compat.yml) reads what
    // ci-reporter.ts writes.
    reporters: process.env.ZOOM_CI_REPORT
      ? ['default', './test/zoom-live/ci-reporter.ts']
      : ['default'],
    setupFiles: 'test/zoom-live/setup.ts',
    testTimeout: 900_000,
  },
});
