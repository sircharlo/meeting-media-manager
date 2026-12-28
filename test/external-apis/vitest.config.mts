import { quasar, transformAssetUrls } from '@quasar/vite-plugin';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';

import baseConfig from '../../vitest.config.mjs';

// Asks the external APIs M³ depends on, for real. It's deliberately not one
// of the projects in the main Vitest config, so `yarn test:unit` and the
// regular CI never run it; only the weekly check does
// (.github/workflows/external-apis.yml). The unit tests of its own code
// (*.test.ts here) are in the `quasar` project.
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
    env: { VITEST: 'true' },
    environment: './test/external-apis/environment.ts',
    include: ['test/external-apis/**/*.live.ts'],
    reporters: ['default'],
    server: { deps: { inline: ['fs-extra', 'graceful-fs'] } },
    setupFiles: 'test/external-apis/setup.ts',
    testTimeout: 600_000,
  },
});
