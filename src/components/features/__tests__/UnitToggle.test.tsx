import { describe, expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { UnitToggle } from '../UnitToggle';

describe('UnitToggle', () => {
  // Radix ToggleGroup type="single" renders the root as role="radiogroup" and
  // each item as role="radio" with aria-checked (not role="button" + data-state).
  test('marks the active unit as on', () => {
    render(<UnitToggle unit="C" onChange={() => {}} />);
    expect(screen.getByRole('radio', { name: /celsius/i })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: /fahrenheit/i })).toHaveAttribute('aria-checked', 'false');
  });

  test('calls onChange with the clicked unit', async () => {
    const onChange = vi.fn();
    render(<UnitToggle unit="C" onChange={onChange} />);
    await userEvent.click(screen.getByRole('radio', { name: /fahrenheit/i }));
    expect(onChange).toHaveBeenCalledWith('F');
  });
});
