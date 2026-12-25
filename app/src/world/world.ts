// World: base terrain function, composed ground (endless road + zones),
// vertex-color rules, and the sampler the mesh worker rebuilds from streamed
// data. Pure TS — no three — so it can run inside the worker.

import { Noise2D } from '../core/noise';
import { smoothstep, lerp, clamp, hash2 } from '../core/mathx';
import { RoadNetwork } from './roads';
import { RoadPath } from './roadpath';
import { ZONES, zoneBlend, placeZonesAlongPath, ZoneDef } from './zones';

export const SURF_ROAD = 0;
export const SURF_LOT = 1;
export const SURF_DIRT = 2;
export const SURF_GRASS = 3;

/** Asphalt corridor half-width (m). roadpath.packedNew writes width 12.8 —
    keep the two in sync. Widened twice on player request: 9.5 m felt cramped
    for drift link-ups, and 10.8 m still read tight on phones next to the
    12-13 m zone ribbons; 12.8 m matches them without being a runway. */
export const ROAD_HALF_W = 6.4;

/** authored sRGB -> linear. three 0.170 runs with ColorManagement enabled:
    raw vertex-color buffers are consumed as LINEAR, so authoring values
    straight into the attribute renders everything ~2x too bright (the
    washed-out pastel world). Convert once at write time. */
export function srgbToLinear(v: number): number {
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
}

export interface GroundSample {
  h: number;
  surf: number;   // SURF_*
  roadW?: number;  // asphalt weight (road ribbons)
  lotW?: number;   // asphalt weight (flat lots)
  roadDist?: number; // lateral distance to nearest road center (meters)
  roadPhase?: number; // along-road arc position (meters) — dash phases
}

/** Base terrain height (roads/zones NOT applied). INFINITE — the old world
    had a 12x12 km fence with edge mountains; mountains now come from a
    continental mask noise so ranges appear everywhere, forever.

    Extra care pass 2 (shape variety) overshot: masked mesas + 92 m ridged
    ranges put 40-90 m walls right against the road corridor, and with the
    30 m shoulder clamp every cut read as a carved canyon ("carving road
    inside mountains and building ramp up on cliffs"). Pass 3 keeps the
    variety vocabulary but at DRIVABLE scale: hills/broad amplitudes are
    roughly halved, ridges drop to a rare 34 m backdrop that only lifts the
    far horizon, mesa steps halve to 6 m, basins to 7 m. The road's 6% grade
    cap can now actually CHASE the terrain, so cuts/fills stay shallow and
    both sides read as rolling countryside, not canyon walls. */
export function makeTerrain(seed = 77): (x: number, z: number) => number {
  const n = new Noise2D(seed);
  const n2 = new Noise2D(seed + 500);
  const n3 = new Noise2D(seed + 900);
  const n4 = new Noise2D(seed + 1300);
  return (x: number, z: number): number => {
    // domain warp: offsets the hill/broad/ridge sample coords by two slow
    // noise fields (~55 m reach) — ridges bend, hills lean, basins skew
    const wx = n.fbm(x * 0.0011 + 3.7, z * 0.0011 - 1.2, 2, 2, 0.5) * 55;
    const wz = n2.fbm(x * 0.0011 - 8.1, z * 0.0011 + 4.4, 2, 2, 0.5) * 55;
    const xs = x + wx, zs = z + wz;
    const hills = n.fbm(xs * 0.00085, zs * 0.00085, 4, 2.1, 0.5) * 10;
    const broad = n3.fbm(xs * 0.00026, zs * 0.00026, 3, 2, 0.5) * 13;
    const rolling = n4.fbm(xs * 0.0031, zs * 0.0031, 3, 2.05, 0.5) * 3.2;
    const detail = n2.fbm(xs * 0.006, zs * 0.006, 2, 2, 0.5) * 1.2;
    // mountain RANGES: a rare continental mask lifts the FAR horizon only —
    // amplitude 34 m at ~2 km wavelength sits inside what a 6%-grade road can
    // approach without deep cuts, and the road EMA (~155 m) tracks it
    const mask = smoothstep(0.30, 0.72, n3.fbm(x * 0.00009, z * 0.00009, 2, 2, 0.5) * 0.5 + 0.5);
    const ridge = n2.ridged(xs * 0.00048, zs * 0.00048, 3) * 34 * mask;
    let h = hills + broad + rolling + detail + ridge;
    // mesa regions: terrace the heightfield into benches (6 m steps —
    // halved from 12 m so risers stay inside what the car can still drop
    // down and the generator can cut through). Masked so plateaus and
    // rolling hills coexist; weight 0.5 keeps half the original slope so
    // benches never read as perfectly planar slabs.
    const mesa = smoothstep(0.62, 0.80, n4.fbm(x * 0.00016 + 7.7, z * 0.00016 - 3.1, 2, 2, 0.5) * 0.5 + 0.5);
    if (mesa > 0.001) {
      const step = 6;
      const q = Math.floor(h / step) * step;
      const t = smoothstep(0.22, 0.62, h - q);
      h = lerp(h, q + t * step, mesa * 0.5);
    }
    // basin regions: sink the LOW ground into dry hollows — smoothstep from
    // 8 m down to 2 m means only valleys deepen, slopes and ridges untouched
    const basin = smoothstep(0.6, 0.82, n2.fbm(x * 0.00019 - 4.2, z * 0.00019 + 8.8, 2, 2, 0.5) * 0.5 + 0.5);
    if (basin > 0.001) h -= basin * smoothstep(8, 2, h) * 7;
    // valley floors: pull low ground toward 0 so plains read as plains —
    // the raw sum never settles and every basin looks like a half-pipe
    const vf = 1 - smoothstep(4, 16, h);
    h -= h * vf * 0.35;
    return h;
  };
}

