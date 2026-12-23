// Lane-marking overlay: crisp center dashes + solid edge lines emitted as thin
// world-space quads, built per terrain chunk (same key grid) with a small
// per-frame time budget. Every vertex samples the actual ground height so the
// paint hugs the rendered terrain surface (fixed-height paint submerged into
// slopes and poked through as dark ticks).

import * as THREE from 'three';
import { RoadNetwork } from './roads';
import { srgbToLinear } from './world';

interface Builder {
  positions: number[];
  colors: number[];
  indices: number[];
}

const EDGE_INSET = 0.55;   // meters inside the road half-width
const EDGE_W = 0.17;
const DASH_W = 0.3;
const LIFT = 0.09;
const MAX_SUB = 8;         // max quad length (m) before height subdivision

type GroundFn = (x: number, z: number) => number;

/** ground-hugging quad a->b (world x,z), lateral normal (nx,nz), half width hw */
function quad(b: Builder, g: GroundFn, ax: number, az: number, bx: number, bz: number, nx: number, nz: number, hw: number, r: number, gg: number, bl: number) {
  // subdivide so each piece stays inside MAX_SUB and can bend with the ground
  const len = Math.hypot(bx - ax, bz - az);
  const steps = Math.max(1, Math.ceil(len / MAX_SUB));
  let px = ax, pz = az;
  let py = g(ax, az) + LIFT;
  for (let k = 1; k <= steps; k++) {
    const t = k / steps;
    const qx = ax + (bx - ax) * t, qz = az + (bz - az) * t;
    const qy = g(qx, qz) + LIFT;
    const idx = b.positions.length / 3;
    b.positions.push(
      px + nx * hw, py, pz + nz * hw,
      px - nx * hw, py, pz - nz * hw,
      qx + nx * hw, qy, qz + nz * hw,
      qx - nx * hw, qy, qz - nz * hw,
    );
    for (let v = 0; v < 4; v++) b.colors.push(r, gg, bl);
    // winding faces UP (+Y)
    b.indices.push(idx, idx + 1, idx + 2, idx + 2, idx + 1, idx + 3);
    px = qx; pz = qz; py = qy;
  }
}

export class RoadMarkings {
  group = new THREE.Group();
  private meshes = new Map<string, THREE.Mesh>();
  private queue: string[] = [];
  private queued = new Set<string>();
  private mat: THREE.MeshBasicMaterial;
  private segsBuf: number[] = [];

