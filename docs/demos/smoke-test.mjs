#!/usr/bin/env node
// Clicks through the docs' demos in a headless browser, as a visitor would,
// so a change to the app that breaks them fails CI (see build.yml and
// docs-ci.yml). Run `yarn docs:demos:build` first, then
// `yarn docs:demos:smoke`.

import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { preview } from 'vite';

import { launchBrowser } from './_harness/browser.mjs';
import { DEMO_MESSAGES } from './_harness/protocol.ts';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const BUILT = here('../src/public/demos/zoom-display-setup/index.html');
// English, and one language with another script.
const LANGUAGES = ['en', 'ja'];
const STEP_TIMEOUT_MS = 15_000;
// The sample meeting's parts (see zoom-display-setup/program.ts).
const MIDWEEK_PARTS = 9;

if (!existsSync(BUILT)) {
  console.error('The demos are not built: run `yarn docs:demos:build` first.');
  process.exitCode = 1;
} else {
  await main();
}

/**
 * Waits for the media display to show what's expected: its kind, whether it
 * plays, and which picture (its data).
 */
async function expectDisplay(page, expected, step) {
  try {
    await page.waitForFunction(
      ({ type, wanted }) => {
        const shown = globalThis.demoMessages.findLast(
          (data) => data.type === type,
        );
        return (
          !!shown &&
          shown.kind === wanted.kind &&
          (wanted.playing === undefined || shown.playing === wanted.playing) &&
          (wanted.picture === undefined ||
            shown.picture.split('#')[0] === wanted.picture)
        );
      },
      { type: DEMO_MESSAGES.mediaDisplay, wanted: expected },
      { timeout: STEP_TIMEOUT_MS },
    );
  } catch {
    const messages = await tvMessages(page, DEMO_MESSAGES.mediaDisplay);
    const said = messages.map(({ kind, playing }) => ({ kind, playing }));
    throw new Error(
      `${step}: the media display should show ${JSON.stringify({ ...expected, picture: undefined })}; messages: ${JSON.stringify(said)}`,
    );
  }
}

async function expectTv(page, visible, step) {
  try {
    await page.waitForFunction(
      ({ expected, type }) =>
        globalThis.demoMessages.findLast((data) => data.type === type)
          ?.visible === expected,
      { expected: visible, type: DEMO_MESSAGES.mediaWindow },
      { timeout: STEP_TIMEOUT_MS },
    );
  } catch {
    const messages = await tvMessages(page, DEMO_MESSAGES.mediaWindow);
    throw new Error(
      `${step}: the TV should show ${visible ? 'the media display' : 'Zoom'}; messages: ${JSON.stringify(messages.map((data) => data.visible))}`,
    );
  }
}

/** A sample file's data, without the name in its #fragment. */
function fileData(url) {
  return url?.split('#')[0] ?? '';
}