export class World {
  terrain: (x: number, z: number) => number;
  net: RoadNetwork;
  path: RoadPath;

  constructor(seed = 77) {
    this.terrain = makeTerrain(seed);
    this.path = new RoadPath(seed, this.terrain);
    this.net = new RoadNetwork();
    // boot with a generous stretch pre-generated: covers every zone anchor +
    // teleport targets, so zone ribbons and spawn can reference the path.
    this.path.ensure(16000);
    placeZonesAlongPath(this.path);
    const segs = this.path.packedNew();
    if (segs) this.net.addPackedSegs(segs);
  }

  /** Full ground query: height + surface + asphalt weights. Reuses `out`.

      Cut/fill corridor: the shoulder width GROWS with the height gap between
      terrain and road, and the growth rate sets the worst-case bank slope.
      The old 1.7x growth clamped at 26-30 m turned any 40 m gap into a 53°
      canyon wall. Now every 1 m of rise buys 2.4 m of lateral run (clamped
      5..52 m): worst case ~23°, which reads as a grassy embankment rather
      than a rock cut — and stays inside the slope limit the car physics
      will actually climb (see carphys steep-terrain wall). The ramp stays
      LINEAR in lateral distance: an affine field is reproduced exactly by
      triangle interpolation, so wheels never sink between grid vertices. */
  ground(x: number, z: number, out: GroundSample): void {
    const hT = this.terrain(x, z);
    const [d, ry, , , ph] = this.net.query(x, z);
    const halfW = ROAD_HALF_W;
    // tight asphalt edge (paint + surf), like before
    const roadW = d === Infinity ? 0 : 1 - smoothstep(halfW - 0.35, halfW + 1.35, d);
    // wide graded shoulder: linear ramp from the asphalt edge out to where
    // raw terrain meets the embankment
    let corridorW = 0;
    if (d !== Infinity) {
      const gap = Math.abs(hT - ry);
      const inner = halfW - 0.35;
      const outer = inner + Math.min(52, Math.max(5, gap * 2.4));
      corridorW = d <= inner ? 1 : d >= outer ? 0 : (outer - d) / (outer - inner);
    }
    const [zw0, zy] = zoneBlend(x, z, this.terrain);
    // a zone disc must NEVER flatten the road corridor itself (the path can
    // legitimately pass near a playground) — fade the zone out on the corridor
    const zw = zw0 * (1 - corridorW);
    let h = hT;
    h = lerp(h, ry, corridorW);
    h = lerp(h, zy, zw);
    out.h = h;
    out.roadW = roadW;
    out.lotW = zw;
    out.roadDist = d === Infinity ? 99 : d;
    out.roadPhase = ph;
    if (roadW > 0.55) out.surf = SURF_ROAD;
    else if (zw > 0.55) out.surf = SURF_LOT;
    else if (roadW > 0.02 || zw > 0.02 || corridorW > 0.5) out.surf = SURF_DIRT;
    else out.surf = h > 52 ? SURF_DIRT : SURF_GRASS;
  }

  /** Vertex color for the terrain mesh (linear space 0..1). */
  colorAt(x: number, z: number, h: number, slope: number, gs: GroundSample, out: { r: number; g: number; b: number }): void {
    colorFor(x, z, h, slope, gs, out);
  }

