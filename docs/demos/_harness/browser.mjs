// The browser for the scripts that open the demos: the installed Chrome
// (GitHub's runners have it), or Edge, or Playwright's own Chromium if it was
// installed; M3_SMOKE_BROWSER picks a channel ("chrome", "msedge",
// "chromium").
import { chromium } from 'playwright';

export async function launchBrowser() {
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
  throw new Error(`No browser to open the demos in:\n${failures.join('\n')}`);
}
