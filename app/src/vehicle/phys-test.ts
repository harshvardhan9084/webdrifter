// Headless physics verification for the WEBDRIFTER drift engine.
// Run: npm run phystest  (bundles via esbuild, executes in node)

import { makeCar, stepCar, CarState, CarInput, DEFAULT_TUNING, CarTuning } from './carphys';
import { clamp } from '../core/mathx';

const RIDE_HEIGHT = 0.36;                 // mirrors carphys (kept in sync)
const MAXDIP = 0.23;                      // bottom-out travel + epsilon

// Flat asphalt world
let calls = 0;
function ground(x: number, z: number, out: { h: number; surf: number }) {
  void x; void z;
  out.h = 0; out.surf = 0;
  calls++;
}

function drive(car: CarState, input: CarInput, dt: number, seconds: number, tuning: CarTuning = DEFAULT_TUNING) {
  const steps = Math.round(seconds / dt);
  for (let i = 0; i < steps; i++) {
    stepCar(car, input, dt, ground, tuning);
  }
}

const DT = 1 / 120;
let pass = 0, fail = 0;
function check(name: string, cond: boolean, detail: string) {
  if (cond) { pass++; console.log(`  PASS  ${name}  (${detail})`); }
  else { fail++; console.log(`  FAIL  ${name}  (${detail})`); }
}

console.log('WEBDRIFTER physics verification');
console.log('--------------------------------');

// 1. NaN/stability under full abuse
{
  const car = makeCar();
  const input: CarInput = { throttle: 1, brake: 0, steer: 1, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false };
  let nan = false;
  for (let i = 0; i < 120 * 40; i++) {
    input.steer = Math.sin(i / 90);
    input.handbrake = (i % 400) > 300;
    stepCar(car, input, DT, ground, DEFAULT_TUNING);
    if (!isFinite(car.x + car.z + car.vx + car.vz + car.yawRate + car.rpm)) { nan = true; break; }
  }
  check('no NaN under abusive input, 40s', !nan, `x=${car.x.toFixed(1)} speed=${(car.speed * 3.6).toFixed(0)}km/h`);
}

// 2. Acceleration: 0-100 km/h & top speed
{
  const car = makeCar();
  const input: CarInput = { throttle: 1, brake: 0, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false };
  let t100 = -1;
  const N = 120 * 30;
  for (let i = 0; i < N; i++) {
    stepCar(car, input, DT, ground, DEFAULT_TUNING);
    const kmh = car.speed * 3.6;
    if (kmh >= 100 && t100 < 0) t100 = i * DT;
  }
  check('0-100 km/h < 7s', t100 > 0 && t100 < 7, `${t100.toFixed(2)}s`);
  check('top speed > 200 km/h', car.speed * 3.6 > 200, `${(car.speed * 3.6).toFixed(0)} km/h`);
}

// 3. Braking 100->0
{
  const car = makeCar();
  drive(car, { throttle: 1, brake: 0, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false }, DT, 6);
  const v0 = 100 / 3.6;
  car.vx = v0; car.vz = 0;
  for (const w of car.wheels) w.omega = v0 / 0.335; // match wheel spin to speed
  const x0 = car.x;
  let dist = 0;
  for (let i = 0; i < 120 * 8; i++) {
    stepCar(car, { throttle: 0, brake: 1, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false }, DT, ground, DEFAULT_TUNING);
    dist = car.x - x0;
    if (car.speed < 0.1) break;
  }
  check('100-0 km/h braking < 45m', car.speed < 0.5 && dist < 45, `${dist.toFixed(1)}m, final ${(car.speed * 3.6).toFixed(1)}km/h`);
}

// 4. Steering sign: steer>0 (left) -> yawRate positive
{
  const car = makeCar();
  drive(car, { throttle: 1, brake: 0, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false }, DT, 5);
  car.vx = 55 / 3.6; car.vz = 0;
  for (const w of car.wheels) w.omega = car.vx / 0.335;
  drive(car, { throttle: 0.4, brake: 0, steer: 0.5, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false }, DT, 1.2);
  check('positive steer yields positive yawRate (left)', car.yawRate > 0.1, `yawRate=${car.yawRate.toFixed(2)}rad/s`);
}

