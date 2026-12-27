import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { installQuasarPlugin } from 'app/test/vitest/helpers/install-quasar-plugin';
import { installPinia } from 'app/test/vitest/mocks/pinia';
import { QSelect } from 'quasar';
import { fetchJson } from 'src/utils/api';
import { useJwStore } from 'stores/jw';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import PubSymbolsInput from '../PubSymbolsInput.vue';

vi.mock('src/utils/api', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  fetchJson: vi.fn(),
}));

installQuasarPlugin();
installPinia();

const BOOKS = [
  { optionName: 'All', optionValue: '' },
  {
    optionName:
      '<ruby><rb>鼓</rb><rt>Gǔ</rt></ruby><ruby><rb>起</rb><rt>qǐ</rt></ruby><ruby><rb>勇气</rb><rt>yǒngqì</rt></ruby><ruby><rb>与</rb><rt>yǔ</rt></ruby><ruby><rb>上帝</rb><rt>Shàngdì</rt></ruby><ruby><rb>同行</rb><rt>tóngxíng</rt></ruby>',
    optionValue: 'wcg',
  },
  { optionName: '大家一起学圣经', optionValue: 'lfb' },
  {
    optionName: '聖書は<strong><em>実際に</em></strong>何を教えていますか',
    optionValue: 'bh',
  },
];

const BROCHURES = [
  {
    // Without <rb>, and with the parentheses for browsers without ruby.
    optionName:
      '<ruby>历史<rp>(</rp><rt>Lìshǐ</rt><rp>)</rp></ruby><ruby>上<rt>shang</rt></ruby>',
    optionValue: 'WFG',
  },
];

let wrapper: undefined | VueWrapper;

const mountInput = async (modelValue: string[] = []) => {
  wrapper = mount(PubSymbolsInput, { props: { modelValue } });
  await flushPromises();
  const select = wrapper.findComponent(QSelect);
  const getTitles = () =>
    Object.fromEntries(
      (select.props('options') as { title: string; value: string }[]).map(
        ({ title, value }) => [value, title],
      ),
    );
  return { getTitles, select };
};

beforeEach(() => {
  useJwStore().urlVariables.base = 'jw.org';
  vi.mocked(fetchJson).mockImplementation(async (url) => ({
    choices: url.includes('/books/') ? BOOKS : BROCHURES,
  }));
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe('PubSymbolsInput - the publication titles', () => {
  it('are shown without their pinyin and other HTML', async () => {
    const { getTitles } = await mountInput();
    expect(getTitles()).toEqual({
      bh: '聖書は実際に何を教えていますか',
      lfb: '大家一起学圣经',
      wcg: '鼓起勇气与上帝同行',
      wfg: '历史上',
    });
  });

  it('are plain text on the selected publications too', async () => {
    const { select } = await mountInput(['wcg']);
    expect(select.text()).toContain('鼓起勇气与上帝同行 (wcg)');
    expect(select.text()).not.toContain('<');
  });

  it.each([
    ['its title', '勇气与上帝', ['wcg']],
    ['its symbol', 'WCG', ['wcg']],
    ['a tag that was removed', 'ruby', []],
  ])('find a publication by %s', async (_, typed, found) => {
    const { getTitles, select } = await mountInput();
    select.vm.$emit('filter', typed, (fn: () => void) => fn());
    await flushPromises();
    expect(Object.keys(getTitles())).toEqual(found);
  });
});
