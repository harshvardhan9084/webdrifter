// WEBDRIFTER vehicle dynamics — the drift engine core.
// Pure TypeScript, no three.js: runs in the browser AND in a node test harness.
//
// Coordinate system (algebraic, Y-up):
//   yaw: forward f = (cos yaw, sin yaw) in world (x, z).
//   left l = (-sin yaw, cos yaw). Car-left is positive-l.
//   Wheel local coords: wx (forward, meters), wz (left, meters).
//   Velocity at offset r (world): vAt = v + yawRate * (-r.z, r.x).
//   Yaw moment: M = sum( r.x * F.z - r.z * F.x )  (force at r, world components).
//   Rendering maps this 1:1 (three.js mesh rotation.y = -yaw, car +X forward).

import { SPORT_TIRE, tireForces, SURF_MU } from './tires';
import { clamp, lerp, damp, hash2 } from '../core/mathx';

export type GroundFn = (x: number, z: number, out: { h: number; surf: number }) => void;

export interface CarTuning {
  tireGrip: number;
  springF: number;
  springR: number;
  arb: number;
  diffLock: number;
  brakeBias: number;
  steerMaxDeg: number;
  steerSpeedSens: number;
  steerSens: number;      // general steering responsiveness multiplier
  power: number;
  awd: boolean;
  autoGear: boolean;      // false = manual gearbox (E/Q / paddles)
  assist: 0 | 1 | 2;
  /** wet-road grip loss 0..1 (weather system; tarmac only — 0 = dry) */
  wet?: number;
}

export const DEFAULT_TUNING: CarTuning = {
  tireGrip: 1, springF: 1, springR: 1, arb: 1, diffLock: 0.45,
  brakeBias: 0.65, steerMaxDeg: 34, steerSpeedSens: 0.55,
  steerSens: 1,
  power: 1, awd: false, autoGear: true, assist: 1,
};

export interface WheelState {
  x: number; z: number;          // world contact position
  gh: number;                    // ground height at wheel
  surf: number;                  // surface type at wheel
  contact: boolean;
  compression: number;           // 0..MAX_TRAVEL
  Fz: number;
  slipAngle: number;
  slipRatio: number;
  fx: number; fy: number;        // tire forces (wheel frame)
  fxS: number; fyS: number;      // low-passed forces (anti-shudder)
  omega: number;                 // spin rad/s (forward roll positive)
  steerAngle: number;
}

export interface CarState {
  x: number; z: number; y: number;
  vx: number; vz: number; vy: number;
  yaw: number;
  yawRate: number;
  speed: number;
  axB: number; ayB: number;      // body-frame smoothed accel (forward, left) m/s^2
  beta: number;                  // body slip angle (rad, + = sliding toward left)
  pitch: number; roll: number;
  airborne: boolean;
  gear: number;                  // -1 R, 0 N, 1..6
  rpm: number;
  shiftTimer: number;
  wheels: WheelState[];          // FL FR RL RR
  drifting: boolean;
  driftAngleDeg: number;
  engineLoad: number;
  offRoad: boolean;
  /** previous step's accepted ground height — the climb-rate clamp target
      (steep walls can't teleport the body up; see stepCar vertical block) */
  gyPrev: number;
}

export interface CarInput {
  throttle: number; brake: number; steer: number; handbrake: boolean;
  clutchKick: boolean;   // Shift+throttle: low-speed torque spike to break traction
  shiftUp: boolean; shiftDown: boolean;
  /** world-frame external forces (N) — weather gusts. Optional: tests omit. */
  extFX?: number; extFZ?: number;
}

