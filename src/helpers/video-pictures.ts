import { COMPARED_PICTURE } from 'src/constants/media-versions';
import { withMediaElementTimeout } from 'src/utils/media';
import { toBrightness } from 'src/utils/picture-similarity';

/** A picture of a video. */
export interface VideoPicture {
  /** Its brightness, shrunk, to compare it with another one. */
  brightness: number[];
  /** The picture itself, as a data URL. */
  url: string;
}

const SHOWN_PICTURE = { height: 180, width: 320 } as const;

const drawPicture = (
  video: HTMLVideoElement,
  { height, width }: { height: number; width: number },
) => {
  const canvas = document.createElement('canvas');
  canvas.height = height;
  canvas.width = width;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('No canvas to draw the picture on');
  // Whole, with black bars if it isn't a wide one
  const scale = Math.min(
    width / (video.videoWidth || width),
    height / (video.videoHeight || height),
  );
  const drawnWidth = (video.videoWidth || width) * scale;
  const drawnHeight = (video.videoHeight || height) * scale;
  context.fillRect(0, 0, width, height);
  context.drawImage(
    video,
    (width - drawnWidth) / 2,
    (height - drawnHeight) / 2,
    drawnWidth,
    drawnHeight,
  );
  return { canvas, context };
};

const takePicture = (video: HTMLVideoElement): VideoPicture => {
  const { height, width } = COMPARED_PICTURE;
  const { context } = drawPicture(video, COMPARED_PICTURE);
  return {
    brightness: toBrightness(context.getImageData(0, 0, width, height).data),
    url: drawPicture(video, SHOWN_PICTURE).canvas.toDataURL('image/jpeg', 0.8),
  };
};

/**
 * Takes pictures of a video on the website, reading only the parts it needs.
 * @param url The video's URL
 * @param times When to take them, in seconds
 * @param onPicture Called with each picture, and its place in `times`
 * @param signal Stops it
 * @throws When the video, or one of its pictures, can't be read
 */
export const takeVideoPictures = async (
  url: string,
  times: number[],
  onPicture: (index: number, picture: VideoPicture) => void,
  signal: AbortSignal,
) => {
  const video = document.createElement('video');
  // Pictures of a file from another site can only be read with its consent
  video.crossOrigin = 'anonymous';
  video.muted = true;
  video.preload = 'auto';

  const failure = new Promise<never>((_, reject) => {
    video.addEventListener(
      'error',
      () => reject(new Error(video.error?.message || 'The video failed')), // NOSONAR: '' means no reason
      { once: true },
    );
    signal.addEventListener('abort', () => reject(new Error('Stopped')), {
      once: true,
    });
  });
  // Without this, one that fails between two steps is an unhandled rejection
  failure.catch(() => undefined);
  const waitFor = (event: 'loadedmetadata' | 'seeked') =>
    withMediaElementTimeout(
      Promise.race([
        new Promise((resolve) => {
          video.addEventListener(event, resolve, { once: true });
        }),
        failure,
      ]),
      video,
      url,
    );

  try {
    const loaded = waitFor('loadedmetadata');
    video.src = url;
    await loaded;
    for (const [index, time] of times.entries()) {
      const seeked = waitFor('seeked');
      video.currentTime = time;
      await seeked; // NOSONAR: sequential - one video shows one moment at a time
      if (signal.aborted) return;
      onPicture(index, takePicture(video));
    }
  } finally {
    video.removeAttribute('src');
    video.load();
  }
};
