import { TriangleAlert } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Comparison } from '@/domain/alert';
import { formatDeltaMagnitude, type Unit } from '@/domain/units';

interface AlertBannerProps {
  comparison: Comparison;
  unit: Unit;
  baselineDateLabel: string;
}

export function AlertBanner({ comparison, unit, baselineDateLabel }: AlertBannerProps) {
  if (comparison.status !== 'alert' || comparison.deltaC === null) return null;
  const magnitude = formatDeltaMagnitude(comparison.deltaC, unit);
  return (
    <div
      role="alert"
      className={cn(
        // Layout — left accent bar + icon + text in one horizontal band
        'relative flex items-start gap-3 overflow-hidden',
        'rounded-xl border border-red-200/70 bg-red-50/60 px-4 py-3.5',
        'dark:border-red-900/40 dark:bg-red-950/25',
        // Subtle left-edge highlight strip
        'before:absolute before:inset-y-0 before:left-0 before:w-[3px]',
        'before:rounded-l-xl before:bg-destructive/70',
      )}
    >
      {/* Icon */}
      <TriangleAlert
        className="mt-0.5 h-4 w-4 shrink-0 text-destructive"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-destructive/80">
          Temperature anomaly
        </p>
        <p className="text-sm leading-snug text-destructive/90">
          <span className="tabular-nums font-medium">{magnitude}</span>{' '}
          {comparison.direction} than this day last year ({baselineDateLabel})
        </p>
      </div>
    </div>
  );
}
