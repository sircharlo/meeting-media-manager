import { describe, expect, it } from 'vitest';

import { formatClockTime, splitClockTime } from '../clock';

// 3:04:05 PM, in the test's own time zone.
const afternoon = new Date(2026, 11, 7, 15, 4, 5);

const full = { hour12: true, showAmPm: true, showSeconds: true };

describe('formatClockTime', () => {
  it('shows a 24-hour clock with its seconds', () => {
    expect(
      formatClockTime(afternoon, 'en-US', { ...full, hour12: false }),
    ).toBe('15:04:05');
  });

  it('shows AM/PM with a 12-hour clock, unless it is turned off', () => {
    expect(formatClockTime(afternoon, 'en-US', full)).toMatch(/^3:04:05\sPM$/u);
    expect(
      formatClockTime(afternoon, 'en-US', { ...full, showAmPm: false }),
    ).toBe('3:04:05');
  });

  it('puts a 0 before the hour on a 24-hour clock only', () => {
    const morning = new Date(2026, 11, 7, 7, 5, 9);
    const midnight = new Date(2026, 11, 7, 0, 5, 9);
    const twelveHour = { ...full, showAmPm: false };
    const twentyFourHour = { ...full, hour12: false };
    for (const locale of ['en-US', 'fr', 'ko', 'pt-PT']) {
      expect(formatClockTime(morning, locale, twentyFourHour)).toBe('07:05:09');
      expect(formatClockTime(morning, locale, twelveHour)).toBe('7:05:09');
      expect(formatClockTime(midnight, locale, twelveHour)).toBe('12:05:09');
    }
  });

  it('leaves out AM/PM wherever the language puts it', () => {
    const options = { ...full, showAmPm: false };
    // After the time, in two words, in Spanish; before it in Korean, and
    // with no space at all in Chinese.
    expect(formatClockTime(afternoon, 'es', full)).toMatch(/p\.\sm\./u);
    expect(formatClockTime(afternoon, 'es', options)).toBe('3:04:05');
    expect(formatClockTime(afternoon, 'ko', full)).toContain('오후');
    expect(formatClockTime(afternoon, 'ko', options)).toBe('3:04:05');
    expect(formatClockTime(afternoon, 'zh-CN', full)).toContain('下午');
    expect(formatClockTime(afternoon, 'zh-CN', options)).toBe('3:04:05');
  });

  it('leaves out the seconds when they are turned off', () => {
    const options = { ...full, showSeconds: false };
    expect(
      formatClockTime(afternoon, 'en-US', { ...options, hour12: false }),
    ).toBe('15:04');
    expect(formatClockTime(afternoon, 'en-US', options)).toMatch(/^3:04\sPM$/u);
    expect(
      formatClockTime(afternoon, 'en-US', { ...options, showAmPm: false }),
    ).toBe('3:04');
  });

  it("ignores AM/PM being off with a 24-hour clock, which doesn't show it", () => {
    expect(
      formatClockTime(afternoon, 'en-US', {
        hour12: false,
        showAmPm: false,
        showSeconds: true,
      }),
    ).toBe('15:04:05');
  });

  it("falls back to the system's language for one it doesn't know", () => {
    expect(
      formatClockTime(afternoon, 'not a language', { ...full, hour12: false }),
    ).toMatch(/15.04.05/);
    expect(
      formatClockTime(afternoon, undefined, { ...full, hour12: false }),
    ).toMatch(/15.04.05/);
  });
});

describe('splitClockTime', () => {
  it('sets the seconds apart, without the ":" before them', () => {
    expect(
      splitClockTime(afternoon, 'en-US', { ...full, hour12: false }),
    ).toEqual({ end: '', seconds: '05', start: '15:04' });
    expect(
      splitClockTime(afternoon, 'en-US', { ...full, showAmPm: false }),
    ).toEqual({ end: '', seconds: '05', start: '3:04' });
  });

  it('keeps AM/PM where the language puts it', () => {
    const english = splitClockTime(afternoon, 'en-US', full);
    expect(english).toMatchObject({ seconds: '05', start: '3:04' });
    expect(english.end).toMatch(/^\sPM$/u);
    expect(splitClockTime(afternoon, 'ko', full)).toEqual({
      end: '',
      seconds: '05',
      start: '오후 3:04',
    });
  });

  it('has nothing apart when the seconds are turned off', () => {
    const { end, seconds, start } = splitClockTime(afternoon, 'en-US', {
      ...full,
      showSeconds: false,
    });
    expect(start).toMatch(/^3:04\sPM$/u);
    expect(seconds + end).toBe('');
  });
});
