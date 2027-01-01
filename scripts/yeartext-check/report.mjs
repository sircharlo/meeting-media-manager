#!/usr/bin/env node
// Acts on what the monthly check of the yeartext found
// (.github/workflows/yeartext-check.yml; compare.mjs writes the report).
//
//   summary   writes the results to the job summary. Fails when no language
//             could be checked: that says nothing about M³, but the check
//             needs a look.
//   issue     opens a yeartext issue when a language looks different, keeps
//             it up to date, and closes it once all it reports match again
//
// Environment: YEARTEXT_REPORT (the results), and for `issue` GITHUB_TOKEN,
// GITHUB_REPOSITORY, GITHUB_SERVER_URL and GITHUB_RUN_ID.
//
// --dry-run makes no change on GitHub: it prints what it would send instead.

import { appendFileSync, readFileSync } from 'node:fs';

import { createGitHub } from '../lib/github-issues.mjs';
import {
  composeBody,
  composeSummary,
  composeTitle,
  decide,
  getFingerprint,
  parseMarker,
} from './outcome.mjs';

const LABEL = {
  color: '5319E7',
  description: 'Found by the monthly check of the yeartext',
  name: 'yeartext',
};
const WORKFLOW = 'yeartext-check.yml';

const env = process.env;
const [command] = process.argv.slice(2);
const report = JSON.parse(readFileSync(env.YEARTEXT_REPORT, 'utf8'));

const writeSummary = () => {
  const summary = composeSummary(report);
  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, summary);
  else console.log(summary);
  const unchecked = report.languages.filter(
    ({ status }) => status === 'unchecked',
  );
  if (unchecked.length) {
    console.log(
      `::warning::Not checked: ${unchecked.map(({ name }) => name).join(', ')}`,
    );
  }
  if (unchecked.length === report.languages.length) process.exitCode = 1;
};

const updateIssue = async (github) => {
  const repo = env.GITHUB_REPOSITORY;
  const server = env.GITHUB_SERVER_URL || 'https://github.com';
  const links = {
    checkedAt: report.checkedAt,
    runUrl: `${server}/${repo}/actions/runs/${env.GITHUB_RUN_ID}`,
    versions: report.versions,
    workflowUrl: `${server}/${repo}/actions/workflows/${WORKFLOW}`,
  };
  const issue = await github.findOpenIssue(LABEL.name);
  const marker = parseMarker(issue?.body);
  const outcome = decide(report, marker?.failing ?? []);
  const { failing, pending, recovered } = outcome;

  if (!failing.length) {
    // Without its marker, there's no telling what the issue is about.
    if (issue && marker && !pending.length) {
      await github.comment(
        issue.number,
        `✅ M³ shows the yeartext as JW Library does again in every language reported here ([run](${links.runUrl})), so this is fixed.`,
      );
      await github.closeIssue(issue.number);
      console.log(`Closed #${issue.number}.`);
    } else {
      console.log('Nothing new to report.');
    }
    return;
  }

  const title = composeTitle(failing);
  const body = composeBody(outcome, links);
  if (!issue) {
    await github.ensureLabel(LABEL);
    await github.createIssue({ body, labels: [LABEL.name, 'bug'], title });
    console.log('Opened an issue.');
    return;
  }
  // Every time, so that it says when it was last checked.
  await github.updateIssue(issue.number, { body, title });
  if (marker?.fingerprint === getFingerprint(failing)) {
    console.log(`#${issue.number} already reports this.`);
    return;
  }
  const matching = recovered.map(({ name }) => name).join(', ');
  await github.comment(
    issue.number,
    [
      `What differs has changed ([run](${links.runUrl})): the description above is up to date.`,
      '',
      `- Different now: ${failing.map(({ name }) => name).join(', ')}`,
      ...(matching ? [`- Matches again: ${matching}`] : []),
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
