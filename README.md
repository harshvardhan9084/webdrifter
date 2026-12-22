# WEBDRIFTER

Procedural open-world drift game — Three.js + TypeScript, mobile-first, always
landscape (portrait devices get the whole game rotated 90°, slowroads-style).
Pacejka tire physics with friction-circle coupling, 120 Hz fixed-step sim,
per-surface grip, drift scoring, synthetic engine audio, and an extreme
graphics dial that runs from "nearly off" to near-cinematic.

**Play:** https://harshvardhan9084.github.io/webdrifter/

## Repo layout

- **Repo root = what GitHub Pages serves.** `index.html`, `assets/`, `sw.js`,
  `manifest.webmanifest`, `icon.svg` here are build artifacts (`npm run publish`).
- **`app/` = all source** (Vite root): `app/index.html`, `app/src/**`,
  `app/public/**`, `app/scripts/phys-test.mjs`.
- `docs/PLAN.md` — milestone plan (M0–M7) used as the completeness audit baseline.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server on `:3000`, serves `app/` |
| `npm run build` | Production build into `dist/` |
| `npm run phystest` | Physics regression gate (12 checks, tire/suspension model) |
| `npm run publish` | Build + copy the artifact to the repo root — every push to `main` republishes the site (Pages source: `main /`) |
| `npm run typecheck` | `tsc --noEmit` |

Physics is non-negotiable: run `npm run phystest` before any commit that
touches `app/src/vehicle/**`, `app/src/world/**`, or the game loop.
