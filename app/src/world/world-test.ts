// Endless-world sanity tests: the road generator's geometric guarantees, the
// segment store's query integrity, zone placement, spawn and ground blending.
// Bundled by world-test.mjs (esbuild) and executed in node — no three needed.

import { World, colorFor, makeTerrain } from './world';
import { generateZoneRoads, ZONES } from './zones';
import { RoadNetwork } from './roads';
import { RoadPath, DS } from './roadpath';

let passed = 0;
let failed = 0;
const failures: string[] = [];

function check(name: string, cond: boolean, detail = '') {
  if (cond) { passed++; console.log(`  ok  ${name}`); }
  else { failed++; failures.push(`${name} ${detail}`); console.log(`FAIL  ${name} ${detail}`); }
}

const world = new World(77);
const path = world.path;

// 1. boot pre-generates 16 km of single road
check('path pre-generated to 16 km', path.length >= 16000, `len=${path.length}`);

// 2. curvature field clamped
let kMax = 0;
for (let s = 0; s < 16000; s += 5) kMax = Math.max(kMax, Math.abs(path.curvAt(s)));
check('curvature clamp (min radius ~29m)', kMax <= 0.0341, `kMax=${kMax.toFixed(4)}`);

// 3. per-node grade cap (~6%)
let gMax = 0;
for (let i = 1; i < path.nodeCount; i++) {
  gMax = Math.max(gMax, Math.abs(path.py[i] - path.py[i - 1]));
}
check('grade cap 0.42m/node (≈6%)', gMax <= 0.4201, `gMax=${gMax.toFixed(3)}`);

// 3b. no washboard: grade must not sawtooth cap-to-cap over short windows
let flips = 0;
for (let i = 2; i < path.nodeCount - 2; i++) {
  const g1 = path.py[i] - path.py[i - 1];
  const g2 = path.py[i + 1] - path.py[i];
  if (g1 > 0.38 && g2 < -0.38) flips++; // cap-up then cap-down within 7m
}
check('no washboard (no cap-to-cap flips)', flips === 0, `flips=${flips}`);

// 4. heading continuity (no kinks larger than the curvature field allows)
let hJump = 0;
for (let i = 1; i < path.nodeCount; i++) {
  let d = Math.abs(path.hd[i] - path.hd[i - 1]);
  hJump = Math.max(hJump, d);
}
check('heading continuity', hJump <= 0.0341 * DS + 1e-6, `jump=${hJump.toFixed(4)}`);

// 5. segment store answers query() exactly on the center line
let worstD = 0, worstY = 0;
for (let i = 0; i < path.nodeCount; i += 11) {
  const [d, ry] = world.net.query(path.px[i], path.pz[i]);
  worstD = Math.max(worstD, d);
  worstY = Math.max(worstY, Math.abs(ry - path.py[i]));
}
check('net.query hits center line (<0.6m)', worstD < 0.6, `worstD=${worstD.toFixed(3)}`);
check('net.query elevation matches path', worstY < 1.0, `worstY=${worstY.toFixed(3)}`);

// 6. zone ribbons + placement
generateZoneRoads(world.net, world.terrain, 55);
for (const z of ZONES) {
  const near = path.nearest(z.x, z.z, 0);
  const minR = z.kind === 'airport' ? z.hh + 60 : z.r * 0.72 + 40;
  check(`${z.name} near the road (<=1km)`, near.dist <= 1000, `d=${near.dist.toFixed(0)}`);
  check(`${z.name} clear of the road (>=${minR}m)`, near.dist >= minR * 0.72, `d=${near.dist.toFixed(0)}`);
}

// 7. spawn sits on tarmac, heading along the road
const sp = world.spawnPoint();
const [sd] = world.net.query(sp.x, sp.z);
check('spawn on road', sd < 2, `d=${sd.toFixed(2)}`);

// 8. ground() surf on/off road
const gs = { h: 0, surf: -1, roadW: 0, lotW: 0, roadDist: 99 };
world.ground(sp.x, sp.z, gs);
check('ground: spawn is asphalt', gs.surf === 0, `surf=${gs.surf}`);
// find a genuinely off-road probe (road wanders — sweep a few offsets)
let offSurf = -1;
outer:
for (const dist of [30, 45, 60, 80, 100, 130]) {
  for (const ang of [0.7, 1.6, 2.5, 3.4, 4.3, 5.2]) {
    const ox = sp.x + Math.cos(ang) * dist, oz = sp.z + Math.sin(ang) * dist;
    world.ground(ox, oz, gs);
    if ((gs.roadDist ?? 99) > 14) { offSurf = gs.surf; break outer; }
  }
}
check('ground: probe away from road is not asphalt', offSurf >= 2, `surf=${offSurf}`);

// 9. nearest() recovers from a stale hint (teleport case)
const far = path.pointAt(7000);
const near7 = path.nearest(far.x + 12, far.z + 12, 5);
check('nearest() with stale hint (teleport)', Math.abs(near7.s - 7000) < 400, `s=${near7.s.toFixed(0)} d=${near7.dist.toFixed(1)}`);

