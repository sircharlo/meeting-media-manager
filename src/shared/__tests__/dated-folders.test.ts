import {
  getDatedFolderDate,
  getDatedFolderName,
} from 'src/shared/dated-folders';
import { describe, expect, it } from 'vitest';

const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

describe('getDatedFolderDate', () => {
  it.each([
    ['2026-12-27', '2026-12-27'],
    ['2026-12-27 Sunday', '2026-12-27'],
    ['2026-12-31 jeudi', '2026-12-31'],
    ['2026-12-27-Sunday', '2026-12-27'],
    ['2026-12-27 Sunday - Public talk', '2026-12-27'],
  ])('reads the date of "%s"', (folderName, date) => {
    expect(getDatedFolderDate(folderName)).toBe(date);
  });

  it.each([
    'Sunday 2026-12-27',
    'Talks',
    '2026-12-271',
    '20261227',
    '2026-12',
    '',
  ])('finds no date in "%s"', (folderName) => {
    expect(getDatedFolderDate(folderName)).toBeUndefined();
  });
});

describe('getDatedFolderName', () => {
  it('puts the weekday after the date', () => {
    expect(getDatedFolderName('2026-12-27', WEEKDAYS)).toBe(
      '2026-12-27 Sunday',
    );
    expect(getDatedFolderName('2026-12-31', WEEKDAYS)).toBe(
      '2026-12-31 Thursday',
    );
  });

  it('uses the weekday names it is given', () => {
    const french = [
      'dimanche',
      'lundi',
      'mardi',
      'mercredi',
      'jeudi',
      'vendredi',
      'samedi',
    ];
    expect(getDatedFolderName('2026-03-25', french)).toBe(
      '2026-03-25 mercredi',
    );
  });

  it('keeps characters a folder name cannot have out of it', () => {
    const weekdays = WEEKDAYS.map((day) => `${day}:?`);
    expect(getDatedFolderName('2026-12-27', weekdays)).toBe(
      '2026-12-27 Sunday',
    );
  });

  it('names the folder with just the date when there is no weekday name', () => {
    expect(getDatedFolderName('2026-12-27', [])).toBe('2026-12-27');
    expect(getDatedFolderName('2026-12-27', ['  '])).toBe('2026-12-27');
  });

  it('can be read back to its date', () => {
    const name = getDatedFolderName('2026-12-27', WEEKDAYS);
    expect(getDatedFolderDate(name)).toBe('2026-12-27');
  });
});
