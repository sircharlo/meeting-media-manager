import type { SettingsGroupKey, SettingsItems } from 'src/types';

import {
  isSharedSetting,
  settingsDefinitions,
  settingsGroups,
  SHARED_SETTINGS,
} from 'src/constants/settings';
import { describe, expect, it } from 'vitest';

const sharedEntries = Object.entries(SHARED_SETTINGS) as [
  string,
  SettingsGroupKey,
][];

describe('SHARED_SETTINGS', () => {
  it.each(sharedEntries)(
    '%s points to an existing settings group',
    (_, group) => {
      expect(settingsGroups[group]).toBeDefined();
    },
  );

  it('gives the settings that have a definition their own group', () => {
    const defined = sharedEntries.filter(
      ([id]) => settingsDefinitions[id as keyof SettingsItems],
    );

    expect(defined.length).toBeGreaterThan(0);
    expect(
      defined.map(([id]) => [
        id,
        settingsDefinitions[id as keyof SettingsItems].group,
      ]),
    ).toEqual(defined);
  });

  it('recognizes only its own ids', () => {
    expect(isSharedSetting('graphicsMode')).toBe(true);
    expect(isSharedSetting('remoteViewPair')).toBe(true);
    expect(isSharedSetting('darkMode')).toBe(false);
    // Not fooled by what every object inherits.
    expect(isSharedSetting('toString')).toBe(false);
    expect(isSharedSetting('constructor')).toBe(false);
  });
});
