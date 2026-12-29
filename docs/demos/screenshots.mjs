#!/usr/bin/env node
// Takes the docs' pictures of the app from the demos (built first, with
// `yarn docs:demos:build`), in every language and both themes: so they always
// show the current app, in the reader's language. They're part of the docs
// build, not of the repo.
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { join } from 'upath';
import { preview } from 'vite';

import { enabled } from '../locales/index.ts';
import { camelToKebabCase } from '../utils/general.ts';
import { launchBrowser } from './_harness/browser.mjs';
import { DEMO_MESSAGES } from './_harness/protocol.ts';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const OUT = here('../src/public/shots');
const TABS = 4;
const ATTEMPTS = 3;
// A picture takes about a second: no use waiting long for one that hangs.
const TIMEOUT = 15_000;

// Every picture has the same size, 3:2, which AppScreenshot.vue and
// AppPicture.vue give their images.
const PICTURE_WIDTH = 1350;
const VIEWPORT = { height: 600, width: 900 };
// For a long menu or a dialog, whole in every language.
const LARGE_VIEWPORT = { height: 760, width: 1140 };

/** Opens the menu of the list's first picture. */
const openItemMenu = async (page) => {
  await page.locator('.demo-media-list img').nth(1).click({ button: 'right' });
  await page.locator('.q-menu .q-item').first().waitFor();
};

/** What to picture: a demo, and what to click in it first, in any language. */
const SHOTS = [
  { demo: 'media-list', name: 'media-list' },
  { demo: 'main-window', name: 'main-window' },
  {
    demo: 'main-window',
    name: 'media-display',
    open: async (page) => {
      await page.locator('[data-wizard-target="media-display-button"]').click();
      await page.locator('.action-popup').waitFor();
    },
  },
  {
    demo: 'media-list',
    name: 'item-menu',
    open: openItemMenu,
    viewport: LARGE_VIEWPORT,
  },
  {
    demo: 'media-list',
    name: 'prepare',
    open: async (page) => {
      await openItemMenu(page);
      // The menu's first item: Prepare.
      await page.locator('.q-menu .q-item').first().click();
      await page.locator('.q-dialog img').first().waitFor();
    },
    viewport: LARGE_VIEWPORT,
  },
];

const languages = ['en', ...enabled.map((l) => camelToKebabCase(l))];

async function main() {
  const server = await preview({
    configFile: here('vite.config.mts'),
    logLevel: 'warn',
    preview: { host: '127.0.0.1', port: 4339, strictPort: false },
  });
  const baseUrl = server.resolvedUrls?.local[0];
  let browser;
  try {
    if (!baseUrl) throw new Error('The preview server has no address.');
    browser = await launchBrowser();
    const jobs = SHOTS.flatMap((shot) =>
      languages.map((lang) => ({ ...shot, lang })),
    );
    const total = jobs.length;
    await Promise.all(
      Array.from({ length: TABS }, async () => {
        for (let job = jobs.shift(); job; job = jobs.shift()) {
          await takeShotsPatiently(browser, baseUrl, job);
        }
      }),
    );
    process.stdout.write(
      `Took ${total} pictures of the app, in two themes each.\n`,
    );
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  } finally {
    await browser?.close();
    await server.close();
  }
}

/** A demo in a language, in the light theme, then the dark one. */
async function takeShots(
  browser,
  baseUrl,
  { demo, lang, name, open, viewport = VIEWPORT },
) {
  const page = await browser.newPage({
    deviceScaleFactor: PICTURE_WIDTH / viewport.width,
    viewport,
  });
  page.setDefaultTimeout(TIMEOUT);
  try {
    await page.goto(`${baseUrl}${demo}/index.html?lang=${lang}`);
    await page.locator('.demo-media-list').waitFor();
    await open?.(page);
    mkdirSync(join(OUT, lang), { recursive: true });
    for (const theme of ['light', 'dark']) {
      // As the docs page around a demo tells it.
      await page.evaluate(
        (message) => globalThis.postMessage(message, location.origin),
        { dark: theme === 'dark', type: DEMO_MESSAGES.dark },
      );
      await page.waitForFunction(
        (isDark) =>
          document.body.classList.contains('body--dark') === isDark &&
          document.fonts.status === 'loaded' &&
          [...document.images].every((image) => image.complete),
        theme === 'dark',
      );
      const picture = await page.screenshot({ animations: 'disabled' });
      await sharp(picture)
        .webp({ quality: 82 })
        .toFile(join(OUT, lang, `${name}-${theme}.webp`));
    }
  } finally {
    await page.close();
  }
}

/**
 * Takes a demo's pictures, again in a new page if that fails: on a busy
 * computer, Chrome sometimes never answers for one page.
 */
async function takeShotsPatiently(browser, baseUrl, job) {
  for (let attempt = 1; ; attempt++) {
    try {
      await takeShots(browser, baseUrl, job);
      return;
    } catch (error) {
      const what = `${job.name} (${job.lang}), attempt ${attempt}`;
      process.stderr.write(`${what}: ${error.message}\n`);
      if (attempt === ATTEMPTS) throw error;
    }
  }
}

await main();
