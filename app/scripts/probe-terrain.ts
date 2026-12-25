// Terrain shape probe (pass-3 validation): quantifies the exact complaints —
// canyon walls next to the road, monotone up/down-only terrain, symmetric
// sides. Run via scripts/probe-run.mjs like probe-mesh-error.
import { World } from '../src/world/world';

const world = new World(77);
const terrain = world.terrain;

// ---- 1. global amplitude + slope character over a 6x6 km field ----
let hMin = 1e9, hMax = -1e9, hSum = 0, hSum2 = 0, n = 0;
let maxSlope = 0, steepFrac = 0;
for (let x = -3000; x < 3000; x += 24) {
  for (let z = -3000; z < 3000; z += 24) {
    const h = terrain(x, z);
    hMin = Math.min(hMin, h); hMax = Math.max(hMax, h);
    hSum += h; hSum2 += h * h; n++;
    const sx = (terrain(x + 12, z) - terrain(x - 12, z)) / 24;
    const sz = (terrain(x, z + 12) - terrain(x, z - 12)) / 24;
    const g = Math.hypot(sx, sz);
    maxSlope = Math.max(maxSlope, g);
    if (g > 0.62) steepFrac++;
  }
}
const mean = hSum / n;
const std = Math.sqrt(hSum2 / n - mean * mean);
console.log(`terrain: min=${hMin.toFixed(1)} max=${hMax.toFixed(1)} std=${std.toFixed(1)} maxSlope=${maxSlope.toFixed(2)} (${(Math.atan(maxSlope) * 180 / Math.PI).toFixed(0)}deg) steep(>31deg)frac=${(steepFrac / n * 100).toFixed(2)}%`);

// ---- 2. corridor: gap road-vs-terrain + max bank slope along 8 km of road ----
let gapMax = 0, gapSum = 0, gapN = 0, bankMax = 0;
for (let s = 200; s < 8200; s += 25) {
  const p = world.path.pointAt(s);
  const ry = p.y;
  const nx = -Math.sin(p.heading), nz = Math.cos(p.heading);
  for (const side of [-1, 1]) {
    for (const lat of [8, 12, 18, 26, 36, 50, 70]) {
      const x = p.x + nx * side * lat, z = p.z + nz * side * lat;
      const hT = terrain(x, z);
      const gap = Math.abs(hT - ry);
      // the corridor's linear ramp slope at this lateral offset
      const inner = 6.4 - 0.35;
      const outer = inner + Math.min(52, Math.max(5, gap * 2.4));
      if (lat < outer) {
        // local slope of the BLENDED ground along the lateral direction
        const x2 = p.x + nx * side * (lat + 2), z2 = p.z + nz * side * (lat + 2);
        const gs1 = { h: 0, surf: 0, roadW: 0, lotW: 0, roadDist: 0, roadPhase: 0 };
        const gs2 = { h: 0, surf: 0, roadW: 0, lotW: 0, roadDist: 0, roadPhase: 0 };
        world.ground(x, z, gs1);
        world.ground(x2, z2, gs2);
        const slope = Math.abs(gs2.h - gs1.h) / 2;
        bankMax = Math.max(bankMax, slope);
      }
      if (lat < 60) { gapMax = Math.max(gapMax, gap); gapSum += gap; gapN++; }
    }
  }
}
console.log(`corridor: meanGap(60m)=${(gapSum / gapN).toFixed(1)}m maxGap=${gapMax.toFixed(1)}m maxBankSlope=${bankMax.toFixed(2)} (${(Math.atan(bankMax) * 180 / Math.PI).toFixed(0)}deg)`);

// ---- 3. asymmetry: left vs right terrain profile along the road ----
let asymSum = 0, asymN = 0, sameSideDiff = 0;
for (let s = 200; s < 12200; s += 40) {
  const p = world.path.pointAt(s);
  const nx = -Math.sin(p.heading), nz = Math.cos(p.heading);
  const hl = terrain(p.x + nx * 34, p.z + nz * 34);
  const hr = terrain(p.x - nx * 34, p.z - nz * 34);
  asymSum += Math.abs(hl - hr); asymN++;
  const p2 = world.path.pointAt(Math.min(s + 150, world.path.length - 1));
  const hl2 = terrain(p2.x + nx * 34, p2.z + nz * 34);
  sameSideDiff += Math.abs(hl - hl2);
}
console.log(`sides: mean |L-R| at 34m = ${(asymSum / asymN).toFixed(1)}m  mean |L(s)-L(s+150)| = ${(sameSideDiff / asymN).toFixed(1)}m`);

// ---- 4. elevation character along the road itself (up/down variety) ----
let up = 0, down = 0, flat = 0;
for (let i = 200; i < world.path.nodeCount - 1; i++) {
  const d = world.path.py[i + 1] - world.path.py[i];
  if (d > 0.02) up++; else if (d < -0.02) down++; else flat++;
}
console.log(`road grade: up ${(up / (up + down + flat) * 100).toFixed(0)}% down ${(down / (up + down + flat) * 100).toFixed(0)}% flat ${(flat / (up + down + flat) * 100).toFixed(0)}%  elev range=${Math.min(...world.path.py).toFixed(1)}..${Math.max(...world.path.py).toFixed(1)}m`);
