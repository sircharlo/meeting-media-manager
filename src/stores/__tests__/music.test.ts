import { i18n } from 'boot/i18n';
import { createPinia, setActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import { devMeetingOverride } from 'src/helpers/dev-state';
import { clockState } from 'src/utils/correct-time';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

import { isIgnorablePlaybackError, useMusicStore } from '../music';

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2026-08-21T12:00:00'));
  setActivePinia(createPinia());
});

afterEach(() => {
  vi.useRealTimers();
});

describe('music store', () => {
  it('can be instantiated outside a component setup (e.g. at boot)', () => {
    // Boot files (dev-menu) and demo-mode helpers create this store before
    // any component mounts, where no component instance exists. Calling
    // `useI18n()` there throws "Must be called at the top of a setup
    // function", so the store must translate via the global composer.
    expect(() => useMusicStore()).not.toThrow();

    const music = useMusicStore();
    expect(music.displayStatusText).toBe(i18n.global.t('music.not-playing'));
    expect(music.summaryText).toBe(i18n.global.t('background-music-idle'));
  });
});

describe("music store when the computer's clock is off", () => {
  afterEach(() => {
    devMeetingOverride.value = null;
    clockState.value = { correctionMs: 0, tooFarOff: false };
  });

  /** Today's meeting starts in this many minutes, by the computer's clock. */
  const meetingIn = (minutes: number) => {
    const now = Date.now();
    useCongregationSettingsStore().congregations['cong'] = {
      ...defaultSettings,
      autoStartMusic: false,
      meetingStopBufferSeconds: 60,
    };
    useJwStore().lookupPeriod['cong'] = [
      { date: new Date(now), mediaSections: [], status: 'complete' },
    ];
    const currentState = useCurrentStateStore();
    currentState.currentCongregation = 'cong';
    currentState.selectedDate = '2026/08/21';
    devMeetingOverride.value = { startsAt: now + minutes * 60_000, type: 'mw' };
    return useMusicStore();
  };

  it('plans to stop before the meeting by the correct time', async () => {
    const music = meetingIn(10);
    await vi.advanceTimersByTimeAsync(1000);
    expect(music.timeUntilMusicStops).toBe('08:59');

    clockState.value = { correctionMs: 4 * 60_000, tooFarOff: false };
    await vi.advanceTimersByTimeAsync(1000);
    expect(music.timeUntilMusicStops).toBe('04:58');
  });

  it.each([
    ['stops if the meeting has started meanwhile', 3, ''],
    ['plays on if the meeting is still to come', 10, 'music.playing'],
    ['plays on if the meeting was over', -120, 'music.playing'],
  ])('%s, as M³ learns that the clock is slow', async (_, minutes, state) => {
    const music = meetingIn(minutes);
    music.musicPlaying = true;
    music.musicState = 'music.playing';
    await nextTick();

    clockState.value = { correctionMs: 4 * 60_000, tooFarOff: false };
    await nextTick();
    expect(music.musicState).toBe(state);
  });
});

describe('isIgnorablePlaybackError', () => {
  // MMM-V2-3K2: the audio output device going away mid-song is environmental.
  it('ignores an audio renderer (output device) failure', () => {
    expect(
      isIgnorablePlaybackError(
        'PipelineStatus::AUDIO_RENDERER_ERROR: audio render error',
      ),
    ).toBe(true);
  });

  it('still reports a real decode failure', () => {
    expect(
      isIgnorablePlaybackError('PIPELINE_ERROR_DECODE: audio decode error'),
    ).toBe(false);
  });
});