// ---- constants ----
const G = 9.81;
const MASS = 1350;
const IZZ = 1180;
const A_CG = 1.22;
const B_CG = 1.38;
const TRACK = 1.56;
const CG_H = 0.52;
const WHEEL_R = 0.335;
const WHEEL_I = 2.5;
const RIDE_HEIGHT = 0.36;
const MAX_TRAVEL = 0.22;
const K_SPRING_F = 66000;
const K_SPRING_R = 74000;
const K_ARB = 24000;
const WHEELBASE = A_CG + B_CG;
// vertical body dynamics: real gravity + spring-damper suspension. K_V/C_V are
// per-mass (accel units): body frequency ~2.1 Hz, damping ratio ~0.8 — the
// classic planted-but-alive feel. SAG compensates the static spring droop so
// equilibrium ride height stays exactly RIDE_HEIGHT.
const K_V = 170;
const C_V = 21;
const SAG = G / K_V;
const GEARS = [3.42, 2.19, 1.56, 1.19, 0.97, 0.81];
const FINAL_DRIVE = 3.68;
const IDLE_RPM = 900;
const REDLINE = 7600;
const SHIFT_TIME = 0.16;
const STATIC_FZ_F = (MASS * G * 0.485) / 2;
const STATIC_FZ_R = (MASS * G * 0.515) / 2;

const WHEEL_POS = [
  { x: A_CG, z: TRACK / 2, front: true, left: true },
  { x: A_CG, z: -TRACK / 2, front: true, left: false },
  { x: -B_CG, z: (TRACK / 2) * 0.95, front: false, left: true },
  { x: -B_CG, z: -(TRACK / 2) * 0.95, front: false, left: false },
];

function engineTorque(rpm: number, throttle: number, power: number): number {
  const t = clamp(rpm / REDLINE, 0, 1.16);
  let tq = 520 * (0.38 + 2.0 * t - 1.42 * t * t);
  if (rpm > REDLINE - 130) tq *= 0.12;                       // limiter
  tq *= 0.12 + 0.88 * throttle;                              // throttle map
  tq -= (1 - throttle) * clamp(rpm / REDLINE, 0, 1) * 46;    // engine braking
  return Math.max(0, tq) * power;
}
// (no idle creep: the car stays put without throttle — better for a drift game)

// speed guards (km/h) stop the auto box from hunting & shifting mid-burnout.
// Derived from the actual ratios (speed at 7050 rpm per gear ≈ [72,112,157,203,
// 249]) — the old table [74,114,160,209,257] sat ABOVE the limiter speed, so
// the car bounced off the 7600 limiter in gear 3 at ~180 km/h while the box
// refused to upshift, and cruising held gear 1 all the way to 74 km/h (the
// 'stuck in first at 58' complaint).
const UPSHIFT_WOT = [64, 104, 148, 194, 240];     // leaving gear 1..5 at full throttle
const UPSHIFT_CRUISE = [26, 52, 80, 112, 148];    // part-throttle: shift early, quiet
const DOWNSHIFT_KMH = [30, 48, 74, 102, 134];     // leaving gear 2..6 (hysteresis)

export function makeCar(): CarState {
  const mk = (): WheelState => ({
    x: 0, z: 0, gh: 0, surf: 0, contact: true, compression: 0.05, Fz: 0,
    slipAngle: 0, slipRatio: 0, fx: 0, fy: 0, fxS: 0, fyS: 0, omega: 0, steerAngle: 0,
  });
  return {
    x: 0, z: 0, y: RIDE_HEIGHT,
    vx: 0, vz: 0, vy: 0,
    yaw: 0, yawRate: 0, speed: 0, axB: 0, ayB: 0, beta: 0,
    pitch: 0, roll: 0, airborne: false,
    gear: 1, rpm: IDLE_RPM, shiftTimer: 0,
    wheels: [mk(), mk(), mk(), mk()],
    drifting: false, driftAngleDeg: 0, engineLoad: 0, offRoad: false,
    gyPrev: 0,
  };
}

const _g = { h: 0, surf: 0 };
const _tf = { fx: 0, fy: 0 };

