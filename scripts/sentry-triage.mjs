#!/usr/bin/env node

// Sentry triage for M³'s project, so a pass is one command instead of a
// throwaway script per session: list the unresolved issues, tally one issue's
// events by release and by function, comment, and resolve an issue against the
// commit that fixed it.
//
// Auth: SENTRY_AUTH_TOKEN from the environment, else the `SENTRY_AUTH_TOKEN=`
// line of `.env.sentry` in the repo root. That file holds a token: never
// commit it, never print it. SENTRY_ORG and SENTRY_PROJECT override the
// defaults (jw-projects / mmm-v2).
//
//   node scripts/sentry-triage.mjs list [--query <sentry search>] [--limit N]
//   node scripts/sentry-triage.mjs tally <issue> [--days N] [--max-events N]
//   node scripts/sentry-triage.mjs comment <issue> --text "..."
//   node scripts/sentry-triage.mjs resolve-commit <issue> <sha> [--repository owner/repo]
//   node scripts/sentry-triage.mjs --help
//
// <issue> is a short ID (MMM-V2-3PP) or a numeric issue ID.

import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ENV_FILE = join(ROOT, '.env.sentry');
const API = 'https://sentry.io/api/0';
const ORG = process.env.SENTRY_ORG ?? 'jw-projects';
const PROJECT = process.env.SENTRY_PROJECT ?? 'mmm-v2';
const DEFAULT_REPOSITORY = 'sircharlo/meeting-media-manager';
const PAGE_SIZE = 100;

const HELP = `Sentry triage for ${ORG}/${PROJECT}.

Usage:
  node scripts/sentry-triage.mjs list [--query <sentry search>] [--limit N]
      Unresolved issues: short ID, title, event and user counts, last seen.
      Defaults to the newest 25; --query takes Sentry's search syntax
      (e.g. "level:error release:latest").

  node scripts/sentry-triage.mjs tally <issue> [--days N] [--max-events N]
      One issue's events (default: last 14 days, up to 400) grouped by release
      and by contexts.fn.name, so a fix or a new errcode stands out.

  node scripts/sentry-triage.mjs comment <issue> --text "..."
      Posts a note on the issue (what was found, or the fix and its commit).

  node scripts/sentry-triage.mjs resolve-commit <issue> <sha> [--repository owner/repo]
      Resolves the issue against <sha>. Sentry silently ignores inCommit on
      an issue that is already resolved, so this puts it back to unresolved
      first, then resolves it with inCommit, and prints the result.

  -h, --help
      This help.

<issue> is a short ID (MMM-V2-3PP) or a numeric ID.
Auth: SENTRY_AUTH_TOKEN, or .env.sentry (a token: never commit or print it).
`;

/**
 * A value for a line of output, with no line break of its own: a title or an
 * ID from the API can't forge an extra line in the log.
 * @param value The value to print
 * @returns It on one line
 */
const onOneLine = (value) =>
  String(value ?? '').replaceAll(/[\r\n\u2028\u2029]/g, ' ');

const die = (message) => {
  console.error(`sentry-triage: ${message}`);
  process.exitCode = 1;
};

/** Reads the token, preferring the environment, without ever printing it. */
const getToken = async () => {
  if (process.env.SENTRY_AUTH_TOKEN) return process.env.SENTRY_AUTH_TOKEN;

  let contents;
  try {
    contents = await readFile(ENV_FILE, 'utf8');
  } catch {
    throw new Error(
      'no SENTRY_AUTH_TOKEN in the environment and no .env.sentry to read it from',
    );
  }
  const line = contents
    .split('\n')
    .find((entry) => entry.startsWith('SENTRY_AUTH_TOKEN='));
  const token = line
    ?.slice('SENTRY_AUTH_TOKEN='.length)
    .trim()
    // A token has no quotes of its own, so any found here are the wrapper's.
    .replaceAll('"', '')
    .replaceAll("'", '');
  if (!token) throw new Error('SENTRY_AUTH_TOKEN is missing from .env.sentry');
  return token;
};

/**
 * Calls the Sentry API, failing with its status and body (never the token),
 * with the response's Link header alongside the parsed body.
 */
