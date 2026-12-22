// The endless road: ONE procedurally generated path that never ends, in the
// spirit of slowroads — but with our own curvature/grade character.
//
// Design notes:
// - The path is a chain of nodes every DS meters, integrated causally from a
//   seeded start, so it is deterministic AND locally extensible: generating
//   node i+1 needs only node i (heading + curvature noise at arc length s).
// - Horizontal curvature comes from layered fBm along arc length: long sweepers
//   + slow direction bias, with occasional tight "hairpin burst" sections.
// - Vertical profile chases the base terrain with a per-node clamp, which
//   yields smooth grades capped at ~7% and never fights the heightfield.
// - Pure TS (no three) so workers/tests can reuse it.

import { Noise2D } from '../core/noise';
import { clamp } from '../core/mathx';

export const DS = 7;           // meters between path nodes
const GRADE_STEP = 0.42;       // max climb per node (0.42m / 7m ≈ 6% grade)
const FOLLOW = 0.10;           // elevation chase rate toward the SMOOTHED target
const TERRAIN_EMA = 0.045;     // low-pass on the chased terrain (~155m constant)
                               // — kills the washboard sawtooth on rough ground
const K_MAX = 0.034;           // curvature clamp (min radius ≈ 29 m)
const ROAD_WIDTH = 11;         // matches World.ground half-width 5.5

export interface RoadNear {
  i: number;      // index of the segment (node i -> i+1)
  t: number;      // projection parameter along the segment
  x: number;      // projected point on the center line
  y: number;
  z: number;
  dist: number;   // lateral distance from query point to center line
  s: number;      // arc length at the projection
  heading: number; // path heading at the projection
}

export class RoadPath {
  px: number[] = [];
  py: number[] = [];
  pz: number[] = [];
  hd: number[] = [];   // heading AT node i (direction of segment i -> i+1)
  private emaY = 0;    // low-passed terrain elevation the road chases
  private nA: Noise2D; // primary sweepers
  private nB: Noise2D; // slow direction bias
  private nC: Noise2D; // hairpin bursts
  private terrain: (x: number, z: number) => number;
  /** nodes already emitted as packed segments to consumers (net/worker) */
  flushed = 0;

  constructor(seed: number, terrain: (x: number, z: number) => number, initHeading = 0.35) {
    this.nA = new Noise2D(seed + 401);
    this.nB = new Noise2D(seed + 402);
    this.nC = new Noise2D(seed + 403);
    this.terrain = terrain;
    this.px.push(0);
    const y0 = terrain(0, 0);
    this.py.push(y0);
    this.emaY = y0;
    this.pz.push(0);
    this.hd.push(initHeading);
  }

  get nodeCount(): number { return this.px.length; }
  /** arc length generated so far */
  get length(): number { return (this.px.length - 1) * DS; }

  /** path curvature (rad/m) at arc length s — same field the generator used,
      so autopilot sees EXACTLY the curvature the road was built with. */
  curvAt(s: number): number {
    const wander = this.nA.fbm(s * 0.0011, 3.7, 3, 2, 0.5) * 1.5
      + this.nB.fbm(s * 0.00031, 9.2, 2, 2, 0.5) * 1.15;
    let k = wander * 0.0042;
    const hp = this.nC.fbm(s * 0.00052, 21.4, 2, 2, 0.5);
    if (hp > 0.4) k += (wander >= 0 ? 1 : -1) * (hp - 0.4) * 0.055;
    return clamp(k, -K_MAX, K_MAX);
  }

  /** generate nodes until the path reaches arc length maxS */
  ensure(maxS: number): void {
    while (this.length < maxS) this.grow();
  }

  private grow(): void {
    const i = this.px.length; // new node index
    const s = (i - 1) * DS;
    const h = this.hd[i - 1] + this.curvAt(s) * DS;
    const x = this.px[i - 1] + Math.cos(h) * DS;
    const z = this.pz[i - 1] + Math.sin(h) * DS;
    // low-pass the terrain BEFORE chasing it: raw chasing rides the grade cap
    // wherever the ground undulates (a washboard road that throws the car
    // airborne over every crest). The EMA turns rough terrain into long,
    // drivable grades; the blend to raw terrain happens in World.ground.
    const tY = this.terrain(x, z);
    this.emaY += (tY - this.emaY) * TERRAIN_EMA;
    const dy = clamp((this.emaY - this.py[i - 1]) * FOLLOW, -GRADE_STEP, GRADE_STEP);
    this.px.push(x);
    this.py.push(this.py[i - 1] + dy);
    this.pz.push(z);
    this.hd.push(h);
  }

