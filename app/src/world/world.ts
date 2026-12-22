// World: base terrain function, composed ground (terrain + roads + zones),
// vertex-color rules, and a packable pure sampler shared with the mesh worker.
// Pure TS — no three — so it can run inside the worker.

import { Noise2D } from '../core/noise';
import { smoothstep, lerp, clamp, hash2 } from '../core/mathx';
import { RoadNetwork, RoadPack } from './roads';
import { ZONES, zoneBlend, ZoneDef } from './zones';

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

/** Base terrain height (roads/zones NOT applied). */
export function makeTerrain(seed = 77): (x: number, z: number) => number {
  const n = new Noise2D(seed);
  const n2 = new Noise2D(seed + 500);
  return (x: number, z: number): number => {
    const hills = n.fbm(x * 0.00095, z * 0.00095, 4, 2.1, 0.5) * 21;
    const detail = n2.fbm(x * 0.006, z * 0.006, 2, 2, 0.5) * 1.9;
    // mountains toward the world edge
    const r = Math.hypot(x, z);
    const mask = smoothstep(3100, 4600, r);
    const ridge = n2.ridged(x * 0.00075, z * 0.00075, 4) * 95 * mask;
    return hills + detail + ridge;
  };
}

export class World {
  terrain: (x: number, z: number) => number;
  net: RoadNetwork;

  constructor(seed = 77) {
    this.terrain = makeTerrain(seed);
    const res = generateSafe(seed);
    this.net = res;
  }

  /** Full ground query: height + surface + asphalt weights. Reuses `out`. */
  ground(x: number, z: number, out: GroundSample): void {
    const hT = this.terrain(x, z);
    const [d, ry, , , ph] = this.net.query(x, z);
    const halfW = 5.5;
    const roadW = 1 - smoothstep(halfW - 0.5, halfW + 3.5, d);
    const [zw, zy] = zoneBlend(x, z, this.terrain);
    let h = hT;
    h = lerp(h, ry, roadW);
    h = lerp(h, zy, zw);
    out.h = h;
    out.roadW = roadW;
    out.lotW = zw;
    out.roadDist = d;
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

  pack(): WorldPack {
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
    return { roads: this.net.pack(), zones: zoneData };
  }
}

export type WorldPack = { roads: RoadPack; zones: Float32Array };

/** Vertex color rules — module level so the worker reuses identical logic. */
export function colorFor(x: number, z: number, h: number, slope: number, gs: GroundSample, out: { r: number; g: number; b: number }): void {
  const v = hash2(Math.floor(x * 0.5), Math.floor(z * 0.5), 7) * 0.14 - 0.07;
  if (gs.surf === SURF_ROAD) {
    // asphalt with patch noise + darker wheel-track wear bands at +-1.55m
    const patch = hash2(Math.floor(x * 0.09), Math.floor(z * 0.09), 41) * 0.055;
    const rd = gs.roadDist ?? 99;
    const wear = Math.max(0, 1 - Math.abs(rd - 1.55) / 0.95) * 0.05;
    const base = 0.15 + patch + v * 0.5 - wear;
    out.r = base * 1.02; out.g = base * 1.05; out.b = base * 1.16;
    return;
  }
  if (gs.surf === SURF_LOT) {
    const patch = hash2(Math.floor(x * 0.09), Math.floor(z * 0.09), 41) * 0.055;
    const base = 0.175 + patch + v * 0.5;
    out.r = base * 1.02; out.g = base * 1.05; out.b = base * 1.16;
    return;
  }
  if (gs.surf === SURF_DIRT) {
    const rw = gs.roadW ?? 0;
    if (rw > 0.02) {
      // gravel shoulder: blends from asphalt-grey near the tarmac to earthy
      const t = clamp((rw - 0.02) * 2.2, 0, 1);
      const dry = hash2(Math.floor(x * 0.2), Math.floor(z * 0.2), 31);
      const r0 = 0.4 + dry * 0.09, g0 = 0.34 + dry * 0.07, b0 = 0.235;
      out.r = lerp(r0, 0.3, t) + v * 0.4;
      out.g = lerp(g0, 0.305, t) + v * 0.4;
      out.b = lerp(b0, 0.315, t) + v * 0.4;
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

function generateSafe(seed: number): RoadNetwork {
  // roads generated against BASE terrain (pre-flattening), then world blending does the rest
  const res = require_roadgen(seed);
  return res;
}

// small indirection to avoid circular import at module init
import { generateRoads } from './roads';
function require_roadgen(seed: number): RoadNetwork {
  const t = makeTerrain(seed);
  return generateRoads(t, seed).net;
}

/** Pure sampler reconstructed from pack — used by the mesh worker. */
export class PackedGround {
  private roads: RoadPack;
  private zones: Float32Array;
  private terrain: (x: number, z: number) => number;

  constructor(pack: WorldPack, terrain: (x: number, z: number) => number) {
    this.roads = pack.roads;
    this.zones = pack.zones;
    this.terrain = terrain;
  }

  ground(x: number, z: number, out: GroundSample): void {
    const [d, ry, , , ph] = RoadNetwork.packedQuery(this.roads, x, z);
    const halfW = 5.5;
    const roadW = 1 - smoothstep(halfW - 0.5, halfW + 3.5, d);
    // zone blend
    let zw = 0, zy = 0;
    for (let i = 0; i < this.zones.length; i += 8) {
      const kind = this.zones[i];
      if (kind === 3 || kind === 4) continue; // circuit/figure8 are ribbons
      const zx = this.zones[i + 1], zz = this.zones[i + 2];
      const r = this.zones[i + 3], hw = this.zones[i + 4], hh = this.zones[i + 5];
      const rot = this.zones[i + 6], elev = this.zones[i + 7];
      let dist: number;
      if (kind === 2) { // airport rect
        const dx = x - zx, dz = z - zz;
        const c = Math.cos(-rot), s = Math.sin(-rot);
        const lx = dx * c - dz * s, lz = dx * s + dz * c;
        dist = Math.hypot(Math.max(Math.abs(lx) - hw, 0), Math.max(Math.abs(lz) - hh, 0));
      } else {
        dist = Math.hypot(x - zx, z - zz) - r;
      }
      const blend = 1 - smoothstep(0, 55, dist);
      if (blend > zw) { zw = blend; zy = elev; }
    }
    const hT = this.terrain(x, z);
    let h = hT;
    h = lerp(h, ry, roadW);
    h = lerp(h, zy, zw);
    out.h = h;
    out.roadW = roadW;
    out.lotW = zw;
    out.roadDist = d;
    out.roadPhase = ph;
    if (roadW > 0.55) out.surf = SURF_ROAD;
    else if (zw > 0.55) out.surf = SURF_LOT;
    else if (roadW > 0.02 || zw > 0.02) out.surf = SURF_DIRT;
    else out.surf = h > 52 ? SURF_DIRT : SURF_GRASS;
  }
}
