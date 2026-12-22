# WEBDRIFTER

Endless procedural drift game — Three.js + TypeScript, mobile-first, always
landscape (portrait devices get the whole game rotated 90°, slowroads-style).
ONE road that never ends: a seeded generator integrates curvature + a
grade-capped elevation profile ahead of the car forever, and terrain, props,
lane paint and the mesh worker all stream off that same path. Pacejka tire
physics with friction-circle coupling, 120 Hz fixed-step sim, per-surface
grip, drift scoring, synthetic engine audio, and an extreme graphics dial that
runs from "nearly off" to near-cinematic.

**Play:** https://harshvardhan9084.github.io/webdrifter/

## Repo layout

- **Repo root = what GitHub Pages serves.** `index.html`, `assets/`, `sw.js`,
  `manifest.webmanifest`, `icon.svg` here are build artifacts (`npm run publish`).
- **`app/` = all source** (Vite root): `app/index.html`, `app/src/**`,
  `app/public/**`, `app/scripts/*.mjs`.
- `docs/PLAN.md` — milestone plan (M0–M7) used as the completeness audit baseline.

## The endless road (world architecture)

- `app/src/world/roadpath.ts` — the single endless path: nodes every 7 m,
  curvature from layered noise along arc length (sweepers + hairpin bursts,
  clamped to a 29 m minimum radius), elevation low-passes the terrain and
  rides a 6% grade cap (no washboard). Deterministic: same seed, same road.
- `app/src/world/roads.ts` — cell-hashed segment store; the path appends
  incrementally, zone ribbons (circuit / figure-8 / airstrip) join the store.
- `app/src/world/world.ts` — infinite terrain (mountain ranges from a
  continental mask, no world fence), ground blending, vertex colors.
- Zones are repositioned at boot beside the road (clearance-checked against
  the whole generated path so loop-backs never cut a playground).
- `app/src/world/worker.ts` — meshes terrain chunks; road growth is streamed
  to it incrementally before any chunk that could contain it is dispatched.
- `app/src/vehicle/autopilot.ts` — pure-pursuit steering + curvature-aware
  cruise; the exact code the headless rig drives in tests.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server on `:3000`, serves `app/` |
| `npm run build` | Production build into `dist/` |
| `npm run phystest` | Physics regression gate (12 checks, tire/suspension model) |
| `npm run worldtest` | Endless-world gate (34 checks: geometry bounds, query integrity, zone placement, headless autopilot drive) |
| `npm run publish` | Build + copy the artifact to the repo root — every push to `main` republishes the site (Pages source: `main /`) |
| `npm run typecheck` | `tsc --noEmit` |

Physics is non-negotiable: run `npm run phystest` before any commit that
touches `app/src/vehicle/**`, `app/src/world/**`, or the game loop.
