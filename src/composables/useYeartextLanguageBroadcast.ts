import { useBroadcastChannel, watchImmediate } from '@vueuse/core';
import { type MaybeRefOrGetter, toValue } from 'vue';

/**
 * Tells the media window the yeartext's writing script, language code and
 * language symbol, which choose its font and letters: when they change, and
 * each time the window asks for its variables. It does so whenever it loads,
 * which is also after a crash.
 */
export const useYeartextLanguageBroadcast = ({
  lang,
  request,
  script,
  symbol,
}: {
  lang: MaybeRefOrGetter<string | undefined>;
  /** What the media window last asked for its variables with. */
  request: MaybeRefOrGetter<unknown>;
  script: MaybeRefOrGetter<string | undefined>;
  symbol: MaybeRefOrGetter<string | undefined>;
}) => {
  const broadcast = (
    name: string,
    source: MaybeRefOrGetter<string | undefined>,
  ) => {
    const { post } = useBroadcastChannel<string, string>({ name });
    watchImmediate(
      [() => toValue(source), () => toValue(request)],
      ([value]) => {
        if (value) post(value);
      },
    );
  };

  broadcast('current-script', script);
  broadcast('current-lang', lang);
  broadcast('current-lang-symbol', symbol);
};
