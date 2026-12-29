import { describe, expect, it } from 'vitest';

import {
  scrubIdsAndQueries,
  scrubUserPaths,
  scrubUserPathsDeep,
} from './vanilla';

describe('scrubUserPaths', () => {
  it('redacts the username in Windows home-directory paths', () => {
    expect(
      scrubUserPaths(
        String.raw`ENOENT: no such file or directory, open 'C:\Users\Jane\AppData\Roaming\Meeting Media Manager\cache\foo.json'`,
      ),
    ).toBe(
      String.raw`ENOENT: no such file or directory, open 'C:\Users\<user>\AppData\Roaming\Meeting Media Manager\cache\foo.json'`,
    );
  });

  it('redacts the username in Windows file:// URLs (forward slashes)', () => {
    expect(
      scrubUserPaths(
        'file:///C:/Users/Jane/Desktop/MMM-Portable/resources/app.asar/index.html',
      ),
    ).toBe(
      'file:///C:/Users/<user>/Desktop/MMM-Portable/resources/app.asar/index.html',
    );
  });

  it('redacts the username in macOS home-directory paths', () => {
    expect(
      scrubUserPaths('/Users/jane/Library/Application Support/mmm/cache'),
    ).toBe('/Users/<user>/Library/Application Support/mmm/cache');
  });

  it('redacts the username in Linux home-directory paths', () => {
    expect(scrubUserPaths('/home/jane/.config/mmm/cache')).toBe(
      '/home/<user>/.config/mmm/cache',
    );
  });

  it('leaves strings without a home-directory path untouched', () => {
    expect(scrubUserPaths('Unknown error')).toBe('Unknown error');
    expect(scrubUserPaths('C:/Program Files/Meeting Media Manager')).toBe(
      'C:/Program Files/Meeting Media Manager',
    );
  });

  // MMM-V2-3KM: per-attempt details are sent as JSON strings, which double
  // every backslash, and the username got through.
  it('redacts the username in Windows paths inside JSON strings', () => {
    const detail = JSON.stringify({
      dir: 'C:/Users/Jane/AppData/Local/Temp/MMM/Downloads/x',
      message: String.raw`ENOENT: no such file or directory, stat 'C:\Users\Jane\AppData\Local\Temp\MMM\Downloads\x'`,
    });
    const scrubbed = scrubUserPaths(detail);
    expect(scrubbed).not.toContain('Jane');
    expect(JSON.parse(scrubbed)).toEqual({
      dir: 'C:/Users/<user>/AppData/Local/Temp/MMM/Downloads/x',
      message: String.raw`ENOENT: no such file or directory, stat 'C:\Users\<user>\AppData\Local\Temp\MMM\Downloads\x'`,
    });
    // Stringified twice: four backslashes.
    expect(scrubUserPaths(JSON.stringify(detail))).not.toContain('Jane');
  });

  // A path that ends at the user's folder used to take the rest of the JSON
  // with it, up to the next slash.
  it('keeps the rest of a JSON string after a path ending at the user folder', () => {
    const detail = JSON.stringify({
      cache: String.raw`D:\M3\cache`,
      home: String.raw`C:\Users\Jane`,
      mac: '/Users/jane',
      next: 'kept',
    });
    expect(JSON.parse(scrubUserPaths(detail))).toEqual({
      cache: String.raw`D:\M3\cache`,
      home: String.raw`C:\Users\<user>`,
      mac: '/Users/<user>',
      next: 'kept',
    });
  });

  it('redacts Windows paths whatever their case', () => {
    expect(scrubUserPaths(String.raw`c:\users\jane\cache`)).toBe(
      String.raw`c:\users\<user>\cache`,
    );
  });

  it('redacts every occurrence in a string with multiple paths', () => {
    expect(
      scrubUserPaths(
        String.raw`rename 'C:\Users\Jane\a\x.tmp' -> 'C:\Users\Jane\a\x.exe'`,
      ),
    ).toBe(
      String.raw`rename 'C:\Users\<user>\a\x.tmp' -> 'C:\Users\<user>\a\x.exe'`,
    );
  });
});

