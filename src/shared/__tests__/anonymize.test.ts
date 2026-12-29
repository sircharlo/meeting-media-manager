import {
  anonymizeDeep,
  anonymizeSpan,
  anonymizeText,
  compileKnownValues,
  redactPrivateKeys,
  reducePaths,
  reduceUrls,
} from 'src/shared/anonymize';
import { describe, expect, it } from 'vitest';

describe('reducePaths', () => {
  it('keeps the system and M³ folders, the user placeholder and the file type', () => {
    expect(
      reducePaths(
        String.raw`C:\Users\ann\AppData\Roaming\meeting-media-manager\Talks\Smith family\outline.pdf`,
      ),
    ).toBe(
      String.raw`C:\Users\<user>\AppData\Roaming\meeting-media-manager\…\*.pdf`,
    );
  });

  it("keeps the official website's publication folders and files", () => {
    expect(
      reducePaths(
        '/Users/ann/Library/Application Support/meeting-media-manager/Publications/mwb_E_202612/mwb_E_202612_03_r720P.mp4',
      ),
    ).toBe(
      '/Users/<user>/Library/Application Support/meeting-media-manager/Publications/mwb_E_202612/mwb_E_202612_03_r720P.mp4',
    );
    expect(reducePaths(String.raw`D:\Media\1102016351_univ_lsr_xl.jpg`)).toBe(
      String.raw`D:\Media\1102016351_univ_lsr_xl.jpg`,
    );
  });

  it('ends a name with spaces at its extension, and keeps the text after it', () => {
    expect(
      reducePaths(
        String.raw`Can't open D:\Talks\John Smith\photo 1.jpg because it's missing`,
      ),
    ).toBe(String.raw`Can't open D:\…\*.jpg because it's missing`);
  });

  it('swallows a last name without an extension rather than leave half of it', () => {
    expect(reducePaths(String.raw`Watching D:\Talks\Brother Smith now`)).toBe(
      String.raw`Watching D:\…`,
    );
  });

  it('stops at a colon, so the error after a path stays', () => {
    expect(
      reducePaths(
        String.raw`Can't open E:\Talks\a.mp4: MEDIA_ERR_SRC_NOT_SUPPORTED`,
      ),
    ).toBe(String.raw`Can't open E:\…\*.mp4: MEDIA_ERR_SRC_NOT_SUPPORTED`);
  });

  it('reads JSON-escaped paths, whose single backslashes are escapes', () => {
    expect(
      reducePaths(
        String.raw`{"path":"C:\\Users\\ann\\Videos\\Smith.mp4","x":1}`,
      ),
    ).toBe(String.raw`{"path":"C:\\Users\\<user>\\Videos\\*.mp4","x":1}`);
    expect(reducePaths(String.raw`"D:\\Talks\\Smith.mp4\nnext line"`)).toBe(
      String.raw`"D:\\…\\*.mp4\nnext line"`,
    );
  });

  it("hides a network share's server", () => {
    expect(reducePaths(String.raw`\\SMITH-PC\Media\talk.mp4`)).toBe(
      String.raw`\\…\Media\*.mp4`,
    );
  });

  it('reduces file:// addresses', () => {
    expect(reducePaths('file:///C:/Users/ann/Desktop/Smith.png')).toBe(
      'file:///C:/Users/<user>/Desktop/*.png',
    );
    expect(reducePaths('file:///home/ann/Smith/x.mp4')).toBe(
      'file:///home/<user>/…/*.mp4',
    );
  });

  it("keeps M³'s own code paths in a stack trace", () => {
    expect(
      reducePaths(
        String.raw`at f (C:\Users\ann\AppData\Local\Programs\meeting-media-manager\resources\app.asar\dist\electron\main.js:12:34)`,
      ),
    ).toBe(
      String.raw`at f (C:\Users\<user>\AppData\Local\Programs\meeting-media-manager\resources\app.asar\dist\electron\main.js:12:34)`,
    );
  });

  it('leaves web addresses, times and plain slashes alone', () => {
    const text =
      'GET https://b.jw-cdn.org/apis/pub-media/x at 15:30:01, 1/2 done, and/or';
    expect(reducePaths(text)).toBe(text);
  });

  it('is stable when run twice', () => {
    const once = reducePaths(String.raw`C:\Users\ann\Talks\Smith\a b.mp4`);
    expect(reducePaths(once)).toBe(once);
  });
});

describe('reduceUrls', () => {
  it('keeps known hosts and hides secrets in their query', () => {
    expect(
      reduceUrls(
        'https://b.jw-cdn.org/apis/pub-media/GETPUBMEDIALINKS?pub=mwb&langwritten=E&token=abc',
      ),
    ).toBe(
      'https://b.jw-cdn.org/apis/pub-media/GETPUBMEDIALINKS?pub=mwb&langwritten=E&token=[redacted]',
    );
  });

  it('hides other hosts with their path and query', () => {
    expect(reduceUrls('loading https://example.org/media/a.mp4?x=1 now')).toBe(
      'loading https://[host]/… now',
    );
    expect(reduceUrls('zoommtg://zoom.us/join?confno=1234567890&pwd=x')).toBe(
      'zoommtg://[host]/…',
    );
    expect(reduceUrls('http://192.168.1.20:8080/pair')).toBe('http://[host]/…');
  });

  it('drops a user name and password in the address', () => {
    expect(reduceUrls('https://ann:secret@github.com/x')).toBe(
      'https://github.com/x',
    );
  });

  it('keeps localhost', () => {
    expect(reduceUrls('ws://localhost:4455')).toBe('ws://localhost:4455');
  });
});