const call = async (path, { body, method = 'GET' } = {}) => {
  const token = await getToken();
  const response = await fetch(`${API}${path}`, {
    body: body === undefined ? undefined : JSON.stringify(body),
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    method,
  });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(
      `${method} ${path} failed: HTTP ${response.status} ${text.slice(0, 500)}`,
    );
  }
  return {
    data: text ? JSON.parse(text) : undefined,
    link: response.headers.get('link'),
  };
};

/** Calls the Sentry API and returns its parsed body only. */
const request = async (path, options) => (await call(path, options)).data;

/**
 * Where a Link header's next page is, when it has one: Sentry marks a next
 * cursor it knows is empty with results="false".
 */
const nextPage = (link) => {
  if (!link) return undefined;
  for (const part of link.split(',')) {
    if (!part.includes('rel="next"') || part.includes('results="false"')) {
      continue;
    }
    const start = part.indexOf('<');
    const end = part.indexOf('>', start + 1);
    if (start === -1 || end === -1) continue;
    const url = part.slice(start + 1, end);
    if (url) return url.slice(url.indexOf(API) + API.length);
  }
  return undefined;
};

/** A short ID or numeric ID, as Sentry's issue endpoints take it. */
const resolveIssueId = async (issue) => {
  if (/^\d+$/.test(issue)) return issue;

  // `/issues/<short id>/` answers 404, so the search finds it: without
  // shortIdLookup it only lists unresolved issues, which is exactly the ones
  // already resolved that the triage needs (to comment, or to re-point at a
  // commit).
  const results = await request(
    `/organizations/${ORG}/issues/?query=${encodeURIComponent(issue)}&shortIdLookup=1&limit=25`,
  );
  const match = (results ?? []).find(
    (candidate) => candidate.shortId === issue.toUpperCase(),
  );
  if (!match) throw new Error(`no issue matching ${issue} in ${ORG}`);
  return String(match.id);
};

const pad = (value, width) => String(value).padEnd(width);

const parseArgs = (argv) => {
  const [command, ...rest] = argv;
  const positional = [];
  const flags = {};
  for (let index = 0; index < rest.length; index += 1) {
    const arg = rest[index];
    if (arg.startsWith('--')) {
      const name = arg.slice(2);
      const value = rest[index + 1];
      if (value === undefined || value.startsWith('--')) {
        flags[name] = true;
      } else {
        flags[name] = value;
        index += 1;
      }
    } else {
      positional.push(arg);
    }
  }
  return { command, flags, positional };
};

const list = async ({ flags }) => {
  const limit = Number(flags.limit ?? 25);
  const query = flags.query ? `&query=${encodeURIComponent(flags.query)}` : '';
  const issues = await request(
    `/projects/${ORG}/${PROJECT}/issues/?query=is:unresolved${query}&limit=${limit}`,
  );

  if (!issues?.length) {
    console.log('No unresolved issues.');
    return;
  }
  console.log(
    `${pad('issue', 14)}${pad('events', 8)}${pad('users', 7)}${pad('last seen', 18)}title`,
  );
  for (const issue of issues) {
    // Date and time to the minute: the microseconds push the title out.
    const lastSeen = onOneLine(
      String(issue.lastSeen ?? '').slice(0, 16),
    ).replace('T', ' ');
    // Built first, then stripped of control characters as a whole: whatever
    // the API's text holds, one row is one line in the terminal.
    const row = `${pad(onOneLine(issue.shortId), 14)}${pad(onOneLine(issue.count), 8)}${pad(Number(issue.userCount ?? 0), 7)}${pad(lastSeen, 18)}${onOneLine(issue.title)}`;
    // NOSONAR: S5145 - the row is stripped of control characters just above,
    // so it can't carry a line break into the terminal; SonarCloud doesn't
    // follow that through the helper and the replace.
    console.log(row.replace(/\p{Cc}/gu, '?')); // NOSONAR
  }
  console.log(
    `\n${issues.length} issue(s). Tally one with: node scripts/sentry-triage.mjs tally <issue>`,
  );
};

