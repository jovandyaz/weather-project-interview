import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WeatherHero } from './WeatherHero';
import type { Comparison } from '@/domain/alert';

describe('WeatherHero', () => {
  test('shows temp, condition label, and delta copy', () => {
    const cmp: Comparison = { deltaC: 6, isAlert: true, direction: 'warmer', status: 'alert' };
    render(<WeatherHero currentC={20} condition={{ kind: 'clear', label: 'Clear' }} comparison={cmp} unit="C" />);
    expect(screen.getByText('20.0°C')).toBeInTheDocument();
    expect(screen.getByText('Clear')).toBeInTheDocument();
    expect(screen.getByText(/warmer than last year/i)).toBeInTheDocument();
  });
  test('renders a dash when temp is null', () => {
    render(<WeatherHero currentC={null} condition={null} comparison={null} unit="C" />);
    expect(screen.getByText('—')).toBeInTheDocument();
  });
});
