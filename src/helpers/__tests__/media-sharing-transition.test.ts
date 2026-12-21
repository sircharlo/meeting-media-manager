import { createPersistedPinia } from 'app/test/vitest/mocks/pinia';
import { setActivePinia } from 'pinia';
import { defaultSettings } from 'src/constants/settings';
import { useCongregationSettingsStore } from 'stores/congregation-settings';
import { useCurrentStateStore } from 'stores/current-state';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  handleSplitZoomSharing,
  keepMediaInOneIntegration,
} from '../media-sharing-transition';

const zoom = vi.hoisted(() => ({
  startZoomSharingForMedia: vi.fn(),
  stopZoomSharingAfterMedia: vi.fn(),
}));

vi.mock('src/helpers/zoom', () => zoom);

const notify = vi.hoisted(() => vi.fn());

vi.mock('src/helpers/notifications', () => ({
  createTemporaryNotification: notify,
}));

// Mock error catcher (used by src/utils/media through isImage)
vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: vi.fn(),
}));

const IMAGE = 'file:///C:/media/picture.jpg';
const VIDEO = 'file:///C:/media/video.mp4';

const splitSettings = {
  obsEnable: true,
  obsMediaScene: 'Media',
  obsPassword: 'secret',
  obsPort: '4455',
  obsSplitMediaWithZoom: true,
  zoomEnable: true,
  zoomScreenShareShortcut: 'Ctrl+Alt+S',
};

beforeEach(() => {
  vi.clearAllMocks();
  zoom.startZoomSharingForMedia.mockResolvedValue(true);
});

describe('split-media Zoom transitions from the media calendar page watcher', () => {
  it('starts Zoom when a video follows an image', async () => {
    handleSplitZoomSharing(splitSettings, IMAGE, VIDEO, 'video-1');
    await Promise.resolve();

    expect(zoom.startZoomSharingForMedia).toHaveBeenCalledTimes(1);
    expect(zoom.stopZoomSharingAfterMedia).not.toHaveBeenCalled();
  });

  it('does not start Zoom when an image follows an image', async () => {
    handleSplitZoomSharing(splitSettings, IMAGE, IMAGE, 'image-2');
    await Promise.resolve();

    expect(zoom.startZoomSharingForMedia).not.toHaveBeenCalled();
    expect(zoom.stopZoomSharingAfterMedia).not.toHaveBeenCalled();
  });

  it('stops Zoom when an image follows a video', () => {
    handleSplitZoomSharing(splitSettings, VIDEO, IMAGE, 'image-1');

    expect(zoom.stopZoomSharingAfterMedia).toHaveBeenCalledTimes(1);
    expect(zoom.startZoomSharingForMedia).not.toHaveBeenCalled();
  });

  it('stops Zoom when media stops after a video', () => {
    handleSplitZoomSharing(splitSettings, VIDEO, '', '');

    expect(zoom.stopZoomSharingAfterMedia).toHaveBeenCalledTimes(1);
    expect(zoom.startZoomSharingForMedia).not.toHaveBeenCalled();
  });

  it('leaves Zoom alone when media is not split', async () => {
    const nonSplitSettings = {
      ...splitSettings,
      obsSplitMediaWithZoom: false,
    };

    handleSplitZoomSharing(nonSplitSettings, IMAGE, VIDEO, 'video-1');
    handleSplitZoomSharing(nonSplitSettings, VIDEO, IMAGE, 'image-1');
    handleSplitZoomSharing(nonSplitSettings, VIDEO, '', '');
    await Promise.resolve();

    expect(zoom.startZoomSharingForMedia).not.toHaveBeenCalled();
    expect(zoom.stopZoomSharingAfterMedia).not.toHaveBeenCalled();
  });
});

describe('turning off the option to split media between OBS Studio and Zoom', () => {
  const profileWith = (settings: Partial<typeof defaultSettings>) => {
    setActivePinia(createPersistedPinia());
    useCongregationSettingsStore().congregations = {
      'cong-1': { ...defaultSettings, ...settings },
    };
    const currentState = useCurrentStateStore();
    currentState.currentCongregation = 'cong-1';
    return currentState;
  };

  const bothShareMedia = {
    obsEnable: true,
    obsMediaScene: 'Media',
    obsPassword: 'secret',
    obsPort: '4455',
    obsSplitMediaWithZoom: false,
    zoomMeetingManagerAutomateMediaSharing: true,
    zoomMeetingManagerEnable: true,
  };

  it("turns Zoom's media sharing off, and says so, so media isn't shown twice", () => {
    const currentState = profileWith(bothShareMedia);

    keepMediaInOneIntegration();

    expect(
      currentState.currentSettings?.zoomMeetingManagerAutomateMediaSharing,
    ).toBe(false);
    // The rest of both integrations stays as it was.
    expect(currentState.currentSettings?.obsMediaScene).toBe('Media');
    expect(currentState.currentSettings?.zoomMeetingManagerEnable).toBe(true);
    expect(notify).toHaveBeenCalledExactlyOnceWith({
      message:
        "Zoom's media sharing was turned off: OBS Studio shows all media in Zoom again, through its media scene.",
      type: 'info',
    });
  });

  it('turns the older Zoom integration off as well', () => {
    const currentState = profileWith({
      ...bothShareMedia,
      zoomEnable: true,
      zoomMeetingManagerAutomateMediaSharing: false,
      zoomMeetingManagerEnable: false,
    });

    keepMediaInOneIntegration();

    expect(currentState.currentSettings?.zoomEnable).toBe(false);
    expect(notify).toHaveBeenCalledOnce();
  });

  it('changes nothing while the option is on, or when only one shares media', () => {
    const splitOn = profileWith({
      ...bothShareMedia,
      obsSplitMediaWithZoom: true,
    });
    keepMediaInOneIntegration();
    expect(
      splitOn.currentSettings?.zoomMeetingManagerAutomateMediaSharing,
    ).toBe(true);

    const obsOnly = profileWith({
      ...bothShareMedia,
      zoomMeetingManagerAutomateMediaSharing: false,
    });
    keepMediaInOneIntegration();
    expect(obsOnly.currentSettings?.obsMediaScene).toBe('Media');

    expect(notify).not.toHaveBeenCalled();
  });
});
