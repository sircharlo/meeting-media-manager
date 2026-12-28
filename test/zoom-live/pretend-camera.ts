import type { ZoomHelperProcess } from 'src-electron/main/zoom-helper-process';

/**
 * Stands in for the host's camera where there is none (ZOOM_TEST_NO_CAMERA,
 * for the Macs on GitHub): Zoom then ignores its camera button, and every test
 * that also switches the camera would fail. The rest still goes to Zoom.
 */
export const withPretendCamera = (
  helper: ZoomHelperProcess,
  onTitle: null | string,
  offTitle: null | string,
) => {
  const request = helper.request.bind(helper);
  let isOn = false;
  helper.request = async (command) => {
    if (command.type === 'set-video') {
      const changed = command.on !== isOn;
      isOn = command.on;
      return { changed, ok: true };
    }
    const result = await request(command);
    const videoTitle = isOn ? onTitle : offTitle;
    if (result.meeting?.videoTitle) result.meeting.videoTitle = videoTitle;
    if (result.diagnosis?.videoTitle) result.diagnosis.videoTitle = videoTitle;
    return result;
  };
  return helper;
};
