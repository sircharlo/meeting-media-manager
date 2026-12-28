import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite';
import { quasar, transformAssetUrls } from '@quasar/vite-plugin';
import vue from '@vitejs/plugin-vue';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

// The docs' interactive demos: small pages that run the app's own components
// (src/) in a browser, built into the docs' public folder, where the docs
// pages show them in an iframe (see docs/.vitepress/theme/components). One
// folder per demo, each an entry below; docs/demos/_harness has what they
// share. `yarn docs:demos:build` builds them (docs:build and docs:dev do it
// first), and `yarn docs:demos:smoke` clicks through them in a browser.

const repo = (path = '') =>
  fileURLToPath(new URL(`../../${path}`, import.meta.url));
const here = (path = '') =>
  fileURLToPath(new URL(`./${path}`, import.meta.url));

const pkg = JSON.parse(readFileSync(repo('package.json'), 'utf8')) as {
  name: string;
  productName: string;
  version: string;
};

/** The demos, by their folder. */
export const DEMOS = ['main-window', 'media-list', 'zoom-display-setup'];

// What the Quasar CLI defines for the app (see quasar.config.ts), without
// anything that reports or updates: no Sentry DSN, no repository.
const env = {
  APP_ID: 'sircharlo.meeting-media-manager',
  APP_NAME: pkg.name,
  IS_BETA: false,
  IS_DEV: false,
  IS_TEST: false,
  MSIX_IDENTITY_NAME: '',
  MSIX_PUBLISHER: '',
  PRODUCT_NAME: pkg.productName,
  repository: '',
  SENTRY_DSN: '',
  version: pkg.version,
};

export default defineConfig({
  base: './',
  build: {
    chunkSizeWarningLimit: 2500,
    emptyOutDir: true,
    outDir: repo('docs/src/public/demos'),
    rollupOptions: {
      input: Object.fromEntries(
        DEMOS.map((demo) => [demo, here(`${demo}/index.html`)]),
      ),
    },
    target: 'es2022',
  },
  define: Object.fromEntries(
    Object.entries(env).map(([key, value]) => [
      `import.meta.env.${key}`,
      JSON.stringify(value),
    ]),
  ),
  plugins: [
    vue({ features: { optionsAPI: false }, template: { transformAssetUrls } }),
    quasar({ sassVariables: repo('src/css/quasar.variables.scss') }),
    // The app's catalogs, precompiled as the app has them.
    VueI18nPlugin({ include: [repo('src/i18n/**')] }),
  ],
  resolve: {
    alias: [
      // The app's i18n, with the page's language only (see _harness/i18n.ts).
      {
        find: /^(src\/)?boot\/i18n$/,
        replacement: here('_harness/i18n.ts'),
      },
      // Big libraries for what the demos never do (reading PDFs, fonts):
      // left out of their download (see _harness/stubs).
      { find: /^fontkit$/, replacement: here('_harness/stubs/fontkit.ts') },
      { find: /^pdf-parse$/, replacement: here('_harness/stubs/pdf-parse.ts') },
      // The Quasar CLI's own alias (boot files' defineBoot).
      { find: '#q-app', replacement: '@quasar/app-vite' },
      // The app's aliases (see quasar.config.ts).
      ...Object.entries({
        app: '',
        assets: 'src/assets',
        boot: 'src/boot',
        components: 'src/components',
        layouts: 'src/layouts',
        pages: 'src/pages',
        src: 'src',
        stores: 'src/stores',
      }).map(([find, path]) => ({ find, replacement: repo(path) })),
    ],
  },
  root: here(),
});
