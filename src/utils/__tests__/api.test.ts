import {
  announcements,
  releases,
  validAnnouncements,
} from 'app/test/vitest/mocks/github';
import {
  brokenJwLanguages,
  jwLangs,
  jwYeartext,
} from 'app/test/vitest/mocks/jw';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { useDemoModeStore } from 'stores/demo-mode';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

installPinia();

vi.mock('src/helpers/error-catcher', () => ({
  errorCatcher: vi.fn(),
}));

import { errorCatcher } from 'src/helpers/error-catcher';

import {
  clearFetchCache,
  fetchAnnouncements,
  fetchJson,
  fetchJwLanguages,
  fetchLatestVersion,
  fetchMemorials,
  fetchPubMediaLinks,
  fetchRaw,
  fetchReleaseNotes,
  fetchYeartext,
  getLibraryFilterUrl,
} from '../api';
import * as dateUtils from '../date';

describe('fetchJwLanguages', () => {
  beforeEach(() => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(jwLangs), { status: 200 }),
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });
  it('should fetch the jw languages', async () => {
    const languages = await fetchJwLanguages('jw.org');
    expect(languages?.length).toBe(jwLangs.languages.length);
  });

  it('drops the broken entries without reporting them', async () => {
    clearFetchCache();
    vi.mocked(errorCatcher).mockClear();
    vi.mocked(globalThis.fetch).mockResolvedValue(
      new Response(
        JSON.stringify({
          ...jwLangs,
          languages: [...brokenJwLanguages, ...jwLangs.languages],
        }),
        { status: 200 },
      ),
    );

    expect(await fetchJwLanguages('jw.org')).toEqual(jwLangs.languages);
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it('returns no languages when the answer has no list', async () => {
    clearFetchCache();
    vi.mocked(globalThis.fetch).mockResolvedValue(
      new Response(JSON.stringify({ status: 200 }), { status: 200 }),
    );

    expect(await fetchJwLanguages('jw.org')).toEqual([]);
  });
});

describe('fetchYeartext', () => {
  beforeEach(() => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(jwYeartext), { status: 200 }),
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should fetch the yeartext', async () => {
    const yeartext = await fetchYeartext('E', 'jw.org');
    expect(yeartext.wtlocale).toBe('E');
    expect(yeartext.yeartext).toBe(jwYeartext.content);
  });

  it.each([
    ['says the page does not exist', { ...jwYeartext, exists: false }],
    ['has no text in it', { ...jwYeartext, content: null }],
    ['is empty', null],
  ])('has no yeartext when the answer %s', async (_name, answer) => {
    clearFetchCache();
    vi.mocked(globalThis.fetch).mockResolvedValue(
      new Response(JSON.stringify(answer), { status: 200 }),
    );

    expect(await fetchYeartext('E', 'jw.org')).toEqual({ wtlocale: 'E' });
  });
});

describe('fetchAnnouncements', () => {
  beforeEach(() => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(announcements), { status: 200 }),
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should fetch the announcements', async () => {
    const result = await fetchAnnouncements();
    expect(result).toHaveLength(validAnnouncements.length);
    expect(result).toEqual(expect.arrayContaining(validAnnouncements));
  });
});

describe('fetchLatestVersion', () => {
  beforeEach(() => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(releases), { status: 200 }),
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should fetch the latest version', async () => {
    const version = await fetchLatestVersion();
    expect(version).toBe('1.2.3');
  });
});

