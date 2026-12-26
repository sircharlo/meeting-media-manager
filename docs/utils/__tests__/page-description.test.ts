import { createMarkdownRenderer } from 'vitepress';
import { describe, expect, it } from 'vitest';

import { describePages } from '../page-description.ts';

const md = await createMarkdownRenderer('.');
describePages(md, (path) => path !== 'faq.md');

const describePage = async (source: string, relativePath = 'guide.md') => {
  const env = { frontmatter: {} as { description?: string }, relativePath };
  await md.renderAsync(source, env);
  return env.frontmatter.description;
};

describe('describePages', () => {
  it('uses the first paragraph, as plain text', async () => {
    const page = `<script setup lang="ts">
const a = 1;

const b = 2;
</script>

# Guide {#guide}

<!-- a note -->

- a list

Read the **guide** in [the docs](/user-guide#a),
then \`play\`.

More.
`;
    expect(await describePage(page)).toBe(
      'Read the guide in the docs, then play.',
    );
  });

  it('shortens a long paragraph at a word', async () => {
    const description = await describePage('word '.repeat(100));
    expect(description).toMatch(/word…$/);
    expect(description?.length).toBeLessThanOrEqual(201);
  });

  it('shortens text without spaces', async () => {
    expect(await describePage('あ'.repeat(300))).toBe(`${'あ'.repeat(200)}…`);
  });

  it.each([
    ['a page without a paragraph', '# Title\n\n- item\n', 'guide.md'],
    ['a page left out', 'Text.', 'faq.md'],
  ])('has no description for %s', async (_, source, path) => {
    expect(await describePage(source, path)).toBeUndefined();
  });
});
