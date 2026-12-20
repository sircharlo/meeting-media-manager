/* eslint-disable @typescript-eslint/no-dynamic-delete */
import type {
  DateReminderId,
  FeatureNudgeId,
  FeatureNudgeProfileState,
  FeatureNudgeResponse,
  SettingsValues,
} from 'src/types';

import { defineStore } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import { errorCatcher } from 'src/helpers/error-catcher';
import { log, uuid } from 'src/shared/vanilla';
import { cloneMeetingQuickActionSettings } from 'src/utils/clone-settings';
import { wasUpdateInstalled } from 'src/utils/fs';
import { useJwStore } from 'stores/jw';

interface Store {
  announcements: Partial<Record<string, string[]>>;
  congregations: Partial<Record<string, SettingsValues>>;
  /**
   * Until when (ms since epoch) each reminder to add a special date stays
   * quiet, per profile.
   */
  dateReminderSnoozes: Partial<
    Record<string, Partial<Record<DateReminderId, number>>>
  >;
  /** Answers to the "Did you know?" feature suggestions, per profile. */
  featureNudges: Partial<Record<string, FeatureNudgeProfileState>>;
  quickStartTourSeen: Partial<Record<string, boolean>>;
  /**
   * Profiles whose setup wizard was started but never reached its last step,
   * e.g. because the app was closed during it. Opening one goes back to the
   * wizard instead of the settings.
   */
  setupUnfinished: Partial<Record<string, boolean>>;
}

/**
 * Runs every congregation's `obsPassword` through `transform` (encrypting on
 * save, decrypting on load), so the OBS websocket password is never written
 * to disk as plain text. Returns a new object; does not mutate `state`.
 * @param state The store state to transform
 * @param transform The function to apply to each non-empty obsPassword
 */
export const transformObsPasswords = (
  state: Store,
  transform: (value: string) => string,
): Store => ({
  ...state,
  congregations: Object.fromEntries(
    Object.entries(state.congregations).map(([id, congregation]) => [
      id,
      congregation?.obsPassword
        ? { ...congregation, obsPassword: transform(congregation.obsPassword) }
        : congregation,
    ]),
  ),
});

/**
 * Marks every congregation that already existed at hydrate time as having
 * seen the post-setup quick-start tour, without touching one created later
 * in the same session (so the tour still shows for genuinely new profiles)
 * or overwriting an entry that's already present either way. Mutates (and
 * returns, for convenience at the call site) the same quickStartTourSeen
 * map that was passed in.
 * @param congregations The store's congregations map at hydrate time
 * @param quickStartTourSeen The store's quickStartTourSeen map to backfill
 */
export const backfillQuickStartTourSeen = (
  congregations: Store['congregations'],
  quickStartTourSeen: Store['quickStartTourSeen'],
): Store['quickStartTourSeen'] => {
  Object.keys(congregations).forEach((congId) => {
    if (!(congId in quickStartTourSeen)) {
      quickStartTourSeen[congId] = true;
    }
  });
  return quickStartTourSeen;
};

/**
 * Values used instead of `defaultSettings` when backfilling a setting that's
 * missing from a pre-existing congregation (see
 * `updateCongregationsWithMissingSettings`) - for a setting introduced after
 * that congregation was created, backfilling the normal default can silently
 * change behavior a user never opted into. `createCongregation` isn't
 * affected: a genuinely new congregation still gets the real default from
 * `defaultSettings` for every key, including these.
 */
export const missingSettingsBackfillOverrides: Partial<SettingsValues> = {
  // Their videos stay those of the media language: "Did you know?" suggests
  // the local variant where there's one. New congregations get 'auto'.
  langVariant: 'none',
  // Existing installs already relied on the whole row being draggable, with
  // no handle at all - keep that exact behavior instead of introducing new
  // UI chrome unasked for. New congregations get the real default (true).
  showMediaDragHandle: false,
};

/** Where a copy of the saved profiles goes when they can't be read. */
const UNREADABLE_PROFILES_KEY = 'congregation-settings-unreadable';

/**
 * Empties the OBS passwords in the text of the saved profiles, also one cut
 * off at the end of the text.
 */
const withoutObsPasswords = (data: string) =>
  data.replaceAll(/"obsPassword":"(?:[^"\\]|\\.)*\\?"?/gs, '"obsPassword":""');

/**
 * Keeps a copy of saved profiles that can't be read, and reports them. The
 * store starts empty without them, and its next save replaces them.
 *
 * The copy leaves out the OBS passwords: nothing ever removes it, and they're
 * plain text on a computer that can't encrypt them.
 */
