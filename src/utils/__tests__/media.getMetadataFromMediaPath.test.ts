import type { ElectronApi } from 'src/types';

import { electronApi } from 'app/test/vitest/mocks/electronApi';
import { parseBuffer } from 'music-metadata';
import { errorCatcher } from 'src/helpers/error-catcher';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: vi.fn(),
}));

const noticeUnopenableMedia = vi.fn();
vi.mock('src/helpers/unopenable-media', () => ({
  noticeUnopenableMedia: (...args: unknown[]) =>
    noticeUnopenableMedia(...(args as [])),
}));

const ascii = (text: string) => new TextEncoder().encode(text);

const concatBytes = (...parts: Uint8Array[]) => {
  const bytes = new Uint8Array(parts.reduce((sum, p) => sum + p.length, 0));
  let offset = 0;
  for (const part of parts) {
    bytes.set(part, offset);
    offset += part.length;
  }
  return bytes;
};

const uint32 = (value: number) => {
  const bytes = new Uint8Array(4);
  new DataView(bytes.buffer).setUint32(0, value);
  return bytes;
};

const mp4Atom = (type: string, payload: Uint8Array, declaredSize?: number) =>
  concatBytes(uint32(declaredSize ?? 8 + payload.length), ascii(type), payload);

// ID3v2 tag sizes are 28-bit "synchsafe" integers (7 bits per byte).
const synchsafe = (value: number) =>
  new Uint8Array([
    (value >> 21) & 0x7f,
    (value >> 14) & 0x7f,
    (value >> 7) & 0x7f,
    value & 0x7f,
  ]);

// Files cut off partway through, as when one is read before it has finished
// downloading or copying: the MP4's mdat atom and the MP3's ID3v2 tag (large
// when it holds cover art) both declare more bytes than the file holds.
const truncatedMp4 = concatBytes(
  mp4Atom('ftyp', concatBytes(ascii('isom'), uint32(512), ascii('isomiso2'))),
  mp4Atom('mdat', new Uint8Array(16), 100_000),
);
const truncatedMp3 = concatBytes(
  ascii('ID3'),
  new Uint8Array([3, 0, 0]),
  synchsafe(5000),
  new Uint8Array(100),
);

const makeParseErrorMock = (parseError: Error | { message: string }) => {
  const overrides = {
    fileUrlToPath: (fileurl: string) => fileurl,
    fs: { ...electronApi.fs, pathExists: vi.fn(async () => true) },
    parseMediaFile: vi.fn(async () => {
      throw parseError;
    }),
    pathToFileURL: (path: string) => path,
  };
  vi.stubGlobal('electronApi', {
    ...electronApi,
    ...overrides,
  } as unknown as ElectronApi);
};

