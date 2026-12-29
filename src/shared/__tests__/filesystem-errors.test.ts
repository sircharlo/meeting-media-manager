import { describe, expect, it } from 'vitest';

import {
  isIncompleteZipError,
  isUndescribedReadError,
} from '../filesystem-errors';

// MMM-V2-3F9: a damaged zip somebody adds is their file's fault, not M³'s.
describe('isIncompleteZipError', () => {
  it.each([
    "Error invoking remote method 'unzip': Error: End of central directory record signature not found. Either not a zip file, or file is truncated.",
    'Invalid zip: not a zip file',
    "Error invoking remote method 'unzip': Error: invalid local file header signature: 0x0",
    'invalid central directory file header signature: 0x0',
  ])('is true for a zip that is not whole (%s)', (message) => {
    expect(isIncompleteZipError(new Error(message))).toBe(true);
  });

  it.each([
    new Error('Reached max. size (failsafe)'),
    new Error('EACCES: permission denied, open'),
    undefined,
  ])('is false for any other failure (%s)', (error) => {
    expect(isIncompleteZipError(error)).toBe(false);
  });
});

// MMM-V2-3PP: the same UV_UNKNOWN code means an unopenable file when a read
// gave it, and a fault in M³ when a write did, so only the read is answered
// with a notice instead of a report.
describe('isUndescribedReadError', () => {
  it.each([
    // As it crossed the contextBridge: only the message survives, so the code
    // and the syscall are read back out of it.
    new Error('UNKNOWN: unknown error, read'),
    Object.assign(new Error('read failed'), {
      code: 'UNKNOWN',
      syscall: 'read',
    }),
  ])('is true for a read the OS could not describe (%j)', (error) => {
    expect(isUndescribedReadError(error)).toBe(true);
  });

  it('is false for the same code from a write', () => {
    expect(
      isUndescribedReadError(
        Object.assign(new Error('write failed'), {
          code: 'UNKNOWN',
          syscall: 'write',
        }),
      ),
    ).toBe(false);
  });

  it.each([
    Object.assign(new Error('no such file'), { code: 'ENOENT' }),
    Object.assign(new Error('nothing named'), { code: 'UNKNOWN' }),
    new Error('Something else entirely'),
    undefined,
    null,
    'UNKNOWN',
    {},
  ])('is false for anything else (%j)', (error) => {
    expect(isUndescribedReadError(error)).toBe(false);
  });
});
