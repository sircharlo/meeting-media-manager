import type { MarkdownRenderer } from 'vitepress';

import type { AppSetting, AppSettings } from './app-settings.ts';

import { getAppText, getPageLocale } from './app-text.ts';
import { camelToKebabCase } from './general.ts';
import { SECTION_ANCHORS, SETTING_ANCHORS } from './settings-anchors.ts';

/** The texts around the settings, from docs/locales. */
export interface SettingsReferenceText {
  settingChoices: string;
  settingDefault: string;
  settingNeeds: string;
  settingNotWith: string;
  settingOff: string;
  settingOn: string;
  settingOnlyOn: string;
}

interface Card {
  anchor: string;
  settings: Setting[];
  title: string;
}

type Choice = readonly [value: unknown, label: string];

interface Setting {
  /** Its explanation's key, when it isn't the label's with "-explain". */
  explain?: string;
  id: string;
  item?: AppSetting;
  label: string;
}

// The settings M³ draws by hand, so they aren't in settingsDefinitions or are
// hidden there (see SettingsPage.vue).
const PROTECTION: Setting = {
  explain: 'settings-pin-explain',
  id: 'settingsPin',
  label: 'settings-pin-title',
};
const HAND_DRAWN: Record<string, Card[]> = {
  advanced: [
    { anchor: 'settings-pin', settings: [PROTECTION], title: '' },
    {
      anchor: 'profile-settings',
      settings: [
        { id: 'profileExport', label: 'profile-settings-export' },
        { id: 'profileImport', label: 'profile-settings-import' },
      ],
      title: 'profile-settings',
    },
    {
      anchor: 'global-preferences',
      settings: [
        { id: 'autoUpdateApp', label: 'auto-update-app' },
        { id: 'receiveBetaUpdates', label: 'receive-beta-updates' },
        { id: 'correctClock', label: 'correctClock' },
        { id: 'graphicsMode', label: 'graphicsMode' },
      ],
      title: 'global-preferences',
    },
  ],
  interfaceShortcuts: [
    {
      anchor: 'before-after-meeting-quick-actions',
      settings: [
        { id: 'enableMeetingQuickActions', label: 'enableMeetingQuickActions' },
        {
          id: 'meetingQuickActionsAllowDismiss',
          label: 'meetingQuickActionsAllowDismiss',
        },
      ],
      title: 'quickActions',
    },
  ],
};

// The choices of the settings that have the same ones on every computer
// (see SelectInput.vue).
const TIMER_FORMATS: Choice[] = [
  ['digital', 'digital'],
  ['analog', 'analog'],
  ['analog-digital', 'analog-digital'],
];
const CHOICES: Record<string, readonly Choice[]> = {
  darkModes: [
    ['auto', 'automatic'],
    [true, 'dark'],
    [false, 'light'],
  ],
  fontSizes: [
    ['5vw', 'small'],
    ['7.5vw', 'medium'],
    ['10vw', 'large'],
    ['12.5vw', 'extra-large'],
    ['20vw', 'huge'],
    ['fill', 'fill-window'],
  ],
  timerCountdownDisplayFormats: [
    ...TIMER_FORMATS,
    ['analog-clock', 'analog-clock'],
  ],
  timerDisplayFormats: TIMER_FORMATS,
  timerHourFormats: [
    ['24h', '24-hour'],
    ['12h', '12-hour'],
  ],
  timerModes: [
    ['countup', 'count-up'],
    ['countdown', 'count-down'],
  ],
};
const PLATFORM_NAMES: Record<string, string> = {
  darwin: 'macOS',
  linux: 'Linux',
  win32: 'Windows',
};

/** Where the settings go in a page of the guide. */
export const SETTINGS_MARKER = '<!-- settings -->';

/**
 * The address of a setting in the settings guide.
 * @param id The setting, such as "obsPort".
 * @returns Its heading's anchor.
 */
export const getSettingAnchor = (id: string) =>
  SETTING_ANCHORS[id] ?? camelToKebabCase(id);

const toList = <T>(value: T | T[] | undefined): T[] => {
  if (value === undefined) return [];
  return Array.isArray(value) ? value : [value];
};

