// Driver assistance controller: pure-pursuit path following along the endless
// road + curvature-aware cruise. PURE state math — no three, no DOM — so the
// headless test rig drives the EXACT same code the game ships.

import { clamp, damp, angleDiff } from '../core/mathx';
import type { RoadPath } from '../world/roadpath';
import type { CarState } from './carphys';

export interface AutoOut {
  steer: number;      // -1..1 (game-ready)
  throttle: number;
  brake: number;
  recapture: boolean; // true while steering back to the road from off-road
  onRoad: boolean;
}

/** persistent controller state across calls */
export interface AutoState {
  hint: number;  // last nearest path node index (cheap local search)
  steer: number; // damped steer output
}

export function makeAutoState(): AutoState {
  return { hint: 0, steer: 0 };
}

// Cornering speed the planner allows (m/s^2 lateral). 6.0 made the car arrive
// at hairpins with zero margin: hard braking into the bend unloads the rear,
// the first steering crank steps it out, and the slide turns into a spin
// (seen in the shipped recording: PILOT drifting 48-72° off the outside).
const LAT_ACC_COMFORT = 4.2;

export function computeAuto(
  path: RoadPath,
  car: CarState,
  dt: number,
  cruiseKmh: number,
  autoSteer: boolean,
  autoSpeed: boolean,
  st: AutoState,
): AutoOut {
  const out: AutoOut = { steer: 0, throttle: 0, brake: 0, recapture: false, onRoad: false };
  const near = path.nearest(car.x, car.z, st.hint);
  st.hint = near.i;
  const onRoad = near.dist < 30;   // was 45: the cross-track pull must own the
                                   // center line long before 45 m of wander
  out.onRoad = onRoad;
  const sCar = near.s;

  // slide severity: |beta| > ~5° means the rear is stepping out. Same sign
  // conventions as carphys.assistSteer (steer += beta*k countersteers).
  const slide = clamp((Math.abs(car.beta) - 0.09) * 4.5, 0, 1);

  if (autoSteer) {
    const spd = Math.max(car.speed, 2);
    if (onRoad) {
      // pure pursuit: aim at the center line one lookahead ahead. The
      // lookahead grows with speed and the gain FALLS with speed — a hot gain
      // + fast damper oscillates into fishtailing at 140 km/h (verified in
      // the headless rig), and a fishtailing autopilot paints crosswalk
      // stripes of skid marks all over the road.
      const L = clamp(spd * 1.05, 12, 68);
      const tgt = path.pointAt(sCar + L);
      const desired = Math.atan2(tgt.z - car.z, tgt.x - car.x);
      const err = angleDiff(desired, car.yaw); // + = target lies left
      let steer = err * (1.45 / (1 + spd * 0.012));
      // cross-track pull so the car owns the center line
      const nx = -Math.sin(near.heading), nz = Math.cos(near.heading);
      const lat = (car.x - near.x) * nx + (car.z - near.z) * nz; // + = car left of center
      steer -= clamp(lat, -8, 8) * 0.05;
      // SLIDE CATCH: while the rear is stepping out, stop cranking toward the
      // corner and countersteer + damp the rotation — a rally driver's catch.
      // Without this the controller fights the slide and spins the car.
      steer += clamp(car.beta * 0.85, -0.7, 0.7) * slide;
      steer -= clamp(car.yawRate * 0.16, -0.45, 0.45) * slide;
      steer *= 1 - 0.45 * slide;
      out.steer = damp(st.steer, clamp(steer, -1, 1), 6.5, dt);
    } else {
      // recapture: aim DOWN-ROAD past the nearest path point so we rejoin
      // nose-first instead of driving into the embankment wall. The aim
      // distance grows with lateral error — at 50 m out a fixed 14 m target
      // sits nearly parallel to the car's heading (err ≈ 0) and the car
      // cruised parallel to the road FOREVER instead of rejoining.
      out.recapture = true;
      const tgt = path.pointAt(near.s + clamp(10 + near.dist * 1.7, 14, 85));
      const desired = Math.atan2(tgt.z - car.z, tgt.x - car.x);
      const err = angleDiff(desired, car.yaw);
      // plus a direct cross-track term so even a parallel heading converges
      const nx = -Math.sin(near.heading), nz = Math.cos(near.heading);
      const lat = (car.x - near.x) * nx + (car.z - near.z) * nz;
      let steer = err * 1.7 - clamp(lat, -16, 16) * 0.032;
      out.steer = damp(st.steer, clamp(steer, -1, 1), 6.5, dt);
    }
    st.steer = out.steer;
  }

  if (autoSpeed) {
    // braking planner reads the same curvature field the road was built with.
    // The window is sized for mu-limited full braking (~9 m/s^2 on asphalt)
    // with margin — a shorter window sees the hairpin too late and spins the
    // car off the outside of the bend.
    const v = Math.max(car.speed, 0.1);
    const brakeWin = clamp((v * v) / 4.6, 40, 260);
    const kMax = path.curvMaxAhead(sCar, brakeWin);
    const vCurve = kMax > 1e-4 ? Math.sqrt(LAT_ACC_COMFORT / kMax) : 999;
    // plan slower than the theoretical limit and brake progressively — late
    // hard braking on a downhill loads the rear light and spins a drift car
    let vT = Math.min(cruiseKmh / 3.6, vCurve * 0.80);
    if (!onRoad) vT = Math.min(vT, 10.5); // cross unknown terrain briskly but sane
    // wobble guard: never accelerate hard while the lateral error is large
    vT *= onRoad ? clamp(1 - near.dist / 12, 0.45, 1) : 0.9;
    // sliding: don't power it, let the tires recover grip
    if (slide > 0.4) vT *= 0.6;
    const err = vT - car.speed;
    out.throttle = clamp(err * 0.3, 0, 1);
    out.brake = car.speed > vT + 1.2 ? clamp((car.speed - vT) * 0.24, 0, 0.9) : 0;
    // trail-brake hand-off: while the steering is cranked, taper the pedal so
    // the rear keeps some load — hard braking + big steer = the step-out that
    // started every excursion in the recording
    if (autoSteer) out.brake *= 1 - 0.35 * clamp(Math.abs(out.steer) * 1.3, 0, 1);
  }

  return out;
}
