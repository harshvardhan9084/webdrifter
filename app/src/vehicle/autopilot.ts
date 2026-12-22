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

const LAT_ACC_COMFORT = 6.0; // m/s^2 — cornering speed the planner allows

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
  const onRoad = near.dist < 45;
  out.onRoad = onRoad;
  const sCar = near.s;

  if (autoSteer) {
    const spd = Math.max(car.speed, 2);
    if (onRoad) {
      // pure pursuit: aim at the center line one lookahead ahead. The
      // lookahead grows aggressively with speed and the gain stays gentle —
      // a hot gain + fast damper oscillates into fishtailing at 140 km/h
      // (verified in the headless rig).
      const L = clamp(spd * 1.15, 12, 70);
      const tgt = path.pointAt(sCar + L);
      const desired = Math.atan2(tgt.z - car.z, tgt.x - car.x);
      const err = angleDiff(desired, car.yaw); // + = target lies left
      // EMPIRICAL carphys convention: steer > 0 => yaw += (left). The old
      // shipped controller had this inverted — the root cause of "autopilot
      // doesn't follow the path".
      let steer = err * 1.35;
      // stronger cross-track pull so the car owns the center line
      const nx = -Math.sin(near.heading), nz = Math.cos(near.heading);
      const lat = (car.x - near.x) * nx + (car.z - near.z) * nz; // + = car left of center
      steer -= clamp(lat, -8, 8) * 0.045; // car left => steer right (negative)
      out.steer = damp(st.steer, clamp(steer, -1, 1), 6.5, dt);
    } else {
      // recapture: aim DOWN-ROAD past the nearest path point so we rejoin
      // nose-first instead of driving into the embankment wall
      out.recapture = true;
      const tgt = path.pointAt(near.s + 14);
      const desired = Math.atan2(tgt.z - car.z, tgt.x - car.x);
      const err = angleDiff(desired, car.yaw);
      out.steer = damp(st.steer, clamp(err * 1.6, -1, 1), 6.5, dt);
    }
    st.steer = out.steer;
  }

  if (autoSpeed) {
    // braking planner reads the same curvature field the road was built with.
    // The window MUST be sized to what the brakes can actually do (~2.4 m/s^2
    // full-brake, measured on the rig) — a shorter window sees the hairpin
    // too late and spins the car off the outside of the bend.
    const v = Math.max(car.speed, 0.1);
    const brakeWin = clamp((v * v) / 4.4, 40, 240);
    const kMax = path.curvMaxAhead(sCar, brakeWin);
    const vCurve = kMax > 1e-4 ? Math.sqrt(LAT_ACC_COMFORT / kMax) : 999;
    // plan slower than the theoretical limit and brake progressively — late
    // hard braking on a downhill loads the rear light and spins a drift car
    let vT = Math.min(cruiseKmh / 3.6, vCurve * 0.82);
    if (!onRoad) vT = Math.min(vT, 9); // don't blast across unknown terrain
    // wobble guard: never accelerate hard while the lateral error is large
    vT *= clamp(1 - near.dist / 15, 0.35, 1);
    const err = vT - car.speed;
    out.throttle = clamp(err * 0.3, 0, 1);
    out.brake = car.speed > vT + 1.2 ? clamp((car.speed - vT) * 0.18, 0, 0.85) : 0;
  }

  return out;
}