/** The docs' strings (the sample media's titles), as the demo has them. */
function loadDocsStrings(lang) {
  const read = (code) =>
    JSON.parse(readFileSync(here(`../locales/${code}.json`), 'utf8'));
  const strings = { ...read('en'), ...(lang === 'en' ? {} : read(lang)) };
  return (key) => strings[key] ?? key;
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
  const docsText = loadDocsStrings(lang);
  const origin = new URL(baseUrl).origin;
  const page = await browser.newPage({
    viewport: { height: 800, width: 1280 },
  });
  page.setDefaultTimeout(STEP_TIMEOUT_MS);
  const problems = watchPage(page, origin);
  await page.addInitScript((types) => {
    globalThis.demoMessages = [];
    globalThis.addEventListener('message', (event) => {
      if (event.origin !== globalThis.location.origin) return;
      if (types.includes(event.data?.type)) {
        globalThis.demoMessages.push(event.data);
      }
    });
  }, Object.values(DEMO_MESSAGES));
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
    await expectDisplay(page, { kind: 'none' }, 'before the setup');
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

  await step('the TV', async () => {
    await button(t('zoom-display-setup-hide-media')).click();
    await page.getByText(t('zoom-display-setup-check-title')).waitFor();
    await expectTv(page, false, 'with the media display hidden');
    await button(t('yes')).click();
  });

  await step('the last screen', async () => {
    await page.getByText(t('zoom-display-setup-done-title')).waitFor();
    await expectTv(page, true, 'once the setup is done');
    await button(t('zoom-display-setup-show-me')).click();
  });

  await step("the tour of the part's button", async () => {
    // Pointed at, and clicked through as the tour says.
    await page.locator('.wizard-spotlight').waitFor();
    const label = (action) => t('zoom-step-label', { action: t(action), part });
    await button(label('zoom-on-tv-show')).click();
    await expectTv(page, false, "after the tour's first step");
    await page.getByText(t('zoom-part-tour-end-title')).waitFor();
    await button(label('show-media-display')).click();
    await expectTv(page, true, 'after the tour');
    await page.locator('.wizard-spotlight').waitFor({ state: 'detached' });
    await button(t('close')).click();
  });

  await step("the part's button in the media list", async () => {
    // Every part has one, those without media too.
    const buttons = page.locator('.zoom-part-button');
    await buttons.first().waitFor();
    if ((await buttons.count()) !== MIDWEEK_PARTS) {
      throw new Error(
        `expected ${MIDWEEK_PARTS} parts, found ${await buttons.count()}`,
      );
    }
    const label = (action) => t('zoom-step-label', { action: t(action), part });
    await button(label('zoom-on-tv-show')).click();
    await expectTv(page, false, 'after showing Zoom for the part');
    await page.getByText(t('zoom-on-tv'), { exact: true }).waitFor();
    await button(label('show-media-display')).click();
    await expectTv(page, true, 'after showing the media display again');
    await button(label('zoom-on-tv-show-again')).click();
    await expectTv(page, false, 'after showing Zoom again');
    // From the bar at the bottom.
    await button(t('show-media-display')).click();
    await expectTv(page, true, 'after the button in the bar');
  });

  // A media list item, by its title (a docs string).
  const mediaItem = (title) =>
    page.locator('[data-id]', { hasText: docsText(title) });
  // An item's button, by its icon.
  const itemButton = (item, icon) => item.locator(`button:has(i.${icon})`);
  // Where a playing video is, as its time bar shows it.
  const position = async (item) =>
    Number(await item.getByRole('slider').getAttribute('aria-valuenow'));

  await step('a picture', async () => {
    const item = mediaItem('demoPictureCityGate');
    const picture = fileData(
      await item.locator('img').first().getAttribute('src'),
    );
    await itemButton(item, 'mmm-play').click();
    await expectDisplay(page, { kind: 'image', picture }, 'a picture shown');
    // On its own, the demo shows its TV too.
    const tvPicture = page.locator('.demo-tv-dock img');
    if (fileData(await tvPicture.getAttribute('src')) !== picture) {
      throw new Error("the demo's own TV doesn't show the picture");
    }
    await itemButton(item, 'mmm-stop').click();
    await expectDisplay(page, { kind: 'none' }, 'the picture stopped');
  });

  await step('a video', async () => {
    const item = mediaItem('demoVideoConversation');
    await itemButton(item, 'mmm-play').click();
    await expectDisplay(
      page,
      { kind: 'video', playing: true },
      'a video playing',
    );
    await page.waitForFunction(
      (slider) => Number(slider?.getAttribute('aria-valuenow')) > 0.5,
      await item.getByRole('slider').elementHandle(),
    );

    await itemButton(item, 'mmm-pause').click();
    await expectDisplay(page, { kind: 'video', playing: false }, 'paused');
    const paused = await position(item);
    await page.waitForTimeout(1000);
    if ((await position(item)) !== paused) {
      throw new Error('the paused video went on');
    }

    // Near its end, from its time bar (paused, it can be moved).
    const duration = Number(
      await item.getByRole('slider').getAttribute('aria-valuemax'),
    );
    await item.getByRole('slider').focus();
    await page.keyboard.press('End');
    await page.keyboard.press('PageDown');
    await page.keyboard.press('PageDown');
    const nearEnd = await position(item);
    if (!(nearEnd > duration - 5 && nearEnd < duration)) {
      throw new Error(
        `the video should be near its end (${duration} s), is at ${nearEnd} s`,
      );
    }

    await itemButton(item, 'mmm-play').click();
    await expectDisplay(page, { kind: 'video', playing: true }, 'resumed');
    await expectDisplay(page, { kind: 'none' }, 'the video ended');
    await itemButton(item, 'mmm-play').waitFor();
    await item.getByRole('slider').waitFor({ state: 'detached' });
    await expectTv(page, true, 'after the video');
  });

  await page.close();
  if (problems.length) {
    throw new Error(`[${lang}] the demo ran into:\n${problems.join('\n')}`);
  }
  console.log(`[${lang}] Zoom display setup demo: OK`);
}

/** The TV messages of a type the demo sent (on its own, it's its parent). */
function tvMessages(page, type) {
  return page.evaluate(
    (wanted) => globalThis.demoMessages.filter((data) => data.type === wanted),
    type,
  );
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
