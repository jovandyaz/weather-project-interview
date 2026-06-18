export type Unit = 'C' | 'F';

export const cToF = (c: number): number => (c * 9) / 5 + 32;

export const cDeltaToF = (deltaC: number): number => (deltaC * 9) / 5;

export function formatTemp(c: number, unit: Unit, digits = 1): string {
  const value = unit === 'C' ? c : cToF(c);
  return `${value.toFixed(digits)}°${unit}`;
}

export function formatDelta(deltaC: number, unit: Unit, digits = 1): string {
  const value = unit === 'C' ? deltaC : cDeltaToF(deltaC);
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(digits)}°${unit}`;
}

export function formatDeltaMagnitude(deltaC: number, unit: Unit, digits = 1): string {
  const value = unit === 'C' ? Math.abs(deltaC) : Math.abs(cDeltaToF(deltaC));
  return `${value.toFixed(digits)}°${unit}`;
}
