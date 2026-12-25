// The endless road: ONE procedurally generated path that never ends, in the
// spirit of slowroads — but with our own curvature/grade character.
//
// Design notes:
// - The path is a chain of nodes every DS meters, generated causally from a
//   seeded start, so it is deterministic AND locally extensible: node i+1
//   needs only node i plus the (pure) heading field at arc length s.
// - Anti-loop BY CONSTRUCTION: heading is a BOUNDED function of arc length —
//   grand wander (±1.5 rad) + sweepers + pinches + scheduled hairpin bumps.
//   Total heading swing stays < ~5.2 rad < 2π, so the road can never turn a
//   full circle back onto itself, no matter how long you drive.
// - Vertical profile chases a LOW-PASSED terrain elevation with a per-node
//   clamp (6% max grade) — no washboard sawtooth on rough ground.
// - Pure TS (no three) so workers/tests can reuse it.

import { Noise2D } from '../core/noise';
import { clamp, hash2 } from '../core/mathx';

export const DS = 7;           // meters between path nodes
const GRADE_STEP = 0.42;       // max climb per node (0.42m / 7m ≈ 6% grade)
const FOLLOW = 0.10;           // elevation chase rate toward the SMOOTHED target
const TERRAIN_EMA = 0.045;     // low-pass on the chased terrain (~155m constant)
                               // — kills the washboard sawtooth on rough ground
const K_MAX = 0.034;           // curvature clamp (min radius ≈ 29 m)

// heading field amplitudes (rad). Keep the sum < 2π even with a hairpin on
// top of maximal wander, or the road could draw a full circle.
const WANDER_AMP = 1.5;        // grand direction wander (λ ≈ 3 km)
const SWEEP_AMP = 0.5;         // sweepers (λ ≈ 900 m)
const PINCH_AMP = 0.25;        // tight pinches (λ ≈ 320 m)
const HP_SLOT = 1300;          // hairpin scheduling slot (m)
const HP_LEN = 150;            // hairpin bump length (m)

interface Hairpin { s: number; dir: number; amp: number; }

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
  private nA: Noise2D; // sweepers
  private nB: Noise2D; // grand wander
  private nC: Noise2D; // pinches
  private hpCache = new Map<number, Hairpin | null>();
  /** nodes already emitted as packed segments to consumers (net/worker) */
  flushed = 0;

  constructor(private seed: number, private terrain: (x: number, z: number) => number, private baseHeading = 0.35) {
    this.nA = new Noise2D(seed + 401);
    this.nB = new Noise2D(seed + 402);
    this.nC = new Noise2D(seed + 403);
    this.px.push(0);
    const y0 = terrain(0, 0);
    this.py.push(y0);
    this.emaY = y0;
    this.pz.push(0);
    this.hd.push(this.baseHeading);
  }

  get nodeCount(): number { return this.px.length; }
  /** arc length generated so far */
  get length(): number { return (this.px.length - 1) * DS; }

  /** scheduled hairpin for slot m (deterministic; null = none) */
  private hairpinSlot(m: number): Hairpin | null {
    let hp = this.hpCache.get(m);
    if (hp === undefined) {
      const r1 = hash2(m, 17, this.seed);
      hp = r1 < 0.42
        ? {
            s: m * HP_SLOT + hash2(m, 29, this.seed) * (HP_SLOT - HP_LEN),
            dir: hash2(m, 43, this.seed) < 0.5 ? -1 : 1,
            amp: 1.9 + hash2(m, 61, this.seed) * 0.7,
          }
        : null;
      this.hpCache.set(m, hp);
    }
    return hp;
  }

  /** heading field at arc s — BOUNDED (see file header) */
  headingFn(s: number): number {
    let h = this.baseHeading
      + this.nB.fbm(s * 0.00033, 3.7, 3, 2, 0.5) * WANDER_AMP
      + this.nA.fbm(s * 0.0011, 9.2, 3, 2, 0.5) * SWEEP_AMP
      + this.nC.fbm(s * 0.0031, 21.4, 2, 2, 0.5) * PINCH_AMP;
    const slot = Math.floor(s / HP_SLOT);
    for (const m of [slot, slot + 1]) {
      const hp = this.hairpinSlot(m);
      if (hp && s >= hp.s && s <= hp.s + HP_LEN) {
        const u = (s - hp.s) / HP_LEN;
        h += hp.dir * hp.amp * (1 - Math.cos(2 * Math.PI * u)) / 2;
      }
    }
    return h;
  }

  /** path curvature (rad/m) at arc length s — the clamped per-node delta the
      generator actually applied, so the autopilot plans against the REAL road */
  curvAt(s: number): number {
    const dh = clamp(wrapPi(this.headingFn(s) - this.headingFn(s - DS)), -K_MAX * DS, K_MAX * DS);
    return dh / DS;
  }

  /** generate nodes until the path reaches arc length maxS */
  ensure(maxS: number): void {
    while (this.length < maxS) this.grow();
  }

  private grow(): void {
    const i = this.px.length; // new node index
    const s = (i - 1) * DS;
    // follow the bounded heading field with a per-node curvature clamp —
    // clamping only flattens extremes, so the anti-loop bound still holds
    const dh = clamp(wrapPi(this.headingFn(s) - this.hd[i - 1]), -K_MAX * DS, K_MAX * DS);
    const h = this.hd[i - 1] + dh;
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
      out[o + 6] = 12.8; // ROAD_WIDTH (2 * ROAD_HALF_W 6.4) — keep in sync with world.ts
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
      playgrounds clear of the road even where it sweeps back past them */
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
