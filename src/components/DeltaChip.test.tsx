import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import { DeltaChip } from './DeltaChip';
import type { Comparison } from '@/domain/alert';

const mk = (deltaC: number | null, direction: Comparison['direction'], status: Comparison['status']): Comparison =>
  ({ deltaC, isAlert: status === 'alert', direction, status });

describe('DeltaChip', () => {
  test('warmer copy', () => {
    render(<DeltaChip comparison={mk(6, 'warmer', 'alert')} unit="C" />);
    expect(screen.getByText(/warmer than last year/i)).toHaveTextContent('6.0°C');
  });
  test('cooler copy', () => {
    render(<DeltaChip comparison={mk(-2, 'colder', 'ok')} unit="C" />);
    expect(screen.getByText(/cooler than last year/i)).toHaveTextContent('2.0°C');
  });
  test('same when delta is zero', () => {
    render(<DeltaChip comparison={mk(0, null, 'ok')} unit="C" />);
    expect(screen.getByText(/same as last year/i)).toBeInTheDocument();
  });
  test('renders nothing when baseline unavailable', () => {
    const { container } = render(<DeltaChip comparison={mk(null, null, 'baseline-unavailable')} unit="C" />);
    expect(container).toBeEmptyDOMElement();
  });
});
