#!/usr/bin/env node
// The report job of the daily Zoom compatibility check
// (.github/workflows/zoom-compat.yml): acts on what the test job found
// (scripts/zoom-ci/summarize.mjs).
//
//   passed        closes the open zoom-compat issue, once the latest Zoom
//                 passes every check
//   not passed,   starts the workflow once more for the same Zoom version, on
//   1st attempt   a fresh runner: live UI checks have off days, and Zoom's web
//                 client turns test participants away from some runners' IPs
//   failed or     opens a zoom-compat issue with the summary, or comments on
//   setup-failed  the open one when what fails has changed (version or
//   on the last   failures)
//   attempt
//   turned-away   no issue (nothing failed), but this job fails, so the run
//   on the last   shows that the participant checks couldn't run
//   attempt
//
// Environment: GITHUB_TOKEN, GITHUB_REPOSITORY, GITHUB_SERVER_URL,
// GITHUB_RUN_ID, GITHUB_REF_NAME, and from the workflow ZOOM_CI_RESULT,
// ZOOM_CI_SUMMARY, ZOOM_CI_FINGERPRINT, ZOOM_CI_TEST_JOB (the test job's
// result), ZOOM_CI_ATTEMPT, ZOOM_CI_PREVIOUS_RUN, ZOOM_VERSION,
// ZOOM_LATEST_VERSION, ZOOM_LAST_PASSED. ZOOM_CI_PLATFORM: macos for the check
// on macOS (.github/workflows/zoom-compat-macos.yml), which has a label, and so
// an issue, of its own.
//
// --dry-run makes no change: it prints what it would send instead.

const MAX_ATTEMPTS = 2;
const onMac = process.env.ZOOM_CI_PLATFORM === 'macos';
const CHECK = onMac ? 'zoom-compat-macos' : 'zoom-compat';
const SYSTEM = onMac ? 'macOS' : 'Windows';
const LABEL = {
  color: '2D8CFF',
  description: `Found by the daily Zoom compatibility check on ${SYSTEM}`,
  name: CHECK,
};
const WORKFLOW = `${CHECK}.yml`;
const MARKER = new RegExp(
  String.raw`<!-- ${CHECK} result=(\S+) version=(\S+) fingerprint=(\S+) -->`,
  'g',
);

const dryRun = process.argv.includes('--dry-run');
const env = process.env;
const repo = env.GITHUB_REPOSITORY;
const server = env.GITHUB_SERVER_URL || 'https://github.com';
const runUrl = `${server}/${repo}/actions/runs/${env.GITHUB_RUN_ID}`;
const workflowUrl = `${server}/${repo}/actions/workflows/${WORKFLOW}`;
const version = env.ZOOM_VERSION || 'unknown';
const latest = env.ZOOM_LATEST_VERSION || '';
const attempt = Number(env.ZOOM_CI_ATTEMPT || 1);

const api = async (method, path, body) => {
  if (dryRun && method !== 'GET') {
    console.log(
      `[dry run] ${method} ${path}\n${JSON.stringify(body, null, 2)}`,
    );
    return null;
  }
  const response = await fetch(`https://api.github.com/repos/${repo}${path}`, {
    body: body ? JSON.stringify(body) : undefined,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      'X-GitHub-Api-Version': '2022-11-28',
    },
    method,
  });
  if (!response.ok) {
    const error = new Error(
      `${method} ${path}: ${response.status} ${await response.text()}`,
    );
    error.status = response.status;
    throw error;
  }
  return response.status === 204 ? null : response.json();
};

/** The test job's result; a test job that died before summing up failed. */
const readOutcome = () => {
  const result = env.ZOOM_CI_RESULT;
  if (result) {
    return {
      fingerprint: env.ZOOM_CI_FINGERPRINT || 'none',
      result,
      summary: env.ZOOM_CI_SUMMARY || `See the [run log](${runUrl}).`,
    };
  }
  const job = env.ZOOM_CI_TEST_JOB || 'unknown';
  if (job === 'cancelled')
    return { fingerprint: 'none', result: 'cancelled', summary: '' };
  const fingerprint = `test-job-${job}`;
  return {
    fingerprint,
    result: 'setup-failed',
    summary: [
      `### ⚠️ Zoom ${version}: the test job stopped before it could sum up`,
      '',
      `Its result: ${job}. See the [run log](${runUrl}).`,
      '',
      `<!-- ${CHECK} result=setup-failed version=${version} fingerprint=${fingerprint} -->`,
    ].join('\n'),
  };
};

