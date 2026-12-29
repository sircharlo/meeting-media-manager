import { describe, expect, it } from 'vitest';

import type { MigrationFunction } from '../types';

import { MIGRATION_REGISTRY } from '../index';
import { remakeExportedPictures } from '../remake-exported-pictures';

describe('remakeExportedPictures', () => {
  it('is registered', () => {
    expect(Object.values(MIGRATION_REGISTRY)).toContain(remakeExportedPictures);
  });

  it('has the pictures exported until now made again', () => {
    const store = { exportedPicturesValidSince: 0 };
    const before = Date.now();

    expect(
      remakeExportedPictures(
        store as unknown as Parameters<MigrationFunction>[0],
      ),
    ).toBe(true);

    expect(store.exportedPicturesValidSince).toBeGreaterThanOrEqual(before);
  });
});