describe('fetchRaw caching', () => {
  const handledUrl = 'https://www.jw.org/en/languages/';

  beforeEach(() => {
    vi.clearAllMocks();
    clearFetchCache();
  });

  it('should fetch from network when cache is false', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(() =>
      Promise.resolve(new Response(JSON.stringify(jwLangs), { status: 200 })),
    );

    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    const res1 = await fetchRaw(handledUrl, undefined, false);
    const res2 = await fetchRaw(handledUrl, undefined, false);

    expect(fetchSpy).toHaveBeenCalledTimes(2);
    expect(res1.status).toBe(200);
    expect(res2.status).toBe(200);
  });

  it('should cache GET requests when cache is true', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockImplementation(() =>
        Promise.resolve(new Response(JSON.stringify(jwLangs), { status: 200 })),
      );

    const res1 = await fetchRaw(handledUrl, { method: 'GET' }, true);
    const res2 = await fetchRaw(handledUrl, { method: 'GET' }, true);

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(res1.status).toBe(200);
    expect(res2.status).toBe(200);

    const data1 = await res1.json();
    const data2 = await res2.json();
    expect(data1).toEqual(data2);
    expect(data1.languages).toBeDefined();
  });

  it('should cache HEAD requests when cache is true', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(null, { status: 200 }));

    await fetchRaw(handledUrl, { method: 'HEAD' }, true);
    await fetchRaw(handledUrl, { method: 'HEAD' }, true);

    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('should cache HEAD requests with large content lengths', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, {
        headers: { 'content-length': `${100 * 1024 * 1024}` },
        status: 200,
      }),
    );

    await fetchRaw(handledUrl, { method: 'HEAD' }, true);
    await fetchRaw(handledUrl, { method: 'HEAD' }, true);

    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('should not cache POST requests even if cache is true', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('{}', { status: 200 }));

    await fetchRaw(handledUrl, { method: 'POST' }, true);
    await fetchRaw(handledUrl, { method: 'POST' }, true);

    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('should not cache failed requests (non-2xx)', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(null, { status: 500 }));

    await fetchRaw('https://example.com/fail', undefined, true);
    await fetchRaw('https://example.com/fail', undefined, true);

    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('should not cache responses that are too large', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(() =>
      Promise.resolve(
        new Response('large response', {
          headers: { 'content-length': `${1024 * 1024 + 1}` },
          status: 200,
        }),
      ),
    );

    await fetchRaw(handledUrl, undefined, true);
    await fetchRaw(handledUrl, undefined, true);

    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('should use headers in cache key', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(() =>
      Promise.resolve(new Response(JSON.stringify(jwLangs), { status: 200 })),
    );

    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    await fetchRaw(handledUrl, { headers: { 'X-Test': '1' } }, true);
    await fetchRaw(handledUrl, { headers: { 'X-Test': '2' } }, true);

    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  // FE-1 (full-audit-2026-09-04.md): a JW.org response cached with no TTL
  // could never be re-fetched for the rest of a long-running session, even
  // after a genuine mid-week content correction upstream.
  it('should re-fetch once a cached entry is older than the cache TTL', async () => {
    vi.useFakeTimers();
    try {
      const fetchSpy = vi
        .spyOn(globalThis, 'fetch')
        .mockImplementation(() =>
          Promise.resolve(
            new Response(JSON.stringify(jwLangs), { status: 200 }),
          ),
        );

      await fetchRaw(handledUrl, { method: 'GET' }, true);
      await vi.advanceTimersByTimeAsync(15 * 60 * 1000 + 1);
      await fetchRaw(handledUrl, { method: 'GET' }, true);

      expect(fetchSpy).toHaveBeenCalledTimes(2);
    } finally {
      vi.useRealTimers();
    }
  });

  it('should keep serving a cached entry that has not exceeded the cache TTL', async () => {
    vi.useFakeTimers();
    try {
      const fetchSpy = vi
        .spyOn(globalThis, 'fetch')
        .mockImplementation(() =>
          Promise.resolve(
            new Response(JSON.stringify(jwLangs), { status: 200 }),
          ),
        );

      await fetchRaw(handledUrl, { method: 'GET' }, true);
      await vi.advanceTimersByTimeAsync(60 * 1000);
      await fetchRaw(handledUrl, { method: 'GET' }, true);

      expect(fetchSpy).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it('caches the refetched response in place of an expired entry', async () => {
    vi.useFakeTimers();
    try {
      const fetchSpy = vi
        .spyOn(globalThis, 'fetch')
        .mockImplementation(() =>
          Promise.resolve(
            new Response(JSON.stringify(jwLangs), { status: 200 }),
          ),
        );

      await fetchRaw(handledUrl, { method: 'GET' }, true);
      await vi.advanceTimersByTimeAsync(15 * 60 * 1000 + 1);
      await fetchRaw(handledUrl, { method: 'GET' }, true);
      const cached = await fetchRaw(handledUrl, { method: 'GET' }, true);

      expect(fetchSpy).toHaveBeenCalledTimes(2);
      await expect(cached.json()).resolves.toEqual(jwLangs);
    } finally {
      vi.useRealTimers();
    }
  });
});

// MMM-V2-3NR: two callers asking for the same URL at the same moment both
// missed the cache and both went to the network.
describe('fetchRaw requests in flight', () => {
  const handledUrl = 'https://www.jw.org/en/languages/';

  // A fetch that stays pending until the test settles it.
  const deferFetch = () => {
    const pending: PromiseWithResolvers<Response>[] = [];
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(() => {
      const request = Promise.withResolvers<Response>();
      pending.push(request);
      return request.promise;
    });
    return { fetchSpy, pending };
  };

  beforeEach(() => {
    vi.restoreAllMocks();
    clearFetchCache();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    clearFetchCache();
  });

  it('shares one GET between callers asking at the same time', async () => {
    const { fetchSpy, pending } = deferFetch();

    const first = fetchRaw(handledUrl, { method: 'GET' }, true);
    const second = fetchRaw(handledUrl, { method: 'GET' }, true);
    await vi.waitFor(() => expect(pending).toHaveLength(1));
    pending[0]?.resolve(new Response(JSON.stringify(jwLangs), { status: 200 }));

    const [res1, res2] = await Promise.all([first, second]);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    await expect(res1.json()).resolves.toEqual(jwLangs);
    await expect(res2.json()).resolves.toEqual(jwLangs);
  });

  it('shares one HEAD between callers asking at the same time', async () => {
    const { fetchSpy, pending } = deferFetch();

    const first = fetchRaw(handledUrl, { method: 'HEAD' }, true);
    const second = fetchRaw(handledUrl, { method: 'HEAD' }, true);
    await vi.waitFor(() => expect(pending).toHaveLength(1));
    pending[0]?.resolve(
      new Response(null, { headers: { 'content-length': '42' }, status: 200 }),
    );

    const [res1, res2] = await Promise.all([first, second]);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(res1.headers.get('content-length')).toBe('42');
    expect(res2.headers.get('content-length')).toBe('42');
  });

  it('sends its own request when the one it joined fails', async () => {
    const { fetchSpy, pending } = deferFetch();

    const first = fetchRaw(handledUrl, { method: 'GET' }, true);
    const second = fetchRaw(handledUrl, { method: 'GET' }, true);
    await vi.waitFor(() => expect(pending).toHaveLength(1));
    pending[0]?.reject(new TypeError('fetch failed'));

    await expect(first).rejects.toThrow('fetch failed');
    await vi.waitFor(() => expect(pending).toHaveLength(2));
    pending[1]?.resolve(new Response(JSON.stringify(jwLangs), { status: 200 }));

    await expect((await second).json()).resolves.toEqual(jwLangs);
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('sends its own request when the response is too large to share', async () => {
    const { fetchSpy, pending } = deferFetch();
    const large = () =>
      new Response('large response', {
        headers: { 'content-length': `${1024 * 1024 + 1}` },
        status: 200,
      });

    const first = fetchRaw(handledUrl, undefined, true);
    const second = fetchRaw(handledUrl, undefined, true);
    await vi.waitFor(() => expect(pending).toHaveLength(1));
    pending[0]?.resolve(large());
    await vi.waitFor(() => expect(pending).toHaveLength(2));
    pending[1]?.resolve(large());

    const [res1, res2] = await Promise.all([first, second]);
    expect(fetchSpy).toHaveBeenCalledTimes(2);
    await expect(res1.text()).resolves.toBe('large response');
    await expect(res2.text()).resolves.toBe('large response');
  });

  it('stops waiting once its own signal aborts', async () => {
    const { fetchSpy, pending } = deferFetch();
    const controller = new AbortController();

    const first = fetchRaw(handledUrl, { method: 'GET' }, true);
    const second = fetchRaw(
      handledUrl,
      { method: 'GET', signal: controller.signal },
      true,
    );
    await vi.waitFor(() => expect(pending).toHaveLength(1));
    controller.abort(new DOMException('Timed out', 'TimeoutError'));

    await expect(second).rejects.toThrow('Timed out');
    pending[0]?.resolve(new Response(JSON.stringify(jwLangs), { status: 200 }));
    await expect((await first).json()).resolves.toEqual(jwLangs);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('does not join a request on its way for a reload', async () => {
    const { fetchSpy, pending } = deferFetch();

    const first = fetchRaw(handledUrl, undefined, true);
    const reload = fetchRaw(handledUrl, { cache: 'reload' }, true);
    await vi.waitFor(() => expect(pending).toHaveLength(2));
    pending[0]?.resolve(new Response('damaged', { status: 200 }));
    pending[1]?.resolve(new Response(JSON.stringify(jwLangs), { status: 200 }));

    await expect((await first).text()).resolves.toBe('damaged');
    await expect((await reload).json()).resolves.toEqual(jwLangs);
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('does not share requests made without the cache', async () => {
    const { fetchSpy, pending } = deferFetch();

    const first = fetchRaw(handledUrl, undefined, false);
    const second = fetchRaw(handledUrl, undefined, false);
    await vi.waitFor(() => expect(pending).toHaveLength(2));
    for (const request of pending) {
      request.resolve(new Response('{}', { status: 200 }));
    }

    await Promise.all([first, second]);
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });
});

describe('fetchRaw demo mode', () => {
  beforeEach(() => {
    // The fetchRaw caching describe above leaves a fetch spy installed.
    vi.restoreAllMocks();
    clearFetchCache();
  });

  afterEach(() => {
    // The demo store is shared across the whole test file via installPinia.
    useDemoModeStore().enabled = false;
    vi.restoreAllMocks();
    clearFetchCache();
  });

  it('blocks the network while demo mode is enabled at runtime, and unblocks when disabled', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const demoMode = useDemoModeStore();
    expect(demoMode.enabled).toBe(false);

    demoMode.enabled = true;
    await expect(
      fetchRaw('https://example.com/', undefined, false),
    ).rejects.toThrow();
    expect(fetchSpy).not.toHaveBeenCalled();

    demoMode.enabled = false;
    fetchSpy.mockResolvedValue(new Response('{}', { status: 200 }));
    await expect(
      fetchRaw('https://example.com/', undefined, false),
    ).resolves.toBeDefined();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});

describe('fetchJson network errors', () => {
  const handledUrl = 'https://ipinfo.io/';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    clearFetchCache();
  });

  it('should not report wrapped DNS fetch failures', async () => {
    const cause = Object.assign(new Error('getaddrinfo ENOTFOUND ipinfo.io'), {
      code: 'ENOTFOUND',
    });
    const error = new TypeError('fetch failed', { cause });
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(error);

    const result = await fetchJson(handledUrl);

    expect(result).toBeNull();
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it('should not report direct DNS errors', async () => {
    const error = Object.assign(new Error('getaddrinfo ENOTFOUND ipinfo.io'), {
      code: 'ENOTFOUND',
    });
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(error);

    const result = await fetchJson(handledUrl);

    expect(result).toBeNull();
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it('should not report a 503 Service Unavailable status', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, { status: 503 }),
    );

    const result = await fetchJson(handledUrl);

    expect(result).toBeNull();
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  // MMM-V2-3D2: GitHub's API briefly served 500s during its own outage.
  it('should not report a 500 from the GitHub API', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, { status: 500 }),
    );

    const result = await fetchJson(
      'https://api.github.com/repos/sircharlo/meeting-media-manager/releases',
    );

    expect(result).toBeNull();
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it('should still report a 500 from other hosts', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, { status: 500 }),
    );

    await fetchJson(handledUrl);

    expect(errorCatcher).toHaveBeenCalled();
  });

  it('should not report a 504 Gateway Timeout status', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, { status: 504 }),
    );

    const result = await fetchJson(handledUrl);

    expect(result).toBeNull();
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it('should not report an empty/truncated JSON response body', async () => {
    // A 200 OK with an empty body throws a SyntaxError out of the JSON parse,
    // and is still empty when read again from the network.
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockImplementation(() =>
        Promise.resolve(new Response('', { status: 200 })),
      );

    const result = await fetchJson(handledUrl);

    expect(result).toBeNull();
    expect(fetchSpy.mock.calls[1]?.[1]).toMatchObject({ cache: 'reload' });
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it('retries a transient network error and returns the eventual result', async () => {
    const error = Object.assign(new Error('connect ECONNRESET'), {
      code: 'ECONNRESET',
    });
    vi.spyOn(globalThis, 'fetch')
      .mockRejectedValueOnce(error)
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: true }), { status: 200 }),
      );

    const result = await fetchJson(handledUrl);

    expect(result).toEqual({ ok: true });
    expect(globalThis.fetch).toHaveBeenCalledTimes(2);
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it('retries once the per-attempt timeout aborts a hung request', async () => {
    // AbortSignal.timeout()'s internal timer isn't controlled by
    // vi.useFakeTimers(), so drive the abort directly instead of waiting
    // out the real 15s timeout.
    const controllers: AbortController[] = [];
    vi.spyOn(AbortSignal, 'timeout').mockImplementation(() => {
      const controller = new AbortController();
      controllers.push(controller);
      return controller.signal;
    });

    let callCount = 0;
    vi.spyOn(globalThis, 'fetch').mockImplementation(
      (_url, init) =>
        new Promise((resolve, reject) => {
          callCount++;
          if (callCount === 1) {
            // Simulates a connection that's up but never completes - never
            // resolves on its own, only reacts to the abort signal fetchJson
            // passes in, same as a real fetch() would.
            (init as RequestInit | undefined)?.signal?.addEventListener(
              'abort',
              () => {
                reject(
                  new DOMException('The operation was aborted', 'AbortError'),
                );
              },
            );
          } else {
            resolve(
              new Response(JSON.stringify({ ok: true }), { status: 200 }),
            );
          }
        }),
    );

    const promise = fetchJson(handledUrl);
    await vi.waitFor(() => expect(controllers).toHaveLength(1));
    controllers[0]?.abort();

    await expect(promise).resolves.toEqual({ ok: true });
    expect(callCount).toBe(2);
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it.each(['ewt', 'cew', 'iut', 'jtf', 'kms26v', 'kms27v'])(
    'should not report a 400 for pub=%s, confirmed to have no media',
    async (pub) => {
      vi.spyOn(globalThis, 'fetch').mockResolvedValue(
        new Response(null, { status: 400 }),
      );

      const result = await fetchJson(handledUrl, new URLSearchParams({ pub }));

      expect(result).toBeNull();
      expect(errorCatcher).not.toHaveBeenCalled();
    },
  );

  it.each(['kms', 'kms27', 'kms27vx', 'xkms27v'])(
    'should still report a 400 for pub=%s, only close to a yearly symbol',
    async (pub) => {
      vi.spyOn(globalThis, 'fetch').mockResolvedValue(
        new Response(null, { status: 400 }),
      );

      const result = await fetchJson(handledUrl, new URLSearchParams({ pub }));

      expect(result).toBeNull();
      expect(errorCatcher).toHaveBeenCalledOnce();
    },
  );
});

// MMM-V2-3Q7: Chromium's disk cache served damaged copies of API answers
// (zeros, gzip bytes) as 200s, for a day, across relaunches.
describe('fetchJson bodies that are not JSON', () => {
  const handledUrl = 'https://b.jw-cdn.org/apis/pub-media/GETPUBMEDIALINKS';
  const params = new URLSearchParams({ issue: '20221100', pub: 'w' });
  const gzipBytes = [0x1f, 0x8b, 0x08, 0, 0, 0, 0, 0, 0, 0xff, 0x01, 0x02];

  beforeEach(() => {
    vi.clearAllMocks();
    clearFetchCache();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    clearFetchCache();
  });

  it('reads a damaged copy again from the network, and keeps the fresh one', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(new Uint8Array(938), { status: 200 }))
      .mockResolvedValueOnce(
        new Response(JSON.stringify(jwLangs), { status: 200 }),
      );

    await expect(fetchJson(handledUrl, params)).resolves.toEqual(jwLangs);
    expect(fetchSpy).toHaveBeenCalledTimes(2);
    expect(fetchSpy.mock.calls[1]?.[1]).toMatchObject({ cache: 'reload' });
    expect(errorCatcher).not.toHaveBeenCalled();

    // The next reader gets the fresh copy, not the damaged one.
    await expect(fetchJson(handledUrl, params)).resolves.toEqual(jwLangs);
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('reports what both copies held when the fresh one is damaged too', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(() =>
      Promise.resolve(
        new Response(new Uint8Array(gzipBytes), {
          headers: {
            'content-length': '12',
            'content-type': 'application/json; charset=utf-8',
          },
          status: 200,
        }),
      ),
    );

    await expect(fetchJson(handledUrl, params)).resolves.toBeNull();

    // Not a network error: no further retries.
    expect(fetchSpy).toHaveBeenCalledTimes(2);
    const copy =
      '12 bytes (content-length: 12, content-type: application/json; charset=utf-8), starting 1f 8b 08 00 00 00 00 00 00 ff 01 02';
    expect(errorCatcher).toHaveBeenCalledExactlyOnceWith(
      expect.any(SyntaxError),
      {
        contexts: {
          fn: expect.objectContaining({
            firstCopy: copy,
            freshCopy: copy,
            name: 'fetchJson',
            params: { issue: '20221100', pub: 'w' },
          }),
        },
      },
    );
  });

  it('reports the HTTP error of the fresh copy', async () => {
    vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response('\0\0\0', { status: 200 }))
      .mockResolvedValueOnce(new Response(null, { status: 500 }));

    await expect(fetchJson(handledUrl, params)).resolves.toBeNull();

    expect(errorCatcher).toHaveBeenCalledExactlyOnceWith(
      new Error('Failed to fetch json!'),
      expect.objectContaining({
        contexts: { fn: expect.objectContaining({ status: 500 }) },
      }),
    );
  });
});

describe('fetchMemorials', () => {
  const memorialsUrl = `${import.meta.env.repository?.replace('github', 'raw.githubusercontent')}/refs/heads/master/memorials.json`;

  afterEach(() => {
    vi.restoreAllMocks();
    clearFetchCache();
  });

  it('filters out memorials that are more than one month old, malformed, and non-numeric entries', async () => {
    vi.spyOn(dateUtils, 'isInPast').mockImplementation((value) => {
      const dateValue = new Date(value);
      if (Number.isNaN(dateValue.getTime())) return false;
      return dateValue.toISOString().startsWith('2024-04-24');
    });
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          2024: '2024/03/24',
          2025: '2025/04/12',
          2026: '2026/APR/01',
          2027: '2027/02/30',
          2028: '',
          nope: '2027/04/01',
        }),
        { status: 200 },
      ),
    );

    const memorials = await fetchMemorials();

    expect(globalThis.fetch).toHaveBeenCalledWith(
      memorialsUrl,
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
    expect(memorials).toEqual({ 2025: '2025/04/12' });
  });

  it('returns null when the memorial API response is unavailable', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, { status: 503 }),
    );

    const memorials = await fetchMemorials();

    expect(memorials).toBeNull();
  });

  it('returns null when the memorial fetch throws', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));

    const memorials = await fetchMemorials();

    expect(memorials).toBeNull();
  });
});