describe('scrubUserPathsDeep', () => {
  it('scrubs strings nested in objects and arrays', () => {
    expect(
      scrubUserPathsDeep({
        breadcrumbs: [
          { message: String.raw`C:\Users\Jane\log.txt` },
          { message: 'unrelated' },
        ],
        exception: {
          values: [{ value: '/home/jane/cache/foo.json' }],
        },
      }),
    ).toEqual({
      breadcrumbs: [
        { message: String.raw`C:\Users\<user>\log.txt` },
        { message: 'unrelated' },
      ],
      exception: {
        values: [{ value: '/home/<user>/cache/foo.json' }],
      },
    });
  });

  it('leaves non-string values (numbers, booleans, null) untouched', () => {
    expect(
      scrubUserPathsDeep({ count: 3, enabled: true, missing: null }),
    ).toEqual({ count: 3, enabled: true, missing: null });
  });

  // SEC-8 (full-audit-2026-09-04.md): a deny-list on the key name, not an
  // exact field list, so a future password/secret/token-shaped field is
  // redacted without this test (or the pattern) needing to know its name.
  it('redacts values whose key looks like a secret, regardless of nesting depth', () => {
    expect(
      scrubUserPathsDeep({
        contexts: {
          settings: {
            apiKey: 'sk-abc123',
            lang: 'E',
            obsPassword: 'hunter2',
            userToken: 'xyz',
          },
        },
      }),
    ).toEqual({
      contexts: {
        settings: {
          apiKey: '<redacted>',
          lang: 'E',
          obsPassword: '<redacted>',
          userToken: '<redacted>',
        },
      },
    });
  });

  it('leaves genuinely unrelated keys untouched (only redacts a password/secret/token/apiKey substring match)', () => {
    expect(
      scrubUserPathsDeep({
        lang: 'E',
        // Over-matches "password" as a substring - an accepted trade-off:
        // a false positive here just redacts a non-sensitive value, while
        // the alternative (an exact field-name list) is what let a real
        // secret slip through undetected in the first place.
        password_hint: 'wrong on purpose',
      }),
    ).toEqual({
      lang: 'E',
      password_hint: '<redacted>',
    });
  });

  // A media item's note is the operator's own (MediaItem.note): it can be
  // in an error's context (e.g. the media list) or in a kept note of a day.
  it("redacts media items' notes, but not footnotes", () => {
    expect(
      scrubUserPathsDeep({
        contexts: {
          fn: {
            selectedDateObject: {
              keptMediaNotes: [{ mediaId: 'w_1', note: 'Brother A’s cue' }],
              mediaSections: [
                {
                  items: [
                    {
                      children: [{ footnote: true, note: 'Child cue' }],
                      note: 'When he says “harvest”',
                      title: 'A field',
                    },
                  ],
                },
              ],
            },
            settings: { excludeFootnotes: true },
          },
        },
      }),
    ).toEqual({
      contexts: {
        fn: {
          selectedDateObject: {
            keptMediaNotes: [{ mediaId: 'w_1', note: '<redacted>' }],
            mediaSections: [
              {
                items: [
                  {
                    children: [{ footnote: true, note: '<redacted>' }],
                    note: '<redacted>',
                    title: 'A field',
                  },
                ],
              },
            ],
          },
          settings: { excludeFootnotes: true },
        },
      },
    });
  });

  it('scrubs home-directory usernames out of object keys too', () => {
    expect(
      scrubUserPathsDeep({
        downloadProgress: {
          'https://cdn.example.org/a.mp4C:/Users/first.last/OneDrive/Documents/M3/Publications/a_0':
            { complete: true },
        },
      }),
    ).toEqual({
      downloadProgress: {
        'https://cdn.example.org/a.mp4C:/Users/<user>/OneDrive/Documents/M3/Publications/a_0':
          { complete: true },
      },
    });
  });
});

describe('scrubIdsAndQueries', () => {
  const macFolder =
    '20261229-file:___Users_jane_Library_Application_20Support_Meeting_20Media_20Manager_';

  it("hides the folders and name of a user's file in a media ID", () => {
    expect(
      scrubIdsAndQueries(
        'Media item clicked: 20261229-file:___Users_jane_doe_Talks_Smith_20outline.mp4',
      ),
    ).toBe('Media item clicked: 20261229-file:___….mp4');
    expect(
      scrubIdsAndQueries(
        '["20261229-0-30-file:___C:_Users_jane_Talks_a.pdf","BaseDialog"]',
      ),
    ).toBe('["20261229-0-30-file:___….pdf","BaseDialog"]');
    expect(scrubIdsAndQueries('20261229-file:__server_share_Smith')).toBe(
      '20261229-file:__…',
    );
  });

  it("keeps a publication's file name in a media ID", () => {
    expect(
      scrubIdsAndQueries(
        `${macFolder}Publications_sjjm_E_0_sjjm_E_119_r720P.mp4`,
      ),
    ).toBe('20261229-file:___…_sjjm_E_0_sjjm_E_119_r720P.mp4');
    // Another file in that folder isn't a publication's.
    expect(
      scrubIdsAndQueries(`${macFolder}Publications_Smith_20outline.mp4`),
    ).toBe('20261229-file:___….mp4');
    expect(
      scrubIdsAndQueries(`${macFolder}Additional_20Media_sjjm_E_1.mp4`),
    ).toBe('20261229-file:___….mp4');
  });

  it('leaves an ID it already shortened, and a file address, as they are', () => {
    const shortened = '20261229-file:___….mp4';
    expect(scrubIdsAndQueries(shortened)).toBe(shortened);
    expect(scrubIdsAndQueries('file:///tmp/a.mp4')).toBe('file:///tmp/a.mp4');
  });

  it("hides the congregation in a search's address", () => {
    expect(
      scrubIdsAndQueries(
        '{"url":"https://hub.example.org/api?first=20&congregationName=Smithtown%2C+NY&x=1"}',
      ),
    ).toBe(
      '{"url":"https://hub.example.org/api?first=20&congregationName=<redacted>&x=1"}',
    );
    expect(scrubIdsAndQueries('?meetingLocationEventGuid=0a1b-2c3d')).toBe(
      '?meetingLocationEventGuid=<redacted>',
    );
  });

  it('applies to everything in an event', () => {
    expect(
      scrubUserPathsDeep({
        contexts: {
          fn: {
            params: { congregationName: 'Smithtown', first: '20' },
            uniqueId: '20261229-file:___home_jane_a.mp4',
          },
        },
      }),
    ).toEqual({
      contexts: {
        fn: {
          params: { congregationName: '<redacted>', first: '20' },
          uniqueId: '20261229-file:___….mp4',
        },
      },
    });
  });
});
