import { mount } from '@vue/test-utils';
import { useElementSize } from '@vueuse/core';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { defineComponent, h, nextTick, ref } from 'vue';

import { provideMediaListSize, useThumbnailSize } from '../useMediaListSize';

vi.mock('@vueuse/core', async (importOriginal) => {
  const { ref: createRef } = await import('vue');
  const listWidth = createRef(0);
  return {
    ...(await importOriginal<object>()),
    useElementSize: () => ({ width: listWidth }),
    useWindowSize: () => ({ width: createRef(1600) }),
  };
});

const setListWidth = async (width: number) => {
  useElementSize(null).width.value = width;
  await nextTick();
};

const Thumbnail = defineComponent(() => {
  const { height, width } = useThumbnailSize();
  return () => h('i', `${width.value} ${height.value}`);
});

const List = defineComponent(() => {
  const list = ref<HTMLElement | null>(null);
  provideMediaListSize(() => list.value);
  return () => h('div', { ref: list }, h(Thumbnail));
});

beforeEach(() => setListWidth(0));

describe('useMediaListSize', () => {
  it('goes by the list, however wide the window is', async () => {
    const wrapper = mount(List);
    expect(wrapper.text()).toBe('150px 84px');

    await setListWidth(600);
    expect(wrapper.text()).toBe('100px 56px');

    await setListWidth(300);
    expect(wrapper.text()).toBe('80px 45px');
  });

  it('goes by the window outside of the list', async () => {
    await setListWidth(300);

    expect(mount(Thumbnail).text()).toBe('150px 84px');
  });
});
