# WEBDRIFTER — Build Plan (as executed)

Mobile-first, landscape-only procedural drift driving game. Physics and FPS are
non-negotiable; graphics are a live user-controlled dial from "almost off" to
"realistic".

## Stack
- TypeScript + Three.js r170 + Vite 6, zero runtime dependencies beyond three
- Pure-TS physics core (no three) — testable in node
- Terrain meshing in a Web Worker (packed road network serialization), with
  automatic main-thread fallback
- Fully synthesized audio (Web Audio), zero asset downloads (~161 KB gzipped total)

## Architecture
- `src/core` — fixed 120 Hz loop, seeded simplex noise, settings store +
  presets + localStorage, input aggregation (keyboard/gamepad/touch/tilt)
- `src/world` — base terrain fn, procedural road graph (6,669 segments: noise
  highways + jittered grid + zone loops), 5 drift zones (skidpad, gymkhana,
  airport strip, drift circuit, figure-8), chunked streaming meshing, instanced
  vegetation/cones/barriers
- `src/vehicle` — Pacejka Magic Formula tires with combined-slip friction
  ellipse, per-corner suspension with explicit longitudinal/lateral weight
  transfer + ARB, engine torque curve, 6-speed auto/manual box with speed
  guards, limited-slip differential, AWD option, handbrake, surface grip map,
  aero, assists (countersteer / stability)
- `src/render` — 3 material tiers (unlit/stylized/PBR) swapped live, cascaded
  shadows, gradient sky with full day/night cycle, post FX (bloom/vignette/
  grain/FXAA), procedural car, instanced skid marks, pooled smoke/dust
- `src/cameras` — chase, chase-far, hood, orbit, top, cinematic, free-cam, photo
- `src/ui` — HUD (speedo/G-meter/drift score/lap timer/minimap), touch controls
  (3 steering schemes + pedals + DRIFT button), settings, garage tuning, map
  teleport, telemetry (G-G circle + per-wheel slip), rotate-device overlay
- `src/game` — drift scoring (angle x speed x duration, combo banking), lap
  timer, teleport/respawn, first-launch auto-benchmark, thermal governor

## Verified behaviors (12/12 headless physics tests)
0-100 km/h 3.98 s · top 292 km/h · 100-0 in 39.6 m · handbrake drift entry
(-39 deg beta) · sustained drift 80% of window without spin-out · assist
recovery · surface grip delta · reverse · suspension settle · no NaN under abuse

## In-browser verified
driving, auto-shift, handbrake drift with banked score (+923 persisted),
skidpad/gymkhana/airport/circuit/figure-8 teleports, lap timer, orbit/photo
cameras, night cycle, ULTRA preset with full vegetation, mobile emulation
(rotate overlay + touch controls), auto-benchmark + thermal governor.
