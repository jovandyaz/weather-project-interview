import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import type { Unit } from '@/domain/units';

interface UnitToggleProps {
  unit: Unit;
  onChange: (unit: Unit) => void;
}

export function UnitToggle({ unit, onChange }: UnitToggleProps) {
  return (
    <ToggleGroup
      type="single"
      value={unit}
      onValueChange={(value) => {
        if (value === 'C' || value === 'F') onChange(value);
      }}
      variant="outline"
      aria-label="Temperature unit"
    >
      <ToggleGroupItem value="C" aria-label="Celsius">
        °C
      </ToggleGroupItem>
      <ToggleGroupItem value="F" aria-label="Fahrenheit">
        °F
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
