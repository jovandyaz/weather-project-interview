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
    expect(oneYearAgoISO('2025-01-01')).toBe('2024-01-01');
  });

  test('falls back to Feb 28 when the prior year is not a leap year', () => {
    expect(oneYearAgoISO('2024-02-29')).toBe('2023-02-28');
  });

  test('does not clamp a normal Feb 28 when crossing into a leap year', () => {
    // A real Feb-29 input always has a NON-leap prior year (leap years are 4 apart),
    // so the only reachable Feb-29 path is the 02-29 -> 02-28 fallback above.
    // This guards the normal Feb-28 path is left untouched going into a leap year.
    expect(oneYearAgoISO('2025-02-28')).toBe('2024-02-28');
  });
});

describe('formatHuman', () => {
  test('formats as "Mon D, YYYY"', () => {
    expect(formatHuman('2025-06-18')).toBe('Jun 18, 2025');
    expect(formatHuman('2023-02-28')).toBe('Feb 28, 2023');
    expect(formatHuman('2025-06-05')).toBe('Jun 5, 2025');
  });
});