const keepUnreadableProfiles = (data: string, error: unknown) => {
  let copyKept = true;
  try {
    localStorage.setItem(UNREADABLE_PROFILES_KEY, withoutObsPasswords(data));
  } catch {
    copyKept = false;
  }
  // Not the error itself: its message quotes the data.
  errorCatcher(new Error("The saved profiles can't be read"), {
    contexts: {
      fn: {
        copyKept,
        errorName: (error as Error | undefined)?.name,
        length: data.length,
        name: 'deserializeCongregationSettings',
        startsAndEndsAsObject: data.startsWith('{') && data.endsWith('}'),
      },
    },
  });
};

export const deserializeCongregationSettings = (data: string): Store => {
  try {
    return transformObsPasswords(JSON.parse(data) as Store, (value) =>
      globalThis.electronApi.decryptSecretSync(value),
    );
  } catch (error) {
    keepUnreadableProfiles(data, error);
    throw error;
  }
};

// Re-encrypting obsPassword on every serialize would run a blocking
// encryptSecretSync IPC call (plus an OS keychain round trip) once per
// congregation per save, even though the password almost never changes.
// Cache each plaintext's encrypted form so a password is only encrypted the
// first time its value is seen; every subsequent save reuses the cached
// ciphertext.
const obsPasswordEncryptionCache = new Map<string, string>();

/**
 * Clears the in-memory obsPassword encryption cache. Exposed for tests and
 * for anything that needs to force a fresh encryption pass.
 */
export const clearObsPasswordEncryptionCache = () => {
  obsPasswordEncryptionCache.clear();
};

const encryptObsPassword = (value: string): string => {
  const cached = obsPasswordEncryptionCache.get(value);
  if (cached !== undefined) return cached;
  const encrypted = globalThis.electronApi.encryptSecretSync(value);
  obsPasswordEncryptionCache.set(value, encrypted);
  return encrypted;
};

const removeObsPasswordFromCache = (value: string) => {
  obsPasswordEncryptionCache.delete(value);
};

export const serializeCongregationSettings = (state: Store): string =>
  JSON.stringify(transformObsPasswords(state, encryptObsPassword));

