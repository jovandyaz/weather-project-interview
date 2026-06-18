import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatTemp, type Unit } from '@/domain/units';

interface TempCardProps {
  label: string;
  valueC: number | null;
  unit: Unit;
}

export function TempCard({ label, valueC, unit }: TempCardProps) {
  return (
    <Card className="flex-1">
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <span className="text-3xl font-semibold tabular-nums">
          {valueC === null ? '—' : formatTemp(valueC, unit)}
        </span>
      </CardContent>
    </Card>
  );
}
