import '@fontsource-variable/noto-sans';
import 'quasar/src/css/index.sass';
import 'src/css/app.scss';
import 'src/css/mmm-icons.css';
import { createPinia } from 'pinia';
import { Dark, Dialog, LocalStorage, Notify, Quasar } from 'quasar';
import { mmmIconMapFn } from 'src/utils/icon-map';
import { useCurrentStateStore } from 'stores/current-state';
import { type Component, createApp, defineComponent, h } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';

import DemoTvDock from './DemoTvDock.vue';
import { isOnItsOwn, listenToDocsPage } from './docs-page';
import { i18n } from './i18n';
import { startMediaWindow } from './media-window';
import { isAppLanguage, loadMessages } from './messages';
import {
  DEMO_MESSAGES,
  type DemoDarkMessage,
  type DemoOptions,
  isDemoMessage,
  readDemoOptions,
} from './protocol';

// What every demo starts with: the app's framework set up as its main
// window has it (Quasar and its plugins, the mmm icons, Pinia, the app's
// i18n, a router on the media calendar), with the options from the demo's
// URL, and a stand-in for its media window (see media-window.ts). Never the
// app's boot files: no Sentry, no session log, nothing that sends anything
// anywhere. Pinia without its persistence plugin: nothing a visitor does is
// kept.

/** The page's options, from its URL (see protocol.ts). */
export const getDemoOptions = (): DemoOptions => {
  const options = readDemoOptions(globalThis.location.search);
  return isAppLanguage(options.lang) ? options : { ...options, lang: 'en' };
};

export const startDemo = async (
  root: Component,
  /** Whether the demo has a TV of its own when it's opened on its own. */
  { tv = true } = {},
) => {
  const options = getDemoOptions();
  await loadMessages(options.lang);
  document.documentElement.lang = options.lang;

  // The media calendar: the app's components look for it.
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { component: { render: () => null }, name: 'media-calendar', path: '/' },
    ],
  });
  await router.push('/');

  // The demo, its media window (see media-window.ts), and, opened on its
  // own, the TV (on a docs page, the page has it).
  const page = defineComponent(() => {
    const currentState = useCurrentStateStore();
    const display = startMediaWindow();
    return () => [
      h(root, { options }),
      tv && isOnItsOwn()
        ? h(DemoTvDock, {
            display,
            showsZoom: !currentState.mediaWindowVisible,
          })
        : null,
    ];
  });

  const app = createApp(page)
    .use(Quasar, {
      config: { dark: options.dark },
      plugins: { Dialog, LocalStorage, Notify },
    })
    .use(createPinia())
    .use(i18n)
    .use(router);
  // The app's icons, as its windows map Quasar's own onto them.
  app.config.globalProperties.$q.iconMapFn = mmmIconMapFn;
  app.mount('#q-app');

  // The docs page's theme, as it changes.
  listenToDocsPage((data) => {
    if (isDemoMessage<DemoDarkMessage>(data, DEMO_MESSAGES.dark)) {
      Dark.set(data.dark);
    }
  });
};