/** The app's texts are plain: nothing in them is Markdown or HTML. */
const escapeMarkdown = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('{', '&#123;')
    .replaceAll(/[\\`*_[\]#|~]/g, String.raw`\$&`);

const getChoices = (
  { RESOLUTIONS }: AppSettings,
  locale: string,
  list: string | undefined,
): Choice[] => {
  if (list === 'resolutions') return RESOLUTIONS.map((r) => [r, r]);
  return (CHOICES[list ?? ''] ?? []).map(([value, key]) => [
    value,
    getAppText(locale, key),
  ]);
};

/** Intl's name for a language's folder. */
const getLanguageTag = (locale: string) =>
  locale === 'cmn-hans' ? 'zh-Hans' : locale;

/** A day's name, for the settings that count the days from Monday. */
const getDayName = (locale: string, day: number) =>
  new Intl.DateTimeFormat(getLanguageTag(locale), {
    timeZone: 'UTC',
    weekday: 'long',
  }).format(Date.UTC(2024, 0, 1 + day)); // January 1, 2024 was a Monday.

/** The settings M³ shows, in its order, by group and card. */
const getCards = (
  { settingsDefinitions }: AppSettings,
  group: string,
): Card[] => {
  const cards: Card[] = [];
  for (const [id, item] of Object.entries(settingsDefinitions)) {
    if (item.group !== group || item.hidden) continue;
    for (const title of toList(item.subgroup ?? '')) {
      let card = cards.find((c) => c.title === title);
      if (!card) {
        const anchor =
          SECTION_ANCHORS[title] ?? camelToKebabCase(`${group}-${title}`);
        card = { anchor, settings: [], title };
        cards.push(card);
      }
      card.settings.push({ id, item, label: id });
    }
  }
  return group === 'advanced'
    ? [...(HAND_DRAWN.advanced ?? []), ...cards]
    : [...cards, ...(HAND_DRAWN[group] ?? [])];
};

/**
 * Every setting of M³, as Markdown: the names and explanations M³ itself
 * shows, so that the guide is complete, right and translated.
 * @param settings M³'s settings.
 * @param locale The language's folder, such as "fr".
 * @param text The texts around the settings, in that language.
 * @returns The Markdown.
 */
export const getSettingsReference = (
  settings: AppSettings,
  locale: string,
  text: SettingsReferenceText,
) => {
  const { defaultSettings, settingsDefinitions, settingsGroups } = settings;
  const app = (key: string) => escapeMarkdown(getAppText(locale, key));
  const listFormat = new Intl.ListFormat(getLanguageTag(locale));

  const linkTo = (id: string) => `[${app(id)}](#${getSettingAnchor(id)})`;

  // Only the settings that readers can find, too.
  const linkToAll = (ids: string[]) =>
    listFormat.format(
      ids
        .filter((id) => !settingsDefinitions[id]?.hidden)
        // Everything about meetings is off with this one, as it says.
        .filter((id) => id !== 'disableMediaFetching')
        .map(linkTo),
    );

  const getDefault = (id: string, choices: Choice[]) => {
    const value = defaultSettings[id];
    if (settingsDefinitions[id]?.list === 'days') {
      return value === null ? undefined : getDayName(locale, Number(value));
    }
    if (choices.length) return choices.find(([v]) => v === value)?.[1];
    if (typeof value === 'boolean') {
      return value ? text.settingOn : text.settingOff;
    }
    return typeof value === 'number' ? String(value) : undefined;
  };

  const getValueConditions = (item: AppSetting) =>
    Object.entries(item.dependsOnValue ?? {}).map(([id, value]) => {
      const choice = getChoices(
        settings,
        locale,
        settingsDefinitions[id]?.list,
      ).find(([v]) => v === value);
      return `${linkTo(id)} (${escapeMarkdown(choice?.[1] ?? String(value))})`;
    });

  const getFacts = ({ id, item }: Setting) => {
    const choices = getChoices(settings, locale, item?.list);
    const defaultValue = getDefault(id, choices);
    const needs = [
      linkToAll([...toList(item?.depends), ...toList(item?.needs)]),
      ...(item ? getValueConditions(item) : []),
    ].filter(Boolean);
    const notWith = linkToAll([
      ...toList(item?.unless),
      ...toList(item?.disableWhen),
    ]);
    const systems = [
      ...new Set(item?.platforms?.map((p) => PLATFORM_NAMES[p] ?? p)),
    ];
    return [
      defaultValue &&
        text.settingDefault.replace('{value}', escapeMarkdown(defaultValue)),
      choices.length &&
        text.settingChoices.replace(
          '{choices}',
          escapeMarkdown(choices.map(([, label]) => label).join(', ')),
        ),
      systems.length &&
        text.settingOnlyOn.replace('{systems}', systems.join(', ')),
      needs.length && text.settingNeeds.replace('{settings}', needs.join(', ')),
      notWith && text.settingNotWith.replace('{settings}', notWith),
      id in settings.SHARED_SETTINGS && app('shared-setting'),
      item?.beta && app('beta'),
    ].filter(Boolean);
  };

  const describeSetting = (setting: Setting) => {
    const facts = getFacts(setting).map((fact) => `- ${fact}`);
    return [
      `#### ${app(setting.label)} {#${getSettingAnchor(setting.id)}}`,
      app(setting.explain ?? `${setting.label}-explain`),
      facts.length &&
        ['<div class="setting-facts">\n', ...facts, '\n</div>'].join('\n'),
    ].filter(Boolean);
  };

  return Object.entries(settingsGroups)
    .flatMap(([group, { description, name }]) => [
      `## ${app(name)} {#${SECTION_ANCHORS[group] ?? camelToKebabCase(group)}}`,
      app(description),
      ...getCards(settings, group).flatMap((card) => [
        ...(card.title ? [`### ${app(card.title)} {#${card.anchor}}`] : []),
        ...card.settings.flatMap(describeSetting),
      ]),
    ])
    .join('\n\n');
};

/**
 * Puts the settings in the pages that have {@link SETTINGS_MARKER}, as if
 * they were written there: the search and the page's outline find them too.
 * @param md VitePress's Markdown renderer.
 * @param settings M³'s settings.
 * @param getText The texts around the settings, in a language.
 */
export const showSettingsReference = (
  md: MarkdownRenderer,
  settings: AppSettings,
  getText: (locale: string) => SettingsReferenceText,
) => {
  const parse = md.parse.bind(md);
  md.parse = (source, env) => {
    if (!source.includes(SETTINGS_MARKER)) return parse(source, env);
    const locale = getPageLocale(env);
    const reference = getSettingsReference(settings, locale, getText(locale));
    return parse(
      source.replace(SETTINGS_MARKER, () => reference),
      env,
    );
  };
};
