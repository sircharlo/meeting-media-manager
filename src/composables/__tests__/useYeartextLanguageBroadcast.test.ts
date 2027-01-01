import type * as VueUse from '@vueuse/core';

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { effectScope, nextTick, ref } from 'vue';

import { useYeartextLanguageBroadcast } from '../useYeartextLanguageBroadcast';

const { posted } = vi.hoisted(() => ({ posted: [] as string[] }));

vi.mock('@vueuse/core', async (importOriginal) => ({
  ...(await importOriginal<typeof VueUse>()),
  useBroadcastChannel: ({ name }: { name: string }) => ({
    post: (value: string) => posted.push(`${name}: ${value}`),
  }),
}));

const ALL = [
  'current-script: ETHIOPIC',
  'current-lang: AM',
  'current-lang-symbol: am',
];

describe('useYeartextLanguageBroadcast', () => {
  beforeEach(() => {
    posted.length = 0;
  });

  const setUp = (initialScript?: string) => {
    const lang = ref<string | undefined>('AM');
    const request = ref('');
    const script = ref(initialScript);
    const scope = effectScope();
    scope.run(() =>
      useYeartextLanguageBroadcast({ lang, request, script, symbol: 'am' }),
    );
    return { lang, request, scope, script };
  };

  it('sends them again when the media window asks, as after a crash', async () => {
    const { request, scope } = setUp('ETHIOPIC');
    expect(posted).toEqual(ALL);
    posted.length = 0;

    request.value = '1';
    await nextTick();

    expect(posted).toEqual(ALL);
    scope.stop();
  });

  it('sends the script once it is known', async () => {
    const { scope, script } = setUp();
    expect(posted).toEqual(ALL.slice(1));
    posted.length = 0;

    script.value = 'ETHIOPIC';
    await nextTick();

    expect(posted).toEqual(['current-script: ETHIOPIC']);
    scope.stop();
  });
});
