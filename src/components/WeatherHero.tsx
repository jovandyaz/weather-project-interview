import type { Condition } from '@/domain/weather';
import type { Comparison } from '@/domain/alert';
import { formatTemp, type Unit } from '@/domain/units';
import { ConditionIcon } from './ConditionIcon';
import { DeltaChip } from './DeltaChip';

interface Props {
  currentC: number | null;
  condition: Condition | null;
  comparison: Comparison | null;
  unit: Unit;
}

export function WeatherHero({ currentC, condition, comparison, unit }: Props) {
  return (
    <div className="flex flex-col gap-4">
      {/* Primary temp + condition row */}
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        {/* Temperature — editorial display numeral */}
        <span
          className="text-6xl font-thin tabular-nums tracking-tighter text-foreground sm:text-7xl"
          aria-label={currentC === null ? 'Temperature unavailable' : `Current temperature ${formatTemp(currentC, unit)}`}
        >
          {currentC === null ? '—' : formatTemp(currentC, unit)}
        </span>

        {/* Condition — stacks below on mobile, floats beside on sm+ */}
        {condition && (
          <span className="flex items-center gap-2 pb-1 text-muted-foreground">
            <ConditionIcon kind={condition.kind} className="h-6 w-6 sm:h-7 sm:w-7" />
            <span className="text-base font-medium tracking-wide sm:text-lg">
              {condition.label}
            </span>
          </span>
        )}
      </div>

      {/* Delta chip — rendered below the hero row */}
      {comparison && <DeltaChip comparison={comparison} unit={unit} />}
    </div>
  );
}
