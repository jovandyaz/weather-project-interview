export const ALERT_THRESHOLD_C = 5;

export type AlertStatus = 'ok' | 'alert' | 'baseline-unavailable';

export interface Comparison {
  deltaC: number | null;
  isAlert: boolean;
  direction: 'warmer' | 'colder' | null;
  status: AlertStatus;
}

export function computeComparison(input: {
  currentC: number;
  baselineC: number | null;
}): Comparison {
  const { currentC, baselineC } = input;

  if (baselineC === null) {
    return { deltaC: null, isAlert: false, direction: null, status: 'baseline-unavailable' };
  }

  const deltaC = currentC - baselineC;
  const isAlert = Math.abs(deltaC) > ALERT_THRESHOLD_C;
  const direction = deltaC > 0 ? 'warmer' : deltaC < 0 ? 'colder' : null;

  return { deltaC, isAlert, direction, status: isAlert ? 'alert' : 'ok' };
}
