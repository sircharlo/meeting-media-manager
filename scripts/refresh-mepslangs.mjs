#!/usr/bin/env node

// Adds the website's new languages to M³'s built-in list. The number that
// goes with each code is in every JWPUB file's manifest, and nowhere in the
// website's language lists, so one file is downloaded per new language. The
// official catalog tells which publications are in many languages, and how big
// they are: the smallest one a language has is used.

import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { setTimeout as sleep } from 'node:timers/promises';
import { gunzipSync } from 'node:zlib';

import {
  composeSummary,
  isLanguageCode,
  LIST_FILE,
  parseList,
  readJwpubLanguage,
  splitAdditions,
  TYPE_FILE,
  writeList,
  writeType,
} from './lib/mepslangs.mjs';

const API = 'https://b.jw-cdn.org/apis';
const CATALOG = 'https://app.jw-cdn.org/catalogs/publications/v4';
const SUMMARY_FILE = 'mepslangs-refresh-summary.md';
const MAX_TRIES = 3;
const RETRY_DELAY_MS = 2000;
const TIMEOUT_MS = 60_000;

// Publications in fewer languages than this aren't worth asking about.
const MIN_LANGUAGES = 50;
const LISTS_AT_ONCE = 6;

const request = async (url) => {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (response.ok) return Buffer.from(await response.arrayBuffer());
      if (response.status === 404) return null;
      throw new Error(`${url} answered ${response.status}`);
    } catch (error) {
      if (attempt >= MAX_TRIES) throw error;
      await sleep(RETRY_DELAY_MS * attempt);
    }
  }
};

/** The answer to a request, or null when there's nothing at that address. */
const requestJson = async (url) => {
  const content = await request(url);
  return content && JSON.parse(content.toString('utf8'));
};

const requestPublication = (pub, language, allLanguages) =>
  requestJson(
    `${API}/pub-media/GETPUBMEDIALINKS?${new URLSearchParams({
      alllangs: allLanguages ? '1' : '0',
      fileformat: 'JWPUB',
      langwritten: language,
      output: 'json',
      pub,
      txtCMSLang: 'E',
    })}`,
  );

/** The publications in many languages, smallest files first. */
const listPublications = async () => {
  const manifest = await requestJson(`${CATALOG}/manifest.json`);
  const compressed = await request(
    `${CATALOG}/${manifest?.current}/catalog.db.gz`,
  );
  if (!compressed) throw new Error('The catalog is missing.');

  const folder = await mkdtemp(join(tmpdir(), 'mepslangs-'));
  try {
    const file = join(folder, 'catalog.db');
    await writeFile(file, gunzipSync(compressed));
    const database = new DatabaseSync(file, { readOnly: true });
    try {
      return database
        .prepare(
          `SELECT p.KeySymbol AS pub
           FROM Publication p
           JOIN PublicationAsset a ON a.PublicationId = p.Id
           WHERE p.IssueTagNumber = 0 AND p.KeySymbol IS NOT NULL
           GROUP BY p.KeySymbol
           HAVING COUNT(DISTINCT p.MepsLanguageId) >= ?
           ORDER BY AVG(a.Size)`,
        )
        .all(MIN_LANGUAGES)
        .map(({ pub }) => pub);
    } finally {
      database.close();
    }
  } finally {
    await rm(folder, { force: true, recursive: true });
  }
};

const listLanguagesOf = async (pub) => {
  try {
    const answer = await requestPublication(pub, 'E', true);
    return Object.keys(answer?.languages ?? {});
  } catch (error) {
    console.warn(`Skipping ${pub}: ${error.message}`);
    return [];
  }
};

/** Each publication's languages, in the order of the publications. */
const listPublicationLanguages = async (publications) => {
  const languages = new Map();
  for (let i = 0; i < publications.length; i += LISTS_AT_ONCE) {
    const batch = publications.slice(i, i + LISTS_AT_ONCE);
    const lists = await Promise.all(batch.map(listLanguagesOf)); // NOSONAR: batched - easy on the website
    batch.forEach((pub, index) => languages.set(pub, lists[index]));
  }
  if (![...languages.values()].some((list) => list.length)) {
    throw new Error(
      `None of ${publications.length} publications has languages.`,
    );
  }
  return languages;
};

/** Looks a new language up in the first publication that gives its number. */
const findLanguage = async (code, publicationLanguages) => {
  for (const [pub, languages] of publicationLanguages) {
    if (!languages.includes(code)) continue;
    try {
      const answer = await requestPublication(pub, code, false); // NOSONAR: sequential - stops at first match
      const url = answer.files[code].JWPUB[0].file.url;
      const jwpub = await request(url); // NOSONAR: sequential - stops at first match
      if (!jwpub) throw new Error(`nothing at ${url}`);
      const number = await readJwpubLanguage(jwpub);
      return { code, number, pub };
    } catch (error) {
      console.warn(`${code}: couldn't read ${pub}: ${error.message}`);
    }
  }
  return null;
};

const listWebsiteLanguages = async () => {
  try {
    const answer = await requestJson(`${API}/mediator/v1/languages/E/all`);
    return answer.languages.map(({ code }) => code);
  } catch (error) {
    console.warn(`Couldn't list the website's languages: ${error.message}`);
    return [];
  }
};

const listSource = await readFile(LIST_FILE, 'utf8');
const list = parseList(listSource);
const knownCodes = new Set(list.values());

const publicationLanguages = await listPublicationLanguages(
  await listPublications(),
);
const newCodes = [
  ...new Set([
    ...[...publicationLanguages.values()].flat(),
    ...(await listWebsiteLanguages()),
  ]),
]
  .filter((code) => isLanguageCode(code) && !knownCodes.has(code))
  .sort((a, b) => (a < b ? -1 : 1));

const found = [];
const unresolved = [];
for (const code of newCodes) {
  const language = await findLanguage(code, publicationLanguages); // NOSONAR: sequential - easy on the website
  if (language) found.push(language);
  else unresolved.push(code);
}

const { added, merged, refused } = splitAdditions(list, found);
console.log(composeSummary({ added, refused, unresolved }));

if (added.length) {
  const typeSource = await readFile(TYPE_FILE, 'utf8');
  await writeFile(LIST_FILE, writeList(listSource, merged));
  await writeFile(
    TYPE_FILE,
    writeType(
      typeSource,
      added.map(({ code }) => code),
    ),
  );
  await writeFile(SUMMARY_FILE, composeSummary({ added, refused, unresolved }));
}
