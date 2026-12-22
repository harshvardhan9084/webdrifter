// Procedural road network: deterministic highways + grid roads + zone loops.
// Pure TS (no three) so the terrain worker can use the same packed data.

import { Noise2D } from '../core/noise';
import { hash2, mulberry32, clamp, TAU } from '../core/mathx';

export interface Polyline {
  pts: Float32Array; // xyz triplets
  width: number;
  kind: number; // 0 highway, 1 grid road, 2 circuit, 3 airport strip, 4 figure8
}

export interface RoadSeg {
  ax: number; ay: number; az: number;
  bx: number; by: number; bz: number;
  w: number;
  cum: number;   // arc length from the polyline start (drives dash phases)
}

export interface RoadPack {
  segs: Float32Array;   // stride 8: ax,ay,az,bx,by,bz,w,cum
  cellKeys: Int32Array; // CSR: sorted unique cell keys
  cellStarts: Int32Array;
  cellIdx: Int32Array;
  cellSize: number;
}

const CELL = 64;
const WORLD_HALF = 6000;

function smoothY(pts: Float32Array, passes = 2, win = 3): void {
  const n = pts.length / 3;
  const tmp = new Float32Array(n);
  for (let p = 0; p < passes; p++) {
    for (let i = 0; i < n; i++) {
      let s = 0, c = 0;
      for (let k = -win; k <= win; k++) {
        const j = i + k;
        if (j < 0 || j >= n) continue;
        s += pts[j * 3 + 1]; c++;
      }
      tmp[i] = s / c;
    }
    for (let i = 0; i < n; i++) pts[i * 3 + 1] = tmp[i];
  }
}

function subdivBezier(ax: number, az: number, cx: number, cz: number, bx: number, bz: number, terrain: (x: number, z: number) => number, step = 34): Polyline {
  const len = Math.hypot(bx - ax, bz - az);
  const n = Math.max(4, Math.ceil(len / step));
  const pts = new Float32Array((n + 1) * 3);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const mt = 1 - t;
    const x = mt * mt * ax + 2 * mt * t * cx + t * t * bx;
    const z = mt * mt * az + 2 * mt * t * cz + t * t * bz;
    pts[i * 3] = x; pts[i * 3 + 1] = terrain(x, z); pts[i * 3 + 2] = z;
  }
  smoothY(pts);
  return { pts, width: 10, kind: 1 };
}

function polylineToSegs(pl: Polyline, out: RoadSeg[]) {
  const n = pl.pts.length / 3;
  let acc = 0;
  for (let i = 0; i < n - 1; i++) {
    const ax = pl.pts[i * 3], ay = pl.pts[i * 3 + 1], az = pl.pts[i * 3 + 2];
    const bx = pl.pts[(i + 1) * 3], by = pl.pts[(i + 1) * 3 + 1], bz = pl.pts[(i + 1) * 3 + 2];
    const len = Math.hypot(bx - ax, bz - az);
    out.push({ ax, ay, az, bx, by, bz, w: pl.width, cum: acc });
    acc += len;
  }
}

export class RoadNetwork {
  segs: RoadSeg[] = [];
  private hash = new Map<number, number[]>();
  private cellSize = CELL;

  static key(cx: number, cz: number): number {
    return (cx & 0xffff) * 65536 + (cz & 0xffff);
  }

  addPolyline(pl: Polyline) { polylineToSegs(pl, this.segs); }

  build() {
    this.hash.clear();
    for (let i = 0; i < this.segs.length; i++) {
      const s = this.segs[i];
      const x0 = Math.floor(Math.min(s.ax, s.bx) / CELL);
      const x1 = Math.floor(Math.max(s.ax, s.bx) / CELL);
      const z0 = Math.floor(Math.min(s.az, s.bz) / CELL);
      const z1 = Math.floor(Math.max(s.az, s.bz) / CELL);
      for (let cx = x0; cx <= x1; cx++) {
        for (let cz = z0; cz <= z1; cz++) {
          const k = RoadNetwork.key(cx, cz);
          let arr = this.hash.get(k);
          if (!arr) { arr = []; this.hash.set(k, arr); }
          arr.push(i);
        }
      }
    }
  }

