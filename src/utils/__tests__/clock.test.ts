import { describe, expect, it } from 'vitest';

import { formatClockTime } from '../clock';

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
    expect(formatClockTime(afternoon, 'en-US', full)).toMatch(
      /^03:04:05\sPM$/u,
    );
    expect(
      formatClockTime(afternoon, 'en-US', { ...full, showAmPm: false }),
    ).toBe('03:04:05');
  });

  it('leaves out AM/PM wherever the language puts it', () => {
    const options = { ...full, showAmPm: false };
    // After the time, in two words, in Spanish; before it in Korean, and
    // with no space at all in Chinese.
    expect(formatClockTime(afternoon, 'es', full)).toContain('p. m.');
    expect(formatClockTime(afternoon, 'es', options)).toBe('03:04:05');
    expect(formatClockTime(afternoon, 'ko', full)).toContain('오후');
    expect(formatClockTime(afternoon, 'ko', options)).toBe('03:04:05');
    expect(formatClockTime(afternoon, 'zh-CN', full)).toContain('下午');
    expect(formatClockTime(afternoon, 'zh-CN', options)).toBe('03:04:05');
  });

  it('leaves out the seconds when they are turned off', () => {
    const options = { ...full, showSeconds: false };
    expect(
      formatClockTime(afternoon, 'en-US', { ...options, hour12: false }),
    ).toBe('15:04');
    expect(formatClockTime(afternoon, 'en-US', options)).toMatch(
      /^03:04\sPM$/u,
    );
    expect(
      formatClockTime(afternoon, 'en-US', { ...options, showAmPm: false }),
    ).toBe('03:04');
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
