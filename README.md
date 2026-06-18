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
- `pnpm lint` — lint
- `pnpm build` — type-check + production build

## Architecture

- `src/domain/` — pure logic (unit conversion, date math, alert comparison), no I/O
- `src/api/openMeteo.ts` — Open-Meteo fetch client
- `src/hooks/useMoscowWeather.ts` — fetch orchestration + state
- `src/components/ui/` — shadcn/ui primitives
- `src/components/` — feature components (Dashboard, TempCard, AlertBanner, UnitToggle)
