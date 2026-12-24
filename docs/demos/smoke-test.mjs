#!/usr/bin/env node
// Clicks through the docs' demos in a headless browser, as a visitor would,
// so a change to the app that breaks them fails CI (see build.yml and
// docs-ci.yml). Run `yarn docs:demos:build` first, then
// `yarn docs:demos:smoke`.
//
// The browser: the installed Chrome (GitHub's runners have it), or Edge,
// or Playwright's own Chromium if it was installed; M3_SMOKE_BROWSER picks
// a channel ("chrome", "msedge", "chromium").

import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { preview } from 'vite';

import { DEMO_MESSAGES } from './_harness/protocol.ts';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const BUILT = here('../src/public/demos/zoom-display-setup/index.html');
// English, and one language with another script.
const LANGUAGES = ['en', 'ja'];
const STEP_TIMEOUT_MS = 15_000;

if (!existsSync(BUILT)) {
  console.error('The demos are not built: run `yarn docs:demos:build` first.');
  process.exitCode = 1;
} else {
  await main();
}

async function launchBrowser() {
  const channels = process.env.M3_SMOKE_BROWSER
    ? [process.env.M3_SMOKE_BROWSER]
    : ['chrome', 'msedge', 'chromium'];
  const failures = [];
  for (const channel of channels) {
    try {
      return await chromium.launch({ channel, headless: true });
    } catch (error) {
      failures.push(`${channel}: ${error.message.split('\n')[0]}`);
    }
  }
  throw new Error(
    `No browser to run the smoke test in:\n${failures.join('\n')}`,
  );
}

/** The app's strings in a language, English filling in, as the demo has. */
function loadStrings(lang) {
  const read = (code) =>
    JSON.parse(readFileSync(here(`../../src/i18n/${code}.json`), 'utf8'));
  const strings = { ...read('en'), ...(lang === 'en' ? {} : read(lang)) };
  const t = (key, values = {}) => {
    const text = (strings[key] ?? key).replaceAll(
      /@:\{?'?([\w-]+)'?\}?/g,
      (_, linked) => t(linked),
    );
    return Object.entries(values).reduce(
      (result, [name, value]) => result.replaceAll(`{${name}}`, String(value)),
      text,
    );
  };
  return t;
}

/** Every problem the page runs into, besides the step that fails. */
function watchPage(page, origin) {
  const problems = [];
  page.on('pageerror', (error) =>
    problems.push(`page error: ${error.message}`),
  );
  page.on('console', (message) => {
    if (message.type() !== 'error') return;
    const { url } = message.location();
    const where = url ? ` (${url})` : '';
    problems.push(`console: ${message.text()}${where}`);
  });
  page.on('request', (request) => {
    const url = request.url();
    if (!url.startsWith(origin) && !url.startsWith('data:')) {
      problems.push(`request outside the site: ${url}`);
    }
  });
  return problems;
}

/** The TV messages the demo sent (it's its own parent, on its own). */
const mediaWindowMessages = (page) =>
  page.evaluate(() => globalThis.demoMessages.map((data) => data.visible));

async function expectTv(page, visible, step) {
  try {
    await page.waitForFunction(
      (expected) => globalThis.demoMessages.at(-1)?.visible === expected,
      visible,
      { timeout: STEP_TIMEOUT_MS },
    );
  } catch {
    throw new Error(
      `${step}: the TV should show ${visible ? 'the media display' : 'Zoom'}; messages: ${JSON.stringify(await mediaWindowMessages(page))}`,
    );
  }
}

async function main() {
  const server = await preview({
    configFile: here('vite.config.mts'),
    logLevel: 'warn',
    preview: { host: '127.0.0.1', port: 4319, strictPort: false },
  });
  const baseUrl = server.resolvedUrls?.local[0];
  let browser;
  try {
    if (!baseUrl) throw new Error('The preview server has no address.');
    browser = await launchBrowser();
    for (const lang of LANGUAGES) {
      await runZoomDisplaySetup(browser, baseUrl, lang);
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await browser?.close();
    await server.close();
  }
}

async function runZoomDisplaySetup(browser, baseUrl, lang) {
  const t = loadStrings(lang);
  const origin = new URL(baseUrl).origin;
  const page = await browser.newPage({
    viewport: { height: 800, width: 1280 },
  });
  page.setDefaultTimeout(STEP_TIMEOUT_MS);
  const problems = watchPage(page, origin);
  await page.addInitScript((type) => {
    globalThis.demoMessages = [];
    globalThis.addEventListener('message', (event) => {
      if (event.origin !== globalThis.location.origin) return;
      if (event.data?.type === type) globalThis.demoMessages.push(event.data);
    });
  }, DEMO_MESSAGES.mediaWindow);
  const button = (name) => page.getByRole('button', { exact: true, name });
  const step = async (name, run) => {
    try {
      await run();
    } catch (error) {
      throw new Error(`[${lang}] ${name}: ${error.message.split('\n')[0]}`, {
        cause: error,
      });
    }
  };

  await page.goto(
    `${baseUrl}zoom-display-setup/index.html?lang=${lang}&meeting=mw`,
  );

  await step('the question', async () => {
    await page.getByText(t('zoom-display-setup-ask-mw')).waitFor();
    await expectTv(page, true, 'before the setup');
    await button(t('yes')).click();
  });

  const part = t('zoom-part-numbered', {
    name: t('zoom-part-student'),
    number: 4,
  });
  await step('the parts', async () => {
    await page.getByText(t('zoom-parts-title-mw')).waitFor();
    await page.locator('button.zoom-part-toggle', { hasText: part }).click();
    await button(t('continue')).click();
  });

  await step("the part's media", async () => {
    await page.getByText(t('zoom-part-media-title')).waitFor();
    await page
      .locator('.zoom-display-setup__media button.zoom-part-toggle')
      .first()
      .click();
    await button(t('continue')).click();
  });

  await step('the TV', async () => {
    await button(t('zoom-display-setup-hide-media')).click();
    await page.getByText(t('zoom-display-setup-check-title')).waitFor();
    await expectTv(page, false, 'with the media display hidden');
    await button(t('yes')).click();
  });

  await step('the last screen', async () => {
    await page.getByText(t('zoom-display-setup-done-title')).waitFor();
    await expectTv(page, true, 'once the setup is done');
    await button(t('close')).click();
  });

  await step("the part's steps in the media list", async () => {
    const steps = page.locator('.media-zoom-step');
    await steps.first().waitFor();
    const labels = await steps.evaluateAll((items) =>
      items.map((item) => item.getAttribute('aria-label')),
    );
    const expected = [
      t('zoom-step-label', { action: t('hide-media-display'), part }),
      t('zoom-step-label', { action: t('show-media-display'), part }),
    ];
    if (JSON.stringify(labels) !== JSON.stringify(expected)) {
      throw new Error(
        `expected the steps ${JSON.stringify(expected)}, found ${JSON.stringify(labels)}`,
      );
    }
    await steps.first().click();
    await expectTv(page, false, 'after clicking the Hide step');
  });

  await page.close();
  if (problems.length) {
    throw new Error(`[${lang}] the demo ran into:\n${problems.join('\n')}`);
  }
  console.log(`[${lang}] Zoom display setup demo: OK`);
}
