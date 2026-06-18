import type { Comparison } from '@/domain/alert';
import { formatDelta, formatTemp, type Unit } from '@/domain/units';
import { formatHuman } from '@/domain/dates';
import { cn } from '@/lib/utils';

interface Props {
  baselineC: number | null;
  baselineDateISO: string | null;
  comparison: Comparison | null;
  unit: Unit;
}

export function ComparisonStats({ baselineC, baselineDateISO, comparison, unit }: Props) {
  if (
    !comparison ||
    comparison.status === 'baseline-unavailable' ||
    baselineC === null ||
    comparison.deltaC === null
  ) {
    return (
      <p className="text-[0.8125rem] italic text-muted-foreground/70 tracking-wide">
        No comparison available for last year.
      </p>
    );
  }

  const dateLabel = baselineDateISO ? formatHuman(baselineDateISO) : 'last year';
  const deltaColor = comparison.isAlert
    ? 'text-destructive'
    : comparison.direction === null
      ? 'text-muted-foreground'
      : comparison.direction === 'colder'
        ? 'text-sky-600 dark:text-sky-400'
        : 'text-amber-600 dark:text-amber-400';

  return (
    <dl
      className={cn(
        'grid grid-cols-1 gap-0 divide-y divide-border/50',
        'sm:grid-cols-2 sm:divide-x sm:divide-y-0',
        'rounded-lg border border-border/40 bg-muted/20',
        'overflow-hidden',
      )}
    >
      {/* Last-year baseline stat */}
      <div className="flex flex-col gap-0.5 px-4 py-3.5">
        <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-muted-foreground/60">
          Last year
          <span className="ml-1.5 font-normal normal-case tracking-normal text-muted-foreground/40">
            {dateLabel}
          </span>
        </dt>
        <dd className="mt-1 text-2xl font-light tabular-nums tracking-tight text-foreground">
          {formatTemp(baselineC, unit)}
        </dd>
      </div>

      {/* Delta stat */}
      <div className="flex flex-col gap-0.5 px-4 py-3.5">
        <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-muted-foreground/60">
          Difference
        </dt>
        <dd
          className={cn(
            'mt-1 text-2xl font-light tabular-nums tracking-tight',
            deltaColor,
          )}
        >
          {formatDelta(comparison.deltaC, unit)}
        </dd>
      </div>
    </dl>
  );
}
