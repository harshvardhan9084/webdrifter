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
    continental mask noise so ranges appear everywhere, forever. */
export function makeTerrain(seed = 77): (x: number, z: number) => number {
  const n = new Noise2D(seed);
  const n2 = new Noise2D(seed + 500);
  const n3 = new Noise2D(seed + 900);
  return (x: number, z: number): number => {
    const hills = n.fbm(x * 0.00085, z * 0.00085, 4, 2.1, 0.5) * 22;
    const broad = n3.fbm(x * 0.00026, z * 0.00026, 3, 2, 0.5) * 30;
    const detail = n2.fbm(x * 0.006, z * 0.006, 2, 2, 0.5) * 1.7;
    // mountain RANGES: ridges gated by a low-frequency continental mask
    const mask = smoothstep(0.12, 0.62, n3.fbm(x * 0.00013, z * 0.00013, 2, 2, 0.5) * 0.5 + 0.5);
    const ridge = n2.ridged(x * 0.00072, z * 0.00072, 4) * 92 * mask;
    return hills + broad + detail + ridge;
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

  /** Full ground query: height + surface + asphalt weights. Reuses `out`. */
  ground(x: number, z: number, out: GroundSample): void {
    const hT = this.terrain(x, z);
    const [d, ry, , , ph] = this.net.query(x, z);
    const halfW = 5.5;
    const roadW = d === Infinity ? 0 : 1 - smoothstep(halfW - 0.5, halfW + 3.5, d);
    const [zw0, zy] = zoneBlend(x, z, this.terrain);
    // a zone disc must NEVER flatten the road corridor itself (the path can
    // legitimately pass near a playground) — fade the zone out on asphalt
    const zw = zw0 * (1 - roadW);
    let h = hT;
    h = lerp(h, ry, roadW);
    h = lerp(h, zy, zw);
    out.h = h;
    out.roadW = roadW;
    out.lotW = zw;
    out.roadDist = d === Infinity ? 99 : d;
    out.roadPhase = ph;
    if (roadW > 0.55) out.surf = SURF_ROAD;
    else if (zw > 0.55) out.surf = SURF_LOT;
    else if (roadW > 0.02 || zw > 0.02) out.surf = SURF_DIRT;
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

/** Vertex color rules — module level so the worker reuses identical logic. */
export function colorFor(x: number, z: number, h: number, slope: number, gs: GroundSample, out: { r: number; g: number; b: number }): void {
  const v = hash2(Math.floor(x * 0.5), Math.floor(z * 0.5), 7) * 0.14 - 0.07;
  if (gs.surf === SURF_ROAD) {
    // WARM charcoal asphalt — deliberately not slowroads' cool grey/white.
    // patch noise + darker wheel-track wear bands at +-1.55m
    const patch = hash2(Math.floor(x * 0.09), Math.floor(z * 0.09), 41) * 0.05;
    const rd = gs.roadDist ?? 99;
    const wear = Math.max(0, 1 - Math.abs(rd - 1.55) / 0.95) * 0.055;
    const base = 0.152 + patch + v * 0.42 - wear;
    out.r = base * 1.09; out.g = base * 1.0; out.b = base * 0.88;
    return;
  }
  if (gs.surf === SURF_LOT) {
    const patch = hash2(Math.floor(x * 0.09), Math.floor(z * 0.09), 41) * 0.05;
    const base = 0.175 + patch + v * 0.42;
    out.r = base * 1.08; out.g = base * 1.0; out.b = base * 0.9;
    return;
  }
  if (gs.surf === SURF_DIRT) {
    const rw = gs.roadW ?? 0;
    if (rw > 0.02) {
      // gravel shoulder: blends from warm asphalt edge to earthy tan
      const t = clamp((rw - 0.02) * 2.2, 0, 1);
      const dry = hash2(Math.floor(x * 0.2), Math.floor(z * 0.2), 31);
      const r0 = 0.4 + dry * 0.09, g0 = 0.34 + dry * 0.07, b0 = 0.235;
      out.r = lerp(r0, 0.31, t) + v * 0.4;
      out.g = lerp(g0, 0.285, t) + v * 0.4;
      out.b = lerp(b0, 0.24, t) + v * 0.4;
      return;
    }
    const dry = hash2(Math.floor(x * 0.2), Math.floor(z * 0.2), 31);
    out.r = 0.42 + dry * 0.1; out.g = 0.35 + dry * 0.08; out.b = 0.24;
    return;
  }
  // grass with rock blending by slope and altitude
  const patch = smoothstep(0.55, 0.9, hash2(Math.floor(x * 0.05), Math.floor(z * 0.05), 13));
  let r = 0.28 + patch * 0.18 + v, g = 0.47 + patch * 0.14 + v, b = 0.19 + v * 0.6;
  const rock = smoothstep(0.55, 0.95, slope) + smoothstep(58, 90, h);
  const rk = clamp(rock, 0, 1);
  r = lerp(r, 0.44 + v, rk);
  g = lerp(g, 0.45 + v, rk);
  b = lerp(b, 0.46 + v, rk);
  // snow caps
  const snow = smoothstep(105, 135, h);
  out.r = lerp(r, 0.92, snow);
  out.g = lerp(g, 0.94, snow);
  out.b = lerp(b, 0.97, snow);
}