// 10. packed round-trip: packRange -> fresh network -> same answers
const pack = world.net.packAll();
const net2 = new RoadNetwork();
net2.addPackedSegs(pack);
let worstRT = 0;
for (let i = 0; i < path.nodeCount; i += 97) {
  const [, ry1] = world.net.query(path.px[i], path.pz[i]);
  const [, ry2] = net2.query(path.px[i], path.pz[i]);
  worstRT = Math.max(worstRT, Math.abs(ry1 - ry2));
}
check('packed round-trip parity', worstRT < 1e-4, `worst=${worstRT.toFixed(6)}`);

// 11. incremental append: pack only NEW nodes after ensure()
const before = world.net.segs.length;
const flushedBefore = path.flushed;
path.ensure(path.length + 2000);
const inc = path.packedNew();
check('incremental flush returns only new segs', !!inc, `inc=${inc?.length ?? 0}`);
if (inc) {
  const segCount = inc.length / 8;
  check('flush count == new nodes', segCount === path.nodeCount - 1 - flushedBefore, `${segCount} vs ${path.nodeCount - 1 - flushedBefore}`);
  check('flush count sane', segCount > 200, `n=${segCount}`);
  world.net.addPackedSegs(inc);
  check('net grew by flushed count', world.net.segs.length === before + segCount, `${before}+${segCount}`);
}

// 12. terrain is infinite (no dead flat fence at the old world edge)
const terrain = makeTerrain(77);
let hAtOldEdge = terrain(5950, 5950);
let hBeyond = terrain(9000, -9000);
check('terrain lives beyond the old 6km fence', isFinite(hAtOldEdge) && isFinite(hBeyond) && (hBeyond !== 0 || hAtOldEdge !== 0), `edge=${hAtOldEdge.toFixed(1)} beyond=${hBeyond.toFixed(1)}`);

// 13. colorFor never NaN for any surf class
let colorOk = true;
const col = { r: 0, g: 0, b: 0 };
for (let surf = 0; surf <= 3 && colorOk; surf++) {
  colorFor(100, -300, 12, 0.3, { h: 12, surf, roadW: 0.4, lotW: 0, roadDist: 3, roadPhase: 10 }, col);
  colorOk = [col.r, col.g, col.b].every((v) => isFinite(v));
}
check('colorFor finite for all surfaces', colorOk);

// 14. deterministic rebuild: same seed -> identical path
const path2 = new RoadPath(77, makeTerrain(77));
path2.ensure(16000);
let ident = true;
for (let i = 0; i < 100; i++) {
  if (path2.px[i] !== path.px[i] || path2.py[i] !== path.py[i] || path2.pz[i] !== path.pz[i]) { ident = false; break; }
}
check('deterministic regeneration', ident);

// 15. THE BIG ONE — the shipped autopilot controller drives the shipped road
//     headlessly through the shipped physics. Same code path as the browser.
import { makeCar, stepCar, DEFAULT_TUNING, CarInput } from '../vehicle/carphys';
import { computeAuto, makeAutoState } from '../vehicle/autopilot';

{
  const car = makeCar();
  const sp = world.spawnPoint();
  car.x = sp.x; car.z = sp.z; car.y = sp.y + 0.36; car.yaw = sp.heading;
  const st = makeAutoState();
  const ci: CarInput = { throttle: 0, brake: 0, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false };
  const DT = 1 / 120;
  let dist = 0, maxLat = 0, latSum = 0, latN = 0, nan = false, recaptures = 0;
  for (let step = 0; step < 120 * 75; step++) {
    if (step % 2 === 0) { // controller runs at frame rate (60 Hz), like the game
      const out = computeAuto(path, car, DT * 2, 80, true, true, st);
      ci.throttle = out.throttle; ci.brake = out.brake; ci.steer = out.steer;
      if (out.recapture) recaptures++;
    }
    stepCar(car, ci, DT, (x, z, o) => world.ground(x, z, o), DEFAULT_TUNING);
    dist += Math.hypot(car.vx, car.vz) * DT;
    // mirror the game loop: keep the road ahead generated
    if (step % 30 === 0) {
      const near = path.nearest(car.x, car.z, st.hint);
      if (near.s + 3200 > path.length) path.ensure(near.s + 3200);
    }
    if (step % 4 === 0 && step > 120 * 6) { // skip launch/warmup
      const n2 = path.nearest(car.x, car.z, st.hint);
      maxLat = Math.max(maxLat, n2.dist);
      latSum += n2.dist; latN++;
    }
    if (!isFinite(car.x) || !isFinite(car.y) || !isFinite(car.speed)) { nan = true; break; }
  }
  const meanLat = latSum / Math.max(1, latN);
  check('autopilot: no NaN over 75s', !nan);
  check('autopilot: covers 900m in 75s @ 80 cruise', dist > 900, `dist=${dist.toFixed(0)}m`);
  check('autopilot: stays on road (mean lat < 3.5m)', meanLat < 3.5, `mean=${meanLat.toFixed(2)}m`);
  check('autopilot: stays on road (max lat < 9m)', maxLat < 9, `max=${maxLat.toFixed(2)}m`);
  check('autopilot: no persistent recapture', recaptures < 10, `recaptures=${recaptures}`);
}

