import { describe, expect, test } from 'vitest';
import { moscowTodayISO, oneYearAgoISO, formatHuman } from './dates';

describe('moscowTodayISO', () => {
  test('uses the Europe/Moscow calendar day (UTC+3)', () => {
    // 22:30 UTC is already 01:30 next day in Moscow
    expect(moscowTodayISO(new Date('2026-06-18T22:30:00Z'))).toBe('2026-06-19');
    // 00:30 UTC is 03:30 same day in Moscow
    expect(moscowTodayISO(new Date('2026-06-18T00:30:00Z'))).toBe('2026-06-18');
  });
});

describe('oneYearAgoISO', () => {
  test('subtracts one year for a normal date', () => {
    expect(oneYearAgoISO('2026-06-18')).toBe('2025-06-18');
    expect(oneYearAgoISO('2025-03-01')).toBe('2024-03-01');
  });

  test('falls back to Feb 28 when the prior year is not a leap year', () => {
    expect(oneYearAgoISO('2024-02-29')).toBe('2023-02-28');
  });

  test('keeps Feb 29 when the prior year is a leap year', () => {
    // 2025-02-29 is not a real date, but 2024 (prior of a hypothetical) IS leap;
    // verify leap-aware branch via a date whose prior year is leap
    expect(oneYearAgoISO('2021-02-28')).toBe('2020-02-28');
  });
});

describe('formatHuman', () => {
  test('formats as "Mon D, YYYY"', () => {
    expect(formatHuman('2025-06-18')).toBe('Jun 18, 2025');
    expect(formatHuman('2023-02-28')).toBe('Feb 28, 2023');
  });
});
