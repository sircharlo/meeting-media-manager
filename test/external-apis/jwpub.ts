import type { Buffer } from 'node:buffer';

import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { type Entry, fromBuffer, type ZipFile } from 'yauzl';

// Opens a JWPUB (a zip with a zip in it, which holds an SQLite database) the
// way the main process does, for the functions of src/utils/sqlite.ts.

const openZip = (buffer: Buffer) =>
  new Promise<ZipFile>((resolve, reject) => {
    fromBuffer(buffer, { lazyEntries: true }, (error, zip) => {
      if (error) reject(error);
      else resolve(zip);
    });
  });

const readEntry = (zip: ZipFile, entry: Entry) =>
  new Promise<Buffer>((resolve, reject) => {
    zip.openReadStream(entry, (error, stream) => {
      if (error) {
        reject(error);
        return;
      }
      const chunks: Buffer[] = [];
      stream.on('data', (chunk: Buffer) => chunks.push(chunk));
      stream.on('error', reject);
      stream.on('end', () => resolve(globalThis.Buffer.concat(chunks)));
    });
  });

/** The files of a zip, with the content of those that are asked for. */
export const readZip = async (
  buffer: Buffer,
  isWanted: (name: string) => boolean,
) => {
  const zip = await openZip(buffer);
  const names: string[] = [];
  const contents = new Map<string, Buffer>();
  await new Promise<void>((resolve, reject) => {
    zip.on('error', reject);
    zip.on('end', resolve);
    zip.on('entry', (entry: Entry) => {
      names.push(entry.fileName);
      if (!isWanted(entry.fileName)) {
        zip.readEntry();
        return;
      }
      readEntry(zip, entry).then((content) => {
        contents.set(entry.fileName, content);
        zip.readEntry();
      }, reject);
    });
    zip.readEntry();
  });
  return { contents, names };
};

let database: DatabaseSync | undefined;
let queryErrors: string[] = [];

/** Stands in for the main process's executeQuery, on the open database. */
export const executeQuery = async <T>(
  _path: string,
  query: string,
  params: SQLInputValue[] = [],
): Promise<T[]> => {
  if (!database) throw new Error('No database is open');
  try {
    return database.prepare(query).all(...params) as T[];
  } catch (error) {
    // Such as "no such column: Track". M³'s functions catch it themselves.
    queryErrors.push(error instanceof Error ? error.message : String(error));
    throw error;
  }
};

/** The errors since the last time this was called, each once. */
export const takeQueryErrors = () => {
  const errors = [...new Set(queryErrors)];
  queryErrors = [];
  return errors;
};

export const withDatabase = async (
  content: Buffer,
  use: () => Promise<void>,
) => {
  const dir = mkdtempSync(join(tmpdir(), 'external-apis-'));
  const file = join(dir, 'publication.db');
  writeFileSync(file, content);
  database = new DatabaseSync(file, { readOnly: true });
  try {
    await use();
  } finally {
    database.close();
    database = undefined;
    rmSync(dir, { force: true, recursive: true });
  }
};
