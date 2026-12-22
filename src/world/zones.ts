// Drift zones: skidpad, gymkhana, airport strip, circuit, figure-8.
// Pure TS. Zones flatten terrain + add their own road segments + cone layouts.

import { RoadNetwork, Polyline } from './roads';
import { Noise2D } from '../core/noise';
import { hash2, mulberry32, smoothstep, clamp, TAU } from '../core/mathx';

export type ZoneKind = 'skidpad' | 'gymkhana' | 'airport' | 'circuit' | 'figure8';

export interface ZoneDef {
  kind: ZoneKind;
  name: string;
  x: number;
  z: number;
  r: number;        // disc radius (skidpad/gymkhana/figure8 scale)
  hw: number;       // half-width for rect zones (airport)
  hh: number;
  rot: number;      // rotation of rect
  elev: number;     // computed at generation
  label: string;
}

export const ZONES: ZoneDef[] = [
  { kind: 'skidpad', name: 'skidpad', x: 220, z: 1050, r: 175, hw: 0, hh: 0, rot: 0, elev: 0, label: 'SKIDPAD' },
  { kind: 'gymkhana', name: 'gymkhana', x: -1150, z: 1750, r: 150, hw: 0, hh: 0, rot: 0, elev: 0, label: 'GYMKHANA' },
  { kind: 'airport', name: 'airport', x: -2600, z: -1500, r: 0, hw: 620, hh: 75, rot: 0.35, elev: 0, label: 'AIRPORT STRIP' },
  { kind: 'circuit', name: 'circuit', x: 1500, z: -2400, r: 640, hw: 0, hh: 0, rot: 0, elev: 0, label: 'DRIFT CIRCUIT' },
  { kind: 'figure8', name: 'figure8', x: 3400, z: 900, r: 300, hw: 0, hh: 0, rot: 0, elev: 0, label: 'FIGURE-8' },
];

/** Distance to the flat region of a zone (<=0 means inside). */
export function zoneDist(z: ZoneDef, x: number, xz: number): number {
  switch (z.kind) {
    case 'skidpad':
    case 'gymkhana':
      return Math.hypot(x - z.x, xz - z.z) - z.r;
    case 'airport': {
      // rotate into rect frame
      const dx = x - z.x, dz = xz - z.z;
      const c = Math.cos(-z.rot), s = Math.sin(-z.rot);
      const lx = dx * c - dz * s;
      const lz = dx * s + dz * c;
      const ex = Math.max(Math.abs(lx) - z.hw, 0);
      const ez = Math.max(Math.abs(lz) - z.hh, 0);
      return Math.hypot(ex, ez);
    }
    case 'circuit':
    case 'figure8':
      return Infinity; // handled by their road ribbons, no flat disc
  }
}

function loopPolyline(cx: number, cz: number, points: [number, number][], terrain: (x: number, z: number) => number, width: number, kind: number, seed: number): Polyline {
  // Closed Catmull-Rom through control points, subdivided
  const n = points.length;
  const pts: number[] = [];
  const noise = new Noise2D(seed);
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];
    const steps = 14;
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const t2 = t * t, t3 = t2 * t;
      const x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      const z = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
      pts.push(x, terrain(x, z), z);
    }
  }
  const pl: Polyline = { pts: new Float32Array(pts), width, kind };
  // smooth elevations (closed): circular smoothing
  const m = pl.pts.length / 3;
  for (let pass = 0; pass < 3; pass++) {
    const tmp = new Float32Array(m);
    for (let i = 0; i < m; i++) {
      let sum = 0;
      for (let k = -2; k <= 2; k++) sum += pl.pts[((i + k + m) % m) * 3 + 1];
      tmp[i] = sum / 5;
    }
    for (let i = 0; i < m; i++) pl.pts[i * 3 + 1] = tmp[i];
  }
  void noise;
  return pl;
}

/** Add zone-generated road polylines to the network. Returns cone/barrier layout. */
export function generateZoneRoads(net: RoadNetwork, terrain: (x: number, z: number) => number, seed = 55) {
  // compute zone elevations (smoothed base terrain at center)
  for (const z of ZONES) {
    if (z.kind === 'circuit' || z.kind === 'figure8') continue;
    // average terrain over footprint
    let sum = 0, c = 0;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * TAU;
      const rr = z.kind === 'airport' ? z.hw * 0.6 : z.r * 0.55;
      sum += terrain(z.x + Math.cos(a) * rr, z.z + Math.sin(a) * rr);
      c++;
    }
    z.elev = sum / c;
  }

  // circuit: closed loop, 14 control points
  {
    const z = ZONES[3];
    const rnd = mulberry32(seed + 3);
    const pts: [number, number][] = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU;
      const rr = z.r * (0.72 + rnd() * 0.5);
      pts.push([z.x + Math.cos(a) * rr, z.z + Math.sin(a) * rr * 0.82]);
    }
    net.addPolyline(loopPolyline(z.x, z.z, pts, terrain, 13, 2, seed));
  }
  // figure-8: two circles intersecting
  {
    const z = ZONES[4];
    const mk = (ox: number, oz: number, seedOff: number) => {
      const pts: [number, number][] = [];
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * TAU;
        pts.push([z.x + ox + Math.cos(a) * z.r, z.z + oz + Math.sin(a) * z.r * 0.9]);
      }
      net.addPolyline(loopPolyline(z.x + ox, z.z + oz, pts, terrain, 12, 4, seed + seedOff));
    };
    mk(-z.r * 0.62, 0, 11);
    mk(z.r * 0.62, 0, 12);
  }
  // airport strip: long straight "runway" road
  {
    const z = ZONES[2];
    const c = Math.cos(z.rot), s = Math.sin(z.rot);
    const half = z.hw;
    const ax = z.x - c * half, az = z.z - s * half;
    const bx = z.x + c * half, bz = z.z + s * half;
    const pts = new Float32Array(2 * 3);
    pts[0] = ax; pts[1] = z.elev; pts[2] = az;
    pts[3] = bx; pts[4] = z.elev; pts[5] = bz;
    net.addPolyline({ pts, width: z.hh * 2, kind: 3 });
  }
  net.build();
}

