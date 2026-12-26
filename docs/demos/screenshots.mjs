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

/** What to picture: a demo, and the window's size. */
const SHOTS = [
  { demo: 'media-list', height: 600, ready: '.demo-media-list', width: 900 },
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
          await takeShots(browser, baseUrl, job);
        }
      }),
    );
    process.stdout.write(`Took the screenshots of ${total} demo pages.\n`);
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
  { demo, height, lang, ready, width },
) {
  const page = await browser.newPage({
    deviceScaleFactor: 1.5,
    viewport: { height, width },
  });
  try {
    await page.goto(`${baseUrl}${demo}/index.html?lang=${lang}`);
    await page.locator(ready).waitFor();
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
        .toFile(join(OUT, lang, `${demo}-${theme}.webp`));
    }
  } finally {
    await page.close();
  }
}

await main();
