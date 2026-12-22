// Road segment store: cell-hashed segments with interpolated elevation +
// along-road phase. The endless path (roadpath.ts) appends segments here as it
// grows; zone ribbons (circuits, figure-8, airstrip) add their own loops.
// Pure TS (no three) so the terrain worker can use the same structure.

import { clamp } from '../core/mathx';

export interface Polyline {
  pts: Float32Array; // xyz triplets
  width: number;
  kind: number; // 2 circuit, 3 airport strip, 4 figure8 (the endless road lives in roadpath.ts)
}

export interface RoadSeg {
  ax: number; ay: number; az: number;
  bx: number; by: number; bz: number;
  w: number;
  cum: number;   // arc length from the polyline start (drives dash phases)
}

export interface RoadPack {
  segs: Float32Array;   // stride 8: ax,ay,az,bx,by,bz,w,cum
}

const CELL = 64;

export class RoadNetwork {
  segs: RoadSeg[] = [];
  private hash = new Map<number, number[]>();
  private cellSize = CELL;

  static key(cx: number, cz: number): number {
    return (cx & 0xffff) * 65536 + (cz & 0xffff);
  }

  addPolyline(pl: Polyline): void {
    const n = pl.pts.length / 3;
    let acc = 0;
    const added: RoadSeg[] = [];
    for (let i = 0; i < n - 1; i++) {
      const ax = pl.pts[i * 3], ay = pl.pts[i * 3 + 1], az = pl.pts[i * 3 + 2];
      const bx = pl.pts[(i + 1) * 3], by = pl.pts[(i + 1) * 3 + 1], bz = pl.pts[(i + 1) * 3 + 2];
      const len = Math.hypot(bx - ax, bz - az);
      added.push({ ax, ay, az, bx, by, bz, w: pl.width, cum: acc });
      acc += len;
    }
    this.addSegs(added);
  }

  /** Insert pre-built segments (e.g. packed from the endless path) and hash
      ONLY the new ones — appending is O(new), never a full rebuild. */
  addSegs(segs: RoadSeg[]): void {
    for (let i = 0; i < segs.length; i++) {
      const s = segs[i];
      const idx = this.segs.length + i;
      const x0 = Math.floor(Math.min(s.ax, s.bx) / CELL);
      const x1 = Math.floor(Math.max(s.ax, s.bx) / CELL);
      const z0 = Math.floor(Math.min(s.az, s.bz) / CELL);
      const z1 = Math.floor(Math.max(s.az, s.bz) / CELL);
      for (let cx = x0; cx <= x1; cx++) {
        for (let cz = z0; cz <= z1; cz++) {
          const k = RoadNetwork.key(cx, cz);
          let arr = this.hash.get(k);
          if (!arr) { arr = []; this.hash.set(k, arr); }
          arr.push(idx);
        }
      }
    }
    for (let i = 0; i < segs.length; i++) this.segs.push(segs[i]);
  }

  /** stride-8 packed copy of segments [from..to) — shipped to the worker */
  packRange(from: number, to: number): Float32Array {
    const a = Math.max(0, from), b = Math.min(this.segs.length, to);
    const out = new Float32Array((b - a) * 8);
    for (let i = a; i < b; i++) {
      const s = this.segs[i];
      const o = (i - a) * 8;
      out[o] = s.ax; out[o + 1] = s.ay; out[o + 2] = s.az;
      out[o + 3] = s.bx; out[o + 4] = s.by; out[o + 5] = s.bz;
      out[o + 6] = s.w; out[o + 7] = s.cum;
    }
    return out;
  }

  packAll(): Float32Array { return this.packRange(0, this.segs.length); }

  /** Ingest stride-8 packed segments (worker side / incremental stream). */
  addPackedSegs(data: Float32Array): void {
    const added: RoadSeg[] = [];
    for (let o = 0; o < data.length; o += 8) {
      added.push({
        ax: data[o], ay: data[o + 1], az: data[o + 2],
        bx: data[o + 3], by: data[o + 4], bz: data[o + 5],
        w: data[o + 6], cum: data[o + 7],
      });
    }
    this.addSegs(added);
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
}
