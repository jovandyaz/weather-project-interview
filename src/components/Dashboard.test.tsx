import { afterEach, describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Dashboard } from './Dashboard';

function stubFetch(current: number | 'fail', baselineMean: number | null, code = 0) {
  vi.stubGlobal('fetch', vi.fn(async (input: string | URL) => {
    const url = input.toString();
    if (url.includes('/v1/forecast')) {
      if (current === 'fail') return { ok: false, status: 500 } as Response;
      return { ok: true, json: async () => ({ current: { temperature_2m: current, weather_code: code } }) } as Response;
    }
    return { ok: true, json: async () => ({ daily: { temperature_2m_mean: [baselineMean] } }) } as Response;
  }));
}
afterEach(() => vi.unstubAllGlobals());

describe('Dashboard', () => {
  test('alert when delta exceeds 5°C', async () => {
    stubFetch(22, 14);
    render(<Dashboard />);
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/warmer/);
    expect(alert).toHaveTextContent('8.0°C');
  });
  test('no alert within 5°C, shows difference', async () => {
    stubFetch(17, 14);
    render(<Dashboard />);
    await screen.findByText('Clear');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByText('+3.0°C')).toBeInTheDocument();
  });
  test('baseline-unavailable note, no alert', async () => {
    stubFetch(30, null);
    render(<Dashboard />);
    expect(await screen.findByText(/no comparison available/i)).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
  test('error + retry on fetch failure', async () => {
    stubFetch('fail', 14);
    render(<Dashboard />);
    expect(await screen.findByText(/couldn.t reach the weather service/i)).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent(/couldn.t reach the weather service/i);
    expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument();
  });
  test('toggle to °F converts the hero value', async () => {
    stubFetch(0, 14);
    render(<Dashboard />);
    await screen.findByText('Clear');
    await userEvent.click(screen.getByRole('radio', { name: /fahrenheit/i }));
    expect(screen.getByText('32.0°F')).toBeInTheDocument();
  });
});
