import {
  composeSummary,
  parseList,
  readJwpubLanguage,
  splitAdditions,
  writeList,
  writeType,
} from 'app/scripts/lib/mepslangs.mjs';
import { readFileSync } from 'node:fs';
import { crc32 } from 'node:zlib';
import { describe, expect, it } from 'vitest';

const LIST = `/** Notes. */
const mepslangs: Record<number, JwLangCode> = {
  0: 'E',
  1: 'S',
  5: 'T',
};

export default mepslangs;
`;

const TYPE = `export type JwLangCode =
  | 'E'
  | 'S'
  | 'T';

export type JwLangSymbol =
  | 'en'
  | 'es';
`;

const NEW = { code: 'F', number: 3, pub: 'T-31' };

/** A zip holding one uncompressed file, as small as they get. */
const zipWith = (name: string, content: string) => {
  const data = Buffer.from(content);
  const path = Buffer.from(name);
  const crc = crc32(data);
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(data.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(path.length, 26);
  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt32LE(crc, 16);
  central.writeUInt32LE(data.length, 20);
  central.writeUInt32LE(data.length, 24);
  central.writeUInt16LE(path.length, 28);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(1, 8);
  end.writeUInt16LE(1, 10);
  end.writeUInt32LE(central.length + path.length, 12);
  end.writeUInt32LE(local.length + path.length + data.length, 16);
  return Buffer.concat([local, path, data, central, path, end]);
};

describe('the built-in language list', () => {
  it('has each language once, all of them in the type', () => {
    const list = parseList(readFileSync('src/constants/mepslangs.ts', 'utf8'));
    const types = readFileSync('src/types/jw/lang.d.ts', 'utf8');

    expect(new Set(list.values()).size).toBe(list.size);
    expect(writeType(types, [...list.values()])).toBe(types);
  });

  it('gets new languages in order, and nothing else changes', () => {
    const { added, merged, refused } = splitAdditions(parseList(LIST), [NEW]);

    expect(added).toEqual([NEW]);
    expect(refused).toEqual([]);
    expect(writeList(LIST, merged)).toBe(
      LIST.replace("  5: 'T'", "  3: 'F',\n  5: 'T'"),
    );
    expect(writeType(TYPE, ['F'])).toBe(
      TYPE.replace("  | 'S'", "  | 'F'\n  | 'S'"),
    );
  });

  it.each([
    ['a number already used', { code: 'F', number: 5, pub: 'll' }],
    ['a code already listed', { code: 'E', number: 9, pub: 'll' }],
    ['a code that is not one', { code: "F', x: '", number: 9, pub: 'll' }],
    ['a number that is not one', { code: 'F', number: 1.5, pub: 'll' }],
  ])('refuses %s', (_name, language) => {
    const { added, merged, refused } = splitAdditions(parseList(LIST), [
      language,
    ]);

    expect(added).toEqual([]);
    expect(refused).toHaveLength(1);
    expect(writeList(LIST, merged)).toBe(LIST);
  });

  it('says what was added, and what could not be', () => {
    const summary = composeSummary({
      added: [NEW],
      refused: [{ code: 'X', existing: 'T', number: 5, pub: 'll' }],
      unresolved: ['ABC'],
    });

    expect(summary).toContain('| F | 3 | T-31 |');
    expect(summary).toContain('- X: 5 in ll, which is T in the list');
    expect(summary).toContain('ABC');
  });
});

describe("a JWPUB file's language", () => {
  it('is read from its manifest', async () => {
    const jwpub = zipWith('manifest.json', '{"publication":{"language":1434}}');

    await expect(readJwpubLanguage(jwpub)).resolves.toBe(1434);
  });

  it.each([
    ['manifest.json', '{"publication":{}}', 'its language is undefined'],
    ['contents', '', 'it has no manifest.json'],
  ])('fails when %s holds %s', async (name, content, message) => {
    await expect(readJwpubLanguage(zipWith(name, content))).rejects.toThrow(
      message,
    );
  });
});