export function stepCar(
  car: CarState,
  input: CarInput,
  dt: number,
  ground: GroundFn,
  tuning: CarTuning,
): void {
  const cs = Math.cos(car.yaw), sn = Math.sin(car.yaw);
  const fX = cs, fZ = sn;         // forward
  const lX = -sn, lZ = cs;        // left

  car.speed = Math.hypot(car.vx, car.vz);
  const vLongC = car.vx * fX + car.vz * fZ;
  const vLatC = car.vx * lX + car.vz * lZ;
  car.beta = Math.abs(vLongC) > 1.5 ? Math.atan2(vLatC, Math.abs(vLongC)) : car.beta * Math.max(0, 1 - 8 * dt);
  car.driftAngleDeg = damp(car.driftAngleDeg, Math.abs(car.beta) * 180 / Math.PI, 7, dt);
  car.drifting = Math.abs(car.beta) > 0.13 && car.speed > 7.5;
  car.offRoad = car.wheels[2].surf >= 2 && car.wheels[3].surf >= 2;

  // ---------------- steering ----------------
  const sens = 1 - tuning.steerSpeedSens * clamp(car.speed / 55, 0, 1) * 0.7;
  const maxSteer = (tuning.steerMaxDeg * Math.PI / 180) * sens;
  const baseTarget = clamp(input.steer, -1, 1) * maxSteer;
  let assistSteer = 0;
  if (tuning.assist >= 1 && car.drifting) {
    assistSteer = clamp(car.beta * 0.5, -0.45, 0.45) * (1 - Math.abs(input.steer) * 0.3);
  }
  const steerTarget = clamp(baseTarget + assistSteer, -maxSteer, maxSteer);
  const rate = (5.0 + 3.5 * (1 - clamp(car.speed / 40, 0, 1))) * tuning.steerSens;
  const steerNow = damp(car.wheels[0].steerAngle, steerTarget, rate, dt);
  car.wheels[0].steerAngle = steerNow;
  car.wheels[1].steerAngle = steerNow * 0.9; // ackermann-lite

  // ---------------- drivetrain ----------------
  if (car.shiftTimer > 0) car.shiftTimer -= dt;
  // manual shifts (respect the shift cut so one press = one gear)
  if (car.shiftTimer <= 0) {
    if (input.shiftUp && car.gear < GEARS.length && car.gear >= 0) { car.gear++; car.shiftTimer = SHIFT_TIME; }
    else if (input.shiftDown && car.gear > -1) { car.gear--; car.shiftTimer = SHIFT_TIME; }
  }

  const ratio = car.gear >= 1 ? GEARS[car.gear - 1] * FINAL_DRIVE
    : car.gear === -1 ? -3.1 * FINAL_DRIVE : 0;
  const drivenIdx = tuning.awd ? [0, 1, 2, 3] : [2, 3];
  let omegaSum = 0;
  for (const i of drivenIdx) omegaSum += car.wheels[i].omega;
  const omegaAvg = omegaSum / drivenIdx.length;
  const rpmFromWheels = Math.abs(omegaAvg * ratio) * 60 / (2 * Math.PI);
  car.rpm = car.gear !== 0
    ? clamp(rpmFromWheels, IDLE_RPM, REDLINE + 250)
    : damp(car.rpm, IDLE_RPM + input.throttle * 4600, 3.5, dt);
  // auto gearbox: throttle-aware rpm thresholds + speed hysteresis (no
  // hunting, no mid-burnout upshift). Cruise shifts ~4900 rpm (50/77/110/145
  // km/h …), full throttle shifts near 7060 — like a real dual-clutch box.
  const kmh = car.speed * 3.6;
  if (tuning.autoGear && car.gear >= 1 && car.shiftTimer <= 0) {
    const wot = input.throttle > 0.42;
    const upRpm = wot ? 7060 : 4900;
    const upGuard = (wot ? UPSHIFT_WOT : UPSHIFT_CRUISE)[car.gear - 1];
    if (car.rpm > upRpm && input.throttle > 0.14 && car.gear < GEARS.length && kmh > upGuard) {
      car.gear++; car.shiftTimer = SHIFT_TIME;
    } else if (car.rpm < 2150 && car.gear > 1 && kmh < DOWNSHIFT_KMH[car.gear - 2]) {
      car.gear--; car.shiftTimer = SHIFT_TIME;
    }
  }

  const shaftTq = car.gear === 0 ? 0
    : engineTorque(car.rpm, input.throttle, tuning.power) * ratio * 0.88
      * (car.shiftTimer > 0 ? 0.35 : 1);
  // clutch kick: momentary torque spike at low speed to snap the rear loose
  const kick = input.clutchKick ? 1 + 0.9 * clamp(1 - car.speed / 16, 0, 1) : 1;
  const perWheelDrive = (shaftTq * kick) / (tuning.awd ? 4 : 2);

  // ---------------- weight transfer ----------------
  const axB = car.axB;   // body-forward accel (smoothed, from last step)
  const ayB = car.ayB;   // body-left accel
  const dLong = clamp(MASS * axB * CG_H / WHEELBASE, -5600, 5600);
  const dLatF = clamp(MASS * ayB * CG_H / TRACK, -5200, 5200) * (1.3 - 0.3 * tuning.arb);
  const dLatR = clamp(MASS * ayB * CG_H / TRACK, -5200, 5200) * (0.7 + 0.3 * tuning.arb);
  const downF = 0.34 * car.speed * car.speed;

  const Fzs = [0, 0, 0, 0];
  for (let i = 0; i < 4; i++) {
    const wp = WHEEL_POS[i];
    let fz = wp.front ? STATIC_FZ_F : STATIC_FZ_R;
    fz += wp.front ? downF * 0.42 : downF * 0.58;
    fz += wp.front ? -dLong : dLong;
    const dLat = wp.front ? dLatF : dLatR;
    fz += (wp.left ? -1 : 1) * (dLat * 0.72 + (wp.front ? K_ARB * tuning.arb : K_ARB * tuning.arb * 0.8) * ayB * 0.00022);
    Fzs[i] = Math.max(0, fz);
  }

  // ---------------- per-wheel: ground, tire forces, wheel spin ----------------
  let fWX = 0, fWZ = 0, moment = 0;
  const tire = SPORT_TIRE;
  const ghHeights = [0, 0, 0, 0];
  // ballistic frames use LAST step's airborne flag: mid-air there is no
  // contact patch — no grip, no drive reaction, wheels just spin
  const inAir = car.airborne;

  for (let i = 0; i < 4; i++) {
    const w = car.wheels[i];
    const wp = WHEEL_POS[i];
    const px = car.x + wp.x * fX + wp.z * lX;
    const pz = car.z + wp.x * fZ + wp.z * lZ;
    w.x = px; w.z = pz;
    ground(px, pz, _g);
    w.gh = _g.h; w.surf = _g.surf; w.contact = true;
    // off-road micro-relief: deterministic bumps the suspension, camera and
    // audio all react to — grass/dirt should RUMBLE, not read as smooth silk.
    // Parked cars don't shake: amplitude scales with speed. 1.8 m wavelength.
    // 0.025 amplitude: the terrain MESH can't show sub-grid bumps, so any
    // taller fake relief opens a visible gap between the wheel and the ground
    // it drives on (the "car sinks into the terrain" report).
    if (_g.surf >= 2) {
      const amp = 0.025 * clamp(car.speed * 0.09, 0, 1);
      w.gh += (hash2(Math.floor(px * 0.55), Math.floor(pz * 0.55), 97) - 0.5) * 2 * amp;
    }
    ghHeights[i] = w.gh;

    const fz = Fzs[i];
    w.Fz = inAir ? 0 : fz;
    const kSpring = wp.front ? K_SPRING_F * tuning.springF : K_SPRING_R * tuning.springR;
    w.compression = inAir
      ? damp(w.compression, 0, 9, dt)          // wheels droop in the air
      : damp(w.compression, clamp(fz / kSpring, 0, MAX_TRAVEL), 26, dt);

    // world offset of wheel
    const rWx = wp.x * fX + wp.z * lX;
    const rWz = wp.x * fZ + wp.z * lZ;
    // velocity at wheel: v + yawRate * (-r.z, r.x)
    const vAtX = car.vx - car.yawRate * rWz;
    const vAtZ = car.vz + car.yawRate * rWx;

    if (!inAir) {
    // wheel frame axes (front wheels steered)
    const sa = wp.front ? w.steerAngle : 0;
    const cA = Math.cos(sa), sA = Math.sin(sa);
    const wfX = fX * cA + lX * sA;
    const wfZ = fZ * cA + lZ * sA;
    const wlX = lX * cA - fX * sA;
    const wlZ = lZ * cA - fZ * sA;

    const vLongW = vAtX * wfX + vAtZ * wfZ;
    const vLatW = vAtX * wlX + vAtZ * wlZ;

    const alpha = Math.abs(vLongW) > 0.8
      ? Math.atan2(vLatW, Math.abs(vLongW))
      : clamp(vLatW * 1.8, -0.7, 0.7);
    const kappa = clamp((w.omega * WHEEL_R - vLongW) / Math.max(Math.abs(vLongW), 3.2), -1.4, 1.4);

    let mu = (SURF_MU[_g.surf] ?? 1) * tuning.tireGrip * tire.mu0;
    if (input.handbrake && !wp.front) mu *= 0.8;
    // wet tarmac: the weather system soaks the road — grip falls off but the
    // shoulder gravel keeps most of its bite (water drains off-road)
    if (_g.surf <= 1 && (tuning.wet ?? 0) > 0) {
      mu *= 1 - 0.24 * (tuning.wet ?? 0);
    }

    tireForces(alpha, kappa, fz, mu, tire, _tf);
    w.slipAngle = alpha;
    w.slipRatio = kappa;
    // low-pass the force response: kills numeric shudder, keeps drift feel
    w.fxS = damp(w.fxS, _tf.fx, 60, dt);
    w.fyS = damp(w.fyS, _tf.fy, 60, dt);
    w.fx = w.fxS;
    w.fy = w.fyS;

    // wheel frame -> world
    const fwx = w.fx * wfX + w.fy * wlX;
    const fwz = w.fx * wfZ + w.fy * wlZ;
    fWX += fwx;
    fWZ += fwz;
    moment += rWx * fwz - rWz * fwx;
    } else {
      // airborne: no contact — forces read zero, slips undefined
      w.fx = 0; w.fy = 0; w.fxS = 0; w.fyS = 0;
      w.slipAngle = 0; w.slipRatio = 0;
    }

    // ---- wheel spin dynamics ----
    const isDriven = drivenIdx.includes(i);
    let Tnet = 0;
    if (isDriven && car.gear !== 0) {
      // anti-creep: no drive torque when nearly stopped without throttle
      if (!(Math.abs(vAtX * fX + vAtZ * fZ) < 0.3 && input.throttle < 0.06 && !inAir)) {
        Tnet += perWheelDrive;
      }
    }
    Tnet += -w.fx * WHEEL_R;                 // ground reaction on the wheel (0 in air)
    const brakeBias = wp.front ? tuning.brakeBias : 1 - tuning.brakeBias;
    let Tbrake = input.brake * 2550 * brakeBias * 2;
    if (input.handbrake && !wp.front) Tbrake += 2800;
    // integrate drive+reaction
    w.omega += (Tnet / WHEEL_I) * dt;
    // apply brake with one-step lock guarantee
    const dOmegaBrake = (Tbrake / WHEEL_I) * dt;
    if (Math.abs(dOmegaBrake) >= Math.abs(w.omega)) w.omega = 0;
    else w.omega -= Math.sign(w.omega) * dOmegaBrake;
    // rolling resistance (none in the air)
    if (!inAir) w.omega -= w.omega * (0.05 + (_g.surf >= 2 ? 0.16 : 0)) * dt;
    w.omega = clamp(w.omega, -300, 300);
  }

  // ---------------- LSD ----------------
  {
    const lockMax = 320 + tuning.diffLock * 950;
    const wl = car.wheels[2], wr = car.wheels[3];
    const dO = wl.omega - wr.omega;
    const Tl = clamp(-dO * 130 * (0.3 + tuning.diffLock), -lockMax, lockMax);
    wl.omega += (Tl / WHEEL_I) * dt;
    wr.omega -= (Tl / WHEEL_I) * dt;
    if (tuning.awd) {
      const fl = car.wheels[0], fr = car.wheels[1];
      const dOF = fl.omega - fr.omega;
      const Tf = clamp(-dOF * 70 * (0.2 + tuning.diffLock * 0.4), -240, 240);
      fl.omega += (Tf / WHEEL_I) * dt;
      fr.omega -= (Tf / WHEEL_I) * dt;
    }
  }

  // ---------------- aero ----------------
  const drag = 0.44 * car.speed * car.speed;
  if (car.speed > 0.25) {
    fWX -= (car.vx / car.speed) * drag;
    fWZ -= (car.vz / car.speed) * drag;
  }

  // external world-frame forces (weather gusts) — small, but they push the
  // body around in rain and make the overcast air feel alive
  fWX += input.extFX ?? 0;
  fWZ += input.extFZ ?? 0;

  // ---------------- off-road rolling resistance ----------------
  // grass/dirt drag the body down hard — crossing a field must feel SLOW
  // (the recording had the car touring fields at highway speed with zero
  // penalty). ~0.2 m/s^2 at walking pace → ~1.2 m/s^2 at 110 km/h, on top
  // of the grass grip drop (SURF_MU 0.5).
  if (!inAir && car.wheels[2].surf >= 2 && car.wheels[3].surf >= 2 && car.speed > 0.5) {
    const rr = 240 + 44 * car.speed;
    fWX -= (car.vx / car.speed) * rr;
    fWZ -= (car.vz / car.speed) * rr;
  }

  // ---------------- steep-terrain wall ----------------
  // The ground follower rode ANY slope like a ramp: the car drove up
  // near-vertical banks and cliff faces ("building ramp up on cliffs"), and
  // half-buried bodies read as "the car goes through the terrain". Real
  // tires pull maybe 30°: beyond that, remove the uphill velocity component
  // (ramped in over 0.62..1.07 grade) so walls BLOCK the car while it keeps
  // sliding ALONG the contour. Gentle embankments (max 23° after the
  // corridor rework) stay fully drivable.
  if (!inAir && car.speed > 0.4) {
    const ghFw = (ghHeights[0] + ghHeights[1]) * 0.5;
    const ghRw = (ghHeights[2] + ghHeights[3]) * 0.5;
    const ghLw = (ghHeights[0] + ghHeights[2]) * 0.5;
    const ghRw2 = (ghHeights[1] + ghHeights[3]) * 0.5;
    const gFw = (ghFw - ghRw) / WHEELBASE;          // rise per m, forward
    const gSw = (ghRw2 - ghLw) / (TRACK * 0.975);   // rise per m, left
    const grad = Math.hypot(gFw, gSw);
    if (grad > 0.62) {
      const ux = fX * gFw + lX * gSw, uz = fZ * gFw + lZ * gSw;
      const ul = Math.hypot(ux, uz) || 1;
      const nx = ux / ul, nz = uz / ul;             // uphill unit vector
      const vUp = car.vx * nx + car.vz * nz;
      if (vUp > 0) {
        const cut = clamp((grad - 0.62) / 0.45, 0, 1) * Math.min(1, vUp * 0.35);
        car.vx -= nx * vUp * cut;
        car.vz -= nz * vUp * cut;
      }
    }
  }

  // ---------------- assists (level 2 stability) ----------------
  if (tuning.assist >= 2) {
    moment -= car.yawRate * 620;
    if (Math.abs(car.beta) > 0.5) {
      moment -= Math.sign(car.beta) * 1500 * clamp((Math.abs(car.beta) - 0.5) * 4, 0, 1);
    }
  }

  // ---------------- integrate planar ----------------
  const axW = fWX / MASS;
  const azW = fWZ / MASS;
  car.vx += axW * dt;
  car.vz += azW * dt;
  if (!isFinite(car.vx) || !isFinite(car.vz)) { car.vx = 0; car.vz = 0; }
  // parking brake-ish: strong damp when stopped with brake held
  if (car.speed < 0.6 && input.brake > 0.4 && input.throttle < 0.05) {
    car.vx *= Math.max(0, 1 - 8 * dt);
    car.vz *= Math.max(0, 1 - 8 * dt);
  }
  moment -= car.yawRate * 260;
  car.yawRate = clamp(car.yawRate + (moment / IZZ) * dt, -3.6, 3.6);
  car.x += car.vx * dt;
  car.z += car.vz * dt;
  car.yaw += car.yawRate * dt;
  const lim = 5800;
  if (Math.abs(car.x) > lim) { car.x = clamp(car.x, -lim, lim); car.vx *= -0.25; }
  if (Math.abs(car.z) > lim) { car.z = clamp(car.z, -lim, lim); car.vz *= -0.25; }

  // body-frame smoothed accel for weight transfer + G meter
  const axBody = axW * fX + azW * fZ;
  const ayBody = axW * lX + azW * lZ;
  car.axB = damp(car.axB, axBody, 9, dt);
  car.ayB = damp(car.ayB, ayBody, 9, dt);
  car.engineLoad = damp(car.engineLoad, input.throttle, 8, dt);

  // ---------------- vertical (real gravity + suspension spring-damper) ----------------
  const gy = (ghHeights[0] + ghHeights[1] + ghHeights[2] + ghHeights[3]) / 4;
  // climb-rate clamp on the GROUND ITSELF (not the body-relative target —
  // that broke the SAG static equilibrium and let the car sink forever).
  // gy can rise at most maxRise per step (≈ what wheels could physically
  // carry the body over); it can DROP freely, so jumps and crests still
  // launch for real. Steady state is untouched: gy constant → target = gy.
  const maxRise = dt * (3.0 + Math.max(0, car.speed) * 0.42);
  const gyC = Math.min(gy, car.gyPrev + maxRise);
  car.gyPrev = gyC;
  const targetY = gyC + RIDE_HEIGHT + SAG;
  // airborne: body is still up where the crest launched it while the target
  // has already dropped to the valley floor (slope-safe: converges to 0 at rest)
  car.airborne = (car.y - targetY) > 0.18;
  // vertical accel = gravity + suspension spring-damper (explicit form):
  // gravity ALWAYS acts (real ballistic arcs off crests — the old
  // velocity-follower glued the car to the ground and killed every jump);
  // the spring only engages when the body sits below its rest height
  // (compression > 0), exactly like a real corner of the car
  const dyRest = targetY - car.y;
  let ay = -G;
  if (!car.airborne && dyRest > 0) {
    const dy = Math.min(dyRest, MAX_TRAVEL);   // bottom-out clamp
    ay += dy * K_V - car.vy * C_V;
  }
  car.vy += ay * dt;
  car.y += car.vy * dt;

  // ---------------- visual pitch/roll ----------------
  const ghF = (ghHeights[0] + ghHeights[1]) / 2;
  const ghR = (ghHeights[2] + ghHeights[3]) / 2;
  const ghL = (ghHeights[0] + ghHeights[2]) / 2;
  const ghRt = (ghHeights[1] + ghHeights[3]) / 2;
  const slopePitch = Math.atan2(ghR - ghF, WHEELBASE);       // nose-up on upslope
  const slopeRoll = Math.atan2(ghRt - ghL, TRACK * 0.975);
  const squat = clamp(-axB * 0.0042, -0.05, 0.05);
  const lean = clamp(ayB * 0.0042, -0.06, 0.06);
  car.pitch = damp(car.pitch, clamp(slopePitch, -0.35, 0.35) + squat, 10, dt);
  car.roll = damp(car.roll, clamp(-slopeRoll, -0.35, 0.35) + lean, 10, dt);
}
