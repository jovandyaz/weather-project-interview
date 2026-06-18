import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TempCard } from '../TempCard';

describe('TempCard', () => {
  test('shows the formatted value for the active unit', () => {
    render(<TempCard label="Current" valueC={20} unit="C" />);
    expect(screen.getByText('Current')).toBeInTheDocument();
    expect(screen.getByText('20.0°C')).toBeInTheDocument();
  });

  test('renders a dash when the value is null', () => {
    render(<TempCard label="Avg" valueC={null} unit="C" />);
    expect(screen.getByText('—')).toBeInTheDocument();
  });
});
