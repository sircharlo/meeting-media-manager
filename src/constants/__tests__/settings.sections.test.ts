import type { SettingsItem } from 'src/types';

import { settingsDefinitions } from 'src/constants/settings';
import messages from 'src/i18n/en.json';
import { describe, expect, it } from 'vitest';

const entries = Object.entries(settingsDefinitions) as [string, SettingsItem][];
const inGroup = (group: SettingsItem['group']) =>
  entries.filter(([, item]) => item.group === group);

describe.each(['meetingTimer', 'remoteView'] as const)(
  'the sections of %s',
  (group) => {
    const settings = inGroup(group);
    const ids = settings.map(([id]) => id);

    it('starts with what turns it on, on its own', () => {
      expect(settings[0]?.[1].subgroup).toBeUndefined();
      expect(settings.slice(1).every(([, item]) => !!item.subgroup)).toBe(true);
    });

    it('has each section in one piece', () => {
      const sections = settings.map(([, item]) => item.subgroup);
      const starts = sections.filter(
        (section, index) => section !== sections[index - 1],
      );
      expect(new Set(starts).size).toBe(starts.length);
    });

    it('has a setting below those that show it', () => {
      const misplaced = settings.filter(([id, { depends }]) =>
        [depends ?? []]
          .flat()
          .some((need) => ids.indexOf(need) > ids.indexOf(id)),
      );
      expect(misplaced.map(([id]) => id)).toEqual([]);
    });
  },
);

it('has a name for every section and screen', () => {
  const names = entries.flatMap(([, { screens, subgroup }]) => [
    ...(screens ?? []),
    ...(subgroup ? [subgroup] : []),
  ]);
  expect(names.filter((name) => !(name in messages))).toEqual([]);
});
