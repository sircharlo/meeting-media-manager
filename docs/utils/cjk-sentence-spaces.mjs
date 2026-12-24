/**
 * Crowdin translates the docs pages one sentence at a time and joins the
 * translated sentences back with the space that separates them in English.
 * Chinese and Japanese put no space after their full-width sentence marks
 * (。！？), so the exported pages show a gap between sentences, e.g.
 * "有効にします。 2台目のモニター". No translation holds that space, so it
 * can't be fixed in Crowdin: docs/utils/fix-doc-markdown.mjs removes it from
 * the exported files instead.
 */

const CODE_FENCE_RE = /^\s*(```|~~~)/;
// A full-width sentence mark, then spaces, then more text on the same line.
// Not before `{`: a heading keeps the space before its `{#anchor}`.
// Spaces at the end of a line are left alone: two of them make a line break.
const SPACE_AFTER_SENTENCE_RE = /([。！？])[ \t]+(?=[^\s{])/g;
// Inline code spans, which are kept exactly as they are.
const INLINE_CODE_RE = /(`+)[^`]*?\1/g;

/**
 * Remove the spaces after full-width sentence marks in a markdown page,
 * outside code. Returns the new content and how many gaps were removed.
 */
export function removeCjkSentenceSpaces(content) {
  let inFence = false;
  let count = 0;

  const lines = content.split('\n').map((line) => {
    if (CODE_FENCE_RE.test(line)) {
      inFence = !inFence;
      return line;
    }
    if (inFence) return line;

    const { count: lineCount, line: fixed } = fixLine(line);
    count += lineCount;
    return fixed;
  });

  return { content: lines.join('\n'), count };
}

function fixLine(line) {
  let count = 0;
  let fixed = '';
  let cursor = 0;

  const fixText = (text) =>
    text.replaceAll(SPACE_AFTER_SENTENCE_RE, (_match, mark) => {
      count += 1;
      return mark;
    });

  for (const match of line.matchAll(INLINE_CODE_RE)) {
    fixed += fixText(line.slice(cursor, match.index)) + match[0];
    cursor = match.index + match[0].length;
  }
  fixed += fixText(line.slice(cursor));

  return { count, line: fixed };
}
