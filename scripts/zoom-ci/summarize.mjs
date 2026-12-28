#!/usr/bin/env node
// Sums up one run of the daily Zoom compatibility check
// (.github/workflows/zoom-compat.yml): the setup steps' outcomes and what each
// live Zoom suite reported (test/zoom-live/ci-reporter.ts writes
// <ZOOM_CI_DIR>/private/reports/<suite>.json). Writes a Markdown summary, with
// the test meeting's ID, passcode and host key blanked out, to the job summary,
// to <ZOOM_CI_DIR>/public/summary.md and to the step's outputs, with:
//
//   result       passed | failed | setup-failed | turned-away
//   fingerprint  what failed, hashed: the same failures give the same value
//   summary      the Markdown (for the issue the report job opens)
//
// turned-away: nothing failed, but Zoom's web client turned the test
// participants away, so the checks that need them couldn't run.
//
// Environment: ZOOM_CI_DIR (default $RUNNER_TEMP/zoom-ci), ZOOM_VERSION,
// ZOOM_CI_SETUP (JSON: setup step id -> outcome), ZOOM_CI_ATTEMPT,
// ZOOM_CI_RUN_URL, and ZOOM_TEST_MEETING_ID / ZOOM_TEST_PASSCODE /
// ZOOM_TEST_HOST_KEY to blank out. ZOOM_CI_PLATFORM: macos for the check on
// macOS (.github/workflows/zoom-compat-macos.yml).

