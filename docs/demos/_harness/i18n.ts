import { createI18n } from 'vue-i18n';

// Stands in for the app's boot/i18n in the demos (see vite.config.mts): the
// one instance the app's components and helpers all use, but with only the
// page's language and English loaded (see messages.ts), rather than every
// language's catalog in each visitor's download.
export const i18n = createI18n({
  fallbackLocale: 'en',
  legacy: false,
  locale: 'en',
  messages: {},
});
