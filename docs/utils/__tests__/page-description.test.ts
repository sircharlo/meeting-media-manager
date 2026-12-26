import { describe, expect, it } from 'vitest';

import { getPageDescription } from '../page-description.ts';

describe('getPageDescription', () => {
  it('uses the first paragraph, as plain text', () => {
    const page = `---
title: Guide
---

<script setup lang="ts">
const a = 1;

const b = 2;
</script>

# Guide {#guide}

<!-- a note -->

Read the **guide** in [the docs](/user-guide#a),
then \`play\`.

More.
`;
    expect(getPageDescription(page)).toBe(
      'Read the guide in the docs, then play.',
    );
  });

  it('reads files with Windows line endings', () => {
    expect(getPageDescription('---\r\na: b\r\n---\r\n\r\n# T\r\n\r\nHi.')).toBe(
      'Hi.',
    );
  });

  it('shortens a long paragraph at a word', () => {
    const description = getPageDescription('word '.repeat(100));
    expect(description).toMatch(/word…$/);
    expect(description?.length).toBeLessThanOrEqual(201);
  });

  it('shortens text without spaces', () => {
    expect(getPageDescription('あ'.repeat(300))).toBe(`${'あ'.repeat(200)}…`);
  });

  it('has no description for a page without a paragraph', () => {
    expect(getPageDescription('# Title\n\n- item\n')).toBeUndefined();
  });
});
