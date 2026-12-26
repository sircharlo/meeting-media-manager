import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';

/** One of M³'s settings, as far as the docs need it (SettingsItem in the app). */
export interface AppSetting {
  beta?: boolean;
  depends?: string | string[];
  dependsOnValue?: Record<string, unknown>;
  disableWhen?: string | string[];
  group: string;
  hidden?: boolean;
  list?: string;
  needs?: string[];
  platforms?: string[];
  subgroup: string;
  unless?: string | string[];
}

/** What src/constants/settings.ts exports. */
export interface AppSettings {
  defaultSettings: Record<string, unknown>;
  RESOLUTIONS: readonly string[];
  settingsDefinitions: Record<string, AppSetting>;
  settingsGroups: Record<string, { description: string; name: string }>;
  SHARED_SETTINGS: Record<string, string>;
}

const fromRoot = (path: string) =>
  fileURLToPath(new URL(`../../${path}`, import.meta.url));

/**
 * Loads M³'s settings from its source. Through Vite, since that source
 * imports from "src/", which only the app's own build knows.
 * @returns The settings.
 */
export const loadAppSettings = async () => {
  const { module } = await runnerImport<AppSettings>(
    fromRoot('src/constants/settings.ts'),
    {
      configFile: false,
      logLevel: 'error',
      resolve: { alias: { src: fromRoot('src') } },
    },
  );
  return module;
};
