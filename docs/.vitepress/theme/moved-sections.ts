import { inBrowser, useRoute } from 'vitepress';
import { nextTick, onMounted, watch } from 'vue';

import { getNewPlace } from '../../utils/moved.ts';
import { useDocsText } from './text.ts';

/**
 * Follows a link to a section that left its page: a page that no longer has
 * the section leads to where it is now. A translated page that still has it
 * shows it as before.
 */
export const useMovedSections = () => {
  const route = useRoute();
  const { pageLink } = useDocsText();

  const follow = async () => {
    if (!inBrowser || !route.hash) return;
    await nextTick();
    const anchor = decodeURIComponent(route.hash.slice(1));
    if (document.getElementById(anchor)) return;
    const page = route.data.relativePath.split('/').at(-1) ?? '';
    const place = getNewPlace(page.replace(/\.md$/, ''), anchor);
    if (!place) return;
    const [name = '', section] = place.split('#');
    const hash = section ? `#${section}` : '';
    globalThis.location.replace(pageLink(name) + hash);
  };

  onMounted(follow);
  watch(() => [route.path, route.hash], follow);
};