describe('getMetadataFromMediaPath', () => {
  beforeEach(() => {
    vi.mocked(errorCatcher).mockClear();
    vi.mocked(noticeUnopenableMedia).mockClear();
  });

  it('silently returns default metadata on a partial-file End-Of-Stream parse failure', async () => {
    makeParseErrorMock({ message: 'End-Of-Stream' });
    vi.resetModules();
    const { getMetadataFromMediaPath } = await import('../media');

    const metadata = await getMetadataFromMediaPath(
      'C:/Users/test/Additional Media/sjjm_S_140_r720P.mp4',
    );

    expect(metadata.format.duration).toBe(0);
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it.each([
    ['MP4', 'video.mp4', truncatedMp4],
    ['MP3', 'song.mp3', truncatedMp3],
  ])(
    'silently returns default metadata when a cut-short %s fails to parse',
    async (_format, fileName, bytes) => {
      // Parse with the real music-metadata, so a future version that words
      // its truncation errors differently fails this test.
      const parseError = await parseBuffer(bytes).then(
        () => undefined,
        (error: unknown) => error,
      );
      expect(parseError).toBeInstanceOf(Error);
      // Only the message survives the contextBridge crossing, not the class.
      makeParseErrorMock({ message: (parseError as Error).message });
      vi.resetModules();
      const { getMetadataFromMediaPath } = await import('../media');

      const metadata = await getMetadataFromMediaPath(
        `C:/Users/test/Additional Media/${fileName}`,
      );

      expect(metadata.format.duration).toBe(0);
      expect(errorCatcher).not.toHaveBeenCalled();
    },
  );

  // MMM-V2-3PB: every imported AVI sent the parser's "Guessed MIME-type not
  // supported" error, although the import already offers to convert it.
  it.each(['clip.avi', 'CLIP.AVI'])(
    'leaves %s to the conversion, without parsing or reporting it',
    async (fileName) => {
      makeParseErrorMock(
        new Error('Guessed MIME-type not supported: video/vnd.avi'),
      );
      vi.resetModules();
      const { getMetadataFromMediaPath } = await import('../media');

      const metadata = await getMetadataFromMediaPath(
        `C:/Users/test/Additional Media/${fileName}`,
      );

      expect(metadata.format.duration).toBe(0);
      expect(globalThis.electronApi.parseMediaFile).not.toHaveBeenCalled();
      expect(errorCatcher).not.toHaveBeenCalled();
      expect(noticeUnopenableMedia).not.toHaveBeenCalled();
    },
  );

  // MMM-V2-3PP: Windows gave the read an error it couldn't name (a OneDrive
  // file that wouldn't come down), so the user is told the file can't be
  // opened, rather than M³ reporting an error of its own.
  it('tells the user, not Sentry, about a media file the OS cannot read', async () => {
    makeParseErrorMock(new Error('UNKNOWN: unknown error, read'));
    vi.resetModules();
    const { getMetadataFromMediaPath } = await import('../media');

    const mediaPath =
      'C:/Users/test/OneDrive/Meeting Media Manager/1 - Intro.mp4';
    const metadata = await getMetadataFromMediaPath(mediaPath);

    expect(metadata.format.duration).toBe(0);
    expect(errorCatcher).not.toHaveBeenCalled();
    expect(noticeUnopenableMedia).toHaveBeenCalledWith(
      mediaPath,
      'UNKNOWN: unknown error, read',
    );
  });

  // MMM-V2-3PP: a OneDrive file that hasn't come down yet fails its first
  // read and is there a moment later, so a cloud file is read once more
  // before the user is told it can't be opened.
  it('reads a cloud file again when the OS gave up the first time', async () => {
    const parseMediaFile = vi
      .fn()
      .mockRejectedValueOnce(new Error('UNKNOWN: unknown error, read'))
      .mockResolvedValueOnce({ format: { duration: 12.5 } });
    vi.stubGlobal('electronApi', {
      ...electronApi,
      fileUrlToPath: (fileurl: string) => fileurl,
      fs: { ...electronApi.fs, pathExists: vi.fn(async () => true) },
      parseMediaFile,
      pathToFileURL: (path: string) => path,
    } as unknown as ElectronApi);
    vi.resetModules();
    const { getMetadataFromMediaPath } = await import('../media');

    const metadata = await getMetadataFromMediaPath(
      'C:/Users/test/OneDrive/Meeting Media Manager/1 - Intro.mp4',
    );

    expect(parseMediaFile).toHaveBeenCalledTimes(2);
    expect(metadata.format.duration).toBe(12.5);
    expect(noticeUnopenableMedia).not.toHaveBeenCalled();
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it('still reports genuine metadata-parse failures', async () => {
    makeParseErrorMock(new Error('boom'));
    vi.resetModules();
    const { getMetadataFromMediaPath } = await import('../media');

    const metadata = await getMetadataFromMediaPath(
      'C:/Users/test/Additional Media/sjjm_S_140_r720P.mp4',
    );

    expect(metadata.format.duration).toBe(0);
    expect(errorCatcher).toHaveBeenCalledTimes(1);
  });
});

describe('getMetadataFromMediaPath for a file without a duration in its metadata', () => {
  // The file's metadata has no duration, so a hidden <video> is asked
  // instead - and happy-dom's never loads anything, like a cloud placeholder
  // that never finishes downloading.
  const stubFileWithoutDuration = () => {
    vi.stubGlobal('electronApi', {
      ...electronApi,
      fileUrlToPath: (fileurl: string) => fileurl,
      fs: { ...electronApi.fs, pathExists: vi.fn(async () => true) },
      parseMediaFile: vi.fn(async () => ({
        common: {},
        format: { duration: 0 },
        native: {},
        quality: { warnings: [] },
      })),
      pathToFileURL: (path: string) => path,
    } as unknown as ElectronApi);
  };

  const captureCreatedVideos = () => {
    const videos: HTMLVideoElement[] = [];
    const createElement = document.createElement.bind(document);
    vi.spyOn(document, 'createElement').mockImplementation(((
      tagName: string,
      options?: ElementCreationOptions,
    ) => {
      const element = createElement(tagName, options);
      if (element instanceof HTMLVideoElement) videos.push(element);
      return element;
    }) as typeof document.createElement);
    return videos;
  };

  beforeEach(() => {
    vi.mocked(errorCatcher).mockClear();
    noticeUnopenableMedia.mockClear();
    stubFileWithoutDuration();
    vi.resetModules();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('reads the duration from the video element once it has loaded', async () => {
    const videos = captureCreatedVideos();
    const { getMetadataFromMediaPath } = await import('../media');

    const pending = getMetadataFromMediaPath('C:/media/clip.webm');
    await vi.waitFor(() => expect(videos).toHaveLength(1));
    const [video] = videos;
    Object.defineProperty(video, 'duration', { value: 12.5 });
    video?.onloadedmetadata?.(new Event('loadedmetadata'));

    expect((await pending).format.duration).toBe(12.5);
  });

  it('gives up on a video that never loads, releases it, and reports nothing', async () => {
    vi.useFakeTimers();
    const videos = captureCreatedVideos();
    const { getMetadataFromMediaPath, MEDIA_ELEMENT_TIMEOUT_MS } =
      await import('../media');

    const pending = getMetadataFromMediaPath('C:/media/clip.webm');
    await vi.advanceTimersByTimeAsync(MEDIA_ELEMENT_TIMEOUT_MS);

    expect((await pending).format.duration).toBe(0);
    expect(errorCatcher).not.toHaveBeenCalled();
    expect(videos[0]?.getAttribute('src')).toBeNull();
  });

  // MMM-V2-3N6: the event only ever serialized to {"isTrusted":true}, so the
  // report said nothing about why the file failed.
  it("reports Chromium's reason for a video that fails to load", async () => {
    const videos = captureCreatedVideos();
    const { getMetadataFromMediaPath } = await import('../media');

    const pending = getMetadataFromMediaPath('C:/media/clip.webm');
    await vi.waitFor(() => expect(videos).toHaveLength(1));
    Object.defineProperty(videos[0], 'error', {
      value: { code: 4, message: 'MEDIA_ELEMENT_ERROR: Format error' },
    });
    videos[0]?.onerror?.(new Event('error'));
    await pending;

    expect(errorCatcher).toHaveBeenCalledWith(
      expect.any(Error),
      expect.objectContaining({
        contexts: {
          fn: expect.objectContaining({
            code: 4,
            mediaError: 'MEDIA_ELEMENT_ERROR: Format error',
          }),
        },
      }),
    );
    expect(noticeUnopenableMedia).not.toHaveBeenCalled();
  });

  // MMM-V2-3N6: MP4s with no duration in their metadata that Chromium can't
  // open either, most likely cut short. The file's problem, not M³'s.
  it('tells the user, not Sentry, about a video Chromium cannot open', async () => {
    const videos = captureCreatedVideos();
    const { getMetadataFromMediaPath } = await import('../media');

    const pending = getMetadataFromMediaPath('C:/media/1 - Intro.mp4');
    await vi.waitFor(() => expect(videos).toHaveLength(1));
    const message =
      'PipelineStatus::DEMUXER_ERROR_COULD_NOT_OPEN: FFmpegDemuxer: open context failed';
    Object.defineProperty(videos[0], 'error', { value: { code: 4, message } });
    videos[0]?.onerror?.(new Event('error'));

    expect((await pending).format.duration).toBe(0);
    expect(errorCatcher).not.toHaveBeenCalled();
    expect(noticeUnopenableMedia).toHaveBeenCalledWith(
      'C:/media/1 - Intro.mp4',
      message,
    );
  });

  // MMM-V2-3N6: the element's own error handler already reported the
  // failure with the MediaError attached - the outer catch must not file
  // the same error a second time.
  it('reports a video that fails to load exactly once', async () => {
    const videos = captureCreatedVideos();
    const { getMetadataFromMediaPath } = await import('../media');

    const pending = getMetadataFromMediaPath('C:/media/clip.webm');
    await vi.waitFor(() => expect(videos).toHaveLength(1));
    videos[0]?.onerror?.(new Event('error'));

    expect((await pending).format.duration).toBe(0);
    expect(errorCatcher).toHaveBeenCalledTimes(1);
  });
});
