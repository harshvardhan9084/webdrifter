// Lane-marking overlay: crisp center dashes + solid edge lines emitted as thin
// world-space quads, built per terrain chunk (same key grid) with a small
// per-frame time budget. Road height comes straight from the road profile so
// the paint sits just above the asphalt without z-fighting.

import * as THREE from 'three';
import { RoadNetwork } from './roads';

interface Builder {
  positions: number[];
  colors: number[];
  indices: number[];
}

const EDGE_INSET = 0.55;   // meters inside the road half-width
const EDGE_W = 0.17;
const DASH_W = 0.3;
const LIFT = 0.055;

function quad(b: Builder, ax: number, az: number, bx: number, bz: number, y: number, nx: number, nz: number, hw: number, r: number, g: number, bl: number) {
  const p = b.positions, c = b.colors, idx = b.indices;
  const i = p.length / 3;
  p.push(
    ax + nx * hw, y, az + nz * hw,
    ax - nx * hw, y, az - nz * hw,
    bx + nx * hw, y, bz + nz * hw,
    bx - nx * hw, y, bz - nz * hw,
  );
  for (let k = 0; k < 4; k++) c.push(r, g, bl);
  idx.push(i, i + 1, i + 2, i + 2, i + 1, i + 3);
}

export class RoadMarkings {
  group = new THREE.Group();
  private meshes = new Map<string, THREE.Mesh>();
  private queue: string[] = [];
  private queued = new Set<string>();
  private mat: THREE.MeshBasicMaterial;
  private segsBuf: number[] = [];

  constructor(private net: RoadNetwork) {
    this.mat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    this.group.renderOrder = 1;
  }

  /** sync with the live terrain chunk set; builds at most one overlay per call */
  update(liveKeys: string[]) {
    const live = new Set(liveKeys);
    // drop overlays whose terrain chunk is gone
    for (const [k, m] of this.meshes) {
      if (!live.has(k)) {
        this.group.remove(m);
        m.geometry.dispose();
        this.meshes.delete(k);
      }
    }
    // queue new ones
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

    for (let i = 0; i < this.segsBuf.length; i += 8) {
      const ax = this.segsBuf[i], ay = this.segsBuf[i + 1], az = this.segsBuf[i + 2];
      const bx = this.segsBuf[i + 3], by = this.segsBuf[i + 4], bz = this.segsBuf[i + 5];
      const w = this.segsBuf[i + 6], cum = this.segsBuf[i + 7];
      let dx = bx - ax, dz = bz - az;
      const len = Math.hypot(dx, dz);
      if (len < 1) continue;
      dx /= len; dz /= len;
      // left normal (left of direction (dx,dz) is (-dz,dx) in this world)
      const nx = -dz, nz = dx;
      const halfW = Math.min(5.0, w / 2 - 0.45);
      const y = (ay + by) * 0.5 + LIFT;

      // solid edge lines (both sides)
      for (const side of [1, -1]) {
        const ox = nx * (halfW - EDGE_INSET) * side;
        const oz = nz * (halfW - EDGE_INSET) * side;
        if (!segTouchesChunk(ax + ox, az + oz, bx + ox, bz + oz, x0, z0, SIZE)) continue;
        quad(b, ax + ox, az + oz, bx + ox, bz + oz, y, nx, nz, EDGE_W / 2, 0.82, 0.8, 0.72);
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
            quad(b, mx, mz, mx2, mz2, y, nx, nz, DASH_W / 2, 0.9, 0.72, 0.3);
          }
        }
        s += period;
      }
    }

    if (b.positions.length === 0) return; // no road in this chunk
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(b.positions, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(b.colors, 3));
    g.setIndex(b.indices);
    g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, this.mat);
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
