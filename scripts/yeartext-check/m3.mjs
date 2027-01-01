#!/usr/bin/env node
// Captures the yeartext as M³'s media window shows it at 1280x720, in each
// language of languages.json, to <out>/<code>.png. M³'s own code gets the
// texts and the fonts.
//
//   node scripts/yeartext-check/m3.mjs <out>
//
// Needs the app built with `yarn build:unpacked`. It makes a profile in the
// app's data folder, so it's for a throwaway machine only (GitHub's runners).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { _electron as electron } from 'playwright';

const [out] = process.argv.slice(2);
if (!out) throw new Error('Where to?');
if (process.env.CI !== 'true') {
  throw new Error('Only for a throwaway machine: it changes the app’s data.');
}
mkdirSync(out, { recursive: true });

const languages = JSON.parse(
  readFileSync(new URL('languages.json', import.meta.url), 'utf8'),
);
const main = fileURLToPath(
  new URL('../../dist/electron/UnPackaged/electron-main.js', import.meta.url),
);

// Not built into an installer, the app itself only knows Electron's version.
const { version } = JSON.parse(
  readFileSync(new URL('../../package.json', import.meta.url), 'utf8'),
);

const findWindow = async (app, isWanted) => {
  for (let attempt = 0; attempt < 120; attempt++) {
    const found = app.windows().find((page) => isWanted(page.url()));
    if (found) return found;
    await sleep(500);
  }
  const urls = app.windows().map((page) => page.url().split('#')[1]);
  throw new Error(`M³'s window didn't open, only: ${urls.join(', ')}`);
};

/**
 * A profile that downloads nothing but the yeartext. Its languages are given,
 * as the website doesn't give their list to a browser on GitHub's machines.
 */
const createProfile = (page) =>
  page.evaluate(async (known) => {
    const { $pinia, $router } =
      document.querySelector('#q-app').__vue_app__.config.globalProperties;
    const store = (id) => $pinia._s.get(id);
    store('jw-store').jwLanguages = {
      list: known.map(({ code, name, script, vernacularName }) => ({
        altSpellings: [],
        direction: script === 'ARABIC' ? 'rtl' : 'ltr',
        hasWebContent: true,
        isCounted: true,
        isSignLanguage: false,
        langcode: code,
        name,
        script,
        symbol: code.toLowerCase(),
        vernacularName,
      })),
      updated: new Date(),
    };
    const congregations = store('congregation-settings');
    const id = congregations.createCongregation();
    Object.assign(congregations.congregations[id], {
      congregationName: 'Yeartext check',
      disableMediaFetching: true,
      enableMediaDisplayButton: true,
      lang: 'E',
    });
    store('current-state').setCongregation(id);
    await $router.push('/media-calendar');
  }, languages);

/** Switches to a language, and gives its yeartext as M³ got it. */
const getYeartext = (page, code) =>
  page.evaluate(async (lang) => {
    const { $pinia } =
      document.querySelector('#q-app').__vue_app__.config.globalProperties;
    const state = $pinia._s.get('current-state');
    const jw = $pinia._s.get('jw-store');
    state.currentSettings.lang = lang;
    await jw.updateYeartext({
      isSignLanguage: false,
      lang,
      langFallback: null,
      online: true,
    });
    const html = jw.yeartexts[new Date().getFullYear()]?.[lang];
    const element = document.createElement('div');
    element.innerHTML = html ?? '';
    return element.textContent;
  }, code);

const waitUntilShown = (page, text) =>
  page.waitForFunction(
    (wanted) =>
      document.querySelector('#yeartext')?.textContent === wanted &&
      !!document.querySelector('#yeartextLogo'),
    text,
    { timeout: 60_000 },
  );

/**
 * Until M³ has put the language's font in place of the last one's: each
 * script here has its own, but for these three. When it never does, the
 * pictures tell.
 */
const waitForFont = async (page, script, last) => {
  const isShared = ['CYRILLIC', 'GREEK', 'ROMAN'].includes(script);
  await page
    .waitForFunction(
      ({ before, canStay }) => {
        const family = document.querySelector('#yeartext').style.fontFamily;
        return !!family && (canStay || family !== before);
      },
      { before: last, canStay: isShared },
      { timeout: 30_000 },
    )
    .catch(() => undefined);
  return page.evaluate(
    () => document.querySelector('#yeartext').style.fontFamily,
  );
};

/** Until two pictures in a row are the same: a font may still be loading. */
const capture = async (page, path) => {
  let before;
  for (let attempt = 0; attempt < 12; attempt++) {
    await page.waitForTimeout(2000);
    const now = await page.screenshot({ path });
    if (before?.equals(now)) return;
    before = now;
  }
};

const result = { errors: {}, fonts: {}, version };
const app = await electron.launch({
  args: [main, '--no-sandbox', '--disable-gpu'],
});
try {
  const isMedia = (url) => url.includes('media-player');
  const mainPage = await findWindow(
    app,
    (url) => url.includes('#/') && !isMedia(url) && !url.includes('timer'),
  );
  await mainPage.waitForFunction(
    () => !!document.querySelector('#q-app')?.__vue_app__,
  );
  await createProfile(mainPage);
  const media = await findWindow(app, isMedia);
  const browserWindow = await app.browserWindow(media);
  await browserWindow.evaluate((window) => {
    window.setFullScreen(false);
    window.setMinimumSize(1, 1);
    window.showInactive();
    window.setContentSize(1280, 720);
  });
  await media.waitForFunction(
    () => innerWidth === 1280 && innerHeight === 720,
    undefined,
    { timeout: 10_000 },
  );
  let font = '';
  for (const { code, name, script } of languages) {
    try {
      const text = await getYeartext(mainPage, code);
      if (!text) throw new Error('M³ got no yeartext from the website');
      await waitUntilShown(media, text);
      result.fonts[code] = await waitForFont(media, script, font);
      font = result.fonts[code];
      await capture(media, join(out, `${code}.png`));
      console.log(`Captured ${name}`);
    } catch (error) {
      result.errors[code] = error.message.split('\n')[0];
      console.log(`::warning::${name}: ${result.errors[code]}`);
    }
  }
} catch (error) {
  result.errors.all = error.message.split('\n')[0];
  console.log(`::warning::${result.errors.all}`);
} finally {
  writeFileSync(join(out, 'result.json'), JSON.stringify(result, null, 2));
  await Promise.race([app.close(), sleep(10_000)]);
}
process.exit(0);