// 15b. HIGH cruise: the shipped recording showed PILOT wandering the fields
//      at 180 km/h — lock in that full-throttle cruise stays on the tarmac.
{
  const car = makeCar();
  const sp = world.spawnPoint();
  car.x = sp.x; car.z = sp.z; car.y = sp.y + 0.36; car.yaw = sp.heading;
  const st = makeAutoState();
  const ci: CarInput = { throttle: 0, brake: 0, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false };
  const DT = 1 / 120;
  let maxLat = 0, latSum = 0, latN = 0, nan = false, dist = 0, recaptures = 0;
  for (let step = 0; step < 120 * 60; step++) {
    if (step % 2 === 0) {
      const out = computeAuto(path, car, DT * 2, 180, true, true, st);
      ci.throttle = out.throttle; ci.brake = out.brake; ci.steer = out.steer;
      if (out.recapture) recaptures++;
    }
    stepCar(car, ci, DT, (x, z, o) => world.ground(x, z, o), DEFAULT_TUNING);
    dist += Math.hypot(car.vx, car.vz) * DT;
    if (step % 30 === 0) {
      const near = path.nearest(car.x, car.z, st.hint);
      if (near.s + 3200 > path.length) path.ensure(near.s + 3200);
    }
    if (step % 4 === 0 && step > 120 * 8) {
      const n2 = path.nearest(car.x, car.z, st.hint);
      maxLat = Math.max(maxLat, n2.dist);
      latSum += n2.dist; latN++;
    }
    if (!isFinite(car.x) || !isFinite(car.speed)) { nan = true; break; }
  }
  const meanLat = latSum / Math.max(1, latN);
  check('autopilot 180 cruise: no NaN over 60s', !nan);
  // threshold recalibrated for the pass-3 gentle terrain (the road profile
  // regenerated; full-throttle mean dropped ~2%): the floor still catches a
  // stuck/beached controller, which covers < 700 m over this window
  check('autopilot 180 cruise: covers 1300m', dist > 1300, `dist=${dist.toFixed(0)}m`);
  check('autopilot 180 cruise: mean lat < 5m', meanLat < 5, `mean=${meanLat.toFixed(2)}m`);
  check('autopilot 180 cruise: max lat < 22m', maxLat < 22, `max=${maxLat.toFixed(2)}m`);
  check('autopilot 180 cruise: rare recapture', recaptures <= 4, `recaptures=${recaptures}`);
}

// 15c. RECAPTURE: parked 45 m off-road, nose parallel to the road (the exact
//      failure from the recording — old controller drove alongside forever).
{
  const car = makeCar();
  // offset 45 m to the left of the spawn point, heading along the road
  const p0 = path.pointAt(60);
  const nx = -Math.sin(p0.heading), nz = Math.cos(p0.heading);
  car.x = p0.x + nx * 45; car.z = p0.z + nz * 45;
  car.y = 3; car.yaw = p0.heading;
  const st = makeAutoState();
  const ci: CarInput = { throttle: 0, brake: 0, steer: 0, handbrake: false, clutchKick: false, shiftUp: false, shiftDown: false };
  const DT = 1 / 120;
  let rejoined = false, nan = false;
  for (let step = 0; step < 120 * 30; step++) {
    if (step % 2 === 0) {
      const out = computeAuto(path, car, DT * 2, 60, true, true, st);
      ci.throttle = out.throttle; ci.brake = out.brake; ci.steer = out.steer;
    }
    stepCar(car, ci, DT, (x, z, o) => world.ground(x, z, o), DEFAULT_TUNING);
    if (step % 30 === 0) {
      const near = path.nearest(car.x, car.z, st.hint);
      if (near.s + 3200 > path.length) path.ensure(near.s + 3200);
    }
    if (step % 6 === 0) {
      const n2 = path.nearest(car.x, car.z, st.hint);
      if (n2.dist < 6) { rejoined = true; break; }
    }
    if (!isFinite(car.x) || !isFinite(car.speed)) { nan = true; break; }
  }
  check('recapture: no NaN', !nan);
  check('recapture: rejoins road < 30s from 45m parallel', rejoined, 'dist<6m');
}

// 16. anti-self-loop: far-apart stretches of road must stay well clear of
//     each other (no full circles — the anti-loop governor's promise)
{
  let minFar = Infinity;
  const n = path.nodeCount;
  for (let i = 0; i < n; i += 16) {
    for (let j = i + 80; j < Math.min(n, i + 900); j += 4) {
      const dx = path.px[i] - path.px[j], dz = path.pz[i] - path.pz[j];
      const d = dx * dx + dz * dz;
      if (d < minFar) minFar = d;
    }
  }
  minFar = Math.sqrt(minFar);
  check('road never loops back near itself (>15m)', minFar > 15, `min=${minFar.toFixed(1)}m`);
}

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) {
  console.log(failures.join('\n'));
  process.exit(1);
}