  constructor(private net: RoadNetwork, private ground: GroundFn) {
    this.mat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -6,
      polygonOffsetUnits: -6,
      side: THREE.DoubleSide,
      fog: true,
    });
    this.group.renderOrder = 1;
  }

  /** sync with the live terrain chunk set; builds at most one overlay per call */
  update(liveKeys: string[]) {
    const live = new Set(liveKeys);
    for (const [k, m] of this.meshes) {
      if (!live.has(k)) {
        this.group.remove(m);
        m.geometry.dispose();
        this.meshes.delete(k);
      }
    }
    for (const k of liveKeys) {
      if (!this.meshes.has(k) && !this.queued.has(k)) {
        this.queued.add(k);
        this.queue.push(k);
      }
    }
    // one chunk per call keeps frames smooth
    if (this.queue.length > 0) {
      const k = this.queue.shift()!;
      this.queued.delete(k);
      if (live.has(k) && !this.meshes.has(k)) {
        const [cx, cz] = k.split(',').map(Number);
        this.build(cx, cz, k);
      }
    }
  }

  clear() {
    for (const [, m] of this.meshes) {
      this.group.remove(m);
      m.geometry.dispose();
    }
    this.meshes.clear();
    this.queue.length = 0;
    this.queued.clear();
  }

  private build(cx: number, cz: number, key: string) {
    const SIZE = 128;
    const x0 = cx * SIZE, z0 = cz * SIZE;
    this.segsBuf.length = 0;
    // generous radius so lines crossing chunk borders are complete
    this.net.collectNear(x0 + SIZE / 2, z0 + SIZE / 2, SIZE * 0.78, this.segsBuf);

    const b: Builder = { positions: [], colors: [], indices: [] };
    const segCount = this.segsBuf.length / 8;

    // Where two network lines run almost on top of each other (highway vs grid
    // connector), painting both produces doubled paint. Deterministically drop
    // the loser: keep the wider road; same width -> position-lexicographic.
    const overlapped = new Uint8Array(segCount);
    for (let a = 0; a < segCount; a++) {
      const i8 = a * 8;
      const ax = this.segsBuf[i8], az = this.segsBuf[i8 + 2];
      const bx = this.segsBuf[i8 + 3], bz = this.segsBuf[i8 + 5];
      const wa = this.segsBuf[i8 + 6];
      const mx = (ax + bx) / 2, mz = (az + bz) / 2;
      const alen = Math.hypot(bx - ax, bz - az) || 1;
      const adx = (bx - ax) / alen, adz = (bz - az) / alen;
      for (let bb = 0; bb < segCount && !overlapped[a]; bb++) {
        if (bb === a) continue;
        const j8 = bb * 8;
        const cx2 = this.segsBuf[j8], cz2 = this.segsBuf[j8 + 2];
        const dx = this.segsBuf[j8 + 3] - cx2, dz = this.segsBuf[j8 + 5] - cz2;
        const wb = this.segsBuf[j8 + 6];
        const blen2 = dx * dx + dz * dz || 1;
        let t = ((mx - cx2) * dx + (mz - cz2) * dz) / blen2;
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const px = cx2 + dx * t, pz = cz2 + dz * t;
        if (Math.hypot(mx - px, mz - pz) > 2.4) continue;
        // near-parallel only (real crossings are legit)
        const blen = Math.sqrt(blen2) || 1;
        if (Math.abs(adx * (dx / blen) + adz * (dz / blen)) < 0.75) continue;
        if (wb > wa + 0.01) overlapped[a] = 1;
        else if (Math.abs(wb - wa) <= 0.01) {
          const bz2 = this.segsBuf[j8 + 5], bx2 = this.segsBuf[j8 + 3];
          if (bz2 < az || (bz2 === az && bx2 < ax)) overlapped[a] = 1;
        }
      }
    }

    for (let a = 0; a < segCount; a++) {
      const i8 = a * 8;
      const ax = this.segsBuf[i8], ay = this.segsBuf[i8 + 1], az = this.segsBuf[i8 + 2];
      const bx = this.segsBuf[i8 + 3], by = this.segsBuf[i8 + 4], bz = this.segsBuf[i8 + 5];
      const w = this.segsBuf[i8 + 6], cum = this.segsBuf[i8 + 7];
      let dx = bx - ax, dz = bz - az;
      const len = Math.hypot(dx, dz);
      if (len < 1 || overlapped[a]) continue;
      dx /= len; dz /= len;
      const nx = -dz, nz = dx; // left of direction
      const halfW = Math.min(5.0, w / 2 - 0.45);
      void ay; void by; // heights come from the ground sampler

      // solid edge lines (both sides), grounded on the blended shoulder surface
      for (const side of [1, -1]) {
        const ox = nx * (halfW - EDGE_INSET) * side;
        const oz = nz * (halfW - EDGE_INSET) * side;
        const eax = ax + ox, eaz = az + oz, ebx = bx + ox, ebz = bz + oz;
        if (!segTouchesChunk(eax, eaz, ebx, ebz, x0, z0, SIZE)) continue;
        // warm ivory edge line — part of our own road palette (sRGB -> linear)
        quad(b, this.ground, eax, eaz, ebx, ebz, nx, nz, EDGE_W / 2,
          srgbToLinear(0.88), srgbToLinear(0.82), srgbToLinear(0.66));
      }

      // center dashes: 4.5m paint / 4.5m gap (6/6 on wide highways)
      const period = w >= 10.5 ? 12 : 9;
      const dash = w >= 10.5 ? 6 : 4.5;
      let s = Math.ceil(cum / period) * period - cum;
      while (s < len) {
        const e = Math.min(s + dash, len);
        if (e - s > 0.4) {
          const mx = ax + dx * s, mz = az + dz * s;
          const mx2 = ax + dx * e, mz2 = az + dz * e;
          if (segTouchesChunk(mx, mz, mx2, mz2, x0, z0, SIZE)) {
            // saturated amber center dashes — distinct from slowroads' white
            quad(b, this.ground, mx, mz, mx2, mz2, nx, nz, DASH_W / 2,
              srgbToLinear(0.98), srgbToLinear(0.58), srgbToLinear(0.1));
          }
        }
        s += period;
      }
    }

    if (b.positions.length === 0) return; // no road in this chunk
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(b.positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(b.colors, 3));
    geo.setIndex(b.indices);
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, this.mat);
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    mesh.frustumCulled = true;
    this.meshes.set(key, mesh);
    this.group.add(mesh);
  }
}

/** does the segment [a..b] intersect the chunk square (with a small margin)? */
function segTouchesChunk(ax: number, az: number, bx: number, bz: number, x0: number, z0: number, size: number): boolean {
  const m = 4;
  const lx = Math.min(ax, bx) < x0 + size + m && Math.max(ax, bx) > x0 - m;
  const lz = Math.min(az, bz) < z0 + size + m && Math.max(az, bz) > z0 - m;
  return lx && lz;
}
