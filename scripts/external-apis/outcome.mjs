// What the weekly check of the external APIs does with its results: which of
// them belong in the issue, and what it says. No request is sent from here
// (see report.mjs).

import { createHash } from 'node:crypto';

/** A site can be down for a while: only this long is worth an issue. */
export const UNREACHABLE_RUNS = 3;
export const UNREACHABLE_DAYS = 14;

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_ROWS = 20;
const MAX_TEXT = 300;
const MARKER = /<!-- external-apis failing=([\w,-]*) fingerprint=(\w+) -->/;

const ICONS = {
  blocked: '🚫',
  changed: '❌',
  error: '💥',
  ok: '✅',
  skipped: '⏭️',
  unreachable: '⚠️',
};

/**
 * Some of it is field names other people's servers chose, so it's kept from
 * being Markdown, HTML or a mention.
 */
const code = (text) => {
  const clean = String(text)
    .replaceAll(/[\r\n]+/g, ' ')
    .replaceAll(/[`<>|]/g, '')
    .trim();
  if (!clean) return '`(the whole answer)`';
  const isCut = clean.length > MAX_TEXT;
  const shown = isCut ? clean.slice(0, MAX_TEXT) + '…' : clean;
  return `\`${shown}\``;
};

export const emptyState = () => ({ reported: {}, unreachable: {} });

/** A state read from a file: whatever isn't as expected counts as empty. */
export const parseState = (text) => {
  try {
    const { reported, unreachable } = JSON.parse(text);
    return { reported: reported ?? {}, unreachable: unreachable ?? {} };
  } catch {
    return emptyState();
  }
};

export const parseMarker = (body) => {
  const match = MARKER.exec(body ?? '');
  if (!match) return null;
  return {
    failing: match[1].split(',').filter(Boolean),
    fingerprint: match[2],
  };
};

/** How long each API has been unreachable, this run included. */
const countUnreachable = (checks, previous, now) => {
  const unreachable = {};
  for (const { id, status } of checks) {
    const known = previous[id];
    if (status === 'unreachable') {
      unreachable[id] = {
        runs: (known?.runs ?? 0) + 1,
        since: known?.since ?? now.toISOString(),
      };
    } else if (known && ['blocked', 'error', 'skipped'].includes(status)) {
      // Says nothing about whether it's back.
      unreachable[id] = known;
    }
  }
  return unreachable;
};

const isUnreachableForLong = (entry, now) =>
  !!entry &&
  entry.runs >= UNREACHABLE_RUNS &&
  now.getTime() - Date.parse(entry.since) >= UNREACHABLE_DAYS * DAY_MS;

/**
 * Picks what belongs in the issue: what changed, what has been unreachable
 * for long, and what the issue already reports until it's seen to work.
 * @param report The results (written by test/external-apis).
 * @param previous The state the last run left.
 * @param reportedIds What the open issue reports, none without an issue.
 * @param now
 */
export const decide = (report, previous, reportedIds, now = new Date()) => {
  const unreachable = countUnreachable(
    report.checks,
    previous.unreachable,
    now,
  );
  const failing = [];
  for (const check of report.checks) {
    const { id, status } = check;
    if (
      status === 'changed' ||
      (status === 'unreachable' && isUnreachableForLong(unreachable[id], now))
    ) {
      failing.push({ ...check, since: unreachable[id]?.since });
    } else if (status !== 'ok' && reportedIds.includes(id)) {
      const before = previous.reported[id];
      failing.push({
        ...check,
        ...before,
        notCheckedBecause: check.reason || status,
      });
    }
  }
  const recovered = report.checks.filter(
    ({ id, status }) => status === 'ok' && reportedIds.includes(id),
  );
  const reported = Object.fromEntries(
    failing.map((check) => [
      check.id,
      { ...check, notCheckedBecause: undefined },
    ]),
  );
  return { failing, recovered, state: { reported, unreachable } };
};

/** The same failures give the same value, whatever the counts and types. */
export const getFingerprint = (failing) => {
  const facts = failing
    .map(({ id, problems, status }) => [
      id,
      status,
      ...problems.map(({ expected, path }) => `${path}: ${expected}`).sort(),
    ])
    .sort(([a], [b]) => a.localeCompare(b));
  return createHash('sha256')
    .update(JSON.stringify(facts))
    .digest('hex')
    .slice(0, 12);
};

const describeProblems = (problems) => {
  if (!problems.length) return [];
  const rows = problems
    .slice(0, MAX_ROWS)
    .map(
      ({ expected, found, path }) =>
        `| ${code(path)} | ${code(expected)} | ${code(found)} |`,
    );
  const more = problems.length - MAX_ROWS;
  return [
    '',
    '| Where | Expected | Found |',
    '| --- | --- | --- |',
    ...rows,
    ...(more > 0 ? ['', `And ${more} more.`] : []),
  ];
};

const describeNotes = (notes) =>
  notes.length
    ? [
        '',
        'Also seen:',
        '',
        ...notes.slice(0, MAX_ROWS).map((n) => `- ${code(n)}`),
      ]
    : [];

const describeFailure = (check) => [
  `### ${ICONS[check.status]} ${check.title}`,
  '',
  `- Endpoint: ${code(check.endpoint)}`,
  `- Read by: ${check.readBy.map(code).join(', ')}`,
  ...(check.reason ? [`- What happened: ${code(check.reason)}`] : []),
  ...(check.since
    ? [`- No usable answer since ${check.since.slice(0, 10)}`]
    : []),
  ...(check.notCheckedBecause
    ? [
        `- As last seen: this time it couldn't be checked (${code(check.notCheckedBecause)})`,
      ]
    : []),
  ...describeProblems(check.problems),
  ...describeNotes(check.notes),
  '',
];

export const composeTitle = (failing) => {
  const [first] = failing;
  const changed = failing.some(({ status }) => status === 'changed');
  const what =
    failing.length === 1 ? first.title : `${failing.length} external APIs`;
  return changed
    ? `External API changed: ${what}`
    : `External API unreachable: ${what}`;
};

export const composeBody = (failing, { checkedAt, runUrl, workflowUrl }) =>
  [
    "The weekly check of the APIs M³ depends on found answers M³ can't use as they are. M³ may need a change: start from the file that reads them.",
    '',
    ...failing.flatMap(describeFailure),
    '---',
    '',
    `Last checked ${checkedAt.slice(0, 10)} ([run](${runUrl})). Kept up to date by the [External API check](${workflowUrl}): it comments here when what fails changes, and closes this issue once every API above works with M³'s code. To check again now, run that workflow. Only field names and types are shown, never what the fields hold.`,
    '',
    `<!-- external-apis failing=${failing.map(({ id }) => id).join(',')} fingerprint=${getFingerprint(failing)} -->`,
  ].join('\n');

export const composeSummary = (report) => {
  const rows = report.checks.map(
    ({ problems, reason, status, title }) =>
      `| ${ICONS[status]} ${status} | ${title} | ${reason ? code(reason) : problems.map(({ path }) => code(path)).join(', ')} |`,
  );
  const notes = report.checks.flatMap(({ notes: found, title }) =>
    found.map((note) => `- ${title}: ${code(note)}`),
  );
  return [
    '## External APIs',
    '',
    '| Result | API | Details |',
    '| --- | --- | --- |',
    ...rows,
    ...(notes.length ? ['', '### Notes (nothing broken)', '', ...notes] : []),
    '',
  ].join('\n');
};