  /** zone table for the worker: [kind, x, z, r, hw, hh, rot, elev] stride 8 */
  zonesData(): Float32Array {
    const zoneData = new Float32Array(ZONES.length * 8);
    ZONES.forEach((z: ZoneDef, i) => {
      const kindIdx = ['skidpad', 'gymkhana', 'airport', 'circuit', 'figure8'].indexOf(z.kind);
      zoneData[i * 8] = kindIdx;
      zoneData[i * 8 + 1] = z.x;
      zoneData[i * 8 + 2] = z.z;
      zoneData[i * 8 + 3] = z.r;
      zoneData[i * 8 + 4] = z.hw;
      zoneData[i * 8 + 5] = z.hh;
      zoneData[i * 8 + 6] = z.rot;
      zoneData[i * 8 + 7] = z.elev;
    });
    return zoneData;
  }

  /** Player spawn: a little way down the endless road. */
  spawnPoint(): { x: number; y: number; z: number; heading: number } {
    const p = this.path.pointAt(90);
    return { x: p.x, y: p.y + 0.5, z: p.z, heading: p.heading };
  }
}

/** Vertex color rules — module level so the worker reuses identical logic.
    Palette values are AUTHORED in sRGB and converted to linear on write
    (see srgbToLinear): the renderer treats raw vertex colors as linear, so
    writing display-intent values straight through washes the world out.
    Patch/grain textures deliberately stay LOW amplitude here — the terrain
    material shader (render/terrainmat.ts) adds per-pixel detail on top;
    big vertex-level noise fights the pixel detail and reads as smears. */
const bioNoise = new Noise2D(311);
const bioNoise2 = new Noise2D(312);
const patchNoise = new Noise2D(313);

/** Slope/altitude rock blend 0..1 — shared by colorFor and the mesher so the
    shader's rock detail (aRock attribute) matches the painted color. */
export function rockBlend(h: number, slope: number): number {
  return clamp(smoothstep(0.55, 0.95, slope) + smoothstep(58, 90, h), 0, 1);
}

/** Altitude snow blend 0..1 (same sharing contract as rockBlend). */
export function snowBlend(h: number): number {
  return smoothstep(105, 135, h);
}

/** grass moisture 0..1 (lush ↔ dry) — the single source the vertex colors
    AND the vegetation placement tints both read, so tufts and trees sit in
    the same biome the ground paints. */
export function grassLush(x: number, z: number): number {
  const bio = bioNoise.fbm(x * 0.0031, z * 0.0031, 2, 2, 0.5);
  const bio2 = bioNoise2.fbm(x * 0.011, z * 0.011, 2, 2, 0.5);
  return clamp(0.55 + bio * 0.5 + bio2 * 0.16, 0, 1);
}