const openIssue = async () => {
  const issues = await api(
    'GET',
    `/issues?labels=${LABEL.name}&state=open&per_page=10`,
  );
  return issues.find((issue) => !issue.pull_request) ?? null;
};

/** The last summary marker in the issue and its comments. */
const lastMarker = async (issue) => {
  const comments = await api(
    'GET',
    `/issues/${issue.number}/comments?per_page=100`,
  );
  const texts = [
    issue.body ?? '',
    ...comments.map((comment) => comment.body ?? ''),
  ];
  const markers = texts.flatMap((text) => [...text.matchAll(MARKER)]);
  const last = markers.at(-1);
  return last
    ? { fingerprint: last[3], result: last[1], version: last[2] }
    : null;
};

const ensureLabel = async () => {
  try {
    await api('POST', '/labels', LABEL);
  } catch (error) {
    // 422: it exists already.
    if (error.status !== 422) throw error;
  }
};

const retry = async () => {
  await api('POST', `/actions/workflows/${WORKFLOW}/dispatches`, {
    inputs: {
      attempt: String(attempt + 1),
      force: 'true',
      'previous-run': runUrl,
      'zoom-version': version,
    },
    ref: env.GITHUB_REF_NAME,
  });
  console.log(
    `Started attempt ${attempt + 1} of the check for Zoom ${version} on a fresh runner.`,
  );
};

const closeIssue = async () => {
  if (latest && version !== latest) {
    console.log(
      `Zoom ${version} passed, but it isn't the latest (${latest}): the open issue stays open.`,
    );
    return;
  }
  const issue = await openIssue();
  if (!issue) {
    console.log(`Zoom ${version} passed every check.`);
    return;
  }
  await api('POST', `/issues/${issue.number}/comments`, {
    body: `✅ Zoom ${version} passed every check ([run](${runUrl})), so this is fixed.`,
  });
  await api('PATCH', `/issues/${issue.number}`, {
    state: 'closed',
    state_reason: 'completed',
  });
  console.log(`Zoom ${version} passed every check: closed #${issue.number}.`);
};

const fileIssue = async (summary, fingerprint) => {
  const firstAttempt = env.ZOOM_CI_PREVIOUS_RUN
    ? ` This was a second attempt, on a fresh runner: the [first one](${env.ZOOM_CI_PREVIOUS_RUN}) didn't pass either.`
    : '';
  const issue = await openIssue();
  if (!issue) {
    await ensureLabel();
    const latestNote =
      latest && latest !== version ? ` (the latest is ${latest})` : '';
    const body = [
      `The daily Zoom compatibility check found a problem with **Zoom ${version}** for ${SYSTEM}${latestNote}. The last version that passed every check: ${env.ZOOM_LAST_PASSED || 'none recorded yet'}.${firstAttempt}`,
      '',
      summary,
      '',
      '---',
      '',
      `Kept up to date by the [Zoom compatibility check](${workflowUrl}): it comments here when what fails changes, and closes this issue once the latest Zoom passes every check. To check again now, run that workflow with **force**.`,
    ].join('\n');
    const created = await api('POST', '/issues', {
      body,
      labels: [LABEL.name, 'bug'],
      title: onMac
        ? `Zoom ${version} for macOS compatibility check failed`
        : `Zoom ${version} compatibility check failed`,
    });
    // Only its number, not text from the API.
    const number = Number(created?.number);
    console.log(
      Number.isInteger(number) ? `Opened #${number}.` : 'Opened an issue.',
    );
    return;
  }
  const last = await lastMarker(issue);
  if (last?.version === version && last.fingerprint === fingerprint) {
    console.log(
      `#${issue.number} already reports these failures with Zoom ${version}.`,
    );
    return;
  }
  await api('POST', `/issues/${issue.number}/comments`, {
    body: [`What fails has changed.${firstAttempt}`, '', summary].join('\n'),
  });
  console.log(`Commented on #${issue.number}.`);
};

const { fingerprint, result, summary } = readOutcome();
console.log(`Zoom ${version}, attempt ${attempt}: ${result}`);

if (result === 'cancelled') {
  console.log('The test job was cancelled: nothing to report.');
} else if (result === 'passed') {
  await closeIssue();
} else if (attempt < MAX_ATTEMPTS) {
  await retry();
} else if (result === 'turned-away') {
  console.log(
    `::error::Zoom's web client turned the test participants away on ${attempt} runners in a row, so the checks that need them couldn't run (everything else passed). The next scheduled run tries again.`,
  );
  process.exitCode = 1;
} else {
  await fileIssue(summary, fingerprint);
}
