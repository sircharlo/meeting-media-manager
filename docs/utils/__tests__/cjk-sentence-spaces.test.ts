import { describe, expect, it } from 'vitest';

import { removeCjkSentenceSpaces } from '../cjk-sentence-spaces.mjs';

describe('removeCjkSentenceSpaces', () => {
  it('removes the gap Crowdin leaves between joined sentences', () => {
    expect(
      removeCjkSentenceSpaces(
        'メディア画面機能を有効にします。 2台目のモニターで必要です。',
      ),
    ).toEqual({
      content: 'メディア画面機能を有効にします。2台目のモニターで必要です。',
      count: 1,
    });
  });

  it.each([
    ['。', '是的。 M³ 会尽量', '是的。M³ 会尽量'],
    ['！', 'はい！  M³では', 'はい！M³では'],
    [
      '？',
      '使えますか？ [ダウンロード](download)',
      '使えますか？[ダウンロード](download)',
    ],
    ['。 before bold', 'します。 **設定**を', 'します。**設定**を'],
  ])('handles %s', (_label, line, expected) => {
    expect(removeCjkSentenceSpaces(line).content).toBe(expected);
  });

  it('keeps the space before a heading anchor', () => {
    const line = '### M³は私の言語で使えますか？ {#language-support}';
    expect(removeCjkSentenceSpaces(line)).toEqual({ content: line, count: 0 });
  });

  it('keeps spaces at the end of a line, where two make a line break', () => {
    const content = '一行目です。  \n二行目です。';
    expect(removeCjkSentenceSpaces(content)).toEqual({ content, count: 0 });
  });

  it('leaves inline code and code blocks alone', () => {
    const content = [
      '`例。 そのまま` は変わりません。 次の文です。',
      '```',
      'コード。 そのまま',
      '```',
      '最後です。 終わり。',
    ].join('\n');

    expect(removeCjkSentenceSpaces(content)).toEqual({
      content: [
        '`例。 そのまま` は変わりません。次の文です。',
        '```',
        'コード。 そのまま',
        '```',
        '最後です。終わり。',
      ].join('\n'),
      count: 2,
    });
  });

  it('leaves text without full-width sentence marks alone', () => {
    const content = 'Done. Next sentence! Another? Yes.';
    expect(removeCjkSentenceSpaces(content)).toEqual({ content, count: 0 });
  });
});
