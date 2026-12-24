// Chunk streaming manager: decides which chunks exist, at which LOD, feeds
// worker mesh jobs, installs finished geometry into the scene, recycles.
// The road grows forever, so the worker is fed incremental road segments via
// pushRoads() BEFORE any chunk that could contain them is dispatched.
// Falls back to time-sliced main-thread meshing if workers are unavailable.

import * as THREE from 'three';
import { World } from './world';
import { colorFor, GroundSample } from './world';
import { buildChunk, CHUNK_SIZE, ChunkGeo } from './mesher';
import { TERRAIN_SEG } from '../core/settings';
import { terrainMaterial } from '../render/terrainmat';

interface ChunkEntry {
  mesh: THREE.Mesh;
  segs: number;
}

export class ChunkManager {
  group = new THREE.Group();
  material: THREE.Material;
  private chunks = new Map<string, ChunkEntry>();
  private pending = new Map<string, number>(); // key -> request id
  private queue: { key: string; cx: number; cz: number; segs: number; dist: number }[] = [];
  private worker: Worker | null = null;
  private workerReady = false;
  private gs: GroundSample = { h: 0, surf: 0, roadW: 0, lotW: 0 };
  private lastCarKey = '';
  private lastLod: 0 | 1 | 2 = 1;
  private requestId = 0;
  private workerFailed = false;

  // stats
  chunksLive = 0;
  queueLen = 0;

  constructor(private world: World) {
    this.material = terrainMaterial(1);
    this.initWorker();
  }

  private initWorker() {
    try {
      const w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
      w.onmessage = (e) => {
        const m = e.data;
        if (m.type === 'ready') { this.workerReady = true; return; }
        if (m.type === 'geo') this.onGeo(m.cx, m.cz, m.segs, m.rid, m.geo);
      };
      w.onerror = () => { this.workerFailed = true; };
      // zones + seed + the whole road generated so far; later growth arrives
      // through pushRoads() before any chunk request that could need it
      w.postMessage({ type: 'init', zones: this.world.zonesData(), seed: 77, segs: this.world.net.packAll() });
      this.worker = w;
    } catch {
      this.workerFailed = true;
    }
  }

  /** stream newly generated road segments to the worker (call before update) */
  pushRoads(segs: Float32Array): void {
    if (!this.worker || this.workerFailed) return;
    this.worker.postMessage({ type: 'roads', segs }, [segs.buffer]);
  }

  private key(cx: number, cz: number) { return cx + ',' + cz; }

  /** Choose segments-per-chunk for a distance ring. The NEAR ring always runs
      at least 44 segs regardless of the LOD dial: the wheels sample the
      analytic ground while the eye sees the mesh, and a coarse near grid is
      exactly where the car visibly sinks between grid vertices. 128/44 ≈
      2.9 m cells keep the analytic-vs-mesh gap small for ~9 extra chunk
      builds — cheap next to what it fixes. */
  private segsFor(dist: number, lod: 0 | 1 | 2): number {
    if (dist < 150) return Math.max(TERRAIN_SEG[lod], 44);
    if (dist > 620) return Math.max(8, TERRAIN_SEG[lod] >> 1); // far ring follows the LOD dial too
    return TERRAIN_SEG[lod];
  }

