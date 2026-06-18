export type ConditionKind = 'clear' | 'partly' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'thunder';

export interface Condition {
  kind: ConditionKind;
  label: string;
}

export function weatherCodeToCondition(code: number): Condition {
  if (code === 0) return { kind: 'clear', label: 'Clear' };
  if (code === 1 || code === 2) return { kind: 'partly', label: 'Partly cloudy' };
  if (code === 3) return { kind: 'cloudy', label: 'Overcast' };
  if (code === 45 || code === 48) return { kind: 'fog', label: 'Fog' };
  if (code >= 51 && code <= 67) return { kind: 'rain', label: 'Rain' };
  if (code >= 80 && code <= 82) return { kind: 'rain', label: 'Showers' };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { kind: 'snow', label: 'Snow' };
  if (code >= 95 && code <= 99) return { kind: 'thunder', label: 'Thunderstorm' };
  return { kind: 'cloudy', label: '—' };
}
