const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const ARCHIVE_URL = 'https://archive-api.open-meteo.com/v1/archive';

export const MOSCOW = {
  latitude: 55.7558,
  longitude: 37.6173,
  timezone: 'Europe/Moscow',
} as const;

function buildUrl(base: string, params: Record<string, string>): string {
  const url = new URL(base);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  return url.toString();
}

export async function getCurrentTemp(signal?: AbortSignal): Promise<number> {
  const url = buildUrl(FORECAST_URL, {
    latitude: String(MOSCOW.latitude),
    longitude: String(MOSCOW.longitude),
    current: 'temperature_2m',
    timezone: MOSCOW.timezone,
  });
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Forecast request failed: ${res.status}`);
  const data = await res.json();
  const temp = data?.current?.temperature_2m;
  if (typeof temp !== 'number') throw new Error('Current temperature missing in response');
  return temp;
}

export async function getBaselineMean(
  dateISO: string,
  signal?: AbortSignal,
): Promise<number | null> {
  const url = buildUrl(ARCHIVE_URL, {
    latitude: String(MOSCOW.latitude),
    longitude: String(MOSCOW.longitude),
    start_date: dateISO,
    end_date: dateISO,
    daily: 'temperature_2m_mean',
    timezone: MOSCOW.timezone,
  });
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Archive request failed: ${res.status}`);
  const data = await res.json();
  const value = data?.daily?.temperature_2m_mean?.[0];
  return typeof value === 'number' ? value : null;
}
