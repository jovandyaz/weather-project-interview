import { afterEach, describe, expect, test, vi } from 'vitest';
import { getCurrentWeather, getBaselineMean } from './openMeteo';

function stubFetch(handler: (url: string) => { ok: boolean; status?: number; body?: unknown }) {
  vi.stubGlobal('fetch', vi.fn(async (input: string | URL) => {
    const { ok, status = 200, body } = handler(input.toString());
    return { ok, status, json: async () => body } as Response;
  }));
}
afterEach(() => vi.unstubAllGlobals());

describe('getCurrentWeather', () => {
  test('returns tempC and weatherCode', async () => {
    stubFetch(() => ({ ok: true, body: { current: { temperature_2m: 21.4, weather_code: 3 } } }));
    await expect(getCurrentWeather()).resolves.toEqual({ tempC: 21.4, weatherCode: 3 });
  });
  test('falls back weatherCode to -1 when absent (temp still required)', async () => {
    stubFetch(() => ({ ok: true, body: { current: { temperature_2m: 10 } } }));
    await expect(getCurrentWeather()).resolves.toEqual({ tempC: 10, weatherCode: -1 });
  });
  test('throws on non-ok', async () => {
    stubFetch(() => ({ ok: false, status: 503, body: {} }));
    await expect(getCurrentWeather()).rejects.toThrow(/503/);
  });
  test('throws when temperature missing', async () => {
    stubFetch(() => ({ ok: true, body: { current: { weather_code: 0 } } }));
    await expect(getCurrentWeather()).rejects.toThrow(/missing/i);
  });
});

describe('getBaselineMean', () => {
  test('returns the first daily mean', async () => {
    stubFetch(() => ({ ok: true, body: { daily: { temperature_2m_mean: [13.2] } } }));
    await expect(getBaselineMean('2025-06-18')).resolves.toBe(13.2);
  });

  test('returns null when the archive value is null', async () => {
    stubFetch(() => ({ ok: true, body: { daily: { temperature_2m_mean: [null] } } }));
    await expect(getBaselineMean('2025-06-18')).resolves.toBeNull();
  });

  test('throws on a non-ok response', async () => {
    stubFetch(() => ({ ok: false, status: 500, body: {} }));
    await expect(getBaselineMean('2025-06-18')).rejects.toThrow(/500/);
  });
});
