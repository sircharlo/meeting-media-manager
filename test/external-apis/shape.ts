// Compares what an external API answered with what M³ reads from it. Only
// field names, types and the pattern of a text ("99:99:99") ever come out of
// here, never the values: the results go into a public issue.

export interface Findings {
  /** Things to know that break nothing, such as a new field. */
  notes: string[];
  problems: Problem[];
}

export interface Problem {
  expected: string;
  found: string;
  /** Where, such as `items[].congregationMeetings[].name`. */
  path: string;
}

/** Checks one value, adding what's wrong to the findings. */
export type Shape = (value: unknown, path: string, findings: Findings) => void;

const MAX_PATTERN_LENGTH = 40;
const MAX_FIELDS = 25;

export const noFindings = (): Findings => ({ notes: [], problems: [] });

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const at = (path: string, field: string) => (path ? `${path}.${field}` : field);

/** A text's pattern: `19:00:00` as `99:99:99`, `abc-1` as `aaa-9`. */
export const toPattern = (text: string) => {
  const pattern = text
    .slice(0, MAX_PATTERN_LENGTH)
    .replaceAll(/\p{N}/gu, '9')
    .replaceAll(/\p{L}/gu, 'a');
  return text.length > MAX_PATTERN_LENGTH ? `${pattern}…` : pattern;
};

/** What a value is, without its content. */
export const describe = (value: unknown): string => {
  if (value === undefined) return 'nothing (the field is missing)';
  if (value === null) return 'null';
  if (Array.isArray(value)) return `a list of ${value.length}`;
  if (isRecord(value)) {
    const fields = Object.keys(value);
    const more = fields.length > MAX_FIELDS ? ', …' : '';
    return `an object with ${fields.slice(0, MAX_FIELDS).join(', ') || 'no fields'}${more}`;
  }
  if (value === '') return 'an empty text';
  if (typeof value === 'string') return `a text like "${toPattern(value)}"`;
  return `a ${typeof value}`;
};

const check =
  (expected: string, isValid: (value: unknown) => boolean): Shape =>
  (value, path, { problems }) => {
    if (!isValid(value)) {
      problems.push({ expected, found: describe(value), path });
    }
  };

export const text = check(
  'a text',
  (value) => typeof value === 'string' && !!value.trim(),
);
export const textOrEmpty = check(
  'a text, or an empty one',
  (value) => typeof value === 'string',
);
export const number = check('a number', (value) => Number.isFinite(value));
export const boolean = check('true or false', (v) => typeof v === 'boolean');
export const textOrNumber = check(
  'a text or a number',
  (value) => typeof value === 'string' || Number.isFinite(value),
);
export const httpsUrl = check(
  'an https address',
  (value) =>
    typeof value === 'string' && URL.parse(value)?.protocol === 'https:',
);

/** A text in a format, described with an example. */
export const like = (pattern: RegExp, example: string) =>
  check(
    `a text like ${example}`,
    (value) => typeof value === 'string' && pattern.test(value),
  );

export const wholeNumber = (min: number, max: number) =>
  check(
    `a whole number from ${min} to ${max}`,
    (value) =>
      Number.isInteger(value) && Number(value) >= min && Number(value) <= max,
  );

/** A field that can be missing or null, but is as expected when it's there. */
export const optional =
  (shape: Shape): Shape =>
  (value, path, findings) => {
    if (value !== undefined && value !== null) shape(value, path, findings);
  };

/**
 * An object. Its fields are those of the type M³ gives it, so that renaming
 * one there stops this from compiling.
 * @param fields The fields M³ reads.
 * @param others Fields M³ doesn't read, that are known to be there. Any other
 * one is noted: a new field can be how a change starts.
 * @param untyped Fields M³'s type doesn't have.
 */
export const object =
  <T>(
    fields: Partial<Record<keyof T & string, Shape>>,
    others: string[] = [],
    untyped: Record<string, Shape> = {},
  ): Shape =>
  (value, path, findings) => {
    if (!isRecord(value)) {
      findings.problems.push({
        expected: 'an object',
        found: describe(value),
        path,
      });
      return;
    }
    const shapes = Object.entries<Shape | undefined>({ ...fields, ...untyped });
    for (const [field, shape] of shapes) {
      shape?.(value[field], at(path, field), findings);
    }
    const known = new Set([...others, ...shapes.map(([field]) => field)]);
    for (const field of Object.keys(value)) {
      // .NET's type names ($type) say nothing M³ could use.
      if (known.has(field) || field.startsWith('$')) continue;
      findings.notes.push(
        `New field \`${at(path, field)}\`: ${describe(value[field])}`,
      );
    }
  };

/**
 * A list, whose entries all have the same shape. What's wrong with several of
 * them is given once, with how many it concerns.
 * @param shape The shape of an entry.
 * @param options.min How many entries there are at least.
 * @param options.tolerance The share of entries that can be wrong without it
 * being a problem, for the lists M³ drops broken entries from itself.
 */
export const list =
  (shape: Shape, { min = 1, tolerance = 0 } = {}): Shape =>
  (value, path, findings) => {
    if (!Array.isArray(value) || value.length < min) {
      findings.problems.push({
        expected: min ? `a list of at least ${min}` : 'a list',
        found: describe(value),
        path,
      });
      return;
    }

    const wrong = new Map<string, Problem & { entries: number }>();
    const notes = new Set<string>();
    for (const entry of value) {
      const found = noFindings();
      shape(entry, `${path}[]`, found);
      for (const note of found.notes) notes.add(note);
      const seen = new Set<string>();
      for (const problem of found.problems) {
        const key = `${problem.path}|${problem.expected}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const known = wrong.get(key);
        if (known) known.entries++;
        else wrong.set(key, { ...problem, entries: 1 });
      }
    }

    // Two entries can have the same new field with another value.
    const fields = new Set<string>();
    for (const note of notes) {
      const field = note.split(':')[0] ?? note;
      if (!fields.has(field)) findings.notes.push(note);
      fields.add(field);
    }
    for (const { entries, ...problem } of wrong.values()) {
      const share = `in ${entries} of ${value.length}`;
      if (entries / value.length > tolerance) {
        findings.problems.push({
          ...problem,
          found:
            value.length > 1 ? `${problem.found}, ${share}` : problem.found,
        });
      } else {
        findings.notes.push(
          `\`${problem.path}\` isn't ${problem.expected}, but ${problem.found}, ${share}`,
        );
      }
    }
  };