describe('anonymizeText', () => {
  it('hides emails and network addresses, not versions or times', () => {
    expect(
      anonymizeText(
        'ann@example.org at 192.168.1.20 and fe80::1ff:fe23:4567:890a, mac 00:1A:2B:3C:4D:5E, v26.12.5 at 15:30:01, Zoom 7.2.5.51704',
      ),
    ).toBe(
      '[email] at [ip] and [ip], mac [ip], v26.12.5 at 15:30:01, Zoom 7.2.5.51704',
    );
  });

  it('keeps the loopback address', () => {
    expect(anonymizeText('listening on 127.0.0.1')).toBe(
      'listening on 127.0.0.1',
    );
  });

  it('hides known values wherever they are, longest first, whatever the case', () => {
    const known = compileKnownValues([
      'Smithtown',
      'Smithtown English',
      'ab',
      '',
      null,
    ]);
    expect(
      anonymizeText('Switched to smithtown english (Smithtown)', known),
    ).toBe('Switched to [redacted] ([redacted])');
    // Too short to hide without hiding everything else.
    expect(anonymizeText('ab', known)).toBe('ab');
  });

  it('hides a known meeting ID however it is spaced', () => {
    const known = compileKnownValues(['123 456 7890']);
    expect(anonymizeText('id 1234567890 or 123-456-7890', known)).toBe(
      'id [redacted] or [redacted]',
    );
    // Part of a longer number, such as a time stamp, it's something else.
    expect(anonymizeText('at 17123456789012', known)).toBe('at 17123456789012');
  });

  it('hides a known word only as a whole word, in scripts with spaces', () => {
    const known = compileKnownValues(['Bible', '王小明', 'Église']);
    expect(
      anonymizeText('Bible: jwBibleFiles, BibleReading, the bible.', known),
    ).toBe('[redacted]: jwBibleFiles, BibleReading, the [redacted].');
    // Chinese has no spaces between words: a name is hidden anywhere.
    expect(anonymizeText('来自王小明的媒体', known)).toBe(
      '来自[redacted]的媒体',
    );
    expect(anonymizeText("L'Église, Églises", known)).toBe(
      "L'[redacted], Églises",
    );
  });

  it("doesn't take M³'s version for an email address", () => {
    expect(anonymizeText('meeting-media-manager@26.12.6-beta.4')).toBe(
      'meeting-media-manager@26.12.6-beta.4',
    );
  });

  it("hides a media ID's file, even with a known value inside it", () => {
    expect(
      anonymizeText(
        'clicked: 20261229-file:___Users_ann_Talks_-Smith-_20outline.mp4',
        compileKnownValues(['Smith']),
      ),
    ).toBe('clicked: 20261229-file:___….mp4');
  });

  it('gives the same text when a line is anonymized twice', () => {
    const once = anonymizeText(
      'clicked: 20261229-file:___Users_ann_a.mp4 https://hub.jw.org/api?congregationName=Smithtown%2C+NY',
    );
    expect(once).not.toMatch(/ann|Smithtown/);
    expect(anonymizeText(once)).toBe(once);
  });

  it('scrubs the user name in home folders', () => {
    expect(anonymizeText('/home/ann/.config/x')).toBe('/home/<user>/.config/…');
  });
});

describe('anonymizeSpan', () => {
  it("hides the congregation and the user's own website in a request's timing", () => {
    const span = anonymizeSpan({
      attributes: {
        'sentry.release': 'meeting-media-manager@26.12.6',
        'server.address': 'media.example.org',
        'url.full': 'https://media.example.org/api?a=1',
        'url.query': '?congregationName=Smithtown',
      },
      name: 'GET https://media.example.org/api',
      start_timestamp: 1.5,
    });
    expect(span).toEqual({
      attributes: {
        'sentry.release': 'meeting-media-manager@26.12.6',
        'server.address': '[host]',
        'url.full': 'https://[host]/…',
        'url.query': '?congregationName=<redacted>',
      },
      name: 'GET https://[host]/…',
      start_timestamp: 1.5,
    });
  });

  it('keeps the hosts M³ is known to use', () => {
    const span = {
      data: {
        'http.query': '?langwritten=E',
        'server.address': 'api.github.com',
      },
      description: 'GET https://api.github.com/repos',
    };
    expect(anonymizeSpan(span)).toEqual(span);
  });
});

describe('anonymizeDeep', () => {
  it('redacts private keys and anonymizes every other string and key', () => {
    expect(
      anonymizeDeep({
        congregationName: 'Smithtown',
        list: ['https://example.org/x'],
        nested: { note: 'Bring the microphone', obsPassword: 'x' },
        raisedHands: ['Ann', 'Bob'],
        [String.raw`C:\Users\ann\Talks\a.mp4`]: 1,
        title: 'Smith - talk.mp4',
      }),
    ).toEqual({
      congregationName: '[redacted]',
      list: ['https://[host]/…'],
      nested: { note: '[redacted]', obsPassword: '[redacted]' },
      raisedHands: '[redacted] (2)',
      [String.raw`C:\Users\<user>\…\*.mp4`]: 1,
      title: '[redacted]',
    });
  });

  it("keeps an empty value's emptiness, and hides known values", () => {
    expect(
      anonymizeDeep(
        { congregationName: '', status: 'Smithtown is ready' },
        compileKnownValues(['Smithtown']),
      ),
    ).toEqual({ congregationName: '', status: '[redacted] is ready' });
  });
});

describe('redactPrivateKeys', () => {
  it('only redacts private keys', () => {
    expect(
      redactPrivateKeys({ path: String.raw`C:\Users\ann\a.mp4`, title: 'x' }),
    ).toEqual({ path: String.raw`C:\Users\ann\a.mp4`, title: '[redacted]' });
  });
});
