import { describe, expect, test } from 'vitest';
import { computeComparison } from './alert';

describe('computeComparison', () => {
  test('alerts when warmer by more than 5°C', () => {
    const r = computeComparison({ currentC: 20, baselineC: 14 });
    expect(r).toEqual({ deltaC: 6, isAlert: true, direction: 'warmer', status: 'alert' });
  });

  test('alerts when colder by more than 5°C', () => {
    const r = computeComparison({ currentC: 8, baselineC: 15 });
    expect(r.isAlert).toBe(true);
    expect(r.direction).toBe('colder');
    expect(r.status).toBe('alert');
    expect(r.deltaC).toBe(-7);
  });

  test('does NOT alert at exactly 5°C (strict threshold)', () => {
    const r = computeComparison({ currentC: 19, baselineC: 14 });
    expect(r.deltaC).toBe(5);
    expect(r.isAlert).toBe(false);
    expect(r.status).toBe('ok');
    expect(r.direction).toBe('warmer');
  });

  test('alerts just above the threshold', () => {
    const r = computeComparison({ currentC: 19.5, baselineC: 14 });
    expect(r.isAlert).toBe(true);
  });

  test('reports baseline-unavailable when baseline is null', () => {
    const r = computeComparison({ currentC: 10, baselineC: null });
    expect(r).toEqual({
      deltaC: null,
      isAlert: false,
      direction: null,
      status: 'baseline-unavailable',
    });
  });
});
