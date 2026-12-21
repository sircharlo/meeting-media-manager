import { describe, expect, it, vi } from 'vitest';

import {
  getZoomMediaSharingInConflict,
  getZoomShareChange,
  isMediaShownInObs,
  isMediaSplitBetweenObsAndZoom,
  isMediaSplitOptionOn,
} from '../media-sharing';

// Mock error catcher (used by src/utils/media through isImage)
vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: vi.fn(),
}));

const obs = {
  obsEnable: true,
  obsMediaScene: 'Media',
  obsPassword: 'secret',
  obsPort: '4455',
  obsSplitMediaWithZoom: true,
};

const obsWithShortcut = {
  ...obs,
  zoomEnable: true,
  zoomScreenShareShortcut: 'Ctrl+Alt+S',
};

describe('sharing media between OBS Studio and Zoom', () => {
  describe('isMediaSplitOptionOn', () => {
    it('needs the option on and OBS Studio set up', () => {
      expect(isMediaSplitOptionOn(obs)).toBe(true);
      expect(
        isMediaSplitOptionOn({ ...obs, obsSplitMediaWithZoom: false }),
      ).toBe(false);
      expect(isMediaSplitOptionOn({ ...obs, obsEnable: false })).toBe(false);
      expect(isMediaSplitOptionOn({ ...obs, obsPassword: null })).toBe(false);
      expect(isMediaSplitOptionOn(undefined)).toBe(false);
    });
  });

  describe('isMediaSplitBetweenObsAndZoom', () => {
    it('applies with the option, a media scene and the screen-sharing shortcut', () => {
      expect(isMediaSplitBetweenObsAndZoom(obsWithShortcut)).toBe(true);
    });

    it("applies with the option, a media scene and the Meeting Manager's media sharing", () => {
      expect(
        isMediaSplitBetweenObsAndZoom({
          ...obs,
          zoomMeetingManagerAutomateMediaSharing: true,
          zoomMeetingManagerEnable: true,
        }),
      ).toBe(true);
    });

    it('stays off without a Zoom integration that shares media', () => {
      expect(isMediaSplitBetweenObsAndZoom(obs)).toBe(false);
      expect(isMediaSplitBetweenObsAndZoom({ ...obs, zoomEnable: true })).toBe(
        false,
      );
      expect(
        isMediaSplitBetweenObsAndZoom({
          ...obs,
          zoomMeetingManagerEnable: true,
        }),
      ).toBe(false);
    });

    it('stays off without the option or a media scene', () => {
      expect(
        isMediaSplitBetweenObsAndZoom({
          ...obsWithShortcut,
          obsSplitMediaWithZoom: false,
        }),
      ).toBe(false);
      expect(
        isMediaSplitBetweenObsAndZoom({
          ...obsWithShortcut,
          obsMediaScene: null,
        }),
      ).toBe(false);
    });
  });

  describe('isMediaShownInObs', () => {
    it('shows everything through OBS Studio when media is not split', () => {
      expect(isMediaShownInObs(obs, 'picture.jpg')).toBe(true);
      expect(isMediaShownInObs(obs, 'video.mp4')).toBe(true);
    });

    it('shows images and no URL through OBS Studio, and leaves other media to Zoom', () => {
      expect(isMediaShownInObs(obsWithShortcut, 'picture.jpg')).toBe(true);
      expect(isMediaShownInObs(obsWithShortcut, '')).toBe(true);
      expect(isMediaShownInObs(obsWithShortcut, undefined)).toBe(true);
      expect(isMediaShownInObs(obsWithShortcut, 'video.mp4')).toBe(false);
      expect(isMediaShownInObs(obsWithShortcut, 'song.mp3')).toBe(false);
      expect(
        isMediaShownInObs(obsWithShortcut, 'https://example.org/stream'),
      ).toBe(false);
    });
  });

  describe('getZoomShareChange', () => {
    it('starts and stops Zoom sharing as media goes between images and other media', () => {
      expect(getZoomShareChange(obsWithShortcut, '', 'video.mp4')).toBe(
        'start',
      );
      expect(getZoomShareChange(obsWithShortcut, '', 'picture.jpg')).toBe(
        'none',
      );
      expect(
        getZoomShareChange(obsWithShortcut, 'picture.jpg', 'video.mp4'),
      ).toBe('start');
      expect(
        getZoomShareChange(obsWithShortcut, 'video.mp4', 'picture.jpg'),
      ).toBe('stop');
      expect(
        getZoomShareChange(obsWithShortcut, 'video.mp4', 'other.mp4'),
      ).toBe('none');
      expect(
        getZoomShareChange(obsWithShortcut, 'picture.jpg', 'other.jpg'),
      ).toBe('none');
      expect(getZoomShareChange(obsWithShortcut, 'video.mp4', '')).toBe('stop');
      expect(getZoomShareChange(obsWithShortcut, 'picture.jpg', '')).toBe(
        'none',
      );
    });

    it('changes nothing when media is not split', () => {
      expect(getZoomShareChange(obs, 'picture.jpg', 'video.mp4')).toBe('none');
      expect(
        getZoomShareChange(
          { ...obsWithShortcut, obsSplitMediaWithZoom: false },
          'video.mp4',
          'picture.jpg',
        ),
      ).toBe('none');
    });
  });

  describe('getZoomMediaSharingInConflict', () => {
    const bothShare = {
      ...obsWithShortcut,
      obsSplitMediaWithZoom: false,
      zoomMeetingManagerAutomateMediaSharing: true,
      zoomMeetingManagerEnable: true,
    };

    it("lists Zoom's media sharing left on with the media scene once the option is off", () => {
      expect(getZoomMediaSharingInConflict(bothShare)).toEqual([
        'zoomEnable',
        'zoomMeetingManagerAutomateMediaSharing',
      ]);
      expect(
        getZoomMediaSharingInConflict({ ...bothShare, zoomEnable: false }),
      ).toEqual(['zoomMeetingManagerAutomateMediaSharing']);
    });

    it('counts automated sharing that comes back once the Zoom Meeting Manager is on', () => {
      expect(
        getZoomMediaSharingInConflict({
          ...bothShare,
          zoomEnable: false,
          zoomMeetingManagerEnable: false,
        }),
      ).toEqual(['zoomMeetingManagerAutomateMediaSharing']);
    });

    it('lists nothing while the option is on, or without a media scene', () => {
      expect(
        getZoomMediaSharingInConflict({
          ...bothShare,
          obsSplitMediaWithZoom: true,
        }),
      ).toEqual([]);
      expect(
        getZoomMediaSharingInConflict({ ...bothShare, obsMediaScene: null }),
      ).toEqual([]);
      expect(
        getZoomMediaSharingInConflict({ ...bothShare, obsEnable: false }),
      ).toEqual([]);
      expect(getZoomMediaSharingInConflict(undefined)).toEqual([]);
    });
  });
});