// 5. Drift entry: handbrake + steer at speed
{
  const car = makeCar();
  drive(car, { throttle: 1, brake: 0, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false }, DT, 6);
  car.vx = 72 / 3.6; car.vz = 0;
  drive(car, { throttle: 0.9, brake: 0, steer: 0.8, handbrake: true, clutchKick: false, shiftUp: false, shiftDown: false }, DT, 1.0);
  const entered = Math.abs(car.beta) > 0.2 && Math.abs(car.yawRate) > 0.35;
  check('handbrake drift entry', entered, `beta=${(car.beta * 57.3).toFixed(0)}deg yawRate=${car.yawRate.toFixed(2)}`);
}

// 6. Drift hold + countersteer: sustained slide without spinning out
{
  const car = makeCar();
  drive(car, { throttle: 1, brake: 0, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false }, DT, 6);
  car.vx = 88 / 3.6; car.vz = 0;
  // short handbrake stab to break traction
  drive(car, { throttle: 1, brake: 0, steer: 0.65, handbrake: true, clutchKick: false, shiftUp: false, shiftDown: false }, DT, 0.3);
  let maxBeta = 0, spun = false, driftFrac = 0;
  const steps = 120 * 4;
  for (let i = 0; i < steps; i++) {
    // countersteer: align front wheels with velocity heading (steer ~= beta), keep power on
    const steer = clamp(car.beta * 1.7 + car.yawRate * 0.3, -1, 1);
    const thr = Math.abs(car.beta) > 0.12 ? 0.9 : 0.6;
    stepCar(car, { throttle: thr, brake: 0, steer, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false }, DT, ground, DEFAULT_TUNING);
    const b = Math.abs(car.beta);
    maxBeta = Math.max(maxBeta, b);
    if (b > 0.2 && car.speed > 6) driftFrac++;
    if (b > 2.2) { spun = true; break; } // >126 deg = spun
  }
  check('sustained drift, no spin-out (assist lvl1)', !spun && driftFrac / steps > 0.5, `maxBeta=${(maxBeta * 57.3).toFixed(0)}deg driftFrac=${(driftFrac / steps * 100).toFixed(0)}% speed=${(car.speed * 3.6).toFixed(0)}km/h`);
}

// 7. Assist level 2 recovers from wild slide
{
  const car = makeCar();
  drive(car, { throttle: 1, brake: 0, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false }, DT, 6);
  car.vx = 90 / 3.6; car.vz = 0;
  // kick a huge slide
  drive(car, { throttle: 1, brake: 0, steer: 1, handbrake: true, clutchKick: false, shiftUp: false, shiftDown: false }, DT, 0.9);
  const tuning = { ...DEFAULT_TUNING, assist: 2 as const };
  let recovered = false;
  for (let i = 0; i < 120 * 5; i++) {
    stepCar(car, { throttle: 0.3, brake: 0, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false }, DT, ground, tuning);
    if (Math.abs(car.beta) < 0.1 && car.speed > 5) { recovered = true; break; }
  }
  check('assist lvl2 recovers big slide', recovered, `beta=${(car.beta * 57.3).toFixed(0)}deg`);
}

// 8. Suspension settle at rest
{
  const car = makeCar();
  drive(car, { throttle: 0, brake: 1, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false }, DT, 5);
  check('suspension settles at rest', Math.abs(car.vy) < 0.05 && Math.abs(car.vx) + Math.abs(car.vz) < 0.05, `vy=${car.vy.toFixed(3)} v=${car.speed.toFixed(3)}`);
  check('ride height sane', car.y > 0.2 && car.y < 0.6, `y=${car.y.toFixed(3)}`);
}

// 9. Reverse gear works
{
  const car = makeCar();
  car.gear = -1;
  drive(car, { throttle: 0.8, brake: 0, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false }, DT, 3);
  check('reverse accelerates backward', car.vx < -2, `vx=${car.vx.toFixed(1)}m/s`);
}

