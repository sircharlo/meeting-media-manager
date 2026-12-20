import { beforeEach, describe, expect, it, vi } from 'vitest';

import { handleSplitZoomSharing } from '../media-sharing-transition';

const zoom = vi.hoisted(() => ({
  startZoomSharingForMedia: vi.fn(),
  stopZoomSharingAfterMedia: vi.fn(),
}));

vi.mock('src/helpers/zoom', () => zoom);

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
