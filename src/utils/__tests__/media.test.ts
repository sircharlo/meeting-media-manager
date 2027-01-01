import { describe, expect, it, vi } from 'vitest';

import {
  getCaptureFrameRate,
  getCaptureSizeBounds,
  getContainFitRect,
  getFileNameMaskFromPubMediaId,
  getFrameRateFromFrameSteps,
  getMediaPreviewPlan,
  isAudio,
  isExpectedMediaAccessError,
  isGpuDecodeError,
  isHeic,
  isImage,
  isJwPlaylist,
  isJwpub,
  isLikelyFile,
  isPdf,
  isSvg,
  isVideo,
  readPositionReport,
  snapToStandardFrameRate,
  watchVideoFrameRate,
} from '../media';

// Mock electron API
vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: vi.fn(),
}));

// MMM-V2-3J5/3K6/3JW/3JN: camera/screen/tab capture failures caused by the
// environment, which the app already handles (notification or fallback).
describe('isExpectedMediaAccessError', () => {
  it.each([
    ['NotReadableError', 'Could not start video source'],
    ['AbortError', 'Timeout starting video source'],
    ['AbortError', 'Error starting tab capture'],
    ['NotAllowedError', 'Permission denied'],
    ['NotFoundError', 'Requested device not found'],
  ])('treats a %s as expected', (name, message) => {
    expect(isExpectedMediaAccessError(new DOMException(message, name))).toBe(
      true,
    );
  });

  it('recognizes the name when it only survives in the message', () => {
    expect(
      isExpectedMediaAccessError(
        new Error('NotReadableError: Could not start video source'),
      ),
    ).toBe(true);
  });

  it('does not treat other failures as expected', () => {
    expect(isExpectedMediaAccessError(new TypeError('x is undefined'))).toBe(
      false,
    );
    expect(
      isExpectedMediaAccessError(
        new DOMException('bad', 'OverconstrainedError'),
      ),
    ).toBe(false);
    expect(isExpectedMediaAccessError('NotAllowedError')).toBe(false);
  });
});

