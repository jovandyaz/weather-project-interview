import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useMoscowWeather } from '@/hooks/useMoscowWeather';
import { formatDelta, type Unit } from '@/domain/units';
import { formatHuman } from '@/domain/dates';
import { TempCard } from './TempCard';
import { AlertBanner } from './AlertBanner';
import { UnitToggle } from './UnitToggle';

export function Dashboard() {
  const [unit, setUnit] = useState<Unit>('C');
  const weather = useMoscowWeather();

  if (weather.status === 'loading') {
    return (
      <main className="mx-auto w-full max-w-md p-6">
        <p className="text-muted-foreground">Loading Moscow weather…</p>
      </main>
    );
  }

  if (weather.status === 'error') {
    return (
      <main className="mx-auto flex w-full max-w-md flex-col gap-4 p-6">
        <p role="alert" className="text-destructive">
          Couldn't load weather: {weather.error}
        </p>
        <Button type="button" variant="outline" onClick={weather.refresh} className="self-start">
          Retry
        </Button>
      </main>
    );
  }

  const { currentC, baselineC, baselineDateISO, comparison, lastUpdated } = weather;
  const baselineLabel = baselineDateISO ? formatHuman(baselineDateISO) : '';

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-4 p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Moscow</h1>
        <UnitToggle unit={unit} onChange={setUnit} />
      </header>

      {comparison && (
        <AlertBanner comparison={comparison} unit={unit} baselineDateLabel={baselineLabel} />
      )}

      <section className="flex gap-4">
        <TempCard label="Current" valueC={currentC} unit={unit} />
        <TempCard label={baselineLabel ? `Avg on ${baselineLabel}` : 'Avg, last year'} valueC={baselineC} unit={unit} />
      </section>

      {comparison?.status === 'baseline-unavailable' ? (
        <p className="text-sm text-muted-foreground">
          Baseline unavailable — can't compare to last year.
        </p>
      ) : (
        comparison?.deltaC != null && (
          <p className="text-sm text-muted-foreground">
            Difference: {formatDelta(comparison.deltaC, unit)}
          </p>
        )
      )}

      <footer className="flex items-center justify-between text-sm text-muted-foreground">
        {lastUpdated && <span>Updated {lastUpdated.toLocaleTimeString()}</span>}
        <Button type="button" variant="ghost" size="sm" onClick={weather.refresh}>
          Refresh
        </Button>
      </footer>
    </main>
  );
}
