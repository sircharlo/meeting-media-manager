import type { SettingsValues } from 'src/types';

import { describe, expect, it, vi } from 'vitest';
import { reactive, ref } from 'vue';

import type { MigrationFunction } from '../types';

import { clearUnusableZoomMeetingIds } from '../clear-unusable-zoom-meeting-id';
import { MIGRATION_REGISTRY } from '../index';

// Migrations get the app settings store; this one doesn't use it.
const appSettings = {} as Parameters<MigrationFunction>[0];

const congregations = ref<Partial<Record<string, SettingsValues>>>({});
const congregationSettingsStore = reactive({ congregations });

vi.mock('stores/congregation-settings', () => ({
  useCongregationSettingsStore: () => congregationSettingsStore,
}));

const profile = (zoomMeetingManagerMeetingId: null | string) =>
  ({ zoomMeetingManagerMeetingId }) as unknown as SettingsValues;

describe('clearUnusableZoomMeetingIds', () => {
  it('is registered', () => {
    expect(Object.values(MIGRATION_REGISTRY)).toContain(
      clearUnusableZoomMeetingIds,
    );
  });

  it('clears the Zoom meeting IDs with no meeting ID in them, and only those (MMM-V2-3MW)', () => {
    congregations.value = {
      'cong-1': profile('https://zoom.us/my/kingdom-hall'),
      'cong-2': profile('123 4567 8901'),
      'cong-3': profile('https://us02web.zoom.us/j/12345678901?pwd=abc123'),
      'cong-4': profile(null),
    };

    expect(clearUnusableZoomMeetingIds(appSettings)).toBe(true);

    expect(congregations.value).toEqual({
      // Settings then asks for one, as for a profile with none.
      'cong-1': profile(null),
      // Read as typed when the meeting opens.
      'cong-2': profile('123 4567 8901'),
      'cong-3': profile('https://us02web.zoom.us/j/12345678901?pwd=abc123'),
      'cong-4': profile(null),
    });
  });

  it('leaves the profiles alone when there is nothing to clear', () => {
    congregations.value = { 'cong-1': profile('12345678901') };
    // Not written back at all.
    const before = congregations.value;

    expect(clearUnusableZoomMeetingIds(appSettings)).toBe(true);
    expect(congregations.value).toBe(before);
  });
});