export interface ConeLayout { cones: Float32Array; barriers: Float32Array; }

/** Gymkhana cone course + circuit barriers (xy positions + heading for barriers). */
export function generateCones(seed = 91): ConeLayout {
  const cones: number[] = [];
  const barriers: number[] = [];
  const rnd = mulberry32(seed);

  // gymkhana: slalom, circles of cones, 360 box, gate corridor
  const g = ZONES[1];
  {
    // entry slalom
    for (let i = 0; i < 7; i++) {
      const x = g.x - 110 + i * 26;
      const side = i % 2 === 0 ? -1 : 1;
      cones.push(x, g.z + side * 16);
    }
    // two drift circles
    for (const [ox, oz, r] of [[52, -34, 34], [-48, 40, 30]] as [number, number, number][]) {
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU;
        cones.push(g.x + ox + Math.cos(a) * r, g.z + oz + Math.sin(a) * r);
      }
    }
    // 360 box
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * TAU + 0.4;
      cones.push(g.x - 30 + Math.cos(a) * 22, g.z - 90 + Math.sin(a) * 22);
    }
    // random singles
    for (let i = 0; i < 18; i++) {
      cones.push(g.x + (rnd() - 0.5) * 240, g.z + (rnd() - 0.5) * 240);
    }
  }

  // circuit: barriers along outer edge every ~11m + apex cones
  {
    const z = ZONES[3];
    const pts: [number, number][] = [];
    const rnd2 = mulberry32(seed + 7);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU;
      const rr = z.r * (0.72 + rnd2() * 0.5);
      pts.push([z.x + Math.cos(a) * rr, z.z + Math.sin(a) * rr * 0.82]);
    }
    // resample catmull roughly: place barriers between consecutive controls
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const dx = b[0] - a[0], dz = b[1] - a[1];
      const len = Math.hypot(dx, dz);
      const n = Math.ceil(len / 11);
      const heading = Math.atan2(dz, dx);
      for (let j = 0; j < n; j++) {
        const t = j / n;
        const px = a[0] + dx * t, pz = a[1] + dz * t;
        // offset perpendicular ±(road half + 2)
        const px2 = px - Math.sin(heading) * 8.5, pz2 = pz + Math.cos(heading) * 8.5;
        barriers.push(px2, pz2, heading);
        const px3 = px + Math.sin(heading) * 8.5, pz3 = pz - Math.cos(heading) * 8.5;
        barriers.push(px3, pz3, heading);
        if (j === 0) cones.push(px, pz);
      }
    }
  }
  return { cones: new Float32Array(cones), barriers: new Float32Array(barriers) };
}

/** Zone flatten blend for a world point: returns weight [0..1] and elevation. */
export function zoneBlend(x: number, z: number, terrain: (x: number, z: number) => number): [number, number] {
  let w = 0, y = 0;
  for (const zd of ZONES) {
    if (zd.kind === 'circuit' || zd.kind === 'figure8') continue;
    const d = zoneDist(zd, x, z);
    const blend = 1 - smoothstep(0, 55, d); // 55m blend margin
    if (blend > w) {
      w = blend;
      // elevation: blend zone elev with terrain at point by blend factor for natural edges
      y = zd.elev;
    }
  }
  void terrain;
  return [w, y];
}

export function zoneAt(x: number, z: number): ZoneDef | null {
  for (const zd of ZONES) {
    if (zd.kind === 'circuit' || zd.kind === 'figure8') continue;
    if (zoneDist(zd, x, z) <= 0) return zd;
  }
  return null;
}

/** Spawn: nearest road point to origin with heading. */
export function findSpawn(net: RoadNetwork): { x: number; y: number; z: number; heading: number } {
  const [d, y, , i] = net.query(0, 0);
  void d;
  if (i >= 0) {
    const s = net.segs[i];
    // heading along segment
    let hx = s.bx - s.ax, hz = s.bz - s.az;
    const l = Math.hypot(hx, hz) || 1;
    hx /= l; hz /= l;
    // point on segment nearest origin
    const dx = s.bx - s.ax, dz = s.bz - s.az;
    const len2 = dx * dx + dz * dz;
    let t = len2 > 0 ? ((0 - s.ax) * dx + (0 - s.az) * dz) / len2 : 0;
    t = clamp(t, 0, 1);
    return { x: s.ax + dx * t, y: y + 0.5, z: s.az + dz * t, heading: Math.atan2(hz, hx) };
  }
  return { x: 0, y: 10, z: 0, heading: 0 };
}
