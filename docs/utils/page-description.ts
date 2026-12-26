import type { MarkdownRenderer } from 'vitepress';

const MAX_LENGTH = 200;

const shorten = (text: string) => {
  if (text.length <= MAX_LENGTH) return text;
  const cut = text.slice(0, MAX_LENGTH);
  const lastSpace = cut.lastIndexOf(' ');
  // Languages such as Japanese have no spaces to cut at.
  const end = lastSpace > MAX_LENGTH / 2 ? lastSpace : MAX_LENGTH;
  return `${cut.slice(0, end)}…`;
};

/**
 * Describes each page, for search engines and link previews, with its first
 * paragraph, which is already translated in every language. VitePress takes
 * the description from the page's frontmatter.
 * @param md VitePress's Markdown renderer.
 * @param isDescribed Whether to describe a page, by its path.
 */
export const describePages = (
  md: MarkdownRenderer,
  isDescribed: (relativePath: string) => boolean,
) => {
  md.core.ruler.push('page-description', (state) => {
    const { frontmatter, relativePath } = state.env;
    if (!frontmatter || !isDescribed(relativePath ?? '')) return;

    for (const [index, token] of state.tokens.entries()) {
      // Not one in a list, a quote or a container.
      if (token.type !== 'paragraph_open' || token.level) continue;
      const text = (state.tokens[index + 1]?.children ?? [])
        .map(({ content, type }) => {
          if (type === 'softbreak') return ' ';
          return type === 'text' || type === 'code_inline' ? content : '';
        })
        .join('')
        .trim();
      if (text) {
        frontmatter.description ??= shorten(text);
        return;
      }
    }
  });
};
