// Reads and extends M³'s built-in language list (src/constants/mepslangs.ts),
// and the type listing its codes (src/types/jw/lang.d.ts).

import { buffer } from 'node:stream/consumers';
import { fromBufferPromise } from 'yauzl';

export const LIST_FILE = 'src/constants/mepslangs.ts';
export const TYPE_FILE = 'src/types/jw/lang.d.ts';

const ENTRY_PATTERN = /^ {2}(\d+): '([^']+)',$/gm;
const TYPE_PATTERN = /export type JwLangCode =\n((?: {2}\| '[^']+';?\n)+)/;
// What's fetched ends up in source code: nothing but a plain code gets in.
const CODE_PATTERN = /^[A-Z][A-Z\d]{0,5}$/;
const MAX_LANGUAGE_NUMBER = 65_535;

export const isLanguageCode = (code) =>
  typeof code === 'string' && CODE_PATTERN.test(code);

const isLanguageNumber = (number) =>
  Number.isInteger(number) && number >= 0 && number <= MAX_LANGUAGE_NUMBER;

/** The built-in list: each language's code by its number. */
export const parseList = (source) => {
  const list = new Map(
    [...source.matchAll(ENTRY_PATTERN)].map(([, number, code]) => [
      Number(number),
      code,
    ]),
  );
  if (!list.size) throw new Error(`No languages found in ${LIST_FILE}`);
  return list;
};

/**
 * Sorts out which languages can be added: a number or a code the list already
 * has is never replaced, as publications already out there use it.
 */
export const splitAdditions = (list, found) => {
  const merged = new Map(list);
  const codes = new Set(list.values());
  const added = [];
  const refused = [];
  for (const language of found) {
    const { code, number } = language;
    const isValid = isLanguageCode(code) && isLanguageNumber(number);
    if (!isValid || merged.has(number) || codes.has(code)) {
      refused.push({ ...language, existing: merged.get(number) });
      continue;
    }
    merged.set(number, code);
    codes.add(code);
    added.push(language);
  }
  return { added, merged, refused };
};

export const writeList = (source, list) => {
  const first = source.search(ENTRY_PATTERN);
  const end = source.indexOf('};', first);
  if (first < 0 || end < 0) throw new Error(`Can't update ${LIST_FILE}`);
  const entries = [...list]
    .sort(([a], [b]) => a - b)
    .map(([number, code]) => `  ${number}: '${code}',\n`);
  return source.slice(0, first) + entries.join('') + source.slice(end);
};

export const writeType = (source, newCodes) => {
  const union = TYPE_PATTERN.exec(source)?.[1];
  if (!union) throw new Error(`No JwLangCode found in ${TYPE_FILE}`);
  const codes = new Set([
    ...[...union.matchAll(/'([^']+)'/g)].map(([, code]) => code),
    ...newCodes,
  ]);
  const lines = [...codes]
    .sort((a, b) => (a < b ? -1 : 1))
    .map((code) => `  | '${code}'`);
  return source.replace(union, () => `${lines.join('\n')};\n`);
};

/** The language number a JWPUB file gives for itself. */
export const readJwpubLanguage = async (jwpub) => {
  const zip = await fromBufferPromise(jwpub);
  try {
    for await (const entry of zip.eachEntry()) {
      if (entry.fileName !== 'manifest.json') continue;
      const content = await buffer(await zip.openReadStreamPromise(entry));
      const number = JSON.parse(content.toString('utf8')).publication?.language;
      if (isLanguageNumber(number)) return number;
      throw new Error(`its language is ${JSON.stringify(number)}`);
    }
  } finally {
    zip.close();
  }
  throw new Error('it has no manifest.json');
};

const describeLanguage = ({ code, number, pub }) =>
  `| ${code} | ${number} | ${pub} |`;

/** What the pull request says. */
export const composeSummary = ({ added, refused, unresolved }) => {
  const lines = [
    `Monthly update of M³'s built-in language list (\`${LIST_FILE}\`).`,
    '',
    "Each number was read from a JWPUB file of the website's, in that language.",
    '',
    '| Language | Number | Read from |',
    '| --- | --- | --- |',
    ...added.map(describeLanguage),
  ];
  if (refused.length) {
    lines.push(
      '',
      '**Not added**, as the list already has the number or the code:',
      '',
      ...refused.map(
        ({ code, existing, number, pub }) =>
          `- ${code}: ${number} in ${pub}, which is ${existing ?? 'free'} in the list`,
      ),
    );
  }
  if (unresolved.length) {
    lines.push(
      '',
      `**No number found yet** (no JWPUB file among those looked at): ${unresolved.join(', ')}.`,
    );
  }
  return `${lines.join('\n')}\n`;
};
