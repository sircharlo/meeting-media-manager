import { createPersistedPinia } from 'app/test/vitest/mocks/pinia';
import { setActivePinia } from 'pinia';
import { vi } from 'vitest';

import { electronApi } from '../vitest/mocks/electronApi';
import { executeQuery } from './jwpub';

// M³'s modules read it as soon as they're imported.
vi.stubGlobal('electronApi', {
  ...electronApi,
  executeQuery,
  isDownloadErrorExpected: async () => false,
  passWafChallenge: async () => false,
  setElectronUrlVariables: () => undefined,
});

vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: () => undefined,
  maybeWarnAboutExpectedDownloadIssue: () => undefined,
}));

// M³ reports and logs what it got, congregations included, and this runs in
// public: the checks say what's wrong without the values.
vi.mock('src/helpers/error-catcher', () => ({ errorCatcher: () => undefined }));
for (const method of ['debug', 'error', 'info', 'log', 'warn'] as const) {
  vi.spyOn(console, method).mockImplementation(() => undefined);
}

setActivePinia(createPersistedPinia());