  update(carX: number, carZ: number, viewDist: number, lod: 0 | 1 | 2) {
    const ccx = Math.floor(carX / CHUNK_SIZE);
    const ccz = Math.floor(carZ / CHUNK_SIZE);
    const ccxPrev = this.lastCarKey ? parseInt(this.lastCarKey.split(',')[0]) : NaN;
    const cczPrev = this.lastCarKey ? parseInt(this.lastCarKey.split(',')[1]) : NaN;
    const moved = ccx !== ccxPrev || ccz !== cczPrev;
    this.lastCarKey = this.key(ccx, ccz);
    // a live TERRAIN MESH change must rescan immediately, not wait for movement
    const lodChanged = lod !== this.lastLod;
    this.lastLod = lod;

    const reach = Math.ceil((viewDist + 120) / CHUNK_SIZE);
    const want = new Map<string, number>(); // key -> segs desired
    if (moved || lodChanged || this.queue.length === 0) {
      for (let ox = -reach; ox <= reach; ox++) {
        for (let oz = -reach; oz <= reach; oz++) {
          const cx = ccx + ox, cz = ccz + oz;
          const dist = Math.hypot(ox, oz) * CHUNK_SIZE;
          if (dist > viewDist + 140) continue;
          want.set(this.key(cx, cz), this.segsFor(dist, lod));
        }
      }
      // dispose out-of-range
      for (const [k, entry] of this.chunks) {
        if (!want.has(k)) {
          this.disposeEntry(k, entry);
        }
      }
      // enqueue missing / LOD-changed
      this.queue.length = 0;
      for (const [k, segs] of want) {
        const cur = this.chunks.get(k);
        const pend = this.pending.get(k);
        if (cur && cur.segs === segs) continue;
        if (pend !== undefined) continue;
        const [cx, cz] = k.split(',').map(Number);
        const dist = Math.hypot(cx - ccx, cz - ccz) * CHUNK_SIZE;
        this.queue.push({ key: k, cx, cz, segs, dist });
      }
      this.queue.sort((a, b) => a.dist - b.dist);
    }
    this.queueLen = this.queue.length;

    // fallback meshing: time-sliced on main thread (also runs while worker warms up)
    if (!this.workerReady || this.workerFailed) {
      const t0 = performance.now();
      while (this.queue.length > 0 && performance.now() - t0 < 4) {
        const job = this.queue.shift()!;
        this.meshMainThread(job.key, job.cx, job.cz, job.segs);
      }
    } else if (this.queue.length > 0) {
      // feed worker: up to 3 in flight
      let inflight = this.pending.size;
      while (this.queue.length > 0 && inflight < 3) {
        const job = this.queue.shift()!;
        const rid = ++this.requestId;
        this.pending.set(job.key, rid);
        this.worker!.postMessage({ type: 'chunk', cx: job.cx, cz: job.cz, segs: job.segs, rid });
        inflight++;
      }
    }
  }

  private onGeo(cx: number, cz: number, segs: number, rid: number, geo: ChunkGeo) {
    const key = this.key(cx, cz);
    const pend = this.pending.get(key);
    if (pend !== rid) { this.pending.delete(key); return; } // stale
    this.pending.delete(key);
    this.install(key, cx, cz, segs, geo.positions, geo.colors, geo.surfs, geo.rocks, geo.indices);
  }

  private meshMainThread(key: string, cx: number, cz: number, segs: number) {
    const geo = buildChunk(
      {
        ground: (x, z, out) => this.world.ground(x, z, out),
        colorAt: (x, z, h, slope, gs, out) => colorFor(x, z, h, slope, gs, out),
      },
      cx, cz, segs,
    );
    this.install(key, cx, cz, segs, geo.positions, geo.colors, geo.surfs, geo.rocks, geo.indices);
  }

  private install(key: string, cx: number, cz: number, segs: number, positions: Float32Array, colors: Float32Array, surfs: Float32Array, rocks: Float32Array, indices: Uint32Array) {
    // dispose previous if LOD changed
    const cur = this.chunks.get(key);
    if (cur) this.disposeEntry(key, cur);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.setAttribute('aSurf', new THREE.BufferAttribute(surfs, 1));
    g.setAttribute('aRock', new THREE.BufferAttribute(rocks, 1));
    g.setIndex(new THREE.BufferAttribute(indices, 1));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, this.material);
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    mesh.frustumCulled = true;
    this.group.add(mesh);
    this.chunks.set(key, { mesh, segs });
    this.chunksLive = this.chunks.size;
  }

  private disposeEntry(key: string, entry: ChunkEntry) {
    this.group.remove(entry.mesh);
    entry.mesh.geometry.dispose();
    this.chunks.delete(key);
    this.chunksLive = this.chunks.size;
  }

  setMaterial(m: THREE.Material) {
    const old = this.material;
    this.material = m;
    for (const [, e] of this.chunks) e.mesh.material = m;
    // swap replaces every reference — release the old program/resources
    if (old !== m && 'dispose' in old) old.dispose();
  }

  /** live chunk keys (for vegetation rebuilds) */
  keys(): string[] {
    return [...this.chunks.keys()];
  }
}
