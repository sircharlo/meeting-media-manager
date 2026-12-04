import type { SettingsValues } from 'src/types';

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { reactive, ref } from 'vue';

import type { MigrationFunction } from '../types';

import { graphicsModeFromHardwareAcceleration } from '../graphics-mode';

const appSettings = reactive({
  graphicsMode: 'full',
  graphicsModeMigrationNotice: false,
  graphicsModeUserChosen: false,
});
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
    appSettings.graphicsMode = 'full';
    appSettings.graphicsModeMigrationNotice = false;
    appSettings.graphicsModeUserChosen = false;
    congregations.value = {};
  });

  it('moves the machine to software UI when a profile had acceleration disabled, and notifies once', async () => {
    congregations.value = { 'cong-1': legacyProfile(true) };

    expect(await runMigration()).toBe(true);
    expect(appSettings.graphicsMode).toBe('software-ui');
    expect(appSettings.graphicsModeMigrationNotice).toBe(true);
    expect(profile()).not.toHaveProperty('disableHardwareAcceleration');
  });

  it('keeps full acceleration when every profile had it enabled', async () => {
    congregations.value = {
      'cong-1': legacyProfile(false),
      'cong-2': legacyProfile(false),
    };

    expect(await runMigration()).toBe(true);
    expect(appSettings.graphicsMode).toBe('full');
    expect(appSettings.graphicsModeMigrationNotice).toBe(false);
    expect(profile('cong-1')).not.toHaveProperty('disableHardwareAcceleration');
    expect(profile('cong-2')).not.toHaveProperty('disableHardwareAcceleration');
  });

  it('does not override a mode the user already chose', async () => {
    congregations.value = { 'cong-1': legacyProfile(true) };
    appSettings.graphicsMode = 'all-software';
    appSettings.graphicsModeUserChosen = true;

    expect(await runMigration()).toBe(true);
    expect(appSettings.graphicsMode).toBe('all-software');
    expect(appSettings.graphicsModeMigrationNotice).toBe(false);
    expect(profile()).not.toHaveProperty('disableHardwareAcceleration');
  });

  it('does not override an explicit choice of full acceleration', async () => {
    congregations.value = { 'cong-1': legacyProfile(true) };
    appSettings.graphicsMode = 'full';
    appSettings.graphicsModeUserChosen = true;

    expect(await runMigration()).toBe(true);
    expect(appSettings.graphicsMode).toBe('full');
    expect(appSettings.graphicsModeMigrationNotice).toBe(false);
  });

  it('leaves the mode alone for profiles without the old toggle', async () => {
    congregations.value = {
      'cong-1': {
        congregationName: 'Springfield North',
      } as SettingsValues,
    };
    appSettings.graphicsMode = 'all-software';

    expect(await runMigration()).toBe(true);
    expect(appSettings.graphicsMode).toBe('all-software');
    expect(appSettings.graphicsModeMigrationNotice).toBe(false);
  });
});
