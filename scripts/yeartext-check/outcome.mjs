// What the monthly check of the yeartext does with its results: whether they
// belong in the issue, and what it says. No request is sent from here (see
// report.mjs).

import { createHash } from 'node:crypto';

const MARKER = /<!-- yeartext failing=([\w,-]*) fingerprint=(\w+) -->/;
const ICONS = { different: '❌', same: '✅', unchecked: '⏭️' };

export const parseMarker = (body) => {
  const match = MARKER.exec(body ?? '');
  if (!match) return null;
  return {
    failing: match[1].split(',').filter(Boolean),
    fingerprint: match[2],
  };
};

/** Kept from being Markdown or HTML, as some of it is an error's message. */
const clean = (text) =>
  String(text)
    .replaceAll(/[`<>|\r\n]+/g, ' ')
    .trim();

/** The languages to report, and those that were but weren't checked now. */
export const decide = (report, reportedCodes) => {
  const wasReported = ({ code }) => reportedCodes.includes(code);
  const having = (wanted) =>
    report.languages.filter(({ status }) => status === wanted);
  return {
    failing: having('different'),
    pending: having('unchecked').filter(wasReported),
    recovered: having('same').filter(wasReported),
  };
};

/** The same differences give the same value. */
export const getFingerprint = (failing) =>
  createHash('sha256')
    .update(
      JSON.stringify(failing.map(({ code, problems }) => [code, problems])),
    )
    .digest('hex')
    .slice(0, 12);

export const composeTitle = (failing) => {
  const names = failing.map(({ name }) => name);
  const where =
    names.length > 3 ? `${names.length} languages` : names.join(', ');
  return `The yeartext doesn't look as in JW Library: ${where}`;
};

const describeLanguage = ({ name, problems, script }) => [
  `### ${ICONS.different} ${name} (${script})`,
  '',
  '| What | JW Library | M³ |',
  '| --- | --- | --- |',
  ...problems.map(
    ({ expected, found, what }) => `| ${what} | ${expected} | ${found} |`,
  ),
  '',
];

const describeVersions = ({ jwLibrary, m3 }) =>
  `JW Library ${clean(jwLibrary ?? '?')}, M³ ${clean(m3 ?? '?')}`;

export const composeBody = (
  { failing, pending },
  { checkedAt, runUrl, versions, workflowUrl },
) => {
  const codes = [...failing, ...pending].map(({ code }) => code);
  const notNow = pending.map(({ name }) => name).join(', ');
  return [
    `The monthly check compared the yeartext in both apps' media windows, at 1280x720 (${describeVersions(versions)}), and M³ shows it differently. Positions are from the top left corner.`,
    '',
    ...failing.flatMap(describeLanguage),
    ...(notNow
      ? [`Reported before, but not checked this time: ${notNow}`, '']
      : []),
    'Where M³ sets it: `#yeartext` and `#yeartextLogoContainer` in `src/css/app.scss`, and the fonts in `src/helpers/fonts.ts`. The pictures are in the run, encrypted (see `agent-docs/tooling.md`).',
    '',
    '---',
    '',
    `Last checked ${checkedAt.slice(0, 10)} ([run](${runUrl})). Kept up to date by the [Yeartext check](${workflowUrl}), which closes this issue once every language above matches again. To check again now, run that workflow.`,
    '',
    `<!-- yeartext failing=${codes.join(',')} fingerprint=${getFingerprint(failing)} -->`,
  ].join('\n');
};

const describeDetails = ({ problems, reason, stray }) => {
  if (reason) return clean(reason);
  if (problems.length) {
    return problems
      .map(({ expected, found, what }) => `${what}: ${expected} → ${found}`)
      .join('<br>');
  }
  return `${stray.toFixed(1)}% of the letters don't overlap`;
};

export const composeSummary = (report) =>
  [
    '## Yeartext, JW Library → M³',
    '',
    describeVersions(report.versions),
    '',
    '| Result | Language | Script | Details |',
    '| --- | --- | --- | --- |',
    ...report.languages.map(
      (language) =>
        `| ${ICONS[language.status]} ${language.status} | ${language.name} | ${language.script} | ${describeDetails(language)} |`,
    ),
    '',
  ].join('\n');
