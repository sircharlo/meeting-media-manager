import type { SettingsValues } from 'src/types';

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { reactive, ref } from 'vue';

import type { MigrationFunction } from '../types';

import { graphicsModeFromHardwareAcceleration } from '../graphics-mode';

const appSettings = reactive({ graphicsModeMigrationNotice: false });
const congregations = ref<Partial<Record<string, SettingsValues>>>({});

vi.mock('stores/congregation-settings', () => ({
  useCongregationSettingsStore: () => reactive({ congregations }),
}));

const legacyProfile = (disableHardwareAcceleration: boolean) =>
  ({
    congregationName: 'Springfield North',
    disableHardwareAcceleration,
  }) as unknown as SettingsValues;

const profile = (id = 'cong-1') =>
  congregations.value[id] as unknown as Record<string, unknown>;

const runMigration = () =>
  graphicsModeFromHardwareAcceleration(
    appSettings as unknown as Parameters<MigrationFunction>[0],
  );

describe('graphicsModeFromHardwareAcceleration', () => {
  beforeEach(() => {
    appSettings.graphicsModeMigrationNotice = false;
    congregations.value = {};
  });

  it('moves profiles that had acceleration disabled to software UI, and notifies once', async () => {
    congregations.value = { 'cong-1': legacyProfile(true) };

    expect(await runMigration()).toBe(true);
    expect(profile().graphicsMode).toBe('software-ui');
    expect(profile()).not.toHaveProperty('disableHardwareAcceleration');
    expect(appSettings.graphicsModeMigrationNotice).toBe(true);
  });

  it('keeps full acceleration for profiles that had it enabled', async () => {
    congregations.value = { 'cong-1': legacyProfile(false) };

    expect(await runMigration()).toBe(true);
    expect(profile().graphicsMode).toBe('full');
    expect(profile()).not.toHaveProperty('disableHardwareAcceleration');
    expect(appSettings.graphicsModeMigrationNotice).toBe(false);
  });

  it('leaves profiles without the old toggle alone', async () => {
    congregations.value = {
      'cong-1': {
        congregationName: 'Springfield North',
        graphicsMode: 'all-software',
      } as SettingsValues,
    };

    expect(await runMigration()).toBe(true);
    expect(profile().graphicsMode).toBe('all-software');
    expect(appSettings.graphicsModeMigrationNotice).toBe(false);
  });
});
