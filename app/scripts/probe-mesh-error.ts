// Probe: how far does the RENDERED terrain mesh deviate from the analytic
// ground() the physics samples? This is the "vehicle sinks into the terrain"
// metric. Bilinear+triangle interpolation over a LOD grid vs ground() at the
// same points, measured along the road where cuts/embankments live.
import { World, GroundSample, makeTerrain } from '../src/world/world';

const world = new World(77);
world.path.ensure(6000);

const gs: GroundSample = { h: 0, surf: 0, roadW: 0, lotW: 0 };

// triangle-interpolated height on a segs grid aligned to chunks (like the mesher)
function meshHeight(x: number, z: number, segs: number): number {
  const size = 128;
  const cell = size / segs;
  const cx = Math.floor(x / size), cz = Math.floor(z / size);
  const lx = (x - cx * size) / cell, lz = (z - cz * size) / cell;
  const i = Math.min(segs - 1, Math.floor(lx)), j = Math.min(segs - 1, Math.floor(lz));
  const fx = lx - i, fz = lz - j;
  const H = (ii: number, jj: number) => {
    world.ground((cx * size) + ii * cell, (cz * size) + jj * cell, gs);
    return gs.h;
  };
  const a = H(i, j), b = H(i + 1, j), c = H(i, j + 1), d = H(i + 1, j + 1);
  // mesher triangles: (a,c,b) and (b,c,d)
  if (fx + fz <= 1) return a + (c - a) * fz + (b - a) * fx;
  return d + (c - d) * (1 - fx) + (b - d) * (1 - fz);
}

function probe(segs: number, label: string) {
  let maxE = 0, sum = 0, n = 0;
  let maxAt = '';
  for (let s = 200; s < 5600; s += 13) {
    const p = world.path.pointAt(s);
    // lateral sweep across the corridor both sides
    for (let off = -40; off <= 40; off += 1.5) {
      const hd = p.heading;
      const x = p.x + Math.cos(hd + Math.PI / 2) * off;
      const z = p.z + Math.sin(hd + Math.PI / 2) * off;
      const hm = meshHeight(x, z, segs);
      world.ground(x, z, gs);
      const e = Math.abs(hm - gs.h);
      sum += e; n++;
      if (e > maxE) { maxE = e; maxAt = `s=${s.toFixed(0)} off=${off.toFixed(1)}`; }
    }
  }
  console.log(`${label}: mean=${(sum / n).toFixed(3)}m  max=${maxE.toFixed(3)}m  @ ${maxAt}`);
}

probe(24, 'lod0 grid (24 segs, 5.33m cells)');
probe(34, 'lod1 grid (34 segs, 3.76m cells)');
probe(44, 'near-ring grid (44 segs, 2.91m cells)');

// ---- physics residual: bilinear (groundPhys) vs mesher triangle split ----
// both over the SAME 44-seg near-ring grid; this is what the player can see
let maxRes = 0, sumRes = 0, nRes = 0;
const cell = 128 / 44;
for (let s = 200; s < 5600; s += 9) {
  const p = world.path.pointAt(s);
  const hd = p.heading;
  const px = Math.cos(hd + Math.PI / 2), pz = Math.sin(hd + Math.PI / 2);
  for (let off = -30; off <= 30; off += 1.1) {
    const x = p.x + px * off, z = p.z + pz * off;
    const gx = Math.floor(x / cell) * cell, gz = Math.floor(z / cell) * cell;
    const tx = (x - gx) / cell, tz = (z - gz) / cell;
    const H = (ii: number, jj: number) => {
      world.ground(gx + ii * cell, gz + jj * cell, gs);
      return gs.h;
    };
    const c00 = H(0, 0), c10 = H(1, 0), c01 = H(0, 1), c11 = H(1, 1);
    const bil = (c00 * (1 - tx) + c10 * tx) * (1 - tz) + (c01 * (1 - tx) + c11 * tx) * tz;
    // mesher split: (a,c,b) + (b,c,d) with a=(0,0) c=(0,1) b=(1,0) d=(1,1)
    const tri = tx + tz <= 1
      ? c00 + (c01 - c00) * tz + (c10 - c00) * tx
      : c11 + (c01 - c11) * (1 - tx) + (c10 - c11) * (1 - tz);
    const e = Math.abs(bil - tri);
    sumRes += e; nRes++;
    if (e > maxRes) maxRes = e;
  }
}
console.log(`physics-vs-mesh residual (bilinear vs triangles, 44 grid): mean=${((sumRes / nRes) * 100).toFixed(1)}cm  max=${(maxRes * 100).toFixed(1)}cm`);

// shoulder drivability: max slope on the embankment (worst cut along 5km)
let worst = 0, worstS = 0;
for (let s = 200; s < 5600; s += 7) {
  const p = world.path.pointAt(s);
  const hd = p.heading;
  const px = Math.cos(hd + Math.PI / 2), pz = Math.sin(hd + Math.PI / 2);
  for (const off of [7, 10, 14, 20, 30]) {
    world.ground(p.x + px * off, p.z + pz * off, gs);
    const h1 = gs.h;
    world.ground(p.x + px * (off + 4), p.z + pz * (off + 4), gs);
    const slope = Math.abs(gs.h - h1) / 4;
    if (slope > worst) { worst = slope; worstS = s; }
  }
}
console.log(`worst shoulder slope over 4m: ${(worst * 100).toFixed(0)}%  (s=${worstS.toFixed(0)}) — was a near-vertical wall before`);

// ---- terrain shape variety: feature coverage over a 8x8 km survey ----
const terr = makeTerrain(77);
let mesaCells = 0, basinCells = 0, plainCells = 0, total = 0, hMin = 1e9, hMax = -1e9;
let lastH = terr(0, 0);
let maxStep = 0;
for (let x = -4000; x <= 4000; x += 160) {
  for (let z = -4000; z <= 4000; z += 160) {
    const h = terr(x, z);
    total++;
    if (h < hMin) hMin = h;
    if (h > hMax) hMax = h;
    // terrace signature: height snapped near a 12m bench within mesa regions
    const frac = Math.abs(h / 12 - Math.round(h / 12));
    if (frac < 0.06 && Math.abs(h) > 8) mesaCells++;
    else if (h < -6) basinCells++;
    else plainCells++;
    const d = Math.abs(h - lastH);
    if (d > maxStep) maxStep = d;
    lastH = h;
  }
}
console.log(`terrain survey 8x8km: h range [${hMin.toFixed(1)}, ${hMax.toFixed(1)}]  benches~${((mesaCells / total) * 100).toFixed(1)}%  deep-basin~${((basinCells / total) * 100).toFixed(1)}%  rolling~${((plainCells / total) * 100).toFixed(1)}%`);
