import { afterEach, describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Dashboard } from './Dashboard';

function stubFetch(current: number | 'fail', baselineMean: number | null) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: string | URL) => {
      const url = input.toString();
      if (url.includes('/v1/forecast')) {
        if (current === 'fail') return { ok: false, status: 500 } as Response;
        return { ok: true, json: async () => ({ current: { temperature_2m: current } }) } as Response;
      }
      return {
        ok: true,
        json: async () => ({ daily: { temperature_2m_mean: [baselineMean] } }),
      } as Response;
    }),
  );
}

afterEach(() => vi.unstubAllGlobals());

describe('Dashboard', () => {
  test('shows an alert when the delta exceeds 5°C', async () => {
    stubFetch(22, 14);
    render(<Dashboard />);
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/warmer/);
    expect(alert).toHaveTextContent('8.0°C');
  });

  test('shows no alert when the delta is within 5°C', async () => {
    stubFetch(17, 14);
    render(<Dashboard />);
    await screen.findByText('Current');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByText(/Difference:/)).toHaveTextContent('+3.0°C');
  });

  test('shows the baseline-unavailable notice and no alert when baseline is null', async () => {
    stubFetch(30, null);
    render(<Dashboard />);
    expect(await screen.findByText(/baseline unavailable/i)).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    // Verify the label doesn't just say "Avg on " (the broken fallback)
    expect(screen.queryByText('Avg on ')).not.toBeInTheDocument();
  });

  test('shows an error and a Retry button when a fetch fails', async () => {
    stubFetch('fail', 14);
    render(<Dashboard />);
    expect(await screen.findByText(/couldn.t load weather/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument();
  });

  // Adaptation: UnitToggle renders Radix ToggleGroupItem as role="radio" (not role="button").
  // The brief's selector getByRole('button', { name: /fahrenheit/i }) is replaced with
  // getByRole('radio', { name: /fahrenheit/i }) to match the actual Radix aria output.
  test('toggling to °F converts the displayed values', async () => {
    stubFetch(0, 14);
    render(<Dashboard />);
    await screen.findByText('Current');
    await userEvent.click(screen.getByRole('radio', { name: /fahrenheit/i }));
    expect(screen.getByText('32.0°F')).toBeInTheDocument();
  });
});
