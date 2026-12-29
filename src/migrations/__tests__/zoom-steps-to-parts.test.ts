import type { DateInfo } from 'src/types';

import { installPinia } from 'app/test/vitest/mocks/pinia';
import { useJwStore } from 'stores/jw';
import { describe, expect, it } from 'vitest';

import type { MigrationFunction } from '../types';

import { MIGRATION_REGISTRY } from '../index';
import { zoomStepsToParts } from '../zoom-steps-to-parts';

installPinia();

// Migrations get the app settings store; this one doesn't use it.
const appSettings = {} as Parameters<MigrationFunction>[0];

const step = (action: string, part: string, partName?: string) => ({
  title: '',
  type: 'divider',
  uniqueId: `${action}-${part}`,
  zoomStep: { action, pairId: part, part, partName },
});
const media = (uniqueId: string) => ({ title: '', type: 'media', uniqueId });

const day = (extra: object) =>
  ({
    date: new Date(2026, 11, 30),
    status: 'complete',
    ...extra,
  }) as unknown as DateInfo;

describe('zoomStepsToParts', () => {
  it('is registered', () => {
    expect(Object.values(MIGRATION_REGISTRY)).toContain(zoomStepsToParts);
  });

  it("keeps the parts picked, takes their steps out, and leaves the user's dividers", () => {
    const store = useJwStore();
    const divider = { title: 'Mine', type: 'divider', uniqueId: 'divider' };
    store.lookupPeriod = {
      'cong-1': [
        day({
          mediaSections: [
            {
              config: { uniqueId: 'ayfm' },
              items: [
                step('hide', 'ayfm-1'),
                media('a'),
                step('show', 'ayfm-1'),
                divider,
              ],
            },
            {
              config: { uniqueId: 'lac' },
              items: [
                step('hide', 'zoom-part-x', 'Interview'),
                step('show', 'zoom-part-x', 'Interview'),
              ],
            },
            { config: { uniqueId: 'wt' } },
          ],
        }),
        day({ mediaSections: [{ config: { uniqueId: 'pt' }, items: [] }] }),
      ],
      'cong-2': [day({})],
    };

    expect(zoomStepsToParts(appSettings)).toBe(true);
    // Again, as when the settings file is restored: nothing changes.
    expect(zoomStepsToParts(appSettings)).toBe(true);

    const [converted, untouched] = store.lookupPeriod['cong-1'] ?? [];
    expect(converted?.zoomParts).toEqual([
      { part: 'ayfm-1', section: 'ayfm' },
      { part: 'zoom-part-x', partName: 'Interview', section: 'lac' },
    ]);
    expect(converted?.mediaSections[0]?.items).toEqual([media('a'), divider]);
    expect(converted?.mediaSections[1]?.items).toEqual([]);
    expect(untouched?.zoomParts).toBeUndefined();
  });
});