  /** packed stride-8 segments [ax,ay,az,bx,by,bz,w,cum] for all nodes not yet
      flushed; marks them flushed. Returns null when nothing new. */
  packedNew(): Float32Array | null {
    const n = this.px.length;
    if (n - 1 <= this.flushed) return null;
    const from = this.flushed;
    const count = n - 1 - from;
    const out = new Float32Array(count * 8);
    for (let i = from; i < n - 1; i++) {
      const o = (i - from) * 8;
      out[o] = this.px[i]; out[o + 1] = this.py[i]; out[o + 2] = this.pz[i];
      out[o + 3] = this.px[i + 1]; out[o + 4] = this.py[i + 1]; out[o + 5] = this.pz[i + 1];
      out[o + 6] = ROAD_WIDTH;
      out[o + 7] = i * DS;
    }
    this.flushed = n - 1;
    return out;
  }

  /** center-line point + tangent at arc length s (must be ≤ this.length) */
  pointAt(s: number): { x: number; y: number; z: number; heading: number } {
    const f = clamp(s / DS, 0, this.px.length - 1.0001);
    const i = Math.floor(f);
    const t = f - i;
    const x = this.px[i] + (this.px[i + 1] - this.px[i]) * t;
    const y = this.py[i] + (this.py[i + 1] - this.py[i]) * t;
    const z = this.pz[i] + (this.pz[i + 1] - this.pz[i]) * t;
    const h = this.hd[i] + wrapPi(this.hd[i + 1] - this.hd[i]) * t;
    return { x, y, z, heading: h };
  }

  /** max |curvature| over [s, s+dist] (sampled every 12m) — braking planner */
  curvMaxAhead(s: number, dist: number): number {
    let k = 0;
    const end = Math.min(s + dist, this.length);
    for (let d = 8; d <= dist; d += 12) {
      const q = s + d;
      if (q > end) break;
      k = Math.max(k, Math.abs(this.curvAt(q)));
    }
    return k;
  }

  /** coarse minimum distance from (x,z) to ANY generated node — used to keep
      playgrounds clear of the road even where it loops back on itself */
  minDistGlobal(x: number, z: number, step = 4): number {
    let best = Infinity;
    for (let i = 0; i < this.px.length; i += step) {
      const dx = x - this.px[i], dz = z - this.pz[i];
      const d = dx * dx + dz * dz;
      if (d < best) best = d;
    }
    return Math.sqrt(best);
  }

  /** nearest point on the path to (x,z). Local search around `hint` node;
      falls back to a coarse full scan when the hint is stale (teleports). */
  nearest(x: number, z: number, hint = 0): RoadNear {
    const n = this.px.length;
    let bi = 0, bd = Infinity;
    const localScan = (from: number, to: number, step = 1) => {
      for (let i = Math.max(0, from); i <= Math.min(n - 1, to); i += step) {
        const dx = x - this.px[i], dz = z - this.pz[i];
        const d = dx * dx + dz * dz;
        if (d < bd) { bd = d; bi = i; }
      }
    };
    localScan(hint - 90, hint + 90);
    if (bd > 26 * 26 && n > 8) {
      bd = Infinity;
      localScan(0, n - 1, 8);
      localScan(bi - 8, bi + 8);
    }
    // project onto the two adjoining segments for sub-node accuracy
    let bestSeg = Math.max(0, Math.min(bi, n - 2));
    let bestT = 0, bestD = Infinity, bx = 0, by = 0, bz2 = 0;
    for (const seg of [bi - 1, bi]) {
      if (seg < 0 || seg >= n - 1) continue;
      const ax = this.px[seg], az = this.pz[seg];
      const dx = this.px[seg + 1] - ax, dz = this.pz[seg + 1] - az;
      const l2 = dx * dx + dz * dz || 1;
      const t = clamp(((x - ax) * dx + (z - az) * dz) / l2, 0, 1);
      const px = ax + dx * t, pz = az + dz * t;
      const d = Math.hypot(x - px, z - pz);
      if (d < bestD) {
        bestD = d; bestSeg = seg; bestT = t;
        bx = px; bz2 = pz;
        by = this.py[seg] + (this.py[seg + 1] - this.py[seg]) * t;
      }
    }
    return {
      i: bestSeg, t: bestT, x: bx, y: by, z: bz2, dist: bestD,
      s: bestSeg * DS + bestT * DS,
      heading: this.hd[bestSeg],
    };
  }
}

function wrapPi(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}
