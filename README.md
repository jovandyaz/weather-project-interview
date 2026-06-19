# Moscow Temperature Alert Dashboard

A React + Vite + TypeScript dashboard that shows Moscow's current temperature and
raises an alert when it is more than 5 °C off the mean temperature for the same
calendar date one year ago. Data from the keyless [Open-Meteo](https://open-meteo.com)
API. UI built with Tailwind CSS v4 + shadcn/ui. Package manager: pnpm.

## Scripts

- `pnpm dev` — start the dev server
- `pnpm test` — run tests in watch mode
- `pnpm test:run` — run tests once
- `pnpm typecheck` — type-check without emitting
- `pnpm lint` — lint (includes React hooks rules)
- `pnpm format` — format with Prettier
- `pnpm build` — type-check + production build

## Architecture

- `src/domain/` — pure logic, no I/O: unit conversion (`units`), date math (`dates`), alert comparison (`alert`), WMO weather-code → condition (`weather`)
- `src/api/openMeteo.ts` — Open-Meteo fetch client (`getCurrentWeather`, `getBaselineMean`)
- `src/hooks/useMoscowWeather.ts` — fetch orchestration + state (temp, baseline, comparison, condition)
- `src/components/ui/` — shadcn/ui primitives
- `src/components/` — feature components: `Dashboard` (composition + states), `WeatherHero`, `ConditionIcon`, `DeltaChip`, `ComparisonStats`, `AlertBanner`, `UnitToggle`

The hook exposes `WeatherState` as a discriminated union (`loading | error | ready`).
UI is editorial, light-first, and mobile-first (Tailwind v4 + shadcn/ui). Loading shows
skeletons; errors and a missing baseline are handled with accessible, non-alarming states.

## CI

GitHub Actions runs `lint`, `typecheck`, `test:run`, and `build` on every push and pull
request to `main` ([.github/workflows/ci.yml](.github/workflows/ci.yml)).
