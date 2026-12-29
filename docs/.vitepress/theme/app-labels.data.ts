import { readdirSync } from 'node:fs';

import { getAppText } from '../../utils/app-text.ts';
import { SRC_DIR } from '../../utils/pages.ts';

/** The texts of M³ that the site's own components show. */
const KEYS = [
  'convertFilesToMp4',
  'enableMediaAutoExport',
  'enableMediaDisplayButton',
  'mediaAutoExportFolder',
  'mediaRetrievalAndPlayback',
  'tgw',
] as const;

export type AppLabels = Record<(typeof KEYS)[number], string>;

declare const data: Record<string, AppLabels>;
export { data };

// Read while the site is built, so that only these few texts, and not M³'s
// whole catalogs, are sent to the reader's browser.
export default {
  load: (): Record<string, AppLabels> =>
    Object.fromEntries(
      readdirSync(SRC_DIR, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map(({ name }) => [
          name,
          Object.fromEntries(
            KEYS.map((key) => [key, getAppText(name, key)]),
          ) as AppLabels,
        ]),
    ),
  watch: ['../../../src/i18n/*.json'],
};
