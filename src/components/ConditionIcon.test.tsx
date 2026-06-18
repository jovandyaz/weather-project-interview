import { describe, expect, test } from 'vitest';
import { render } from '@testing-library/react';
import { ConditionIcon } from './ConditionIcon';

describe('ConditionIcon', () => {
  test('renders an svg for every condition kind', () => {
    for (const kind of ['clear','partly','cloudy','fog','rain','snow','thunder'] as const) {
      const { container } = render(<ConditionIcon kind={kind} />);
      expect(container.querySelector('svg')).toBeInTheDocument();
    }
  });
});
