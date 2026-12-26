const MAX_LENGTH = 200;

// A block that isn't a paragraph: a heading, a quote, a list, a table, a
// container, HTML or a Vue component, a picture, a code block.
const NOT_A_PARAGRAPH = /^(?:#|>|[-*+] |\d+[.)] |\||:::|<|!\[|```|\{\{)/;

const toPlainText = (markdown: string) =>
  markdown
    .replaceAll(/<[^<>]*>/g, '')
    .replaceAll(/!?\[([^\][]*)\]\([^()]*\)/g, '$1')
    .replaceAll(/[*`]|__/g, '')
    .replaceAll(/\s+/g, ' ')
    .trim();

const shorten = (text: string) => {
  if (text.length <= MAX_LENGTH) return text;
  const cut = text.slice(0, MAX_LENGTH);
  const lastSpace = cut.lastIndexOf(' ');
  // Languages such as Japanese have no spaces to cut at.
  const end = lastSpace > MAX_LENGTH / 2 ? lastSpace : MAX_LENGTH;
  return `${cut.slice(0, end)}…`;
};

/**
 * A page's description for search engines and link previews: its first
 * paragraph, which is already translated in every language.
 * @param source The page's Markdown.
 * @returns The description, or undefined when the page has no paragraph.
 */
export const getPageDescription = (source: string) => {
  const body = source
    .replaceAll('\r\n', '\n')
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replaceAll(/<script[\s\S]*?<\/script>/g, '')
    .replaceAll(/<!--[\s\S]*?-->/g, '');
  const paragraph = body
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .find((block) => block && !NOT_A_PARAGRAPH.test(block));
  return paragraph ? shorten(toPlainText(paragraph)) : undefined;
};
