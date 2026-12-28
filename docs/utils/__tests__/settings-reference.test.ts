import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { beforeAll, describe, expect, it } from 'vitest';

import en from '../../locales/en.json' with { type: 'json' };
import { type AppSettings, loadAppSettings } from '../app-settings.ts';
import { SECTION_ANCHORS, SETTING_ANCHORS } from '../settings-anchors.ts';
import {
  getSettingAnchor,
  getSettingsReference,
} from '../settings-reference.ts';

const languages = readdirSync(
  fileURLToPath(new URL('../../src', import.meta.url)),
  { withFileTypes: true },
)
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .filter((name) => name !== 'assets' && name !== 'public');

const getAnchors = (markdown: string) =>
  [...markdown.matchAll(/^#+ .*\{#([\w-]+)\}$/gm)].map(([, anchor]) => anchor);

/** A setting's part of the reference, up to the next heading. */
const getEntry = (markdown: string, id: string) =>
  markdown
    .split(/^(?=#)/m)
    .find((part) => part.includes(`{#${getSettingAnchor(id)}}`)) ?? '';

describe('getSettingsReference', () => {
  let settings: AppSettings;
  let reference: string;

  beforeAll(async () => {
    settings = await loadAppSettings();
    reference = getSettingsReference(settings, 'en', en);
  });

  it('has every setting M³ shows', () => {
    const anchors = getAnchors(reference);
    const shown = Object.entries(settings.settingsDefinitions)
      .filter(([, { hidden }]) => !hidden)
      .map(([id]) => id);

    expect(shown.length).toBeGreaterThan(100);
    expect(
      shown.filter((id) => !anchors.includes(getSettingAnchor(id))),
    ).toEqual([]);
  });

  it('gives each heading its own address', () => {
    const anchors = getAnchors(reference);
    expect(
      anchors.filter((anchor, index) => anchors.indexOf(anchor) !== index),
    ).toEqual([]);
  });

  it("keeps the former guide's addresses", () => {
    const anchors = getAnchors(reference);
    expect(
      [
        ...Object.values(SETTING_ANCHORS),
        ...Object.values(SECTION_ANCHORS),
      ].filter((anchor) => !anchors.includes(anchor)),
    ).toEqual([]);
  });

  it("says a setting's default, choices and conditions", () => {
    const timerMode = getEntry(reference, 'timerMode');
    expect(timerMode).toContain('- Default: Count up');
    expect(timerMode).toContain('- Choices: Count up, Count down');
    expect(timerMode).toMatch(/- Needs: \[Enable meeting timer\]\(#[\w-]+\)/);
    expect(getEntry(reference, 'zoomMeetingManagerWindowLayout')).toContain(
      '- Only on Windows',
    );
    expect(getEntry(reference, 'zoomMeetingManagerHandAlert')).toContain(
      '- Only on macOS, Windows',
    );
  });

  it('names the days', () => {
    expect(getEntry(reference, 'firstDayOfWeek')).toContain(
      '- Default: Monday',
    );
  });

  it.each(languages)('can be written in %s', (locale) => {
    const markdown = getSettingsReference(settings, locale, en);
    expect(getAnchors(markdown)).toEqual(getAnchors(reference));
    // Vue I18n's links to other texts, all replaced.
    expect(markdown).not.toContain('@:');
  });
});
