import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { cn } from '@/lib/utils';
import type { Unit } from '@/domain/units';

interface UnitToggleProps {
  unit: Unit;
  onChange: (unit: Unit) => void;
}

// Shared item className — extracted for clarity
const itemCls = cn(
  // Touch target: min 44px in both axes
  'h-11 min-w-11 px-4',
  // Typography
  'text-sm font-medium tabular-nums tracking-wide',
  // Default (inactive) state — muted, receded
  'text-muted-foreground/60',
  'border border-border/40 bg-transparent',
  // Hover — slightly elevated
  'hover:bg-muted/60 hover:text-foreground hover:border-border/60',
  // Active press feedback
  'active:scale-[0.96] active:bg-muted',
  // Selected (aria-checked="true") state — sharp foreground, no border
  'data-[state=on]:bg-foreground data-[state=on]:text-background',
  'data-[state=on]:border-foreground data-[state=on]:shadow-sm',
  // Transitions
  'transition-all duration-150',
  // First / last rounding handled by spacing=0 in the group
);

export function UnitToggle({ unit, onChange }: UnitToggleProps) {
  return (
    <ToggleGroup
      type="single"
      value={unit}
      onValueChange={(value) => {
        if (value === 'C' || value === 'F') onChange(value);
      }}
      variant="outline"
      spacing={0}
      aria-label="Temperature unit"
      className="rounded-xl border border-border/40 overflow-hidden shadow-sm"
    >
      <ToggleGroupItem value="C" aria-label="Celsius" className={itemCls}>
        °C
      </ToggleGroupItem>
      <ToggleGroupItem value="F" aria-label="Fahrenheit" className={itemCls}>
        °F
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
