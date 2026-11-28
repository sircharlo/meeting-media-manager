import type { SettingsValues } from 'src/types';

import { describe, expect, it, vi } from 'vitest';
import { reactive, ref } from 'vue';

import type { MigrationFunction } from '../types';

import { MIGRATION_REGISTRY } from '../index';
import { timerRemoteToRemoteView } from '../timer-remote-to-remote-view';

// Migrations get the app settings store; this one doesn't use it.
const appSettings = {} as Parameters<MigrationFunction>[0];

const congregations = ref<Partial<Record<string, SettingsValues>>>({});
const congregationSettingsStore = reactive({ congregations });

vi.mock('stores/congregation-settings', () => ({
  useCongregationSettingsStore: () => congregationSettingsStore,
}));

const profile = (settings: Record<string, unknown>) =>
  settings as unknown as SettingsValues;

describe('timerRemoteToRemoteView', () => {
  it('is registered', () => {
    expect(Object.values(MIGRATION_REGISTRY)).toContain(
      timerRemoteToRemoteView,
    );
  });

  it("moves every profile's timer remote settings to the remote view's", () => {
    congregations.value = {
      'cong-1': profile({
        enableTimerDisplay: true,
        remoteViewEnable: false,
        timerRemoteEnable: true,
        timerRemoteFocusLayout: false,
        timerRemotePort: '9000',
      }),
      'cong-2': profile({ enableTimerDisplay: false, remoteViewEnable: false }),
    };

    expect(timerRemoteToRemoteView(appSettings)).toBe(true);

    const first = congregations.value['cong-1'] as unknown as Record<
      string,
      unknown
    >;
    expect(first.remoteViewEnable).toBe(true);
    expect(first.remoteViewShowTimer).toBe(true);
    expect(first.remoteViewFocusLayout).toBe(false);
    expect(first.remoteViewPort).toBe('9000');
    expect('timerRemoteEnable' in first).toBe(false);
    expect(congregations.value['cong-2']).toEqual({
      enableTimerDisplay: false,
      remoteViewEnable: false,
    });
  });
});
