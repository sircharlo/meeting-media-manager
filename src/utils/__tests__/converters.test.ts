import { errorCatcher } from 'src/helpers/error-catcher';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { convertImageIfNeeded } from '../converters';

vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: vi.fn(),
}));

// converters.ts takes these out of electronApi when it's imported.
const heicApi = vi.hoisted(() => {
  const api = {
    convertHeic: vi.fn<(image: unknown) => Promise<ArrayBuffer>>(),
    readFile: vi.fn(async () => new Uint8Array([1, 2, 3])),
    writeFile: vi.fn<(path: string, data: Uint8Array) => Promise<void>>(
      async () => undefined,
    ),
  };
  const { electronApi } = globalThis;
  const mockedApi = {
    ...electronApi,
    convertHeic: api.convertHeic,
    fs: {
      ...electronApi.fs,
      readFile: api.readFile,
      writeFile: api.writeFile,
    },
  } as unknown as typeof electronApi;
  globalThis.electronApi = mockedApi;
  return { ...api, electronApi: mockedApi };
});

// happy-dom never loads image sources, so stand in an Image that fails to
// load the way Chromium did for MMM-V2-3KY.
class FailingImage {
  onerror: ((event: Event) => unknown) | null = null;
  onload: (() => unknown) | null = null;
  set src(_value: string) {
    setTimeout(() => this.onerror?.(new Event('error')), 0);
  }
}

describe('convertImageIfNeeded with a HEIC', () => {
  const filepath = '/photos/IMG_0001.heic';

  beforeEach(() => {
    heicApi.convertHeic.mockReset();
    heicApi.writeFile.mockClear();
  });

  it('writes the JPEG beside the photo and returns its path', async () => {
    heicApi.convertHeic.mockResolvedValue(
      new Uint8Array([0xff, 0xd8, 0xff]).buffer,
    );

    await expect(convertImageIfNeeded(filepath)).resolves.toBe(
      '/photos/IMG_0001.jpg',
    );
    expect(heicApi.writeFile).toHaveBeenCalledOnce();
  });

  // MMM-V2-3NN, #10340: this used to leave a 0-byte .jpg and return it as if
  // it were the converted image.
  it('keeps the HEIC and writes nothing when it could not be decoded', async () => {
    heicApi.convertHeic.mockResolvedValue(new ArrayBuffer(0));

    await expect(convertImageIfNeeded(filepath)).resolves.toBe(filepath);
    expect(heicApi.writeFile).not.toHaveBeenCalled();
  });
});

describe('convertImageIfNeeded with an SVG that fails to load', () => {
  beforeEach(() => {
    vi.mocked(errorCatcher).mockClear();
    vi.stubGlobal('Image', FailingImage);
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      {} as unknown as CanvasRenderingContext2D,
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  // A rejection here used to escape to dynamicMediaMapper's Promise.all and
  // empty the entire meeting's media list, not just this one image.
  it('resolves with the original path instead of rejecting', async () => {
    const filepath = '/missing/folder/1102025915_T_seg_02.svg';

    await expect(convertImageIfNeeded(filepath)).resolves.toBe(filepath);
  });

  it('reports the failure with the file state for diagnosis', async () => {
    const filepath = '/missing/folder/1102025915_T_seg_02.svg';

    await convertImageIfNeeded(filepath);

    expect(errorCatcher).toHaveBeenCalledWith(
      expect.objectContaining({
        message: `Failed to load SVG: ${filepath}`,
      }),
      {
        contexts: {
          fn: {
            file: { statError: 'ENOENT' },
            filepath,
            name: 'convertSvgToJpg',
          },
        },
      },
    );
  });
});

describe('convertImageIfNeeded writing the picture made from an SVG', () => {
  const filepath = '/publications/pub_T/picture.svg';
  const newPath = '/publications/pub_T/picture.png';
  // Plain bytes, as they cross from the preload script.
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47]);
  const lockedError = () =>
    new Error(`EPERM: operation not permitted, open '${newPath}'`);

  class LoadingImage {
    naturalHeight = 100;
    naturalWidth = 100;
    onerror: (() => unknown) | null = null;
    onload: (() => unknown) | null = null;
    set src(_value: string) {
      setTimeout(() => this.onload?.(), 0);
    }
  }

  const convert = async () => {
    const converted = convertImageIfNeeded(filepath);
    await vi.runAllTimersAsync();
    return converted;
  };

  beforeEach(() => {
    vi.useFakeTimers();
    vi.mocked(errorCatcher).mockClear();
    heicApi.writeFile.mockReset().mockResolvedValue(undefined);
    heicApi.readFile.mockReset().mockRejectedValue(new Error('ENOENT'));
    // unstubAllGlobals() takes it away too, and the retry reads it.
    vi.stubGlobal('electronApi', heicApi.electronApi);
    vi.stubGlobal('Image', LoadingImage);
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
      drawImage: vi.fn(),
      fillRect: vi.fn(),
    } as unknown as CanvasRenderingContext2D);
    vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue(
      `data:image/png;base64,${btoa(String.fromCodePoint(...png))}`,
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  // MMM-V2-3QN
  it('tries again when the picture is locked for a moment', async () => {
    heicApi.writeFile.mockRejectedValueOnce(lockedError());

    await expect(convert()).resolves.toBe(newPath);
    expect(heicApi.writeFile).toHaveBeenCalledTimes(2);
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it('uses the same picture already there, even one that cannot be written', async () => {
    heicApi.readFile.mockResolvedValue(png);
    heicApi.writeFile.mockRejectedValue(lockedError());

    await expect(convert()).resolves.toBe(newPath);
    expect(heicApi.writeFile).not.toHaveBeenCalled();
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it('replaces a different or incomplete picture', async () => {
    heicApi.readFile.mockResolvedValue(png.subarray(0, 2));

    await expect(convert()).resolves.toBe(newPath);
    expect(heicApi.writeFile).toHaveBeenCalledOnce();
    const [path, data] = heicApi.writeFile.mock.calls[0] ?? [];
    expect(path).toBe(newPath);
    expect([...(data ?? [])]).toEqual([...png]);
  });

  it('keeps the SVG and reports it once when the picture stays locked', async () => {
    const error = lockedError();
    heicApi.writeFile.mockRejectedValue(error);

    await expect(convert()).resolves.toBe(filepath);
    expect(errorCatcher).toHaveBeenCalledExactlyOnceWith(error, {
      contexts: {
        fn: { filepath, name: 'convertSvgToJpg write', newPath },
      },
    });
  });
});