describe('fetchReleaseNotes', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    clearFetchCache();
  });

  it('should not report a plain network failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(
      new TypeError('Failed to fetch'),
    );

    const result = await fetchReleaseNotes('en');

    expect(result).toBeNull();
    expect(errorCatcher).not.toHaveBeenCalled();
  });

  it('should still report a non-network failure', async () => {
    const error = new Error('boom');
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(error);

    const result = await fetchReleaseNotes('en');

    expect(result).toBeNull();
    expect(errorCatcher).toHaveBeenCalledWith(error);
  });
});

describe('fetchPubMediaLinks docid/pub fallback', () => {
  const pubMediaUrl = 'https://b.jw-cdn.org/apis/pub-media/GETPUBMEDIALINKS';
  const okBody = JSON.stringify({ files: { LSQ: { MP4: [] } } });

  afterEach(() => {
    vi.restoreAllMocks();
    clearFetchCache();
  });

  it('sends docid (and omits pub) when docid is present', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(okBody, { status: 200 }));

    await fetchPubMediaLinks(
      {
        docid: 2026403,
        fileformat: 'MP4',
        issue: 20260500,
        langwritten: 'LSQ',
        pub: 'w',
        track: 4,
      },
      pubMediaUrl,
    );

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const requestedUrl = new URL(fetchSpy.mock.calls[0]?.[0] as string);
    expect(requestedUrl.searchParams.get('docid')).toBe('2026403');
    expect(requestedUrl.searchParams.get('pub')).toBe('');
  });

  it('falls back to pub/issue/track when the docid lookup 404s', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(null, { status: 404 }))
      .mockResolvedValueOnce(new Response(okBody, { status: 200 }));

    const response = await fetchPubMediaLinks(
      {
        docid: 2026403,
        fileformat: 'MP4',
        issue: 20260500,
        langwritten: 'LSQ',
        pub: 'w',
        track: 4,
      },
      pubMediaUrl,
    );

    expect(fetchSpy).toHaveBeenCalledTimes(2);

    const firstUrl = new URL(fetchSpy.mock.calls[0]?.[0] as string);
    expect(firstUrl.searchParams.get('docid')).toBe('2026403');
    expect(firstUrl.searchParams.get('pub')).toBe('');

    const secondUrl = new URL(fetchSpy.mock.calls[1]?.[0] as string);
    expect(secondUrl.searchParams.get('docid')).toBe('');
    expect(secondUrl.searchParams.get('pub')).toBe('w');
    expect(secondUrl.searchParams.get('issue')).toBe('20260500');
    expect(secondUrl.searchParams.get('track')).toBe('4');

    expect(response).not.toBeNull();
  });

  it('does not retry when there is no pub to fall back to', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(null, { status: 404 }));

    const response = await fetchPubMediaLinks(
      { docid: 2026403, fileformat: 'MP4', langwritten: 'LSQ' },
      pubMediaUrl,
    );

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(response).toBeNull();
  });

  it.each(['MP3', 'MP4'] as const)(
    'leaves out the %s files without an address',
    async (fileformat) => {
      const file = {
        file: { url: 'https://cdn.test/a' },
        title: 'A',
        track: 1,
      };
      vi.spyOn(globalThis, 'fetch').mockResolvedValue(
        new Response(
          JSON.stringify({
            files: { E: { [fileformat]: [null, { track: 2 }, file] } },
          }),
          { status: 200 },
        ),
      );

      const response = await fetchPubMediaLinks(
        { fileformat, langwritten: 'E', pub: 'sjjm' },
        pubMediaUrl,
      );

      expect(response?.files.E?.[fileformat]).toEqual([file]);
    },
  );

  it('does not retry when the docid lookup succeeds', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(okBody, { status: 200 }));

    await fetchPubMediaLinks(
      {
        docid: 2026403,
        fileformat: 'MP4',
        issue: 20260500,
        langwritten: 'LSQ',
        pub: 'w',
        track: 4,
      },
      pubMediaUrl,
    );

    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });
});

