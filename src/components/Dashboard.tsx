import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { useMoscowWeather } from '@/hooks/useMoscowWeather';
import { type Unit } from '@/domain/units';
import { moscowTodayISO, formatHuman } from '@/domain/dates';
import { WeatherHero } from './WeatherHero';
import { ComparisonStats } from './ComparisonStats';
import { AlertBanner } from './AlertBanner';
import { UnitToggle } from './UnitToggle';

const SHELL = 'mx-auto flex w-full max-w-md flex-col gap-5 p-6 md:max-w-lg';

export function Dashboard() {
  const [unit, setUnit] = useState<Unit>('C');
  const weather = useMoscowWeather();

  if (weather.status === 'loading') {
    return (
      <main className={SHELL} aria-busy="true" aria-live="polite">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-7 w-24" />
            <Skeleton className="h-4 w-32" />
          </div>
          <Skeleton className="h-11 w-24 rounded-xl" />
        </div>
        <Skeleton className="h-20 w-48" />
        <Skeleton className="h-12 w-full rounded-lg" />
      </main>
    );
  }

  if (weather.status === 'error') {
    return (
      <main className={SHELL} aria-live="polite">
        <p className="text-destructive font-medium" role="alert">
          Couldn&apos;t reach the weather service.
        </p>
        {weather.error && (
          <p className="text-xs text-muted-foreground">{weather.error}</p>
        )}
        <Button
          type="button"
          variant="outline"
          onClick={weather.refresh}
          className="self-start"
        >
          Retry
        </Button>
      </main>
    );
  }

  const { currentC, baselineC, baselineDateISO, comparison, condition, lastUpdated } = weather;
  const today = formatHuman(moscowTodayISO(new Date()));
  const baselineLabel = baselineDateISO ? formatHuman(baselineDateISO) : '';

  return (
    <main className={SHELL} aria-live="polite">
      {comparison?.status === 'alert' && (
        <AlertBanner comparison={comparison} unit={unit} baselineDateLabel={baselineLabel} />
      )}

      <header className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Moscow</h1>
          <p className="text-sm text-muted-foreground">{today}</p>
        </div>
        <UnitToggle unit={unit} onChange={setUnit} />
      </header>

      <WeatherHero
        currentC={currentC}
        condition={condition}
        comparison={comparison}
        unit={unit}
      />

      <Separator />

      <ComparisonStats
        baselineC={baselineC}
        baselineDateISO={baselineDateISO}
        comparison={comparison}
        unit={unit}
      />

      <footer className="flex items-center justify-between text-sm text-muted-foreground">
        {lastUpdated && <span>Updated {lastUpdated.toLocaleTimeString()}</span>}
        <Button type="button" variant="ghost" size="sm" onClick={weather.refresh}>
          Refresh
        </Button>
      </footer>
    </main>
  );
}
