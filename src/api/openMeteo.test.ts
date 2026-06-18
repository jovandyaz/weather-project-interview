import { afterEach, describe, expect, test, vi } from 'vitest';
import { getCurrentTemp, getBaselineMean } from './openMeteo';

function stubFetch(handler: (url: string) => { ok: boolean; status?: number; body?: unknown }) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: string | URL) => {
      const { ok, status = 200, body } = handler(input.toString());
      return { ok, status, json: async () => body } as Response;
    }),
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('getCurrentTemp', () => {
  test('returns current.temperature_2m', async () => {
    stubFetch(() => ({ ok: true, body: { current: { temperature_2m: 21.4 } } }));
    await expect(getCurrentTemp()).resolves.toBe(21.4);
  });

  test('throws on a non-ok response', async () => {
    stubFetch(() => ({ ok: false, status: 503, body: {} }));
    await expect(getCurrentTemp()).rejects.toThrow(/503/);
  });

  test('throws when the temperature is missing', async () => {
    stubFetch(() => ({ ok: true, body: { current: {} } }));
    await expect(getCurrentTemp()).rejects.toThrow(/missing/i);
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