import { createHash, randomUUID } from 'node:crypto';
import {
  appendFileSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';

const onMac = process.env.ZOOM_CI_PLATFORM === 'macos';
const CHECK = onMac ? 'zoom-compat-macos' : 'zoom-compat';
const ZOOM = onMac ? 'Zoom for macOS' : 'Zoom';

// The live suites, in the order the workflow runs them.
const SUITES = [
  ...(onMac
    ? [{ id: 'mac', title: 'Sharing and edge cases' }]
    : [
        { id: 'share', title: 'Sharing the media window' },
        { id: 'edge', title: 'Edge cases' },
      ]),
  { id: 'startup', title: 'Startup check' },
  { id: 'actions', title: 'Every action, with a test participant' },
  { id: 'hand', title: 'Raised hands' },
];

// The workflow's setup steps (their outcome: success, failure, cancelled or
// skipped), in order.
const SETUP_STEPS = [
  { id: 'devices', title: 'Prepare the runner (screen, sound card, camera)' },
  { id: 'install', title: 'Install Zoom' },
  { id: 'deps', title: "Install M³'s dependencies" },
  { id: 'helper', title: "Start M³'s Zoom helper" },
  { id: 'start', title: 'Start Zoom' },
  { id: 'join', title: 'Join the test meeting as a guest' },
  { id: 'claim', title: 'Claim host with the host key' },
];

const MAX_ERROR_CHARS = 4000;
const MAX_SUMMARY_CHARS = 60_000;

const ciDir =
  process.env.ZOOM_CI_DIR || join(process.env.RUNNER_TEMP ?? '.', 'zoom-ci');
const version = process.env.ZOOM_VERSION || 'unknown';
const attempt = process.env.ZOOM_CI_ATTEMPT || '1';
const runUrl = process.env.ZOOM_CI_RUN_URL || '';

const readJson = (file, fallback) => {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
};

const parseSetup = (text) => {
  try {
    return JSON.parse(text || '{}');
  } catch {
    return {};
  }
};
const setup = parseSetup(process.env.ZOOM_CI_SETUP);

const secrets = [
  process.env.ZOOM_TEST_MEETING_ID,
  process.env.ZOOM_TEST_PASSCODE,
  process.env.ZOOM_TEST_HOST_KEY,
]
  .map((value) => value ?? '')
  .filter((value) => value.trim());
const meetingDigits = (process.env.ZOOM_TEST_MEETING_ID ?? '').replaceAll(
  /\D/g,
  '',
);
// Zoom spaces meeting IDs out ("123 4567 8901").
const spacedMeetingId = meetingDigits
  ? new RegExp(meetingDigits.split('').join(String.raw`[\s-]*`), 'g')
  : null;

/** Blanks the test meeting's ID, passcode and host key out of text. */
const scrub = (text) => {
  let clean = String(text ?? '');
  for (const secret of secrets) clean = clean.replaceAll(secret, '***');
  if (spacedMeetingId) clean = clean.replaceAll(spacedMeetingId, '***');
  return clean;
};

const escapeHtml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const truncate = (text, max) =>
  text.length > max
    ? `${text.slice(0, max)}\n… (${text.length - max} more characters)`
    : text;

/** A fenced code block that the text can't close early. */
const codeBlock = (text) => {
  const longestRun = Math.max(
    0,
    ...(text.match(/`+/g) ?? []).map((run) => run.length),
  );
  const fence = '`'.repeat(Math.max(3, longestRun + 1));
  return `${fence}text\n${text}\n${fence}`;
};

/** What one suite's report says: counts, failures and skip notes. */
const readSuite = (suite) => {
  const report = readJson(
    join(ciDir, 'private', 'reports', `${suite.id}.json`),
    null,
  );
  if (!report) return { ...suite, missing: true };
  const failures = [];
  const add = (name, errors) =>
    failures.push({
      errors: errors.length ? errors : ['(no error message)'],
      name,
    });
  for (const error of report.unhandledErrors ?? [])
    add('Unhandled error', [error]);
  const tests = [];
  for (const module of report.modules ?? []) {
    if (module.errors?.length)
      add(`${module.file} (while loading)`, module.errors);
    for (const hook of module.suites ?? [])
      add(`${hook.name} (beforeAll/afterAll)`, hook.errors);
    tests.push(...(module.tests ?? []));
  }
  for (const test of tests.filter((t) => t.state === 'failed'))
    add(test.name, test.errors ?? []);
  const skipped = tests.filter((t) => t.state === 'skipped');
  return {
    ...suite,
    failures,
    passed: tests.filter((t) => t.state === 'passed').length,
    skipNotes: [...new Set(skipped.map((t) => t.note).filter(Boolean))],
    skipped: skipped.length,
    turnedAway: tests.some((t) => t.turnedAway),
  };
};

const failedSetup = SETUP_STEPS.find((step) => setup[step.id] !== 'success');
const suites = SUITES.map(readSuite);

const failures = [];
if (!failedSetup) {
  for (const suite of suites) {
    if (suite.missing) {
      failures.push({
        errors: [
          'No report: the suite crashed, timed out or never started. See its step in the run log.',
        ],
        name: '(the whole suite)',
        suite: suite.title,
      });
    } else {
      failures.push(
        ...suite.failures.map((failure) => ({
          ...failure,
          suite: suite.title,
        })),
      );
    }
  }
  if (!failures.length && suites.every((suite) => !suite.passed)) {
    failures.push({
      errors: [
        'Every test was skipped: is ZOOM_TEST_MEETING_ID set for the test steps?',
      ],
      name: '(no test ran)',
      suite: 'All suites',
    });
  }
}
const turnedAway = suites.some((suite) => suite.turnedAway);

const result = (() => {
  if (failedSetup) return 'setup-failed';
  if (failures.length) return 'failed';
  if (turnedAway) return 'turned-away';
  return 'passed';
})();

const fingerprintSource = failedSetup
  ? [`setup:${failedSetup.id}`]
  : [
      ...new Set(
        failures.map((failure) => `${failure.suite}: ${failure.name}`),
      ),
    ].sort((a, b) => a.localeCompare(b, 'en'));
const fingerprint = createHash('sha256')
  .update(fingerprintSource.join('\n'))
  .digest('hex')
  .slice(0, 12);

const headline = (() => {
  switch (result) {
    case 'passed':
      return `✅ ${ZOOM} ${version} passed every check`;
    case 'setup-failed':
      return `⚠️ ${ZOOM} ${version}: setup failed at "${failedSetup.title}"`;
    case 'turned-away':
      return `⚠️ ${ZOOM} ${version}: no failures, but Zoom turned the test participants away, so the checks that need them couldn't run`;
    default:
      return `❌ ${ZOOM} ${version}: ${failures.length} check${failures.length === 1 ? '' : 's'} failed`;
  }
})();

const outcomeIcon = (outcome) => {
  if (outcome === 'success') return '✅';
  if (outcome === 'failure') return '❌';
  return `– (${outcome ?? 'not run'})`;
};

const suiteRow = (suite) => {
  if (failedSetup) return `| ${suite.title} | – | – | – |`;
  if (suite.missing) return `| ${suite.title} | – | no report | – |`;
  const turned = suite.turnedAway ? ' (participants turned away)' : '';
  return `| ${suite.title} | ${suite.passed} | ${suite.failures.length} | ${suite.skipped}${turned} |`;
};

const lines = [
  `### ${headline}`,
  '',
  '| Setup | |',
  '|---|---|',
  ...SETUP_STEPS.map(
    (step) => `| ${step.title} | ${outcomeIcon(setup[step.id])} |`,
  ),
  '',
  '| Suite | Passed | Failed | Skipped |',
  '|---|---:|---:|---:|',
  ...suites.map(suiteRow),
  '',
];

if (failures.length) {
  lines.push('#### Failures', '');
  for (const failure of failures) {
    const text = truncate(scrub(failure.errors.join('\n\n')), MAX_ERROR_CHARS);
    lines.push(
      `<details open><summary><b>${escapeHtml(scrub(failure.suite))}</b> › ${escapeHtml(scrub(failure.name))}</summary>`,
      '',
      codeBlock(text),
      '',
      '</details>',
      '',
    );
  }
}

const skipNotes = suites.flatMap(
  (suite) =>
    suite.skipNotes?.map((note) => `- ${suite.title}: ${scrub(note)}`) ?? [],
);
if (skipNotes.length && !failedSetup) {
  lines.push(
    '<details><summary>Skipped on this runner</summary>',
    '',
    ...skipNotes,
    '',
    '</details>',
    '',
  );
}

const artifact = onMac
  ? `Logs, reports and what Zoom showed are in the run's encrypted \`${CHECK}-private-${version}\` artifact (see test/zoom-live/README.md).`
  : `Screenshots, logs and Zoom's UI Automation tree are in the run's encrypted \`${CHECK}-private-${version}\` artifact (7-Zip, password: the \`ZOOM_CI_ARTIFACT_KEY\` secret).`;
const marker = `<!-- ${CHECK} result=${result} version=${version} fingerprint=${fingerprint} -->`;
const runLink = runUrl ? `[Run log](${runUrl})` : 'Run log';
lines.push(`${runLink}, attempt ${attempt}. ${artifact}`, '', marker);

let summary = lines.join('\n');
if (summary.length > MAX_SUMMARY_CHARS) {
  summary = `${summary.slice(0, MAX_SUMMARY_CHARS)}\n\n… (cut short: see the run log)\n\n${marker}`;
}

const publicDir = join(ciDir, 'public');
mkdirSync(publicDir, { recursive: true });
writeFileSync(join(publicDir, 'summary.md'), `${summary}\n`);
writeFileSync(
  join(publicDir, 'result.json'),
  `${JSON.stringify({ attempt, fingerprint, result, version }, null, 2)}\n`,
);
if (process.env.GITHUB_STEP_SUMMARY)
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${summary}\n`);
if (process.env.GITHUB_OUTPUT) {
  const delimiter = `ZOOM_COMPAT_${randomUUID()}`;
  appendFileSync(
    process.env.GITHUB_OUTPUT,
    `result=${result}\nfingerprint=${fingerprint}\nsummary<<${delimiter}\n${summary}\n${delimiter}\n`,
  );
}
console.log(summary);
