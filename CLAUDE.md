# CLAUDE.md

Guidance for Claude Code working in this repo.

## What this is

Single-screen dashboard: Moscow's current temperature plus an alert when it is more than
5 °C off the mean temperature for the same calendar day one year ago. Keyless
[Open-Meteo](https://open-meteo.com) API. React 18 + Vite + TypeScript (strict),
Tailwind v4 + shadcn/ui, pnpm.

## Commands

- `pnpm dev` — dev server
- `pnpm test:run` — run tests once (run before committing)
- `pnpm typecheck` — `tsc --noEmit`
- `pnpm lint` — eslint (includes React hooks rules)
- `pnpm build` — type-check + production build

## Architecture (layered — keep the boundaries)

- `src/domain/` — pure logic, **no I/O**: `units` (temp/delta conversion), `dates`,
  `alert` (comparison), `weather` (WMO code → condition). Fully unit-tested.
- `src/api/openMeteo.ts` — fetch client only.
- `src/hooks/useMoscowWeather.ts` — fetch orchestration + state. `WeatherState` is a
  discriminated union: `loading | error | ready`.
- `src/components/` — presentational only. All temperature math goes through
  `domain/units`, condition through `domain/weather`, date labels through `domain/dates`.
- `src/components/ui/` — shadcn primitives.

## Invariants — do not break

- The alert decision is computed **in °C**: `isAlert = Math.abs(currentC - baselineC) > 5`
  (strict `>`). The unit toggle is **display-only** and must never reach the
  comparison/alert logic.
- Converting a **delta** to °F uses `cDeltaToF` (×9/5, no +32 offset), **not** `cToF`.
  Absolute temperatures use `cToF`.
- Null baseline → `baseline-unavailable`: show the current temp, **no alert and no delta
  chip**. Never raise a false alert when the baseline is missing.
- The hook aborts in-flight requests on unmount and at the start of every `load()`. Keep
  the `signal.aborted` guards before each `setState`.

## Conventions

- `@/` alias → `src/`. Mobile-first Tailwind: base utilities target mobile, then `sm:`/`md:`.
- Add behavior with TDD. Keep `pnpm lint`, `pnpm typecheck`, `pnpm test:run`, and
  `pnpm build` green before committing.
- Commits: single-line Conventional Commits, lowercase, no body, no trailer, no
