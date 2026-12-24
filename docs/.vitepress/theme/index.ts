// https://vitepress.dev/guide/custom-theme
import type { Theme } from 'vitepress';

import DefaultTheme from 'vitepress/theme';
import { defineAsyncComponent, h } from 'vue';

import './style.css';

export default {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  enhanceApp({ app, router, siteData }) {
    // The interactive demos (docs/demos), for the pages that show one: loaded
    // with those pages only.
    app.component(
      'ZoomSetupDemo',
      defineAsyncComponent(() => import('./components/ZoomSetupDemo.vue')),
    );
  },
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
    });
  },
} satisfies Theme;
