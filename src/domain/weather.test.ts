import { describe, expect, test } from 'vitest';
import { weatherCodeToCondition } from './weather';

describe('weatherCodeToCondition', () => {
  test('maps representative WMO codes', () => {
    expect(weatherCodeToCondition(0)).toEqual({ kind: 'clear', label: 'Clear' });
    expect(weatherCodeToCondition(2)).toEqual({ kind: 'partly', label: 'Partly cloudy' });
    expect(weatherCodeToCondition(3)).toEqual({ kind: 'cloudy', label: 'Overcast' });
    expect(weatherCodeToCondition(48)).toEqual({ kind: 'fog', label: 'Fog' });
    expect(weatherCodeToCondition(61)).toEqual({ kind: 'rain', label: 'Rain' });
    expect(weatherCodeToCondition(81)).toEqual({ kind: 'rain', label: 'Showers' });
    expect(weatherCodeToCondition(73)).toEqual({ kind: 'snow', label: 'Snow' });
    expect(weatherCodeToCondition(96)).toEqual({ kind: 'thunder', label: 'Thunderstorm' });
  });

  test('falls back safely for unknown codes (incl. sentinel -1)', () => {
    expect(weatherCodeToCondition(999)).toEqual({ kind: 'cloudy', label: '—' });
    expect(weatherCodeToCondition(-1)).toEqual({ kind: 'cloudy', label: '—' });
  });
});
