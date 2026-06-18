import { useCallback, useEffect, useRef, useState } from 'react';
import { getBaselineMean, getCurrentWeather } from '../api/openMeteo';
import { computeComparison, type Comparison } from '../domain/alert';
import { moscowTodayISO, oneYearAgoISO } from '../domain/dates';
import { weatherCodeToCondition, type Condition } from '../domain/weather';

export interface WeatherState {
  status: 'loading' | 'ready' | 'error';
  currentC: number | null;
  baselineC: number | null;
  baselineDateISO: string | null;
  comparison: Comparison | null;
  condition: Condition | null;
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
  condition: null,
  lastUpdated: null,
  error: null,
};

export function useMoscowWeather(): WeatherState {
  const [data, setData] = useState<Data>(INITIAL);
  const controllerRef = useRef<AbortController | null>(null);

  const load = useCallback(async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    const { signal } = controller;

    setData((prev) => ({ ...prev, status: 'loading', error: null }));
    try {
      const baselineDateISO = oneYearAgoISO(moscowTodayISO(new Date()));
      const [current, baselineC] = await Promise.all([
        getCurrentWeather(signal),
        getBaselineMean(baselineDateISO, signal),
      ]);
      if (signal.aborted) return;
      const currentC = current.tempC;
      setData({
        status: 'ready',
        currentC,
        baselineC,
        baselineDateISO,
        comparison: computeComparison({ currentC, baselineC }),
        condition: weatherCodeToCondition(current.weatherCode),
        lastUpdated: new Date(),
        error: null,
      });
    } catch (err) {
      if (signal.aborted) return;
      setData((prev) => ({
        ...prev,
        status: 'error',
        error: err instanceof Error ? err.message : 'Unknown error',
      }));
    }
  }, []);

  useEffect(() => {
    void load();
    return () => controllerRef.current?.abort();
  }, [load]);

  const refresh = useCallback(() => {
    void load();
  }, [load]);

  return { ...data, refresh };
}
