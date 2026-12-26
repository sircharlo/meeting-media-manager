#!/usr/bin/env node
import fsx from 'fs-extra';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { removeCjkSentenceSpaces } from './cjk-sentence-spaces.mjs';
import {
  getTrailingHeadingAnchors,
  hasSameOutline,
  replaceHeadingAnchor,
} from './heading-anchors.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const { pathExists, readdir, readFile, writeFile } = fsx;

const DOCS_SRC_DIR = resolve(__dirname, '../src');
const EN_LOCALE = 'en';
const args = new Set(process.argv.slice(2));
const checkOnly = args.has('--check');
const verbose = args.has('--verbose');
const LINK_LINE_RE = /^([ \t]*)link:[ \t]*(\S[^\n]*\S|\S)/gm;

/** "1 link", "2 links": a count and its noun, for the console output. */
function countOf(count, noun) {
  return `${count} ${noun}${count === 1 ? '' : 's'}`;
}

/**
 * Rename duplicate trailing heading anchors so every anchor in a file is
 * unique. The first occurrence of each anchor is kept; later ones get a
 * numeric suffix (e.g. `{#foo-2}`), mirroring how markdown-it-anchor
 * disambiguates auto-generated slugs.
 */
function dedupeHeadingAnchors(lines) {
  const counts = new Map();
  const headings = [];

  lines.forEach((line, index) => {
    if (!/^(#{1,6})[ \t]+\S/.test(line)) return;
    const anchor = getHeadingAnchors(line).at(-1);
    if (!anchor) return;
    headings.push({ anchor, index });
    counts.set(anchor, (counts.get(anchor) ?? 0) + 1);
  });

  const seen = new Map();
  const updatedLines = [...lines];
  let changes = 0;

  for (const { anchor, index } of headings) {
    if ((counts.get(anchor) ?? 0) < 2) continue;
    const seenCount = seen.get(anchor) ?? 0;
    seen.set(anchor, seenCount + 1);
    if (seenCount === 0) continue; // keep the first occurrence
    updatedLines[index] = replaceHeadingAnchor(
      lines[index],
      `${anchor}-${seenCount + 1}`,
    );
    changes += 1;
  }

  return { changed: changes > 0, changes, lines: updatedLines };
}

/**
 * Remove the gap Crowdin leaves after a full-width sentence mark (。！？) when
 * it joins translated sentences (see cjk-sentence-spaces.mjs).
 */
async function fixCjkSentenceSpaces(locale, markdownFile, totals) {
  const localePath = resolve(DOCS_SRC_DIR, locale, markdownFile);
  if (!(await pathExists(localePath))) return;

  const original = await readFile(localePath, 'utf-8');
  const { content, count } = removeCjkSentenceSpaces(original);
  if (count === 0) return;

  totals.spaceChanges += count;
  if (verbose) {
    console.log(
      `[space] ${getRelativePath(localePath)}: ${countOf(count, 'space')} after 。！？`,
    );
  }
  if (!checkOnly) await writeFile(localePath, content, 'utf-8');
}

async function fixIndexLinks(locale, totals) {
  const indexPath = resolve(DOCS_SRC_DIR, locale, 'index.md');
  if (!(await pathExists(indexPath))) return;

  const original = await readFile(indexPath, 'utf-8');

  // English source links, in document order. Used to recover the slug when a
  // translator mangled a link: value (e.g. `link: ""`), which has no slug of
  // its own to localize.
  const enPath = resolve(DOCS_SRC_DIR, EN_LOCALE, 'index.md');
  const enLinks = (await pathExists(enPath))
    ? [...(await readFile(enPath, 'utf-8')).matchAll(LINK_LINE_RE)].map(
        (match) => match[2],
      )
    : [];

  let linkIndex = 0;
  const updated = original.replaceAll(LINK_LINE_RE, (m, indent, linkValue) => {
    const enLink = enLinks[linkIndex];
    linkIndex += 1;
    let fixed = fixLink(locale, linkValue);
    if (fixed === linkValue && isCorruptLinkValue(linkValue) && enLink) {
      fixed = fixLink(locale, enLink);
    }
    if (fixed !== linkValue) {
      // no need to .trim() anymore
      totals.linkChanges += 1;
      if (verbose) {
        console.log(
          `[link] ${getRelativePath(indexPath)}: ${linkValue} -> ${fixed}`,
        );
      }
      return `${indent}link: ${fixed}`;
    }
    return m;
  });

  if (updated !== original && !checkOnly) {
    await writeFile(indexPath, updated, 'utf-8');
    console.log(`Updated links in ${getRelativePath(indexPath)}`);
  }
}

/**
 * Determine the expected link for a given locale and original link string.
 * Rules mirror docs/utils/__tests__/locales.test.ts:
 * - External links (https://...) are left unchanged
 * - linkPage is derived from the original by splitting on '/':
 *   - If there is a third segment (index 2), use it
 *   - Else use the second segment (index 1)
 *   - If neither exist, use the first segment
 * - Final format:
 *   - en: /{linkPage}
 *   - others: /{locale}/{linkPage}
 */
function fixLink(locale, link) {
  const trimmed = (link || '').trim();
  if (trimmed.startsWith('https://')) return trimmed;

  // Not a local path (e.g. a mangled `""`) - leave it alone; fixIndexLinks
  // recovers the correct slug from the English source in that case.
  if (!trimmed.startsWith('/')) return trimmed;

  // Extract just the slug - last non-empty segment.
  const slug = trimmed.replace(/^\/+/, '').split('/').findLast(Boolean);
  if (!slug) return trimmed;

  const prefix = locale === EN_LOCALE ? '' : `/${locale}`;
  return `${prefix}/${slug}`;
}

async function fixMarkdownAnchors(locale, markdownFile, totals) {
  const enPath = resolve(DOCS_SRC_DIR, EN_LOCALE, markdownFile);
  const localePath = resolve(DOCS_SRC_DIR, locale, markdownFile);

  if (!(await pathExists(enPath)) || !(await pathExists(localePath))) return;

  const enContent = await readFile(enPath, 'utf-8');
  const localeContent = await readFile(localePath, 'utf-8');
  const enHeadings = parseHeadings(enContent);
  const localeHeadings = parseHeadings(localeContent);
  const enAnchorIndexes = new Map(
    enHeadings
      .map((heading, index) => [heading.anchor, index])
      .filter(([anchor]) => anchor),
  );
  let lines = localeContent.split('\n');
  const state = {
    cursor: 0,
    usedAnchors: new Set(),
  };
  let changed = false;

  // A page whose English headings changed since it was translated: which of
  // them each of its headings translates can't be told by their order. It gets
  // its anchors with its new translation, and until then docs:check-links
  // finds any link they'd break.
  const sameOutline = hasSameOutline(enHeadings, localeHeadings);
  if (!sameOutline) {
    reportOutlineMismatch(localePath, localeHeadings, enHeadings, totals);
  }

  for (const localeHeading of sameOutline ? localeHeadings : []) {
    const expectedAnchor = getExpectedAnchor(
      localeHeading,
      enHeadings,
      enAnchorIndexes,
      state,
    );
    if (!expectedAnchor) continue;

    const updatedLine = replaceHeadingAnchor(
      localeHeading.line,
      expectedAnchor,
    );

    if (
      localeHeading.anchor === expectedAnchor &&
      localeHeading.anchorCount === 1 &&
      localeHeading.line === updatedLine
    ) {
      continue;
    }

    totals.anchorChanges += 1;
    changed = true;
    lines[localeHeading.index] = updatedLine;
    logAnchorReplacement(localePath, localeHeading, expectedAnchor, lines);
  }

  // VitePress fails the build when two headings in a file define the same
  // explicit anchor ("User defined id attribute ... is not unique"). Crowdin
  // content can diverge from English (extra or missing headings), which makes
  // the alignment above assign an anchor that a later heading already carries.
  // Rename later duplicates with numeric suffixes to guarantee uniqueness.
  const {
    changed: dedupeChanged,
    changes,
    lines: dedupedLines,
  } = dedupeHeadingAnchors(lines);
  if (dedupeChanged) {
    changed = true;
    totals.anchorChanges += changes;
    lines = dedupedLines;
    console.log(
      `[anchor] ${getRelativePath(localePath)}: fixed ${changes} duplicate anchor${changes === 1 ? '' : 's'}`,
    );
  }

  if (changed && !checkOnly) {
    await writeFile(localePath, lines.join('\n'), 'utf-8');
  }
}

function getAnchorDescription(heading) {
  if (!heading.anchor) return '(missing)';

  return heading.anchorCount === 1
    ? `{#${heading.anchor}}`
    : `${heading.anchorCount} anchors ending with {#${heading.anchor}}`;
}

function getExpectedAnchor(localeHeading, enHeadings, enAnchorIndexes, state) {
  if (localeHeading.anchor) {
    const matchingIndex = enAnchorIndexes.get(localeHeading.anchor);
    const alreadyUsed = state.usedAnchors.has(localeHeading.anchor);

    if (
      matchingIndex !== undefined &&
      matchingIndex >= state.cursor &&
      !alreadyUsed
    ) {
      state.cursor = matchingIndex + 1;
      state.usedAnchors.add(localeHeading.anchor);
      return localeHeading.anchor;
    }
  }

  while (
    state.cursor < enHeadings.length &&
    (!enHeadings[state.cursor].anchor ||
      state.usedAnchors.has(enHeadings[state.cursor].anchor))
  ) {
    state.cursor += 1;
  }

  const expectedAnchor = enHeadings[state.cursor]?.anchor;
  if (expectedAnchor) {
    state.cursor += 1;
    state.usedAnchors.add(expectedAnchor);
  }

  return expectedAnchor ?? null;
}

function getHeadingAnchors(line) {
  return getTrailingHeadingAnchors(line).anchors;
}

async function getLocaleDirs() {
  return (await readdir(DOCS_SRC_DIR, { withFileTypes: true }))
    .filter(
      (d) => d.isDirectory() && d.name !== 'assets' && d.name !== 'public',
    )
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b));
}

