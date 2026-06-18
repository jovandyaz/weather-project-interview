import { afterEach, describe, expect, test, vi } from 'vitest';
import { renderHook, waitFor, act } from '@testing-library/react';
import { useMoscowWeather } from './useMoscowWeather';

function stubFetch(current: number | 'fail', baselineMean: number | null) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: string | URL) => {
      const url = input.toString();
      if (url.includes('/v1/forecast')) {
        if (current === 'fail') return { ok: false, status: 500 } as Response;
        return { ok: true, json: async () => ({ current: { temperature_2m: current, weather_code: 0 } }) } as Response;
      }
      return {
        ok: true,
        json: async () => ({ daily: { temperature_2m_mean: [baselineMean] } }),
      } as Response;
    }),
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useMoscowWeather', () => {
  test('moves from loading to ready with a computed comparison', async () => {
    stubFetch(20, 14);
    const { result } = renderHook(() => useMoscowWeather());

    expect(result.current.status).toBe('loading');

    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(result.current.currentC).toBe(20);
    expect(result.current.baselineC).toBe(14);
    expect(result.current.comparison?.isAlert).toBe(true);
    expect(result.current.condition).toEqual({ kind: 'clear', label: 'Clear' });
    expect(result.current.lastUpdated).toBeInstanceOf(Date);
  });

  test('enters the error state when a fetch fails', async () => {
    stubFetch('fail', 14);
    const { result } = renderHook(() => useMoscowWeather());
    await waitFor(() => expect(result.current.status).toBe('error'));
    expect(result.current.error).toMatch(/500/);
  });

  test('refresh re-fetches', async () => {
    stubFetch(20, 14);
    const { result } = renderHook(() => useMoscowWeather());
    await waitFor(() => expect(result.current.status).toBe('ready'));

    stubFetch(10, 14);
    act(() => result.current.refresh());
    await waitFor(() => expect(result.current.currentC).toBe(10));
    expect(result.current.comparison?.isAlert).toBe(false);
  });
});
