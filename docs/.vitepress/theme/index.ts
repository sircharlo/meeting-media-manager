// https://vitepress.dev/guide/custom-theme
import type { Theme } from 'vitepress';

import '@fontsource-variable/noto-sans';
import DefaultTheme from 'vitepress/theme-without-fonts';
import { defineAsyncComponent, defineComponent, h } from 'vue';

import AppPicture from './components/AppPicture.vue';
import DownloadPicker from './components/DownloadPicker.vue';
import HomePage from './components/HomePage.vue';
import ZoomFilesGuide from './components/ZoomFilesGuide.vue';
import { useMovedSections } from './moved-sections.ts';
import './style.css';

export default {
  enhanceApp({ app }) {
    app.component('AppPicture', AppPicture);
    app.component('DownloadPicker', DownloadPicker);
    app.component('ZoomFilesGuide', ZoomFilesGuide);
    // The interactive demos (docs/demos), for the pages that show one: loaded
    // with those pages only.
    app.component(
      'ZoomSetupDemo',
      defineAsyncComponent(() => import('./components/ZoomSetupDemo.vue')),
    );
  },
  extends: DefaultTheme,
  // https://vitepress.dev/guide/extending-default-theme#layout-slots
  Layout: defineComponent(() => {
    useMovedSections();
    return () =>
      h(DefaultTheme.Layout, null, { 'home-hero-before': () => h(HomePage) });
  }),
} satisfies Theme;
