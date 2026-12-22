// World props: instanced vegetation (trees/rocks), gymkhana cones, circuit barriers.
// Vegetation pools are rebuilt (rarely) from the live chunk set; cones are static.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { World, GroundSample, SURF_GRASS } from './world';
import { generateCones, ZONES } from './zones';
import { mulberry32, hash2 } from '../core/mathx';

function treeGeometry(): THREE.BufferGeometry {
  const trunk = new THREE.CylinderGeometry(0.22, 0.32, 2.6, 5);
  trunk.translate(0, 1.3, 0);
  const c1 = new THREE.ConeGeometry(2.6, 4.2, 6);
  c1.translate(0, 3.8, 0);
  const c2 = new THREE.ConeGeometry(1.9, 3.4, 6);
  c2.translate(0, 5.6, 0);
  const g = mergeGeometries([trunk, c1, c2])!;
  // vertex colors: brown trunk, two greens
  const count = g.attributes.position.count;
  const colors = new Float32Array(count * 3);
  const trunkStart = 0;
  const trunkCount = trunk.attributes.position.count;
  for (let i = 0; i < count; i++) {
    let r = 0.24, gg = 0.42, b = 0.16;
    if (i >= trunkCount) {
      const dark = i >= trunkCount + c1.attributes.position.count ? 0.75 : 1;
      r = 0.13 * dark; gg = 0.34 * dark; b = 0.14 * dark;
    }
    void trunkStart;
    colors[i * 3] = r; colors[i * 3 + 1] = gg; colors[i * 3 + 2] = b;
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
  private gs: GroundSample = { h: 0, surf: 0, roadW: 0, lotW: 0 };
  private m4 = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private v = new THREE.Vector3();
  private sc = new THREE.Vector3();
  private lastChunkVersion = -1;
  private rebuildCooldown = 0;
  activeTreeCount = 0;
  private worldVersion = 0;

  constructor(private world: World, vegetation: number) {
    const tGeo = treeGeometry();
    const tMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.trees = new THREE.InstancedMesh(tGeo, tMat, 4000);
    this.trees.count = 0;
    this.trees.frustumCulled = true;
    this.trees.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

    const rGeo = new THREE.IcosahedronGeometry(1, 0);
    const rMat = new THREE.MeshLambertMaterial({ color: 0x7d7f85, flatShading: true });
    this.rocks = new THREE.InstancedMesh(rGeo, rMat, 900);
    this.rocks.count = 0;
    this.rocks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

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
    // zones far apart: cull cones/barriers when far — bounding spheres handle it
    void ZONES;
  }

  private groundAt(x: number, z: number): number {
    this.world.ground(x, z, this.gs);
    return this.gs.h;
  }

  vegetation: number;

  /** Called each frame with a monotonically increasing chunk-set version. */
  update(dt: number, chunkVersion: number) {
    this.rebuildCooldown -= dt;
    if (chunkVersion !== this.lastChunkVersion && this.rebuildCooldown <= 0) {
      this.lastChunkVersion = chunkVersion;
      this.rebuildCooldown = 0.6;
      this.rebuild();
    }
  }

  private rebuild() {
    // actual rebuild happens in rebuildAround() driven by game.ts
    this.worldVersion++;
  }

  /** Rebuild vegetation instances around a world position using the visible chunk keys. */
  rebuildAround(carX: number, carZ: number, chunkKeys: Iterable<string>) {
    const dens = this.vegetation;
    if (dens <= 0.01) { this.trees.count = 0; this.rocks.count = 0; this.activeTreeCount = 0; return; }
    let ti = 0, ri = 0;
    for (const key of chunkKeys) {
      const [cx, cz] = key.split(',').map(Number);
      const rnd = mulberry32(hash2(cx, cz, 1234) * 0xffffffff | 0);
      const attempts = Math.round(26 * dens);
      for (let i = 0; i < attempts; i++) {
        const x = cx * 128 + rnd() * 128;
        const z = cz * 128 + rnd() * 128;
        this.world.ground(x, z, this.gs);
        if (this.gs.surf !== SURF_GRASS) continue;
        if (ti < this.trees.instanceMatrix.count) {
          const s = 0.8 + rnd() * 1.3;
          this.q.setFromAxisAngle(this.v.set(0, 1, 0), rnd() * Math.PI * 2);
          this.m4.compose(this.v.set(x, this.gs.h - 0.15, z), this.q, this.sc.set(s, s * (0.85 + rnd() * 0.5), s));
          this.trees.setMatrixAt(ti++, this.m4);
        }
        if (rnd() < 0.3 && ri < this.rocks.instanceMatrix.count) {
          const s = 0.4 + rnd() * 1.6;
          this.q.setFromAxisAngle(this.v.set(0, 1, 0), rnd() * Math.PI * 2);
          this.m4.compose(this.v.set(x, this.gs.h - s * 0.3, z), this.q, this.sc.set(s, s * 0.7, s));
          this.rocks.setMatrixAt(ri++, this.m4);
        }
      }
    }
    this.trees.count = ti;
    this.rocks.count = ri;
    this.trees.instanceMatrix.needsUpdate = true;
    this.rocks.instanceMatrix.needsUpdate = true;
    this.trees.computeBoundingSphere();
    this.rocks.computeBoundingSphere();
    this.activeTreeCount = ti;
  }

  setMaterialTier(tier: 0 | 1 | 2) {
    // lambert everywhere is fine; trees already vertex-colored. tier only affects fog feel.
    void tier;
  }

  get version() { return this.worldVersion; }
}
