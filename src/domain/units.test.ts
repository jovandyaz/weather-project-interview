import { describe, expect, test } from 'vitest';
import { cToF, cDeltaToF, formatTemp, formatDelta, formatDeltaMagnitude } from './units';

describe('cToF', () => {
  test('converts known values', () => {
    expect(cToF(0)).toBe(32);
    expect(cToF(100)).toBe(212);
    expect(cToF(-40)).toBe(-40);
  });
});

describe('cDeltaToF', () => {
  test('scales a difference without the 32 offset', () => {
    expect(cDeltaToF(5)).toBe(9);
    expect(cDeltaToF(0)).toBe(0);
    expect(cDeltaToF(-10)).toBe(-18);
  });
});

describe('formatTemp', () => {
  test('formats in Celsius and Fahrenheit', () => {
    expect(formatTemp(14, 'C')).toBe('14.0°C');
    expect(formatTemp(0, 'F')).toBe('32.0°F');
  });
});

describe('formatDelta', () => {
  test('includes a sign', () => {
    expect(formatDelta(6, 'C')).toBe('+6.0°C');
    expect(formatDelta(-5, 'C')).toBe('-5.0°C');
    expect(formatDelta(6, 'F')).toBe('+10.8°F');
  });
});

describe('formatDeltaMagnitude', () => {
  test('is always unsigned', () => {
    expect(formatDeltaMagnitude(-6, 'C')).toBe('6.0°C');
    expect(formatDeltaMagnitude(6, 'F')).toBe('10.8°F');
  });
});