// 10. Grip surface difference — COAST through the corner (no throttle): a
//     part-throttle measurement is confounded by drive torque saturating the
//     rears (power oversteer on grass is real, but it's not what this checks)
{
  const setSpeed = (car: CarState, v: number) => {
    car.vx = v; car.vz = 0;
    for (const w of car.wheels) w.omega = v / 0.335;
  };
  // peak |yawRate| over the window: endpoints are polluted by off-road
  // bump ripple crossing the decay curves transiently
  const peakYaw = (car: CarState, surf: number, seconds: number) => {
    const fn = (x: number, z: number, out: { h: number; surf: number }) => { void x; void z; out.h = 0; out.surf = surf; };
    let peak = 0;
    for (let i = 0; i < 120 * seconds; i++) {
      stepCar(car, { throttle: 0, brake: 0, steer: 0.6, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false }, DT, fn, DEFAULT_TUNING);
      peak = Math.max(peak, Math.abs(car.yawRate));
    }
    return peak;
  };
  const carA = makeCar();
  setSpeed(carA, 80 / 3.6);
  const yawAsphalt = peakYaw(carA, 0, 1.2);
  const carB = makeCar();
  setSpeed(carB, 80 / 3.6);
  const yawGrass = peakYaw(carB, 3, 1.2);
  check('grass grips less than asphalt (more understeer)', yawGrass < yawAsphalt * 0.85, `asphalt=${yawAsphalt.toFixed(2)} grass=${yawGrass.toFixed(2)}`);
}

// 11. Airborne: real gravity, no tire grip, no steer authority
{
  const car = makeCar();
  car.y = RIDE_HEIGHT + 2.0;               // 2 m above rest height
  car.vy = 3.0;                            // just launched upward
  const input: CarInput = { throttle: 1, brake: 0, steer: 0.7, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false };
  const N = 40;                            // ~0.33s of flight
  let airFrames = 0;
  for (let i = 0; i < N; i++) {
    stepCar(car, input, DT, ground, DEFAULT_TUNING);
    if (car.airborne) airFrames++;
  }
  // gravity: vy after 0.33s from +3 should be ~ 3 - 9.81*0.33 ≈ -0.24
  const vyErr = Math.abs(car.vy - (3.0 - 9.81 * N * DT));
  // no traction: vx must remain ~0 (no drive force), yaw unchanged (no steer authority)
  check('airborne follows real gravity', airFrames === N && vyErr < 0.15, `vy=${car.vy.toFixed(2)} (expected ${(3.0 - 9.81 * N * DT).toFixed(2)}) air=${airFrames}/${N}`);
  check('airborne: no drive traction (vx stays ~0)', Math.abs(car.vx) < 0.6, `vx=${car.vx.toFixed(2)} omega=${car.wheels[2].omega.toFixed(1)}`);
  check('airborne: no steer authority', Math.abs(car.yawRate) < 0.25, `yawRate=${car.yawRate.toFixed(3)}`);
}

// 12. Landing: suspension catches a 2m drop, no tunneling, settles at ride height
{
  const car = makeCar();
  car.y = RIDE_HEIGHT + 2.0;
  car.vy = 0;
  const input: CarInput = { throttle: 0, brake: 0, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false };
  let minY = car.y;
  for (let i = 0; i < 120 * 5; i++) {
    stepCar(car, input, DT, ground, DEFAULT_TUNING);
    minY = Math.min(minY, car.y);
  }
  check('landing settles at ride height', Math.abs(car.y - RIDE_HEIGHT) < 0.02 && Math.abs(car.vy) < 0.08, `y=${car.y.toFixed(3)} (rest ${RIDE_HEIGHT}) vy=${car.vy.toFixed(3)}`);
  check('landing: body never sinks through ground', minY > RIDE_HEIGHT - MAXDIP, `minY=${minY.toFixed(3)} (floor ${ (RIDE_HEIGHT - MAXDIP).toFixed(3) })`);
}

console.log('--------------------------------');
console.log(`${pass} passed, ${fail} failed  (${calls} ground queries)`);
process.exit(fail > 0 ? 1 : 0);