  /** Nearest road distance + interpolated elevation + along-road phase.
      Returns [dist, y, t, segIdx, phase]; dist<0 none. */
  query(x: number, z: number): [number, number, number, number, number] {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    let bestD = Infinity, bestY = 0, bestT = 0, bestI = -1, bestPhase = 0;
    for (let ox = -1; ox <= 1; ox++) {
      for (let oz = -1; oz <= 1; oz++) {
        const arr = this.hash.get(RoadNetwork.key(cx + ox, cz + oz));
        if (!arr) continue;
        for (let ai = 0; ai < arr.length; ai++) {
          const i = arr[ai];
          const s = this.segs[i];
          const dx = s.bx - s.ax, dz = s.bz - s.az;
          const len2 = dx * dx + dz * dz;
          let t = len2 > 0 ? ((x - s.ax) * dx + (z - s.az) * dz) / len2 : 0;
          t = clamp(t, 0, 1);
          const px = s.ax + dx * t, pz = s.az + dz * t;
          const d = Math.hypot(x - px, z - pz);
          if (d < bestD) {
            bestD = d;
            bestY = s.ay + (s.by - s.ay) * t;
            bestT = t;
            bestI = i;
            bestPhase = s.cum + Math.sqrt(len2) * t;
          }
        }
      }
    }
    return [bestD, bestY, bestT, bestI, bestPhase];
  }

  /** Heading (radians) of nearest segment at query point — for spawn/respawn. */
  headingNear(x: number, z: number): number {
    const [, , , i] = this.query(x, z);
    if (i < 0) return 0;
    const s = this.segs[i];
    return Math.atan2(s.bz - s.az, s.bx - s.ax);
  }

  /** All segments whose AABB intersects the square (x,z,radius) — minimap/markings. */
  collectNear(x: number, z: number, r: number, out: number[]): void {
    const seen = new Set<number>();
    const x0 = Math.floor((x - r) / CELL), x1 = Math.floor((x + r) / CELL);
    const z0 = Math.floor((z - r) / CELL), z1 = Math.floor((z + r) / CELL);
    for (let cx = x0; cx <= x1; cx++) {
      for (let cz = z0; cz <= z1; cz++) {
        const arr = this.hash.get(RoadNetwork.key(cx, cz));
        if (!arr) continue;
        for (const i of arr) {
          if (seen.has(i)) continue;
          seen.add(i);
          const s = this.segs[i];
          // quick AABB reject
          if (Math.max(s.ax, s.bx) < x - r || Math.min(s.ax, s.bx) > x + r) continue;
          if (Math.max(s.az, s.bz) < z - r || Math.min(s.az, s.bz) > z + r) continue;
          out.push(s.ax, s.ay, s.az, s.bx, s.by, s.bz, s.w, s.cum);
        }
      }
    }
  }

  pack(): RoadPack {
    const n = this.segs.length;
    const segs = new Float32Array(n * 8);
    for (let i = 0; i < n; i++) {
      const s = this.segs[i];
      segs[i * 8] = s.ax; segs[i * 8 + 1] = s.ay; segs[i * 8 + 2] = s.az;
      segs[i * 8 + 3] = s.bx; segs[i * 8 + 4] = s.by; segs[i * 8 + 5] = s.bz;
      segs[i * 8 + 6] = s.w; segs[i * 8 + 7] = s.cum;
    }
    // CSR over hash cells
    const keys = [...this.hash.keys()].sort((a, b) => a - b);
    const cellKeys = new Int32Array(keys.length);
    const cellStarts = new Int32Array(keys.length + 1);
    let total = 0;
    for (let i = 0; i < keys.length; i++) {
      cellKeys[i] = keys[i];
      cellStarts[i] = total;
      total += this.hash.get(keys[i])!.length;
    }
    cellStarts[keys.length] = total;
    const cellIdx = new Int32Array(total);
    let w = 0;
    for (let i = 0; i < keys.length; i++) {
      const arr = this.hash.get(keys[i])!;
      for (let j = 0; j < arr.length; j++) cellIdx[w++] = arr[j];
    }
    return { segs, cellKeys, cellStarts, cellIdx, cellSize: CELL };
  }

  /** Query on packed data (worker side). Same semantics as query(). */
  static packedQuery(pack: RoadPack, x: number, z: number): [number, number, number, number, number] {
    const cell = pack.cellSize;
    const cx = Math.floor(x / cell), cz = Math.floor(z / cell);
    let bestD = Infinity, bestY = 0, bestT = 0, bestI = -1, bestPhase = 0;
    // binary search for key
    const seek = (key: number): number => {
      let lo = 0, hi = pack.cellKeys.length - 1;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (pack.cellKeys[mid] === key) return mid;
        if (pack.cellKeys[mid] < key) lo = mid + 1; else hi = mid - 1;
      }
      return -1;
    };
    const segs = pack.segs;
    for (let ox = -1; ox <= 1; ox++) {
      for (let oz = -1; oz <= 1; oz++) {
        const ki = seek(RoadNetwork.key(cx + ox, cz + oz));
        if (ki < 0) continue;
        for (let ii = pack.cellStarts[ki]; ii < pack.cellStarts[ki + 1]; ii++) {
          const i = pack.cellIdx[ii] * 8;
          const ax = segs[i], ay = segs[i + 1], az = segs[i + 2];
          const bx = segs[i + 3], by = segs[i + 4], bz = segs[i + 5];
          const cum = segs[i + 7];
          const dx = bx - ax, dz = bz - az;
          const len2 = dx * dx + dz * dz;
          let t = len2 > 0 ? ((x - ax) * dx + (z - az) * dz) / len2 : 0;
          t = t < 0 ? 0 : t > 1 ? 1 : t;
          const px = ax + dx * t, pz = az + dz * t;
          const d = Math.hypot(x - px, z - pz);
          if (d < bestD) {
            bestD = d; bestY = ay + (by - ay) * t; bestT = t; bestI = i;
            bestPhase = cum + Math.sqrt(len2) * t;
          }
        }
      }
    }
    return [bestD, bestY, bestT, bestI, bestPhase];
  }
}

