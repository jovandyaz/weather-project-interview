import { TriangleAlert } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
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
    <Alert variant="destructive">
      <TriangleAlert className="h-4 w-4" />
      <AlertTitle>Temperature anomaly</AlertTitle>
      <AlertDescription>
        {magnitude} {comparison.direction} than this day last year ({baselineDateLabel})
      </AlertDescription>
    </Alert>
  );
}