describe('Media Utilities', () => {
  describe('getFileNameMaskFromPubMediaId', () => {
    it('should replace the last underscore segment with a wildcard', () => {
      expect(getFileNameMaskFromPubMediaId('S-337-26v_F_2')).toBe(
        'S-337-26v_F_*',
      );
    });

    it('should append a wildcard when there is no underscore', () => {
      expect(getFileNameMaskFromPubMediaId('nwt')).toBe('nwt*');
    });

    it('should return undefined when no pubMediaId is given', () => {
      expect(getFileNameMaskFromPubMediaId(undefined)).toBeUndefined();
      expect(getFileNameMaskFromPubMediaId('')).toBeUndefined();
    });
  });

  describe('isLikelyFile', () => {
    it('should return true for files with extensions', () => {
      expect(isLikelyFile('image.jpg')).toBe(true);
      expect(isLikelyFile('video.mp4')).toBe(true);
      expect(isLikelyFile('document.pdf')).toBe(true);
    });

    it('should return false for files without extensions', () => {
      expect(isLikelyFile('filename')).toBe(false);
      expect(isLikelyFile('path/to/file')).toBe(false);
    });

    it('should return false for empty or null values', () => {
      expect(isLikelyFile('')).toBe(false);
      expect(isLikelyFile(null as unknown as string)).toBe(false);
      expect(isLikelyFile(undefined as unknown as string)).toBe(false);
    });
  });

  describe('isImage', () => {
    it('should recognize common image formats', () => {
      expect(isImage('image.jpg')).toBe(true);
      expect(isImage('image.jpeg')).toBe(true);
      expect(isImage('image.png')).toBe(true);
      expect(isImage('image.gif')).toBe(true);
      expect(isImage('image.webp')).toBe(true);
    });

    it('should be case insensitive', () => {
      expect(isImage('image.JPG')).toBe(true);
      expect(isImage('image.PNG')).toBe(true);
    });

    it('should return false for non-image files', () => {
      expect(isImage('video.mp4')).toBe(false);
      expect(isImage('document.pdf')).toBe(false);
      expect(isImage('audio.mp3')).toBe(false);
    });

    it('should return false for undefined or empty values', () => {
      expect(isImage()).toBe(false);
      expect(isImage('')).toBe(false);
    });
  });

  describe('isHeic', () => {
    it('should recognize HEIC formats', () => {
      expect(isHeic('image.heic')).toBe(true);
      expect(isHeic('image.HEIC')).toBe(true);
    });

    it('should return false for non-HEIC files', () => {
      expect(isHeic('image.jpg')).toBe(false);
      expect(isHeic('image.png')).toBe(false);
    });
  });

  describe('isSvg', () => {
    it('should recognize SVG files', () => {
      expect(isSvg('image.svg')).toBe(true);
      expect(isSvg('image.SVG')).toBe(true);
    });

    it('should return false for non-SVG files', () => {
      expect(isSvg('image.jpg')).toBe(false);
      expect(isSvg('image.png')).toBe(false);
    });
  });

  describe('isVideo', () => {
    it('should recognize common video formats', () => {
      expect(isVideo('video.mp4')).toBe(true);
      expect(isVideo('video.mov')).toBe(true);
      expect(isVideo('video.avi')).toBe(true);
      expect(isVideo('video.mkv')).toBe(true);
      expect(isVideo('video.webm')).toBe(true);
    });

    it('should be case insensitive', () => {
      expect(isVideo('video.MP4')).toBe(true);
      expect(isVideo('video.MOV')).toBe(true);
    });

    it('should return false for non-video files', () => {
      expect(isVideo('image.jpg')).toBe(false);
      expect(isVideo('document.pdf')).toBe(false);
      expect(isVideo('audio.mp3')).toBe(false);
    });
  });

  describe('isAudio', () => {
    it('should recognize common audio formats', () => {
      expect(isAudio('audio.mp3')).toBe(true);
      expect(isAudio('audio.wav')).toBe(true);
      expect(isAudio('audio.flac')).toBe(true);
      expect(isAudio('audio.m4a')).toBe(true);
      expect(isAudio('audio.ogg')).toBe(true);
    });

    it('should be case insensitive', () => {
      expect(isAudio('audio.MP3')).toBe(true);
      expect(isAudio('audio.WAV')).toBe(true);
    });

    it('should return false for non-audio files', () => {
      expect(isAudio('image.jpg')).toBe(false);
      expect(isAudio('video.mp4')).toBe(false);
      expect(isAudio('document.pdf')).toBe(false);
    });
  });

  describe('isPdf', () => {
    it('should recognize PDF files', () => {
      expect(isPdf('document.pdf')).toBe(true);
      expect(isPdf('document.PDF')).toBe(true);
    });

    it('should return false for non-PDF files', () => {
      expect(isPdf('document.docx')).toBe(false);
      expect(isPdf('image.jpg')).toBe(false);
    });
  });

  describe('isJwpub', () => {
    it('should recognize JWPUB files', () => {
      expect(isJwpub('publication.jwpub')).toBe(true);
      expect(isJwpub('publication.JWPUB')).toBe(true);
    });

    it('should return false for non-JWPUB files', () => {
      expect(isJwpub('publication.pdf')).toBe(false);
      expect(isJwpub('publication.zip')).toBe(false);
    });
  });

  describe('isJwlPlaylist', () => {
    it('should recognize JWL playlist files', () => {
      expect(isJwPlaylist('playlist.jwlplaylist')).toBe(true);
      expect(isJwPlaylist('playlist.JWLPLAYLIST')).toBe(true);
    });

    it('should return false for non-JWL files', () => {
      expect(isJwPlaylist('playlist.m3u')).toBe(false);
      expect(isJwPlaylist('playlist.txt')).toBe(false);
    });
  });

  describe('getContainFitRect', () => {
    it('fills the target box when the aspect ratios already match', () => {
      expect(getContainFitRect(1920, 1080, 320, 180)).toEqual({
        height: 180,
        width: 320,
        x: 0,
        y: 0,
      });
    });

    it('pillarboxes a source narrower than the target, centered', () => {
      // A 4:3 video frame drawn into a 16:9 preview box.
      expect(getContainFitRect(1440, 1080, 320, 180)).toEqual({
        height: 180,
        width: 240,
        x: 40,
        y: 0,
      });
    });

    it('letterboxes a source wider than the target, centered', () => {
      // A 21:9 capture frame drawn into a 16:9 preview box.
      expect(getContainFitRect(3440, 1440, 320, 180)).toEqual({
        height: 134,
        width: 320,
        x: 0,
        y: 23,
      });
    });

    it('never exceeds the target box after rounding', () => {
      const rect = getContainFitRect(1001, 999, 333, 187);
      expect(rect.x + rect.width).toBeLessThanOrEqual(333);
      expect(rect.y + rect.height).toBeLessThanOrEqual(187);
      expect(rect.x).toBeGreaterThanOrEqual(0);
      expect(rect.y).toBeGreaterThanOrEqual(0);
    });

    it('falls back to the full target box when a size is unusable', () => {
      const full = { height: 180, width: 320, x: 0, y: 0 };
      expect(getContainFitRect(0, 0, 320, 180)).toEqual(full);
      expect(getContainFitRect(Number.NaN, 1080, 320, 180)).toEqual(full);
      expect(getContainFitRect(-1920, 1080, 320, 180)).toEqual(full);
    });
  });

  describe('getCaptureSizeBounds', () => {
    // Chromium's own integer aspect comparison for legacy size bounds.
    const approxAspect = (width: number, height: number) =>
      Math.floor((100 * width) / height);
    // What Chromium needs to see to follow the source size instead of
    // letterboxing into a fixed frame: every min > 1, min != max, and
    // min/max aspect ratios that differ by its comparison. Returns the
    // broken invariants so a failure says which one.
    const sizeFollowingViolations = (
      bounds: ReturnType<typeof getCaptureSizeBounds>,
    ) => {
      const violations: string[] = [];
      if (!(bounds.minWidth > 1)) violations.push('minWidth must be > 1');
      if (!(bounds.minHeight > 1)) violations.push('minHeight must be > 1');
      if (!(bounds.maxWidth > bounds.minWidth)) {
        violations.push('maxWidth must exceed minWidth');
      }
      if (!(bounds.maxHeight > bounds.minHeight)) {
        violations.push('maxHeight must exceed minHeight');
      }
      if (
        approxAspect(bounds.minWidth, bounds.minHeight) ===
        approxAspect(bounds.maxWidth, bounds.maxHeight)
      ) {
        violations.push('min and max aspect ratios must differ');
      }
      return violations;
    };

    it('caps at the given size in device pixels', () => {
      const bounds = getCaptureSizeBounds(1200, 800, 1.5);
      expect(bounds).toMatchObject({ maxHeight: 1200, maxWidth: 1800 });
      expect(sizeFollowingViolations(bounds)).toEqual([]);
    });

    it('treats a missing or invalid device pixel ratio as 1', () => {
      expect(getCaptureSizeBounds(1200, 800)).toMatchObject({
        maxHeight: 800,
        maxWidth: 1200,
      });
      expect(getCaptureSizeBounds(1200, 800, 0)).toMatchObject({
        maxHeight: 800,
        maxWidth: 1200,
      });
    });

    it('never goes below the floor or above the ceiling', () => {
      expect(getCaptureSizeBounds(100, 50)).toMatchObject({
        maxHeight: 180,
        maxWidth: 320,
      });
      expect(getCaptureSizeBounds(0, 0)).toMatchObject({
        maxHeight: 180,
        maxWidth: 320,
      });
      expect(getCaptureSizeBounds(5120, 2880, 2)).toMatchObject({
        maxHeight: 2160,
        maxWidth: 3840,
      });
    });

    it('nudges a square box so the max aspect never matches the 2x2 min', () => {
      for (const [width, height] of [
        [1000, 1000],
        [1005, 1000],
        [720, 720],
      ] as const) {
        const bounds = getCaptureSizeBounds(width, height);
        expect(sizeFollowingViolations(bounds)).toEqual([]);
        expect(bounds.maxWidth).toBeGreaterThan(bounds.maxHeight);
        // A cap, so widening it slightly is harmless - but only slightly.
        expect(bounds.maxWidth).toBeLessThanOrEqual(
          Math.ceil(bounds.maxHeight * 1.01),
        );
      }
    });

    it('stays size-following for landscape and portrait boxes alike', () => {
      for (const [width, height] of [
        [3440, 1440],
        [1920, 1200],
        [600, 1000],
        [510, 540],
      ] as const) {
        expect(
          sizeFollowingViolations(getCaptureSizeBounds(width, height)),
        ).toEqual([]);
      }
    });
  });

  describe('getCaptureFrameRate', () => {
    it.each([
      // Half, so every other frame gets through, evenly.
      [24000 / 1001, 12],
      [24, 12],
      [30000 / 1001, 15],
      [30, 15],
      [50, 25],
      // Rounded up: a cap a hair under half would skip an extra frame.
      [25, 13],
      // Measured a hair over a whole number: not rounded up to the next one.
      [30.0001, 15],
      // At most 30.
      [60000 / 1001, 30],
      [120, 30],
      // Under 16 fps, every frame: half would look like a slideshow.
      [16, 8],
      [15, 15],
      [10, 10],
      [0.5, 1],
    ])('caps a %f fps video at %i', (videoFrameRate, cap) => {
      expect(getCaptureFrameRate(videoFrameRate)).toBe(cap);
    });

    it.each([undefined, 0, Number.NaN, Number.POSITIVE_INFINITY])(
      'uses 12 when the frame rate is %s',
      (videoFrameRate) => {
        expect(getCaptureFrameRate(videoFrameRate)).toBe(12);
      },
    );

    // The full-size preview's "High quality".
    it.each([
      [24000 / 1001, 24],
      [30000 / 1001, 30],
      [25, 25],
      [60000 / 1001, 30],
      [10, 10],
      [undefined, 30],
    ])(
      'keeps every frame of a %s fps video in high quality (%i)',
      (videoFrameRate, cap) => {
        expect(getCaptureFrameRate(videoFrameRate, true)).toBe(cap);
      },
    );

    // Under a lower ceiling (all software): every nth frame, evenly.
    it.each([
      [24000 / 1001, 12],
      [30000 / 1001, 15],
      [30, 15],
      [60000 / 1001, 15],
      [60, 15],
      [120, 15],
      [25, 13],
      [10, 10],
      [undefined, 12],
    ])('caps a %s fps video at %i under a ceiling of 15', (rate, cap) => {
      expect(getCaptureFrameRate(rate, false, 15)).toBe(cap);
    });

    it('keeps every nth frame in high quality too, under the ceiling', () => {
      expect(getCaptureFrameRate(60, true, 15)).toBe(15);
      expect(getCaptureFrameRate(50, true)).toBe(25);
      expect(getCaptureFrameRate(undefined, true, 15)).toBe(15);
    });
  });

  describe('getMediaPreviewPlan', () => {
    const status = (
      applied: 'all-software' | 'full' | 'software-ui',
      featureStatus: Record<string, string> | { error: string } = {},
    ) => ({ applied, featureStatus });

    it('mirrors, then falls back to the canvas, with full acceleration or no status', () => {
      const plan = {
        capture: true,
        fallback: 'canvas',
        softwareCompositing: false,
      };
      expect(getMediaPreviewPlan()).toEqual(plan);
      expect(getMediaPreviewPlan(status('full'))).toEqual(plan);
    });

    it('decodes a second time on the GPU in software UI when the GPU decodes video', () => {
      expect(
        getMediaPreviewPlan(
          status('software-ui', { video_decode: 'enabled_on' }),
        ),
      ).toEqual({
        capture: false,
        fallback: 'video',
        softwareCompositing: false,
      });
    });

    it.each<Record<string, string>>([
      { video_decode: 'disabled_software' },
      { video_decode: 'unavailable_software' },
      {},
      { error: 'GPU process not ready' },
    ])(
      'mirrors in software UI when video decoding is not on the GPU (%o)',
      (featureStatus) => {
        expect(
          getMediaPreviewPlan(status('software-ui', featureStatus)),
        ).toEqual({
          capture: true,
          fallback: 'video',
          softwareCompositing: false,
        });
      },
    );

    it('mirrors within the CPU limits in all software, falling back to the video element', () => {
      expect(
        getMediaPreviewPlan(
          status('all-software', { video_decode: 'enabled_on' }),
        ),
      ).toEqual({
        capture: true,
        fallback: 'video',
        softwareCompositing: true,
      });
    });
  });

  describe('readPositionReport', () => {
    it('keeps when the media window read the position', () => {
      expect(readPositionReport({ at: 1000, time: 12.5 }, 1040)).toEqual({
        at: 1000,
        time: 12.5,
      });
    });

    it('never dates a position later than now', () => {
      expect(readPositionReport({ at: 2000, time: 3 }, 1500)).toEqual({
        at: 1500,
        time: 3,
      });
    });

    it('takes now when the report has no usable time of reading', () => {
      expect(readPositionReport({ time: 3 }, 1500)).toEqual({
        at: 1500,
        time: 3,
      });
      expect(readPositionReport({ at: Number.NaN, time: 3 }, 1500)).toEqual({
        at: 1500,
        time: 3,
      });
    });

    it.each([undefined, null, 4, 'x', {}, { at: 1, time: Number.NaN }])(
      'ignores anything that is not a position report (%s)',
      (report) => {
        expect(readPositionReport(report, 1500)).toBeNull();
      },
    );
  });

  describe('getFrameRateFromFrameSteps', () => {
    it('is one over the median step, so a seek or a stray long step does not skew it', () => {
      const frame = 1001 / 30000;
      expect(
        getFrameRateFromFrameSteps([frame, frame, 3 * frame, frame, 12, -40]),
      ).toBeCloseTo(30000 / 1001, 6);
    });

    it('is 0 without a usable step', () => {
      expect(getFrameRateFromFrameSteps([])).toBe(0);
      expect(getFrameRateFromFrameSteps([0, -1, 5])).toBe(0);
    });
  });

  describe('snapToStandardFrameRate', () => {
    it.each([
      // One over a median step in whole microseconds
      [1 / 0.041708, 24000 / 1001],
      [1 / 0.041709, 24000 / 1001],
      [1 / 0.033367, 30000 / 1001],
      [24.001, 24],
      [25, 25],
      [59.94, 60000 / 1001],
    ])('takes %f fps for the standard %f', (measured, standard) => {
      expect(snapToStandardFrameRate(measured)).toBe(standard);
    });

    it('keeps a rate that is no standard one as measured', () => {
      expect(snapToStandardFrameRate(23.9)).toBe(23.9);
      expect(snapToStandardFrameRate(15)).toBe(15);
    });
  });

  describe('watchVideoFrameRate', () => {
    // A video whose requestVideoFrameCallback presents the frames it's given.
    const fakeVideo = () => {
      let pending: undefined | VideoFrameRequestCallback;
      const video = {
        cancelVideoFrameCallback: vi.fn(() => {
          pending = undefined;
        }),
        paused: false,
        requestVideoFrameCallback: vi.fn((callback) => {
          pending = callback;
          return 1;
        }),
      };
      const present = (mediaTime: number, presentedFrames: number) => {
        const callback = pending;
        pending = undefined;
        callback?.(0, {
          mediaTime,
          presentedFrames,
        } as VideoFrameCallbackMetadata);
      };
      const setPaused = (paused: boolean) => {
        video.paused = paused;
      };
      return {
        present,
        setPaused,
        video: video as unknown as HTMLVideoElement,
      };
    };

    it('reports the frame rate once, from consecutive frames only', () => {
      const { present, video } = fakeVideo();
      const onFrameRate = vi.fn();
      watchVideoFrameRate(video, onFrameRate);

      const frame = 1001 / 24000;
      let presented = 0;
      for (let n = 0; n < 40; n++) {
        // A dropped frame in between: its double step doesn't count.
        if (n === 5) presented++;
        present(n * frame, ++presented);
      }

      expect(onFrameRate).toHaveBeenCalledTimes(1);
      expect(onFrameRate.mock.calls[0]?.[0]).toBeCloseTo(24000 / 1001, 6);
    });

    // "Begin playback paused": the time bar dragged before the video plays.
    it('leaves out the frames seeks show while paused, however many', () => {
      const { present, setPaused, video } = fakeVideo();
      const onFrameRate = vi.fn();
      watchVideoFrameRate(video, onFrameRate);

      setPaused(true);
      let presented = 0;
      // Each seek shows one new frame, half a second further on.
      for (let n = 0; n < 300; n++) present(n * 0.5, ++presented);
      expect(onFrameRate).not.toHaveBeenCalled();

      setPaused(false);
      const frame = 1001 / 24000;
      for (let n = 0; n < 30; n++) present(150 + n * frame, ++presented);

      expect(onFrameRate).toHaveBeenCalledTimes(1);
      expect(onFrameRate.mock.calls[0]?.[0]).toBeCloseTo(24000 / 1001, 6);
    });

    it('stops when asked, and reports nothing for a video that never plays', () => {
      const { present, video } = fakeVideo();
      const onFrameRate = vi.fn();
      const stop = watchVideoFrameRate(video, onFrameRate);

      present(0, 1);
      stop();
      present(1 / 30, 2);

      expect(video.cancelVideoFrameCallback).toHaveBeenCalledTimes(1);
      expect(onFrameRate).not.toHaveBeenCalled();
    });

    it('does nothing where requestVideoFrameCallback is missing', () => {
      const onFrameRate = vi.fn();
      const stop = watchVideoFrameRate({} as HTMLVideoElement, onFrameRate);
      expect(() => stop()).not.toThrow();
      expect(onFrameRate).not.toHaveBeenCalled();
    });
  });

  // MMM-V2-3MH: the media window tells the main window about these so it
  // can recommend disabling hardware acceleration.
  describe('isGpuDecodeError', () => {
    it.each([
      ['a bare decode error code', { code: 3, message: '' }],
      [
        'PIPELINE_ERROR_DISCONNECTED: video decode error!',
        {
          code: 3,
          message: 'PIPELINE_ERROR_DISCONNECTED: video decode error!',
        },
      ],
      [
        'PIPELINE_ERROR_DECODE: format error',
        { code: 3, message: 'PIPELINE_ERROR_DECODE: format error' },
      ],
    ])('treats %s as a decoder failure', (_name, error) => {
      expect(isGpuDecodeError(error)).toBe(true);
    });

    it.each([
      ['no error', null],
      ['missing error', undefined],
      [
        'an unsupported source',
        { code: 4, message: 'MEDIA_ELEMENT_SRC_NOT_SUPPORTED' },
      ],
      [
        'a network failure',
        { code: 2, message: 'PIPELINE_ERROR_NETWORK: net error' },
      ],
      [
        'a sound output that fails',
        {
          code: 3,
          message: 'PipelineStatus::AUDIO_RENDERER_ERROR: audio render error',
        },
      ],
      [
        'a file whose sound is damaged',
        {
          code: 3,
          message:
            'PipelineStatus::PIPELINE_ERROR_DECODE: Failed to send audio packet for decoding: {timestamp=99989333 duration=21333 size=347 is_key_frame=1 encrypted=0}',
        },
      ],
      // MMM-V2-3NV: no decoder for the format on this machine (HEVC).
      [
        'a format this machine has no decoder for',
        {
          code: 4,
          message:
            'PipelineStatus::DECODER_ERROR_NOT_SUPPORTED: GetVideoDecoderConfigCount failed: The operation completed successfully. (0x0)',
        },
      ],
    ])('does not treat %s as a decoder failure', (_name, error) => {
      expect(isGpuDecodeError(error)).toBe(false);
    });
  });
});