/** Generate the full deterministic network. terrain = base terrain height fn. */
export function generateRoads(terrain: (x: number, z: number) => number, seed = 77): {
  net: RoadNetwork; highways: Polyline[];
} {
  const net = new RoadNetwork();
  const noise = new Noise2D(seed + 101);
  const rnd = mulberry32(seed);

  // --- highways: long noise-wandered curves ---
  const highways: Polyline[] = [];
  for (let hIdx = 0; hIdx < 5; hIdx++) {
    const ang = (hIdx / 5) * TAU + rnd() * 0.5;
    let x = Math.cos(ang) * 3600 + (rnd() - 0.5) * 900;
    let z = Math.sin(ang) * 3600 + (rnd() - 0.5) * 900;
    let heading = ang + Math.PI + (rnd() - 0.5) * 0.5; // roughly toward center
    const pts: number[] = [];
    const ds = 36;
    for (let i = 0; i < 300; i++) {
      heading += noise.fbm(x * 0.0012, z * 0.0012, 3, 2, 0.5, 1) * 0.06;
      // gentle pull back toward world center
      const r = Math.hypot(x, z);
      if (r > 4400) {
        const toC = Math.atan2(-z, -x);
        heading += clamp(((toC - heading + Math.PI * 3) % TAU) - Math.PI, -0.04, 0.04) * 0.8;
      }
      x += Math.cos(heading) * ds;
      z += Math.sin(heading) * ds;
      if (Math.abs(x) > WORLD_HALF - 200 || Math.abs(z) > WORLD_HALF - 200) break;
      pts.push(x, terrain(x, z), z);
    }
    if (pts.length >= 12) {
      const pl: Polyline = { pts: new Float32Array(pts), width: 11, kind: 0 };
      smoothY(pl.pts, 3, 4);
      highways.push(pl);
      net.addPolyline(pl);
    }
  }

  // --- jittered grid connectors ---
  const G = 1150;
  const node = (gx: number, gz: number): [number, number] => {
    const jx = (hash2(gx, gz, seed) - 0.5) * 440;
    const jz = (hash2(gx, gz, seed + 9) - 0.5) * 440;
    return [gx * G + jx, gz * G + jz];
  };
  for (let gx = -4; gx <= 4; gx++) {
    for (let gz = -4; gz <= 4; gz++) {
      const [x0, z0] = node(gx, gz);
      if (Math.abs(x0) > WORLD_HALF - 400 || Math.abs(z0) > WORLD_HALF - 400) continue;
      // east
      if (gx < 4) {
        const [x1, z1] = node(gx + 1, gz);
        if (Math.abs(x1) <= WORLD_HALF - 400 && Math.abs(z1) <= WORLD_HALF - 400) {
          const mx = (x0 + x1) / 2 + (hash2(gx, gz, seed + 21) - 0.5) * 320;
          const mz = (z0 + z1) / 2 + (hash2(gx, gz, seed + 22) - 0.5) * 320;
          net.addPolyline(subdivBezier(x0, z0, mx, mz, x1, z1, terrain, 36));
        }
      }
      // south
      if (gz < 4) {
        const [x1, z1] = node(gx, gz + 1);
        if (Math.abs(x1) <= WORLD_HALF - 400 && Math.abs(z1) <= WORLD_HALF - 400) {
          const mx = (x0 + x1) / 2 + (hash2(gx, gz, seed + 31) - 0.5) * 320;
          const mz = (z0 + z1) / 2 + (hash2(gx, gz, seed + 32) - 0.5) * 320;
          net.addPolyline(subdivBezier(x0, z0, mx, mz, x1, z1, terrain, 36));
        }
      }
    }
  }

  net.build();
  return { net, highways };
}
