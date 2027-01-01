#!/usr/bin/env node
// Compares the yeartext as JW Library and M³ show it, from the pictures that
// jw-library.ps1 and m3.mjs took, and writes what differs.
//
//   node scripts/yeartext-check/compare.mjs <jw library> <m3> <report.json>
//
// The report holds measurements only: neither pictures nor what they say.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

import { compare, measure } from './measure.mjs';

const [expectedDir, foundDir, output] = process.argv.slice(2);
if (!output) throw new Error('Usage: compare.mjs <jw library> <m3> <report>');

const languages = JSON.parse(
  readFileSync(new URL('languages.json', import.meta.url), 'utf8'),
);

const readResult = (dir) => {
  const path = join(dir, 'result.json');
  if (!existsSync(path)) return { errors: { all: 'It didn’t run' } };
  // Windows PowerShell starts its files with a byte order mark.
  return JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, ''));
};

const readPicture = async (path) => {
  const { data, info } = await sharp(path)
    .removeAlpha()
    .toColourspace('srgb')
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data, height: info.height, width: info.width };
};

const sides = [
  { dir: expectedDir, name: 'JW Library', result: readResult(expectedDir) },
  { dir: foundDir, name: 'M³', result: readResult(foundDir) },
];

const check = async ({ code, name, script }) => {
  const base = { code, name, script };
  for (const { dir, name: app, result } of sides) {
    const error = result.errors[code];
    if (error || !existsSync(join(dir, `${code}.png`))) {
      const reason = error ?? result.errors.all ?? 'no picture of it';
      return {
        ...base,
        problems: [],
        reason: `${app}: ${reason}`,
        status: 'unchecked',
      };
    }
  }
  const [expected, found] = await Promise.all(
    sides.map(async ({ dir }) =>
      measure(await readPicture(join(dir, `${code}.png`))),
    ),
  );
  if (!expected.lines.length) {
    const reason = 'JW Library: no text in the picture';
    return { ...base, problems: [], reason, status: 'unchecked' };
  }
  const { problems, stray } = compare(expected, found);
  return {
    ...base,
    lines: expected.lines.length,
    problems,
    status: problems.length ? 'different' : 'same',
    stray,
  };
};

const report = {
  checkedAt: new Date().toISOString(),
  languages: await Promise.all(languages.map(check)),
  versions: { jwLibrary: sides[0].result.version, m3: sides[1].result.version },
};
writeFileSync(output, JSON.stringify(report, null, 2));
for (const { name, problems, reason, status, stray } of report.languages) {
  const details = problems.map(
    ({ expected, found, what }) => `${what} ${expected} → ${found}`,
  );
  const measured = `(${stray?.toFixed(1)}% stray) ${details.join('; ')}`;
  console.log(`${status}: ${name} ${reason ?? measured}`);
}
