// World props: instanced vegetation (trees/rocks), gymkhana cones, circuit barriers.
// Vegetation pools are rebuilt (rarely) from the live chunk set; cones are static.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { World, GroundSample, SURF_GRASS, srgbToLinear } from './world';
import { generateCones } from './zones';
import { mulberry32, hash2 } from '../core/mathx';
import { Noise2D } from '../core/noise';

// groves: trees cluster where this low-freq noise is high — uniform scatter
// reads as "cone sprinkles", groves read as woods
const groveNoise = new Noise2D(771);

function treeGeometry(): THREE.BufferGeometry {
  const trunk = new THREE.CylinderGeometry(0.22, 0.32, 2.6, 5);
  trunk.translate(0, 1.3, 0);
  const c1 = new THREE.ConeGeometry(2.6, 4.2, 6);
  c1.translate(0, 3.8, 0);
  const c2 = new THREE.ConeGeometry(1.9, 3.4, 6);
  c2.translate(0, 5.6, 0);
  const g = mergeGeometries([trunk, c1, c2])!;
  // vertex colors: brown trunk, two greens (sRGB authored -> linear)
  const count = g.attributes.position.count;
  const colors = new Float32Array(count * 3);
  const trunkCount = trunk.attributes.position.count;
  for (let i = 0; i < count; i++) {
    let r = 0.26, gg = 0.36, b = 0.17;
    if (i >= trunkCount) {
      const dark = i >= trunkCount + c1.attributes.position.count ? 0.78 : 1;
      r = 0.115 * dark; gg = 0.30 * dark; b = 0.125 * dark;
    }
    colors[i * 3] = srgbToLinear(r);
    colors[i * 3 + 1] = srgbToLinear(gg);
    colors[i * 3 + 2] = srgbToLinear(b);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return g;
}

export class Props {
  group = new THREE.Group();
  private trees: THREE.InstancedMesh;
  private rocks: THREE.InstancedMesh;
  private cones: THREE.InstancedMesh;
  private barriers: THREE.InstancedMesh;
  private gs: GroundSample = { h: 0, surf: 0, roadW: 0, lotW: 0, roadDist: 99 };
  private m4 = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private v = new THREE.Vector3();
  private sc = new THREE.Vector3();
  private col = new THREE.Color();
  activeTreeCount = 0;
  // solid obstacles for the car to hit: per-chunk flat lists of [x, z, radius].
  // Deterministic placement (chunk-hashed) means this cache is always in sync
  // with what the meshes render — no extra ground queries per frame.
  private colliders = new Map<string, number[]>();

  constructor(private world: World, vegetation: number) {
    const tGeo = treeGeometry();
    const tMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.trees = new THREE.InstancedMesh(tGeo, tMat, 4000);
    this.trees.count = 0;
    this.trees.frustumCulled = true;
    this.trees.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    // per-instance tint (deep pine .. warmer green) so the woods aren't clones
    this.trees.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(4000 * 3), 3);
    this.trees.instanceColor.setUsage(THREE.DynamicDrawUsage);

    const rGeo = new THREE.IcosahedronGeometry(1, 0);
    const rMat = new THREE.MeshLambertMaterial({ color: 0x7d7f85, flatShading: true });
    this.rocks = new THREE.InstancedMesh(rGeo, rMat, 900);
    this.rocks.count = 0;
    this.rocks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.rocks.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(900 * 3), 3);
    this.rocks.instanceColor.setUsage(THREE.DynamicDrawUsage);

    // cones
    const cGeo = new THREE.ConeGeometry(0.32, 0.85, 7);
    cGeo.translate(0, 0.42, 0);
    const cMat = new THREE.MeshLambertMaterial({ color: 0xff7418 });
    this.cones = new THREE.InstancedMesh(cGeo, cMat, 400);
    const layout = generateCones(91);
    let ci = 0;
    for (let i = 0; i + 1 < layout.cones.length && ci < 400; i += 2) {
      const x = layout.cones[i], z = layout.cones[i + 1];
      const h = this.groundAt(x, z);
      if (!isFinite(h)) continue;
      this.m4.makeTranslation(x, h, z);
      this.cones.setMatrixAt(ci++, this.m4);
    }
    this.cones.count = ci;
    this.cones.instanceMatrix.needsUpdate = true;
    this.cones.computeBoundingSphere();

    // circuit barriers: white/red blocks
    const bGeo = new THREE.BoxGeometry(2.6, 0.9, 0.35);
    bGeo.translate(0, 0.45, 0);
    const bMat = new THREE.MeshLambertMaterial({ color: 0xe8e8ea });
    this.barriers = new THREE.InstancedMesh(bGeo, bMat, 600);
    let bi = 0;
    for (let i = 0; i + 2 < layout.barriers.length && bi < 600; i += 3) {
      const x = layout.barriers[i], z = layout.barriers[i + 1], hd = layout.barriers[i + 2];
      const h = this.groundAt(x, z);
      if (!isFinite(h)) continue;
      this.q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -hd);
      this.m4.compose(this.v.set(x, h, z), this.q, this.sc.set(1, 1, 1));
      this.barriers.setMatrixAt(bi++, this.m4);
    }
    this.barriers.count = bi;
    this.barriers.instanceMatrix.needsUpdate = true;
    this.barriers.computeBoundingSphere();

    this.group.add(this.trees, this.rocks, this.cones, this.barriers);
    this.vegetation = vegetation;
  }

  private groundAt(x: number, z: number): number {
    this.world.ground(x, z, this.gs);
    return this.gs.h;
  }

  vegetation: number;

  /** Rebuild vegetation instances around a world position using the visible chunk keys. */
  rebuildAround(carX: number, carZ: number, chunkKeys: Iterable<string>) {
    const dens = this.vegetation;
    if (dens <= 0.01) { this.trees.count = 0; this.rocks.count = 0; this.activeTreeCount = 0; this.colliders.clear(); return; }
    let ti = 0, ri = 0;
    const keysSet = new Set<string>();
    for (const key of chunkKeys) {
      keysSet.add(key);
      const [cx, cz] = key.split(',').map(Number);
      const solids: number[] = [];
      const rnd = mulberry32(hash2(cx, cz, 1234) * 0xffffffff | 0);
      const attempts = Math.round(30 * dens);
      for (let i = 0; i < attempts; i++) {
        const x = cx * 128 + rnd() * 128;
        const z = cz * 128 + rnd() * 128;
        this.world.ground(x, z, this.gs);
        if (this.gs.surf !== SURF_GRASS) continue;
        // grove gate: trees cluster where noise is high, but the gate is
        // deliberately soft — stragglers everywhere, groves where it's high.
        // (a hard gate emptied whole regions of trees)
        const grove = groveNoise.fbm(x * 0.0075, z * 0.0075, 2, 2, 0.5);
        if (grove < -0.12 && rnd() < 0.52) continue;
        // keep trunks off the roadside sight-line: nothing solid within 9 m of
        // the center line (the shoulder is dirt anyway, this catches the fringe)
        if ((this.gs.roadDist ?? 99) < 9) continue;
        if (ti < this.trees.instanceMatrix.count) {
          // scale cap 0.7..1.55: the old 2.1x ceiling grew 15 m cone giants
          // that dwarfed the car next to the road
          const s = 0.7 + rnd() * 0.85;
          this.q.setFromAxisAngle(this.v.set(0, 1, 0), rnd() * Math.PI * 2);
          this.m4.compose(this.v.set(x, this.gs.h - 0.15, z), this.q, this.sc.set(s, s * (0.85 + rnd() * 0.5), s));
          this.trees.setMatrixAt(ti, this.m4);
          // tint: deep pine greens through warmer sage, subtle per tree
          const tv = rnd();
          this.trees.setColorAt(ti, this.col.setRGB(0.82 + 0.4 * tv, 0.92 + 0.18 * (1 - tv), 0.78 + 0.3 * rnd()));
          ti++;
          solids.push(x, z, 0.3 * s + 0.12);       // trunk collider
        }
        if (rnd() < 0.3 && ri < this.rocks.instanceMatrix.count) {
          const s = 0.4 + rnd() * 1.6;
          this.q.setFromAxisAngle(this.v.set(0, 1, 0), rnd() * Math.PI * 2);
          this.m4.compose(this.v.set(x, this.gs.h - s * 0.3, z), this.q, this.sc.set(s, s * 0.7, s));
          this.rocks.setMatrixAt(ri, this.m4);
          const rv = rnd();
          this.rocks.setColorAt(ri, this.col.setRGB(0.85 + 0.3 * rv, 0.85 + 0.28 * rv, 0.82 + 0.24 * rv));
          ri++;
          solids.push(x, z, 0.72 * s + 0.08);      // rock collider
        }
      }
      this.colliders.set(key, solids);
    }
    // drop chunks that streamed out
    for (const k of this.colliders.keys()) if (!keysSet.has(k)) this.colliders.delete(k);
    this.trees.count = ti;
    this.rocks.count = ri;
    this.trees.instanceMatrix.needsUpdate = true;
    this.rocks.instanceMatrix.needsUpdate = true;
    if (this.trees.instanceColor) this.trees.instanceColor.needsUpdate = true;
    if (this.rocks.instanceColor) this.rocks.instanceColor.needsUpdate = true;
    this.trees.computeBoundingSphere();
    this.rocks.computeBoundingSphere();
    this.activeTreeCount = ti;
  }

  /** solid obstacles near (x, z) within r meters → out flat [x, z, radius, ...].
      Called every physics step: chunk rects reject most entries in O(1). */
  collectObstacles(x: number, z: number, r: number, out: number[]) {
    for (const [key, solids] of this.colliders) {
      if (solids.length === 0) continue;
      const cx = Number(key.split(',')[0]) * 128 + 64;
      const cz = Number(key.split(',')[1]) * 128 + 64;
      const half = 64;
      const nx = Math.max(cx - half, Math.min(x, cx + half));
      const nz = Math.max(cz - half, Math.min(z, cz + half));
      const ddx = x - nx, ddz = z - nz;
      if (ddx * ddx + ddz * ddz > r * r) continue;   // chunk rect out of reach
      for (let i = 0; i + 2 < solids.length; i += 3) {
        const dx = x - solids[i], dz = z - solids[i + 1];
        const rr = r + solids[i + 2];
        if (dx * dx + dz * dz <= rr * rr) {
          out.push(solids[i], solids[i + 1], solids[i + 2]);
        }
      }
    }
  }
}
