import { useCallback, useEffect, useRef, useState } from 'react';
import { getBaselineMean, getCurrentWeather } from '../api/openMeteo';
import { computeComparison, type Comparison } from '../domain/alert';
import { moscowTodayISO, oneYearAgoISO } from '../domain/dates';
import { weatherCodeToCondition, type Condition } from '../domain/weather';

interface ReadyData {
  currentC: number;
  baselineC: number | null;
  baselineDateISO: string;
  comparison: Comparison;
  condition: Condition;
  lastUpdated: Date;
}

export type WeatherState =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | ({ status: 'ready' } & ReadyData);

export type UseMoscowWeather = WeatherState & { refresh: () => void };

export function useMoscowWeather(): UseMoscowWeather {
  const [data, setData] = useState<WeatherState>({ status: 'loading' });
  const controllerRef = useRef<AbortController | null>(null);

  const load = useCallback(async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    const { signal } = controller;

    setData({ status: 'loading' });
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
      });
    } catch (err) {
      if (signal.aborted) return;
      setData({
        status: 'error',
        error: err instanceof Error ? err.message : 'Unknown error',
      });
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
