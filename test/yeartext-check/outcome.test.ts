import {
  composeBody,
  composeSummary,
  composeTitle,
  decide,
  getFingerprint,
  parseMarker,
} from 'app/scripts/yeartext-check/outcome.mjs';
import { describe, expect, it } from 'vitest';

const PROBLEM = { expected: '2', found: '3', what: 'Lines of text' };

const language = (
  code: string,
  status: 'different' | 'same' | 'unchecked',
) => ({
  code,
  name: `Language ${code}`,
  problems: status === 'different' ? [PROBLEM] : [],
  reason: status === 'unchecked' ? 'JW Library: a <b>reason</b>' : undefined,
  script: 'Latin',
  status,
  stray: status === 'same' ? 0.25 : undefined,
});

const VERSIONS = { jwLibrary: '1.2.3.0', m3: '4.5.6' };
const LINKS = {
  checkedAt: '2027-01-02T03:04:05.000Z',
  runUrl: 'https://example.com/run',
  versions: VERSIONS,
  workflowUrl: 'https://example.com/workflow',
};

const codes = (languages: { code: string }[]) =>
  languages.map(({ code }) => code);

describe('decide', () => {
  it('reports only what looks different', () => {
    const languages = [
      language('E', 'same'),
      language('J', 'different'),
      language('A', 'unchecked'),
    ];

    const { failing, pending, recovered } = decide({ languages }, []);

    expect(codes(failing)).toEqual(['J']);
    expect(pending).toEqual([]);
    expect(recovered).toEqual([]);
  });

  it('keeps what was reported until it is seen to match', () => {
    const languages = [language('E', 'same'), language('A', 'unchecked')];

    const { pending, recovered } = decide({ languages }, ['E', 'A']);

    expect(codes(pending)).toEqual(['A']);
    expect(codes(recovered)).toEqual(['E']);
  });
});

describe('the issue', () => {
  const failing = [language('J', 'different')];
  const pending = [language('A', 'unchecked')];

  it('says what differs, and remembers what it reports', () => {
    const body = composeBody({ failing, pending }, LINKS);

    expect(body).toContain('| Lines of text | 2 | 3 |');
    expect(body).toContain('not checked this time: Language A');
    expect(body).toContain('JW Library 1.2.3.0, M³ 4.5.6');
    expect(parseMarker(body)).toEqual({
      failing: ['J', 'A'],
      fingerprint: getFingerprint(failing),
    });
  });

  it('has a marker only when the check wrote it', () => {
    expect(parseMarker('Something else')).toBeNull();
    expect(parseMarker(undefined)).toBeNull();
  });

  it('names a few languages in its title, or how many', () => {
    const many = ['A', 'B', 'C', 'D'].map((code) =>
      language(code, 'different'),
    );

    expect(composeTitle(failing)).toContain('Language J');
    expect(composeTitle(many)).toContain('4 languages');
  });
});

describe('composeSummary', () => {
  it('has a row per language, whatever its result', () => {
    const summary = composeSummary({
      languages: [
        language('E', 'same'),
        language('J', 'different'),
        language('A', 'unchecked'),
      ],
      versions: VERSIONS,
    });

    expect(summary).toContain("0.3% of the letters don't overlap");
    expect(summary).toContain('Lines of text: 2 → 3');
    expect(summary).toContain('JW Library: a  b reason /b');
  });
});
