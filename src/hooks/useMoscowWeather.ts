import { useCallback, useEffect, useState } from 'react';
import { getBaselineMean, getCurrentTemp } from '../api/openMeteo';
import { computeComparison, type Comparison } from '../domain/alert';
import { moscowTodayISO, oneYearAgoISO } from '../domain/dates';

export interface WeatherState {
  status: 'loading' | 'ready' | 'error';
  currentC: number | null;
  baselineC: number | null;
  baselineDateISO: string | null;
  comparison: Comparison | null;
  lastUpdated: Date | null;
  error: string | null;
  refresh: () => void;
}

type Data = Omit<WeatherState, 'refresh'>;

const INITIAL: Data = {
  status: 'loading',
  currentC: null,
  baselineC: null,
  baselineDateISO: null,
  comparison: null,
  lastUpdated: null,
  error: null,
};

export function useMoscowWeather(): WeatherState {
  const [data, setData] = useState<Data>(INITIAL);

  const load = useCallback(async (signal?: AbortSignal) => {
    setData((prev) => ({ ...prev, status: 'loading', error: null }));
    try {
      const baselineDateISO = oneYearAgoISO(moscowTodayISO(new Date()));
      const [currentC, baselineC] = await Promise.all([
        getCurrentTemp(signal),
        getBaselineMean(baselineDateISO, signal),
      ]);
      setData({
        status: 'ready',
        currentC,
        baselineC,
        baselineDateISO,
        comparison: computeComparison({ currentC, baselineC }),
        lastUpdated: new Date(),
        error: null,
      });
    } catch (err) {
      if (signal?.aborted) return;
      setData((prev) => ({
        ...prev,
        status: 'error',
        error: err instanceof Error ? err.message : 'Unknown error',
      }));
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const refresh = useCallback(() => {
    void load();
  }, [load]);

  return { ...data, refresh };
}