export const useCongregationSettingsStore = defineStore(
  'congregation-settings',
  {
    actions: {
      createCongregation() {
        const newId = uuid();
        void wasUpdateInstalled(newId, true);
        this.congregations[newId] = cloneMeetingQuickActionSettings({
          ...defaultSettings,
        });
        return newId;
      },
      deleteCongregation(id: number | string) {
        if (!id) return;

        // Drop the deleted congregation's cached ciphertext so a stale
        // entry doesn't outlive the profile (or get reused by a future
        // profile that happens to pick the same password). If another
        // congregation still shares the same plaintext password, keep the
        // entry for it - otherwise deleting one of them would force a
        // redundant blocking encryptSecretSync on the survivor's next save.
        const congregation = this.congregations[id];
        if (congregation?.obsPassword) {
          const stillUsed = Object.entries(this.congregations).some(
            ([otherId, other]) =>
              otherId !== String(id) &&
              other?.obsPassword === congregation.obsPassword,
          );
          if (!stillUsed) removeObsPasswordFromCache(congregation.obsPassword);
        }

        delete this.congregations[id];

        // FE-3/FE-4 (full-audit-2026-09-04.md): these otherwise persist
        // indefinitely (announcements/quickStartTourSeen re-saved on every
        // subsequent debounced write; lookupPeriod only ever swept once, at
        // next app launch, by cleanPersistedStores()). Centralized here so
        // every caller gets it for free instead of each deletion flow having
        // to remember to duplicate it.
        const congId = String(id);
        delete this.announcements[congId];
        delete this.dateReminderSnoozes[congId];
        delete this.featureNudges[congId];
        delete this.quickStartTourSeen[congId];
        delete this.setupUnfinished[congId];
        delete useJwStore().lookupPeriod[congId];
      },
      dismissAnnouncement(congId: string, id: string) {
        if (!id || !congId) return;
        this.announcements[congId] ??= [];
        if (!this.announcements[congId].includes(id)) {
          this.announcements[congId].push(id);
        }
      },
      markQuickStartTourSeen(congId: string) {
        if (!congId) return;
        this.quickStartTourSeen[congId] = true;
      },
      recordFeatureNudgeResponse(
        congId: string,
        nudgeId: FeatureNudgeId,
        response: FeatureNudgeResponse,
      ) {
        if (!congId) return;
        this.featureNudges[congId] ??= { responses: {} };
        this.featureNudges[congId].responses[nudgeId] = {
          at: Date.now(),
          response,
        };
      },
      resetFeatureNudges(congId: string) {
        if (!congId) return;
        delete this.featureNudges[congId];
      },
      /** Whether the profile's setup wizard is still to be finished. */
      setSetupUnfinished(congId: string, unfinished: boolean) {
        if (!congId) return;
        if (unfinished) {
          this.setupUnfinished[congId] = true;
        } else {
          delete this.setupUnfinished[congId];
        }
      },
      /**
       * Keeps a profile's reminder to add a special date quiet until `until`
       * (ms since epoch). Never shortens a longer snooze already in place.
       */
      snoozeDateReminder(congId: string, id: DateReminderId, until: number) {
        if (!congId) return;
        this.dateReminderSnoozes[congId] ??= {};
        const snoozes = this.dateReminderSnoozes[congId];
        snoozes[id] = Math.max(snoozes[id] ?? 0, until);
      },
      stopFeatureNudges(congId: string) {
        if (!congId) return;
        this.featureNudges[congId] ??= { responses: {} };
        this.featureNudges[congId].stopped = true;
      },
      updateCongregationsWithMissingSettings() {
        let updatedCount = 0;
        const updates: {
          after: Partial<Record<string, unknown>>;
          before: Partial<Record<string, unknown>>;
          congregationId: string;
          updatedKeys: (keyof SettingsValues)[];
        }[] = [];

        try {
          const congregationIds = Object.keys(this.congregations);

          if (congregationIds.length === 0) {
            log('🏢 No congregations found to update', 'congregation', 'info');
            return { updatedCount, updates };
          }

          congregationIds.forEach((congId) => {
            log(`🏢 Processing Congregation ${congId}`, 'congregation', 'info');
            try {
              const congregation = this.congregations[congId];

              if (!congregation) {
                log(
                  `Congregation ${congId} not found, skipping`,
                  'congregation',
                  'warn',
                );
                return;
              }

              // Find which keys were missing and thus updated
              const updatedKeys = Object.keys(defaultSettings).filter(
                (key) => !(key in congregation),
              ) as (keyof SettingsValues)[];

              if (updatedKeys.length > 0) {
                const updatedCongregation = cloneMeetingQuickActionSettings({
                  ...defaultSettings,
                  ...missingSettingsBackfillOverrides,
                  ...congregation,
                });
                this.congregations[congId] = updatedCongregation;
                updatedCount++;

                const before: Partial<Record<string, unknown>> = {};
                const after: Partial<Record<string, unknown>> = {};

                updatedKeys.forEach((key) => {
                  before[key] = undefined;
                  after[key] = updatedCongregation[key];
                });

                updates.push({
                  after,
                  before,
                  congregationId: congId,
                  updatedKeys,
                });

                log(
                  `🏢 Updated congregation ${congId} with missing settings; Before: ${JSON.stringify(before)}, After: ${JSON.stringify(after)}`,
                  'congregation',
                  'info',
                );
              }
            } catch (error) {
              log(
                `❌ Error updating congregation ${congId}: ${error}`,
                'congregation',
                'error',
              );
            }
          });

          if (updatedCount > 0) {
            log(
              `✅ Successfully updated ${updatedCount} congregation${updatedCount > 1 ? 's' : ''} with missing settings`,
              'congregation',
              'info',
            );
          }
        } catch (error) {
          errorCatcher(error, {
            contexts: {
              fn: {
                name: 'updateCongregationsWithMissingSettings',
                store: 'congregation-settings',
              },
            },
          });
        }

        return { updatedCount, updates };
      },
    },
    getters: {
      congregationCount: (state) => {
        return Object.keys(state.congregations)?.length;
      },
    },
    persist: {
      // Upgrades any legacy plain-text obsPassword to encrypted form, and
      // marks every congregation that already existed on disk at load time
      // as having seen the post-setup quick-start tour - otherwise every
      // profile that predates that feature would show it on next launch,
      // spamming users who've long since found the footer buttons on their
      // own. A congregation created later in the same session (via
      // createCongregation()) isn't touched by this, so the tour still
      // shows for genuinely new profiles going forward.
      afterHydrate: (ctx) => {
        backfillQuickStartTourSeen(
          ctx.store.congregations,
          ctx.store.quickStartTourSeen,
        );
        ctx.store.$persist();
      },
      serializer: {
        deserialize: deserializeCongregationSettings,
        serialize: (state) =>
          serializeCongregationSettings(state as unknown as Store),
      },
    },
    state: (): Store => {
      return {
        announcements: {},
        congregations: {},
        dateReminderSnoozes: {},
        featureNudges: {},
        quickStartTourSeen: {},
        setupUnfinished: {},
      };
    },
  },
);
