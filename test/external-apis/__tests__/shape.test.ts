import type { MeetingLanguage } from 'src/types';

import { describe, expect, it } from 'vitest';

import {
  describe as describeValue,
  like,
  list,
  noFindings,
  number,
  object,
  optional,
  type Shape,
  text,
  toPattern,
} from '../shape';

const check = (value: unknown, shape: Shape) => {
  const findings = noFindings();
  shape(value, '', findings);
  return findings;
};

const language = object<MeetingLanguage>({ code: text, languageGuid: text }, [
  'name',
]);
const good = { code: 'E', languageGuid: 'x', name: 'English' };

describe('what a value is said to be', () => {
  it('never gives the values', () => {
    expect(toPattern('19:00:00')).toBe('99:99:99');
    expect(describeValue('Élan 7 Road')).toBe('a text like "aaaa 9 aaaa"');
    expect(describeValue({ phoneNumber: '555' })).toBe(
      'an object with phoneNumber',
    );
    expect(describeValue(['a'])).toBe('a list of 1');
    expect(describeValue(42)).toBe('a number');
  });
});

describe('object', () => {
  it('accepts what M³ reads', () => {
    expect(check(good, language)).toEqual(noFindings());
  });

  it('reports a renamed field, and notes its new name', () => {
    const { languageGuid, ...rest } = good;
    const { notes, problems } = check(
      { ...rest, languageId: languageGuid },
      language,
    );
    expect(problems).toEqual([
      {
        expected: 'a text',
        found: 'nothing (the field is missing)',
        path: 'languageGuid',
      },
    ]);
    expect(notes).toEqual(['New field `languageId`: a text like "a"']);
  });

  it('only notes a new field, and not .NET type names', () => {
    expect(check({ $type: 'A.B', future: null, ...good }, language)).toEqual({
      notes: ['New field `future`: null'],
      problems: [],
    });
  });

  it('reports an answer of another kind', () => {
    expect(check([good], language).problems).toEqual([
      { expected: 'an object', found: 'a list of 1', path: '' },
    ]);
  });
});

describe('optional', () => {
  it('only checks what is there', () => {
    const time = optional(like(/^\d\d:\d\d$/, '19:00'));
    expect(check(undefined, time).problems).toEqual([]);
    expect(check(null, time).problems).toEqual([]);
    expect(check('7 pm', time).problems).toEqual([
      { expected: 'a text like 19:00', found: 'a text like "9 aa"', path: '' },
    ]);
  });
});

describe('list', () => {
  it('reports an empty list', () => {
    expect(check([], list(number)).problems[0]?.expected).toBe(
      'a list of at least 1',
    );
  });

  it('gives a problem of several entries once', () => {
    expect(check([1, 'a', 'b', 4], list(number)).problems).toEqual([
      {
        expected: 'a number',
        found: 'a text like "a", in 2 of 4',
        path: '[]',
      },
    ]);
  });

  it('only notes a few broken entries, where M³ drops them', () => {
    const numbers = [...Array.from({ length: 19 }, (_, i) => i), null];
    const { notes, problems } = check(
      numbers,
      list(number, { tolerance: 0.1 }),
    );
    expect(problems).toEqual([]);
    expect(notes).toEqual(["`[]` isn't a number, but null, in 1 of 20"]);
  });
});
