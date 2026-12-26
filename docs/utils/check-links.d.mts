// Types for check-links.mjs, which stays plain JavaScript to run directly in
// Node after the docs build.

export declare function findBrokenLinks(
  pages: Map<string, string>,
  fileExists: (path: string) => boolean,
  base?: string,
): string[];
