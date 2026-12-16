import { defaultSettings } from 'src/constants/settings';
import {
  exportProfileSettingsToFile,
  normalizeProfileSettings,
} from 'src/utils/profile-settings';
import { describe, expect, it, vi } from 'vitest';

const exportSettings = {
  ...defaultSettings,
  congregationName: '  Main Hall / Downtown  ',
};

describe('profile settings utilities', () => {
  it('clears a Zoom meeting ID with no meeting ID in it (MMM-V2-3MW)', () => {
    expect(
      normalizeProfileSettings({
        zoomMeetingManagerMeetingId: 'https://zoom.us/my/kingdom-hall',
      }).zoomMeetingManagerMeetingId,
    ).toBeNull();
    expect(
      normalizeProfileSettings({ zoomMeetingManagerMeetingId: '123 4567 8901' })
        .zoomMeetingManagerMeetingId,
    ).toBe('123 4567 8901');
  });

  it('leaves out the dates it cannot read', () => {
    expect(
      normalizeProfileSettings({
        congregationName: 'Springfield',
        coWeek: '22/03/2027',
        meetingScheduleChangeDate: '2027/02/30',
        memorialDate: '2027/03/22',
      }),
    ).toMatchObject({
      congregationName: 'Springfield',
      coWeek: null,
      meetingScheduleChangeDate: null,
      memorialDate: '2027/03/22',
    });
  });

  it('sanitizes the exported filename without regex backtracking risks', async () => {
    const saveFileDialog = vi
      .spyOn(globalThis.electronApi, 'saveFileDialog')
      .mockResolvedValue({
        canceled: true,
        filePath: '',
      });

    await expect(exportProfileSettingsToFile(exportSettings)).resolves.toBe(
      false,
    );

    expect(saveFileDialog).toHaveBeenCalledWith(
      'main-hall-downtown-profile-settings.json',
      'json',
    );
  });

  it('ignores untrusted leading and trailing separators in linear time', async () => {
    const saveFileDialog = vi
      .spyOn(globalThis.electronApi, 'saveFileDialog')
      .mockResolvedValue({
        canceled: true,
        filePath: '',
      });

    await expect(
      exportProfileSettingsToFile({
        ...exportSettings,
        congregationName: `${'-'.repeat(10_000)}A${'!'.repeat(10_000)}`,
      }),
    ).resolves.toBe(false);

    expect(saveFileDialog).toHaveBeenCalledWith(
      'a-profile-settings.json',
      'json',
    );
  });
});
