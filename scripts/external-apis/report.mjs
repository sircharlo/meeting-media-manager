#!/usr/bin/env node
// Acts on what the weekly check of the external APIs found
// (.github/workflows/external-apis.yml; test/external-apis writes the report).
//
//   summary   writes the results to the job summary
//   issue     opens an external-api issue, updates it or closes it:
//               changed      opens it, or updates it (with a comment when
//                            what fails is different)
//               unreachable  the same, but only after 3 runs in a row over at
//                            least 2 weeks
//               blocked      never: the site refused this runner, which says
//                            nothing about M³
//             It's closed once everything it reports is seen to work.
//
// Environment: EXTERNAL_APIS_REPORT (the results), and for `issue`
// EXTERNAL_APIS_STATE (what the last run left, if anything),
// EXTERNAL_APIS_NEW_STATE (where to leave it for the next one), GITHUB_TOKEN,
// GITHUB_REPOSITORY, GITHUB_SERVER_URL and GITHUB_RUN_ID.
//
// --dry-run makes no change on GitHub: it prints what it would send instead.

import {
  appendFileSync,
  existsSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';

import { createGitHub } from '../lib/github-issues.mjs';
import {
  composeBody,
  composeSummary,
  composeTitle,
  decide,
  emptyState,
  getFingerprint,
  parseMarker,
  parseState,
} from './outcome.mjs';

const LABEL = {
  color: 'D4A017',
  description: 'Found by the weekly check of the external APIs',
  name: 'external-api',
};
const WORKFLOW = 'external-apis.yml';

const env = process.env;
const [command] = process.argv.slice(2);
const report = JSON.parse(readFileSync(env.EXTERNAL_APIS_REPORT, 'utf8'));

const writeSummary = () => {
  const summary = composeSummary(report);
  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, summary);
  else console.log(summary);
  const blocked = report.checks.filter(({ status }) => status === 'blocked');
  if (blocked.length) {
    console.log(
      `::warning::Refused by the site, so not checked: ${blocked.map(({ title }) => title).join('; ')}`,
    );
  }
};

const closeIssue = async (github, issue, runUrl) => {
  await github.comment(
    issue.number,
    `✅ M³'s code can read every API reported here again ([run](${runUrl})), so this is fixed.`,
  );
  await github.closeIssue(issue.number);
  console.log(`Closed #${issue.number}.`);
};

const updateIssue = async (github) => {
  const repo = env.GITHUB_REPOSITORY;
  const server = env.GITHUB_SERVER_URL || 'https://github.com';
  const links = {
    checkedAt: report.checkedAt,
    runUrl: `${server}/${repo}/actions/runs/${env.GITHUB_RUN_ID}`,
    workflowUrl: `${server}/${repo}/actions/workflows/${WORKFLOW}`,
  };
  const issue = await github.findOpenIssue(LABEL.name);
  const marker = parseMarker(issue?.body);
  const previous = existsSync(env.EXTERNAL_APIS_STATE ?? '')
    ? parseState(readFileSync(env.EXTERNAL_APIS_STATE, 'utf8'))
    : emptyState();
  const { failing, recovered, state } = decide(
    report,
    previous,
    marker?.failing ?? [],
  );
  if (env.EXTERNAL_APIS_NEW_STATE) {
    writeFileSync(env.EXTERNAL_APIS_NEW_STATE, JSON.stringify(state, null, 2));
  }

  if (!failing.length) {
    // Without its marker, there's no telling what the issue is about.
    if (issue && marker) await closeIssue(github, issue, links.runUrl);
    else console.log('Nothing to report.');
    return;
  }

  const title = composeTitle(failing);
  const body = composeBody(failing, links);
  if (!issue) {
    await github.ensureLabel(LABEL);
    const created = await github.createIssue({
      body,
      labels: [LABEL.name, 'bug'],
      title,
    });
    // Only its number, not text from the API.
    const number = Number(created?.number);
    console.log(
      Number.isInteger(number) ? `Opened #${number}.` : 'Opened an issue.',
    );
    return;
  }

  // Every time, so that it says when it was last checked (and doesn't look
  // abandoned).
  await github.updateIssue(issue.number, { body, title });
  if (marker?.fingerprint === getFingerprint(failing)) {
    console.log(`#${issue.number} already reports this.`);
    return;
  }
  const nowWorks = recovered.map((check) => check.title).join(', ');
  await github.comment(
    issue.number,
    [
      `What fails has changed ([run](${links.runUrl})): the description above is up to date.`,
      '',
      `- Now failing: ${failing.map((check) => check.title).join(', ')}`,
      ...(nowWorks ? [`- Works again: ${nowWorks}`] : []),
    ].join('\n'),
  );
  console.log(`Commented on #${issue.number}.`);
};

if (command === 'summary') {
  writeSummary();
} else if (command === 'issue') {
  await updateIssue(
    createGitHub({
      dryRun: process.argv.includes('--dry-run'),
      repo: env.GITHUB_REPOSITORY,
      token: env.GITHUB_TOKEN,
    }),
  );
} else {
  throw new Error('Usage: report.mjs summary | issue [--dry-run]');
}
