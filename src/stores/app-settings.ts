import type { IslandButtonId } from 'src/constants/island-buttons';
import type {
  GraphicsMode,
  ScreenPreferences,
  SnapInterface,
  ZoomLayoutPreferences,
} from 'src/types';

import { defineStore } from 'pinia';
import { DEFAULT_TIMER_PANEL_WIDTH } from 'src/constants/timer-panel';
import { errorCatcher } from 'src/helpers/error-catcher';
import { MIGRATION_REGISTRY } from 'src/migrations';
import { DEFAULT_ZOOM_LAYOUT } from 'src/shared/zoom-layout';

/**
 * Settings shared by every profile on this computer. One the settings page
 * shows also goes in SHARED_SETTINGS (src/constants/settings.ts), which marks
 * it "All profiles".
 */
interface Store {
  /** Go by the correct time when the computer's clock is off. */
  correctClock: boolean;
  displayCameraId: null | string;
  /**
   * Pictures exported as videos before this time (in ms) are made again: they
   * could be larger than Zoom takes. Set by the remakeExportedPictures
   * migration.
   */
  exportedPicturesValidSince: number;
  /**
   * How M³ uses the GPU on this computer. Machine-wide, not per profile: the
   * main process applies it before any window exists.
   */
  graphicsMode: GraphicsMode;
  /** Set by the graphicsMode migration; MainLayout shows a notice, then clears it. */
  graphicsModeMigrationNotice: boolean;
  /**
   * Whether the user picked a graphics mode themselves. The legacy migration
   * must not replace an explicit choice (including explicitly choosing the
   * default "full").
   */
  graphicsModeUserChosen: boolean;
  /** The action island's buttons, the one used last first. */
  islandButtonsUsed: IslandButtonId[];
  migrations: string[];
  screenPreferences: ScreenPreferences;
  /**
   * The snap's interfaces whose "connect it" reminder the user turned off
   * (see helpers/snap-connections).
   */
  snapConnectReminderDismissed: Partial<Record<SnapInterface, boolean>>;
  /** The width chosen for the timer's panel in the main window, in pixels. */
  timerPanelWidth: number;
  timerPreferences: ScreenPreferences;
  yeartextPreviewDismissed: Record<number, boolean>;
  /** How the Zoom Meeting Manager arranges M³ and Zoom on this computer's screens. */
  zoomLayout: ZoomLayoutPreferences;
}

const runningMigrations = new Set<string>();

export const useAppSettingsStore = defineStore('app-settings', {
  actions: {
    async ensureMigrations() {
      const executedMigrations: string[] = [];
      for (const migration of Object.keys(MIGRATION_REGISTRY)) {
        if (!this.migrations.includes(migration)) {
          const success = await this.runMigration(migration); // NOSONAR: sequential - migrations run in registry order
          if (success) {
            executedMigrations.push(migration);
          }
        }
      }
      return executedMigrations;
    },

    async runMigration(type: string) {
      const migrationFn = MIGRATION_REGISTRY[type];

      // The startup graphics migration and ensureMigrations() can race; only
      // one run may record the key or write the mode.
      if (this.migrations.includes(type) || runningMigrations.has(type)) {
        return false;
      }

      if (!migrationFn) {
        errorCatcher(new Error(`Unknown migration type: ${type}`), {
          contexts: {
            fn: {
              name: 'runMigration',
            },
          },
        });
        return false;
      }

      runningMigrations.add(type);
      try {
        const success = await migrationFn(this);
        if (success !== false) {
          this.migrations.push(type);
          return true;
        }
        return false;
      } catch (error) {
        errorCatcher(error);
        return false;
      } finally {
        runningMigrations.delete(type);
      }
    },
  },
  getters: {},
  persist: true,
  state: (): Store => ({
    correctClock: true,
    displayCameraId: null,
    exportedPicturesValidSince: 0,
    graphicsMode: 'full',
    graphicsModeMigrationNotice: false,
    graphicsModeUserChosen: false,
    islandButtonsUsed: [],
    migrations: [],
    screenPreferences: { preferredScreenNumber: 0, preferWindowed: false },
    snapConnectReminderDismissed: {},
    timerPanelWidth: DEFAULT_TIMER_PANEL_WIDTH,
    timerPreferences: { preferredScreenNumber: 0, preferWindowed: true },
    yeartextPreviewDismissed: {},
    zoomLayout: { ...DEFAULT_ZOOM_LAYOUT },
  }),
});