const tally = async ({ flags, positional }) => {
  const [issue] = positional;
  if (!issue) throw new Error('tally needs an issue (short or numeric ID)');
  const days = Number(flags.days ?? 14);
  const maxEvents = Number(flags['max-events'] ?? 400);
  const id = await resolveIssueId(issue);

  // full=true carries tags and contexts; the payload is kept down to those
  // here rather than fetched with the (huge) Pinia state some events carry.
  const events = [];
  let path = `/organizations/${ORG}/issues/${id}/events/?full=true&statsPeriod=${days}d&per_page=${PAGE_SIZE}`;
  while (path && events.length < maxEvents) {
    const { data, link } = await call(path);
    const batch = Array.isArray(data) ? data : [];
    for (const event of batch) {
      events.push({
        fn: event.contexts?.fn?.name ?? '(none)',
        release:
          event.tags?.find((tag) => tag.key === 'release')?.value ?? '(none)',
        zoomVersion: event.extra?.zoomVersion ?? '(none)',
      });
      if (events.length >= maxEvents) break;
    }
    path = events.length >= maxEvents ? undefined : nextPage(link);
  }

  if (!events.length) {
    console.log(`No events for ${issue} in the last ${days} days.`);
    return;
  }

  const countBy = (key) => {
    const counts = new Map();
    for (const event of events) {
      counts.set(event[key], (counts.get(event[key]) ?? 0) + 1);
    }
    return [...counts].sort((left, right) => right[1] - left[1]);
  };

  const print = (label, rows) => {
    console.log(`\n${label} (${events.length} event(s) in ${days} days)`);
    const width = Math.max(...rows.map(([name]) => String(name).length), 4);
    for (const [name, count] of rows) {
      console.log(`  ${pad(name, width)}  ${count}`);
    }
  };

  print('Release', countBy('release'));
  print('contexts.fn.name', countBy('fn'));
  const zoomVersions = countBy('zoomVersion').filter(
    ([name]) => name !== '(none)',
  );
  if (zoomVersions.length) print('extra.zoomVersion', zoomVersions);
};

const comment = async ({ flags, positional }) => {
  const [issue] = positional;
  if (!issue) throw new Error('comment needs an issue (short or numeric ID)');
  if (typeof flags.text !== 'string') {
    throw new TypeError('comment needs --text "..."');
  }
  const id = await resolveIssueId(issue);
  const posted = await request(`/issues/${id}/comments/`, {
    body: { text: flags.text },
    method: 'POST',
  });
  console.log(
    `Commented on issue ${Number(id)} (comment ${Number(posted?.id) || '?'}).`,
  );
};

const resolveCommit = async ({ flags, positional }) => {
  const [issue, sha] = positional;
  if (!issue || !sha) {
    throw new Error('resolve-commit needs an issue and a commit SHA');
  }
  if (!/^[0-9a-f]{7,40}$/i.test(sha)) {
    throw new Error(`${sha} is not a commit SHA`);
  }
  const repository = flags.repository ?? DEFAULT_REPOSITORY;
  const id = await resolveIssueId(issue);

  // The API accepts statusDetails.inCommit on an already-resolved issue and
  // does nothing with it: only the resolution made at the moment the issue is
  // resolved is kept. So reset it first, then resolve against the commit.
  await request(`/issues/${id}/`, {
    body: { status: 'unresolved' },
    method: 'PUT',
  });
  const resolved = await request(`/issues/${id}/`, {
    body: {
      status: 'resolved',
      statusDetails: { inCommit: { commit: sha, repository } },
    },
    method: 'PUT',
  });

  const details = resolved?.statusDetails ?? {};
  const commit = details.inCommit ?? {};
  console.log(
    `${onOneLine(resolved?.shortId ?? issue)}: ${onOneLine(resolved?.status ?? '?')} in commit ${commit.id ?? commit.commit ?? '(none)'} of ${commit.repository?.name ?? commit.repository ?? repository}`,
  );
  console.log(
    `  inRelease: ${details.inRelease ?? '(none)'}, inNextRelease: ${details.inNextRelease ?? '(none)'}`,
  );
  if (!commit.id && !commit.commit) {
    console.log(
      '  Warning: Sentry did not keep the commit; check the issue in the dashboard.',
    );
  }
};

const main = async () => {
  const { command, flags, positional } = parseArgs(process.argv.slice(2));
  switch (command) {
    case '--help':
    case '-h':
    case 'help':
    case undefined:
      console.log(HELP);
      return;
    case 'comment':
      await comment({ flags, positional });
      return;
    case 'list':
      await list({ flags, positional });
      return;
    case 'resolve-commit':
      await resolveCommit({ flags, positional });
      return;
    case 'tally':
      await tally({ flags, positional });
      return;
    default:
      throw new Error(`unknown command "${command}" (see --help)`);
  }
};

try {
  await main();
} catch (error) {
  die(error.message);
}