export function colorFor(x: number, z: number, h: number, slope: number, gs: GroundSample, out: { r: number; g: number; b: number }): void {
  // fine per-vertex grain — VERY low amplitude now: sampled at the 2.9 m
  // mesh grid, the old ±0.0275 speckle aliased into a diamond moiré across
  // whole hillsides (visible in the phone screenshots). The terrain shader's
  // per-pixel detail owns texture from here on; this only breaks repetition.
  const v = hash2(Math.floor(x * 0.5), Math.floor(z * 0.5), 7) * 0.02 - 0.01;
  if (gs.surf === SURF_ROAD) {
    // WARM charcoal asphalt — deliberately not slowroads' cool grey/white.
    // patch noise + darker wheel-track wear bands at +-1.55m
    const patch = hash2(Math.floor(x * 0.09), Math.floor(z * 0.09), 41) * 0.05;
    const rd = gs.roadDist ?? 99;
    const wear = Math.max(0, 1 - Math.abs(rd - 1.55) / 0.95) * 0.045;
    const base = 0.24 + patch + v * 0.3 - wear;
    out.r = srgbToLinear(base * 1.09);
    out.g = srgbToLinear(base * 1.0);
    out.b = srgbToLinear(base * 0.88);
    return;
  }
  if (gs.surf === SURF_LOT) {
    const patch = hash2(Math.floor(x * 0.09), Math.floor(z * 0.09), 41) * 0.05;
    const base = 0.26 + patch + v * 0.3;
    out.r = srgbToLinear(base * 1.08);
    out.g = srgbToLinear(base * 1.0);
    out.b = srgbToLinear(base * 0.9);
    return;
  }
  if (gs.surf === SURF_DIRT) {
    const rw = gs.roadW ?? 0;
    // smooth ~11m mottling instead of hash blocks — blocky dirt read as stains
    const dry = patchNoise.fbm(x * 0.09, z * 0.09, 2, 2, 0.5) * 0.5 + 0.5;
    // far from road/lot this surf is MOUNTAIN GROUND (physics keeps the
    // dirt µ there) — paint it as grass-to-rock hillside, never flat mud:
    // the old unconditional tan turned every highland into a mud planet
    const nearCivil = rw > 0.02 || (gs.lotW ?? 0) > 0.02 || (gs.roadDist ?? 99) < 12;
    if (!nearCivil) {
      const rk = rockBlend(h, slope);
      const lush = grassLush(x, z);
      // dry-mountain grass base (golden, not brown), then rock by slope/alt
      let r = lerp(0.345, 0.27, lush);
      let g = lerp(0.372, 0.415, lush);
      let b = lerp(0.168, 0.155, lush);
      const dryP = patchNoise.fbm(x * 0.021, z * 0.021, 2, 2, 0.5);
      const patch = smoothstep(0.05, 0.55, dryP) * 0.4;
      r = lerp(r, 0.40, patch); g = lerp(g, 0.382, patch); b = lerp(b, 0.208, patch);
      r = lerp(r, 0.42 + v, rk); g = lerp(g, 0.405 + v, rk); b = lerp(b, 0.375 + v * 0.6, rk);
      const snow = snowBlend(h);
      out.r = srgbToLinear(clamp(lerp(r, 0.92, snow), 0, 1));
      out.g = srgbToLinear(clamp(lerp(g, 0.94, snow), 0, 1));
      out.b = srgbToLinear(clamp(lerp(b, 0.97, snow), 0, 1));
      return;
    }
    if (rw > 0.02) {
      // gravel shoulder: blends from warm asphalt edge to earthy tan
      const t = clamp((rw - 0.02) * 2.2, 0, 1);
      const r0 = 0.40 + dry * 0.07, g0 = 0.335 + dry * 0.06, b0 = 0.225;
      out.r = srgbToLinear(clamp(lerp(r0, 0.30, t) + v * 0.3, 0, 1));
      out.g = srgbToLinear(clamp(lerp(g0, 0.275, t) + v * 0.3, 0, 1));
      out.b = srgbToLinear(clamp(lerp(b0, 0.225, t) + v * 0.3, 0, 1));
      return;
    }
    out.r = srgbToLinear(clamp(0.40 + dry * 0.08 + v, 0, 1));
    out.g = srgbToLinear(clamp(0.335 + dry * 0.07 + v, 0, 1));
    out.b = srgbToLinear(clamp(0.225 + v * 0.5, 0, 1));
    return;
  }
  // grass: biome moisture (single source grassLush, shared with vegetation
  // tints) + SMOOTH dry patches + fine per-vertex grain. Dry patches pull
  // toward straw but keep a green undertone — full-tan patches is what turned
  // whole regions into mud flats. An olive mid-tone bridges lush and dry so
  // transitions never band.
  const lush = grassLush(x, z);
  let r = lerp(0.335, 0.235, lush);
  let g = lerp(0.395, 0.43, lush);
  let b = lerp(0.165, 0.14, lush);
  // broad dry/straw patches from smooth fbm (~48m features, soft edges) —
  // capped weight: patches tint, they don't repaint
  const dryP = patchNoise.fbm(x * 0.021, z * 0.021, 2, 2, 0.5);
  const patch = smoothstep(0.08, 0.5, dryP) * (0.62 - lush * 0.3);
  if (patch > 0) {
    r = lerp(r, 0.41, patch);
    g = lerp(g, 0.392, patch);
    b = lerp(b, 0.205, patch);
  }
  r += v * 0.30; g += v * 0.24; b += v * 0.18;
  // dusty grass fade toward the shoulder tone near the road fringe — kills
  // the hard tan-to-green line at the dirt/grass surf boundary
  const rd = gs.roadDist ?? 99;
  if (rd < 17) {
    const dust = (1 - smoothstep(9, 17, rd)) * 0.5;
    r = lerp(r, 0.385, dust);
    g = lerp(g, 0.345, dust);
    b = lerp(b, 0.215, dust);
  }
  // rock blends by slope and altitude, snow caps (shader adds striation detail)
  const rk = rockBlend(h, slope);
  r = lerp(r, 0.42 + v, rk);
  g = lerp(g, 0.40 + v, rk);
  b = lerp(b, 0.36 + v * 0.6, rk);
  const snow = snowBlend(h);
  out.r = srgbToLinear(clamp(lerp(r, 0.92, snow), 0, 1));
  out.g = srgbToLinear(clamp(lerp(g, 0.94, snow), 0, 1));
  out.b = srgbToLinear(clamp(lerp(b, 0.97, snow), 0, 1));
}
