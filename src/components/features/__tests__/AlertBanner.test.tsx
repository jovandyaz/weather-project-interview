import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AlertBanner } from '../AlertBanner';
import type { Comparison } from '@/domain/alert';

const alertComparison: Comparison = { deltaC: 6, isAlert: true, direction: 'warmer', status: 'alert' };

describe('AlertBanner', () => {
  test('renders an alert with magnitude, direction, and date', () => {
    render(<AlertBanner comparison={alertComparison} unit="C" baselineDateLabel="Jun 18, 2025" />);
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('6.0°C');
    expect(alert).toHaveTextContent(/warmer/);
    expect(alert).toHaveTextContent('Jun 18, 2025');
  });

  test('renders nothing when status is not alert', () => {
    const ok: Comparison = { deltaC: 1, isAlert: false, direction: 'warmer', status: 'ok' };
    const { container } = render(
      <AlertBanner comparison={ok} unit="C" baselineDateLabel="Jun 18, 2025" />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
