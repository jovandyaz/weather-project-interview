import { ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Comparison } from '@/domain/alert';
import { formatDeltaMagnitude, type Unit } from '@/domain/units';

interface DeltaChipProps {
  comparison: Comparison;
  unit: Unit;
}

export function DeltaChip({ comparison, unit }: DeltaChipProps) {
  if (comparison.deltaC === null) return null;

  if (comparison.direction === null) {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50',
          'px-3 py-1 text-xs font-medium tracking-wide text-slate-500',
          'dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400',
        )}
      >
        Same as last year
      </span>
    );
  }

  const isWarmer = comparison.direction === 'warmer';
  const Arrow = isWarmer ? ArrowUp : ArrowDown;
  const word = isWarmer ? 'warmer' : 'cooler';

  const chipColors = comparison.isAlert
    ? cn(
        'border-red-200 bg-red-50 text-destructive',
        'dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400',
      )
    : isWarmer
      ? cn(
          'border-amber-200 bg-amber-50 text-amber-700',
          'dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-400',
        )
      : cn(
          'border-sky-200 bg-sky-50 text-sky-700',
          'dark:border-sky-900/50 dark:bg-sky-950/30 dark:text-sky-400',
        );

  const magnitude = formatDeltaMagnitude(comparison.deltaC, unit);

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-3 py-1',
        'text-xs font-medium tabular-nums transition-all duration-200',
        chipColors,
      )}
    >
      <Arrow className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span className="tracking-wide">
        {magnitude} {word} than last year
      </span>
    </span>
  );
}