// Some configured Website hosts put WOL behind a bot challenge that answers
// with an empty 202 until a real browser has passed it once.
describe('fetchRaw bot challenge', () => {
  const finderUrl = 'https://wol.example.test/wol/finder';
  const challenge = () =>
    new Response(null, {
      headers: { 'x-amzn-waf-action': 'challenge' },
      status: 202,
    });

  afterEach(() => {
    vi.restoreAllMocks();
    clearFetchCache();
  });

  it('retries once after the main process clears the challenge', async () => {
    const passSpy = vi
      .spyOn(globalThis.electronApi, 'passWafChallenge')
      .mockResolvedValue(true);
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(challenge())
      .mockResolvedValueOnce(
        new Response(JSON.stringify(jwYeartext), { status: 200 }),
      );

    const result = await fetchYeartext('E', 'example.test');

    expect(passSpy).toHaveBeenCalledWith(
      expect.stringContaining(`${finderUrl}?`),
    );
    expect(fetchSpy).toHaveBeenCalledTimes(2);
    expect(result.yeartext).toBe(jwYeartext.content);
  });

  it('returns the challenge as-is when it could not be cleared', async () => {
    vi.spyOn(globalThis.electronApi, 'passWafChallenge').mockResolvedValue(
      false,
    );
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(challenge());

    const response = await fetchRaw(finderUrl);

    expect(response.status).toBe(202);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('never caches a challenge response', async () => {
    vi.spyOn(globalThis.electronApi, 'passWafChallenge').mockResolvedValue(
      false,
    );
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockImplementation(async () => challenge());

    await fetchRaw(finderUrl, undefined, true);
    await fetchRaw(finderUrl, undefined, true);

    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('does not involve the main process for a normal response', async () => {
    const passSpy = vi.spyOn(globalThis.electronApi, 'passWafChallenge');
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('{}', { status: 200 }),
    );

    await fetchRaw(finderUrl);

    expect(passSpy).not.toHaveBeenCalled();
  });
});

// A different Website must never fall back to jw.org.
describe('getLibraryFilterUrl', () => {
  it("builds the endpoint on the configured Website's own host", () => {
    expect(
      getLibraryFilterUrl(
        'example.test',
        'brochures',
        'PseudoSearchViewsFilter',
      ),
    ).toBe(
      'https://www.example.test/en/library/brochures/json/filters/PseudoSearchViewsFilter/',
    );
  });

  it('returns no URL at all without a Website', () => {
    expect(getLibraryFilterUrl('', 'magazines', 'IssueYearViewsFilter')).toBe(
      '',
    );
  });
});