async function getMarkdownFiles(dir, prefix = '') {
  const entries = await readdir(dir, { withFileTypes: true });

  // Subdirectories are walked concurrently; the final sort makes the result
  // order independent of which walk finishes first.
  const filesPerEntry = await Promise.all(
    entries.map((entry) => {
      const relativePath = prefix ? `${prefix}/${entry.name}` : entry.name;

      if (entry.isDirectory()) {
        return getMarkdownFiles(resolve(dir, entry.name), relativePath);
      }

      return entry.isFile() && entry.name.endsWith('.md') ? [relativePath] : [];
    }),
  );

  return filesPerEntry.flat().sort();
}

function getRelativePath(path) {
  return relative(resolve(__dirname, '../..'), path).replaceAll('\\', '/');
}

/**
 * A link: value with no localizable slug: empty, non-path, or containing
 * quote characters (translators have mangled slugs into `""`).
 */
function isCorruptLinkValue(value) {
  const trimmed = (value || '').trim();
  if (trimmed === '') return true;
  if (/^https?:\/\//i.test(trimmed)) return false;
  if (!trimmed.startsWith('/')) return true;
  return /["']/.test(trimmed);
}

function logAnchorReplacement(
  localePath,
  localeHeading,
  expectedAnchor,
  lines,
) {
  const before = getAnchorDescription(localeHeading);
  const after = `{#${expectedAnchor}}`;
  console.log(
    `[anchor] ${getRelativePath(localePath)}:${localeHeading.index + 1}: ${before} -> ${after}`,
  );
  if (!verbose) return;

  console.log(`  before: ${localeHeading.line}`);
  console.log(`  after:  ${lines[localeHeading.index]}`);
}

async function main() {
  try {
    if (!(await pathExists(DOCS_SRC_DIR))) {
      console.error(`Docs src directory not found at: ${DOCS_SRC_DIR}`);
      process.exit(1);
    }

    const localeDirs = await getLocaleDirs();
    const englishMarkdownFiles = await getMarkdownFiles(
      resolve(DOCS_SRC_DIR, EN_LOCALE),
    );
    const totals = {
      anchorChanges: 0,
      anchorWarnings: 0,
      linkChanges: 0,
      spaceChanges: 0,
    };

    for (const locale of localeDirs) {
      await fixIndexLinks(locale, totals); // NOSONAR: sequential - ordered console output

      if (locale === EN_LOCALE) continue;

      for (const markdownFile of englishMarkdownFiles) {
        await fixMarkdownAnchors(locale, markdownFile, totals); // NOSONAR: sequential - ordered console output
        await fixCjkSentenceSpaces(locale, markdownFile, totals); // NOSONAR: sequential - after the anchor fix has written the file
      }
    }

    console.log(
      `Done. ${checkOnly ? 'Found' : 'Fixed'} ${countOf(totals.linkChanges, 'link')}, ${countOf(totals.anchorChanges, 'anchor')} and ${countOf(totals.spaceChanges, 'space')} after 。！？.`,
    );

    if (totals.anchorWarnings > 0) {
      console.warn(
        `Found ${totals.anchorWarnings} anchor warning${totals.anchorWarnings === 1 ? '' : 's'}.`,
      );
    }

    // link: frontmatter isn't exposed by Crowdin as a translatable string
    // (URL-like values are excluded from translation - confirmed against the
    // live project), so it can never come back from Crowdin correctly
    // prefixed, and there's nothing "wrong" for a human to fix. It's also
    // harmless: config.mts's transformPageData hook re-derives every hero
    // action link from its slug at build time regardless of what's stored
    // here. The spaces after 。！？ can't be fixed in Crowdin either (no
    // translation holds them), and the Crowdin auto-repair workflow removes
    // them from every export. So --check only fails the build on anchor
    // drift, which is a real, human-fixable-in-Crowdin defect.
    if (checkOnly && totals.anchorChanges > 0) {
      process.exit(1);
    }
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

function parseHeadings(content) {
  const headings = [];
  const lines = content.split('\n');
  let inFence = false;

  lines.forEach((line, index) => {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      return;
    }

    if (inFence) return;

    const headingMatch = /^(#{1,6})[ \t]+\S/.exec(line);
    if (!headingMatch) return;

    const anchors = getHeadingAnchors(line);

    headings.push({
      anchor: anchors.at(-1) ?? null,
      anchorCount: anchors.length,
      index,
      level: headingMatch[1].length,
      line,
    });
  });

  return headings;
}

function reportOutlineMismatch(localePath, localeHeadings, enHeadings, totals) {
  totals.anchorWarnings += 1;
  console.warn(
    `[anchor] ${getRelativePath(localePath)}: left as is, its headings aren't those of the English page (${localeHeadings.length} vs ${enHeadings.length})`,
  );
}

await main();
