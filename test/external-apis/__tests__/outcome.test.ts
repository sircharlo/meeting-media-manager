import {
  composeBody,
  composeSummary,
  composeTitle,
  decide,
  emptyState,
  getFingerprint,
  parseMarker,
  parseState,
} from 'app/scripts/external-apis/outcome.mjs';
import { describe, expect, it } from 'vitest';

import type { CheckResult, CheckStatus } from '../check';

const result = (
  id: string,
  status: CheckStatus,
  extra: Partial<CheckResult> = {},
): CheckResult => ({
  endpoint: `https://example.com/${id}`,
  id,
  notes: [],
  problems:
    status === 'changed'
      ? [{ expected: 'a text', found: 'null', path: 'name' }]
      : [],
  readBy: [`src/${id}.ts`],
  reason: '',
  status,
  title: id.toUpperCase(),
  ...extra,
});

const report = (...checks: CheckResult[]) => ({
  checkedAt: '2027-01-05T07:00:00.000Z',
  checks,
});

const ids = (failing: { id: string }[]) => failing.map(({ id }) => id);

const links = {
  checkedAt: '2027-01-05T07:00:00.000Z',
  runUrl: 'https://example.com/run',
  workflowUrl: 'https://example.com/workflow',
};

describe('decide', () => {
  it('reports what changed, and nothing else', () => {
    const { failing } = decide(
      report(
        result('a', 'ok'),
        result('b', 'changed'),
        result('c', 'blocked'),
        result('d', 'unreachable'),
        result('e', 'skipped'),
      ),
      emptyState(),
      [],
    );
    expect(ids(failing)).toEqual(['b']);
  });

  it('reports an API that stays unreachable for 3 runs and 2 weeks', () => {
    const down = report(result('a', 'unreachable'));
    let state = emptyState();
    const seen = ['01', '02', '08', '15'].map((day) => {
      const outcome = decide(down, state, [], new Date(`2027-01-${day}`));
      state = outcome.state;
      return outcome.failing.length;
    });
    expect(seen).toEqual([0, 0, 0, 1]);
  });

  it('starts counting again once it answers, not when it is blocked', () => {
    const state = { reported: {}, unreachable: { a: { runs: 2, since: 'x' } } };
    expect(
      decide(report(result('a', 'blocked')), state, []).state.unreachable,
    ).toEqual(state.unreachable);
    expect(
      decide(report(result('a', 'ok')), state, []).state.unreachable,
    ).toEqual({});
  });

  it('keeps reporting what could not be checked this time', () => {
    const first = decide(report(result('a', 'changed')), emptyState(), []);
    const second = decide(
      report(result('a', 'blocked', { reason: 'HTTP 403' })),
      first.state,
      ['a'],
    );
    expect(second.failing).toMatchObject([
      { id: 'a', notCheckedBecause: 'HTTP 403', status: 'changed' },
    ]);
    expect(second.recovered).toEqual([]);
    expect(getFingerprint(second.failing)).toBe(getFingerprint(first.failing));
  });

  it('tells what works again', () => {
    const { failing, recovered } = decide(
      report(result('a', 'ok'), result('b', 'ok')),
      emptyState(),
      ['a'],
    );
    expect(failing).toEqual([]);
    expect(ids(recovered)).toEqual(['a']);
  });
});

describe('the issue', () => {
  it('says what, where and which file, and can be read back', () => {
    const failing = [result('a', 'changed'), result('b', 'changed')];
    const body = composeBody(failing, links);
    expect(body).toContain('- Endpoint: `https://example.com/a`');
    expect(body).toContain('- Read by: `src/a.ts`');
    expect(body).toContain('| `name` | `a text` | `null` |');
    expect(parseMarker(body)).toEqual({
      failing: ['a', 'b'],
      fingerprint: getFingerprint(failing),
    });
    expect(composeTitle(failing)).toBe('External API changed: 2 external APIs');
  });

  it("keeps an API's field names from being Markdown or HTML", () => {
    const found = 'an object with `@someone`, <!-- x -->, a|b\nc';
    const body = composeBody(
      [
        result('a', 'changed', {
          problems: [{ expected: 'a text', found, path: 'x' }],
        }),
      ],
      links,
    );
    expect(body).toContain('`an object with @someone, !-- x --, ab c`');
  });

  it('keeps its fingerprint when only a count differs', () => {
    const withFound = (found: string) =>
      getFingerprint([
        result('a', 'changed', {
          problems: [{ expected: 'a text', found, path: 'x' }],
        }),
      ]);
    expect(withFound('null, in 2 of 9')).toBe(withFound('null, in 3 of 9'));
  });
});

describe('composeSummary', () => {
  it('lists every result and the notes', () => {
    const summary = composeSummary(
      report(result('a', 'ok', { notes: ['New field `x`: null'] })),
    );
    expect(summary).toContain('| ✅ ok | A |');
    expect(summary).toContain('- A: `New field x: null`');
  });
});

describe('parseState', () => {
  it('takes a broken file for an empty state', () => {
    expect(parseState('nope')).toEqual(emptyState());
    expect(parseState('{}')).toEqual(emptyState());
  });
});
