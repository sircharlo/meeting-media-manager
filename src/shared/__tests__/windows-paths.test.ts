import { describe, expect, it } from 'vitest';

import { toWindowsLongPath, WINDOWS_MAX_PATH } from '../windows-paths';

const folder = (length: number) => 'x'.repeat(length);

describe('toWindowsLongPath', () => {
  it('leaves paths on other platforms as they are', () => {
    const path = `/home/user/${folder(300)}/file.db`;
    expect(toWindowsLongPath(path, 'linux')).toBe(path);
    expect(toWindowsLongPath(path, 'darwin')).toBe(path);
  });

  it('leaves a Windows path shorter than MAX_PATH as it is', () => {
    const path = `C:/Users/user/${folder(237)}/file.db`;
    expect(path).toHaveLength(WINDOWS_MAX_PATH - 1);
    expect(toWindowsLongPath(path, 'win32')).toBe(path);
  });

  it('prefixes a drive path that reaches MAX_PATH, with backslashes', () => {
    const path = `C:/Users/user/${folder(238)}/file.db`;
    expect(path).toHaveLength(WINDOWS_MAX_PATH);
    expect(toWindowsLongPath(path, 'win32')).toBe(
      `\\\\?\\C:\\Users\\user\\${folder(238)}\\file.db`,
    );
  });

  it('counts the characters the caller reserves', () => {
    const path = `C:/Users/user/${folder(230)}/file.db`;
    expect(toWindowsLongPath(path, 'win32', 7)).toBe(path);
    expect(toWindowsLongPath(path, 'win32', 8)).toBe(
      `\\\\?\\C:\\Users\\user\\${folder(230)}\\file.db`,
    );
  });

  it('prefixes a network path with \\\\?\\UNC\\', () => {
    const path = `//server/share/${folder(260)}/file.db`;
    expect(toWindowsLongPath(path, 'win32')).toBe(
      `\\\\?\\UNC\\server\\share\\${folder(260)}\\file.db`,
    );
    expect(toWindowsLongPath(path.replaceAll('/', '\\'), 'win32')).toBe(
      `\\\\?\\UNC\\server\\share\\${folder(260)}\\file.db`,
    );
  });

  it.each([
    [`\\\\?\\C:\\Users\\user\\${folder(260)}\\file.db`],
    [`\\\\.\\C:\\Users\\user\\${folder(260)}\\file.db`],
    [`relative/${folder(260)}/file.db`],
  ])('leaves %s as it is', (path) => {
    expect(toWindowsLongPath(path, 'win32')).toBe(path);
  });
});
