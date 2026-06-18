import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ComparisonStats } from './ComparisonStats';
import type { Comparison } from '@/domain/alert';

describe('ComparisonStats', () => {
  test('shows last-year temp and difference', () => {
    const cmp: Comparison = { deltaC: -0.9, isAlert: false, direction: 'colder', status: 'ok' };
    render(<ComparisonStats baselineC={15.1} baselineDateISO="2025-06-19" comparison={cmp} unit="C" />);
    expect(screen.getByText(/Jun 19, 2025/)).toBeInTheDocument();
    expect(screen.getByText('15.1°C')).toBeInTheDocument();
    expect(screen.getByText('-0.9°C')).toBeInTheDocument();
  });
  test('renders a neutral difference color when delta is exactly zero', () => {
    const cmp: Comparison = { deltaC: 0, isAlert: false, direction: null, status: 'ok' };
    render(<ComparisonStats baselineC={14} baselineDateISO="2025-06-19" comparison={cmp} unit="C" />);
    const diff = screen.getByText('0.0°C');
    expect(diff.className).toContain('text-muted-foreground');
    expect(diff.className).not.toContain('amber');
  });
  test('shows unavailable note when baseline missing', () => {
    const cmp: Comparison = { deltaC: null, isAlert: false, direction: null, status: 'baseline-unavailable' };
    render(<ComparisonStats baselineC={null} baselineDateISO="2025-06-19" comparison={cmp} unit="C" />);
    expect(screen.getByText(/no comparison available/i)).toBeInTheDocument();
  });
});
