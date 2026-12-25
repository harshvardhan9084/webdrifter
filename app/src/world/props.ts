// World props: instanced vegetation (conifers, leaf trees, bushes, grass
// tufts, rocks), gymkhana cones, circuit barriers.
// Vegetation pools are rebuilt (throttled) from the live chunk set; cones are
// static. Extra-care pass: one conifer species sprinkled over a felt-smooth
// ground read as "cone sprinkles on plastic" — now the placement TINTS follow
// the same biome moisture the ground paints (grassLush), leaf trees fill the
// wet regions, bushes bridge tree-to-ground scale, and grass tufts give the
// near-field something to read as ground at all.

import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { World, GroundSample, SURF_GRASS, srgbToLinear, grassLush } from './world';
import { generateCones } from './zones';
import { mulberry32, hash2, lerp } from '../core/mathx';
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

/** deciduous tree: slim trunk + 3 blob canopy tiers (detail-0 icosahedra,
    flat-shaded to match the conifers' low-poly language). Canopy vertex
    colors are mid-tones so the per-instance tint can push wet-dark or
    dry-golden without clipping. */
function leafTreeGeometry(): THREE.BufferGeometry {
  // toNonIndexed: icosahedron blobs are triangle soup — mergeGeometries
  // rejects mixing indexed + non-indexed inputs
  const trunk = new THREE.CylinderGeometry(0.16, 0.26, 2.4, 5).toNonIndexed();
  trunk.translate(0, 1.2, 0);
  const blobs: THREE.BufferGeometry[] = [];
  const tiers = [
    { y: 2.6, r: 1.7, sy: 0.82 },
    { y: 3.5, r: 1.35, sy: 0.78 },
    { y: 4.25, r: 0.92, sy: 0.72 },
  ];
  for (const t of tiers) {
    const b = new THREE.IcosahedronGeometry(t.r, 0);
    b.scale(1, t.sy, 1);
    b.translate(0, t.y, 0);
    blobs.push(b);
  }
  const g = mergeGeometries([trunk, ...blobs])!;
  const count = g.attributes.position.count;
  const colors = new Float32Array(count * 3);
  const trunkCount = trunk.attributes.position.count;
  for (let i = 0; i < count; i++) {
    let r: number, gg: number, b: number;
    if (i < trunkCount) {
      r = 0.30; gg = 0.245; b = 0.16;          // warm grey-brown bark
    } else {
      // canopy: darker toward the bottom tier (fake AO between blobs)
      const tierIdx = i < trunkCount + blobs[0].attributes.position.count ? 0
        : i < trunkCount + blobs[0].attributes.position.count + blobs[1].attributes.position.count ? 1 : 2;
      const lift = [0.82, 1.0, 1.12][tierIdx];
      r = 0.205 * lift; gg = 0.335 * lift; b = 0.115 * lift;
    }
    colors[i * 3] = srgbToLinear(r);
    colors[i * 3 + 1] = srgbToLinear(gg);
    colors[i * 3 + 2] = srgbToLinear(b);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return g;
}

/** bush: two flattened icosahedron blobs, sits between tree and tuft scale */
function bushGeometry(): THREE.BufferGeometry {
  const b1 = new THREE.IcosahedronGeometry(0.72, 0);
  b1.scale(1.25, 0.72, 1.1);
  b1.translate(0, 0.42, 0);
  const b2 = new THREE.IcosahedronGeometry(0.5, 0);
  b2.scale(1.15, 0.7, 1.0);
  b2.translate(0.42, 0.34, 0.28);
  const g = mergeGeometries([b1, b2])!;
  const count = g.attributes.position.count;
  const colors = new Float32Array(count * 3);
  const c1 = b1.attributes.position.count;
  for (let i = 0; i < count; i++) {
    const lift = i < c1 ? 1.0 : 1.15;
    colors[i * 3] = srgbToLinear(0.165 * lift);
    colors[i * 3 + 1] = srgbToLinear(0.27 * lift);
    colors[i * 3 + 2] = srgbToLinear(0.105 * lift);
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return g;
}

/** grass tuft: 5 tilted blade cones, dark base → pale tip. No alpha, no
    texture — plain geometry that reads as clumps at gameplay distance. */
function tuftGeometry(): THREE.BufferGeometry {
  const blades: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.6;
    const h = 0.34 + (i % 3) * 0.09;
    const blade = new THREE.ConeGeometry(0.055, h, 3, 1, true);
    blade.translate(0, h / 2, 0);
    blade.rotateX(Math.sin(a) * 0.34);
    blade.rotateZ(Math.cos(a) * 0.34);
    blade.translate(Math.cos(a) * 0.07, 0, Math.sin(a) * 0.07);
    blades.push(blade);
  }
  const g = mergeGeometries(blades)!;
  const count = g.attributes.position.count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const y = g.attributes.position.getY(i);
    const t = Math.min(1, Math.max(0, y / 0.5));
    // dark root -> pale warm tip (multiplied later by the biome tint)
    colors[i * 3] = srgbToLinear(lerp(0.13, 0.36, t));
    colors[i * 3 + 1] = srgbToLinear(lerp(0.19, 0.42, t));
    colors[i * 3 + 2] = srgbToLinear(lerp(0.07, 0.14, t));
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return g;
}

export class Props {
  group = new THREE.Group();
  private trees: THREE.InstancedMesh;
  private leafTrees: THREE.InstancedMesh;
  private bushes: THREE.InstancedMesh;
  private tufts: THREE.InstancedMesh;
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

    const ltGeo = leafTreeGeometry();
    const ltMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.leafTrees = new THREE.InstancedMesh(ltGeo, ltMat, 1600);
    this.leafTrees.count = 0;
    this.leafTrees.frustumCulled = true;
    this.leafTrees.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.leafTrees.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(1600 * 3), 3);
    this.leafTrees.instanceColor.setUsage(THREE.DynamicDrawUsage);

    const bGeo = bushGeometry();
    const bMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.bushes = new THREE.InstancedMesh(bGeo, bMat, 800);
    this.bushes.count = 0;
    this.bushes.frustumCulled = true;
    this.bushes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.bushes.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(800 * 3), 3);
    this.bushes.instanceColor.setUsage(THREE.DynamicDrawUsage);

    const tfGeo = tuftGeometry();
    const tfMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.tufts = new THREE.InstancedMesh(tfGeo, tfMat, 3600);
    this.tufts.count = 0;
    this.tufts.frustumCulled = true;
    this.tufts.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.tufts.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(3600 * 3), 3);
    this.tufts.instanceColor.setUsage(THREE.DynamicDrawUsage);

    const rGeo = new THREE.IcosahedronGeometry(1, 0);
    const rMat = new THREE.MeshLambertMaterial({ color: 0x63666c, flatShading: true });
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
    const bbGeo = new THREE.BoxGeometry(2.6, 0.9, 0.35);
    bbGeo.translate(0, 0.45, 0);
    const bbMat = new THREE.MeshLambertMaterial({ color: 0xe8e8ea });
    this.barriers = new THREE.InstancedMesh(bbGeo, bbMat, 600);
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

    this.group.add(this.trees, this.leafTrees, this.bushes, this.tufts, this.rocks, this.cones, this.barriers);
    this.vegetation = vegetation;
  }

  private groundAt(x: number, z: number): number {
    this.world.ground(x, z, this.gs);
    return this.gs.h;
  }

  vegetation: number;

  /** Time-sliced rebuild state (see rebuildAround/tick). */
  private rb: {
    keys: string[];
    carX: number; carZ: number;
    idx: number;
    ti: number; li: number; bi2: number; tfi: number; ri: number;
    solids: Map<string, number[]>;
  } | null = null;

  /** Rebuild vegetation instances around a world position using the visible
      chunk set (time-sliced -- see tick). Near chunks (<= 2 rings) also seed
      bushes and grass tufts -- far chunks only get trees/rocks, so the
      rebuild cost stays flat while the near field gets dense.

      Time slicing: a full rebuild costs ~5-7k ground queries (~40 ms desktop,
      ~120 ms phone). As ONE main-thread call that was a periodic hitch every
      0.35 s while streaming -- a big slice of the "LOT lag just in normal
      settings" report. rebuildAround() now only STARTS a rebuild; tick()
      processes chunks under a per-frame budget and flips the instance counts
      when the last chunk lands (old instances stay visible until then). */
  rebuildAround(carX: number, carZ: number, chunkKeys: Iterable<string>) {
    const dens = this.vegetation;
    if (dens <= 0.01) {
      this.trees.count = 0; this.leafTrees.count = 0; this.bushes.count = 0;
      this.tufts.count = 0; this.rocks.count = 0; this.activeTreeCount = 0;
      this.colliders.clear();
      this.rb = null;
      return;
    }
    const keys = [...chunkKeys];
    // near chunks first so the visible field fills in before the far wings
    const ccx = Math.floor(carX / 128), ccz = Math.floor(carZ / 128);
    keys.sort((a, b) => {
      const [ax, az] = a.split(',').map(Number);
      const [bx, bz] = b.split(',').map(Number);
      const da = Math.max(Math.abs(ax - ccx), Math.abs(az - ccz));
      const db = Math.max(Math.abs(bx - ccx), Math.abs(bz - ccz));
      return da - db;
    });
    this.rb = { keys, carX, carZ, idx: 0, ti: 0, li: 0, bi2: 0, tfi: 0, ri: 0, solids: new Map() };
  }

  /** process pending rebuild chunks under a ms budget; call once per frame */
  tick(budgetMs: number) {
    const rb = this.rb;
    if (!rb) return;
    const t0 = performance.now();
    const dens = this.vegetation;
    const ccx = Math.floor(rb.carX / 128), ccz = Math.floor(rb.carZ / 128);
    let ti = rb.ti, li = rb.li, bi2 = rb.bi2, tfi = rb.tfi, ri = rb.ri;
    while (rb.idx < rb.keys.length) {
      const key = rb.keys[rb.idx++];
      const [cx, cz] = key.split(',').map(Number);
      const solids: number[] = [];
      const rnd = mulberry32(hash2(cx, cz, 1234) * 0xffffffff | 0);
      const ring = Math.max(Math.abs(cx - ccx), Math.abs(cz - ccz));
      const near = ring <= 2;
      // --- trees + rocks: every chunk (groves gate density softly) ---
      const attempts = Math.round(26 * dens);
      for (let i = 0; i < attempts; i++) {
        const x = cx * 128 + rnd() * 128;
        const z = cz * 128 + rnd() * 128;
        this.world.ground(x, z, this.gs);
        if (this.gs.surf !== SURF_GRASS) continue;
        // keep trunks off the roadside sight-line: nothing solid within 12.5 m
        // of the center line (the road is 12.8 m wide; the shoulder is dirt
        // anyway, this catches the fringe)
        const rd = this.gs.roadDist ?? 99;
        if (rd < 12.5) continue;
        // roadside framing band (11.5..28 m): trees there frame the corridor
        const frameBand = rd > 11.5 && rd < 28;
        // grove gate: trees cluster where noise is high, but the gate is
        // deliberately soft -- stragglers everywhere, groves where it's high.
        // The corridor band gets a much softer gate so the road runs THROUGH
        // scenery, not past it.
        const grove = groveNoise.fbm(x * 0.0075, z * 0.0075, 2, 2, 0.5);
        if (grove < -0.12 && rnd() < (frameBand ? 0.16 : 0.52)) continue;
        // species by biome moisture: wet groves turn deciduous, dry stay pine
        const lush = grassLush(x, z);
        const wantsLeaf = lush > 0.56 + (rnd() - 0.5) * 0.24;
        if (wantsLeaf && li < this.leafTrees.instanceMatrix.count) {
          const s = 0.75 + rnd() * 0.75;
          this.q.setFromAxisAngle(this.v.set(0, 1, 0), rnd() * Math.PI * 2);
          this.m4.compose(this.v.set(x, this.gs.h - 0.1, z), this.q, this.sc.set(s, s * (0.9 + rnd() * 0.35), s));
          this.leafTrees.setMatrixAt(li, this.m4);
          // tint: wet-deep green .. dry golden-olive, pushed BRIGHT -- dark
          // albedo under strong sun read as black silhouettes at distance
          const tv = 1 - lush * 0.55 + rnd() * 0.22;
          this.leafTrees.setColorAt(li, this.col.setRGB(0.95 + 0.5 * tv, 1.08 + 0.26 * tv, 0.78 + 0.36 * (1 - tv)));
          li++;
          solids.push(x, z, 0.3 * s + 0.12);
        } else if (ti < this.trees.instanceMatrix.count) {
          // scale cap 0.7..1.55: the old 2.1x ceiling grew 15 m cone giants
          // that dwarfed the car next to the road
          const s = 0.7 + rnd() * 0.85;
          this.q.setFromAxisAngle(this.v.set(0, 1, 0), rnd() * Math.PI * 2);
          this.m4.compose(this.v.set(x, this.gs.h - 0.15, z), this.q, this.sc.set(s, s * (0.85 + rnd() * 0.5), s));
          this.trees.setMatrixAt(ti, this.m4);
          // tint: bright pine greens through warm sage -- never silhouette-dark
          const tv = rnd();
          this.trees.setColorAt(ti, this.col.setRGB(1.05 + 0.5 * tv, 1.15 + 0.28 * (1 - tv), 0.95 + 0.38 * rnd()));
          ti++;
          solids.push(x, z, 0.3 * s + 0.12);       // trunk collider
        }
        if (rnd() < 0.3 && ri < this.rocks.instanceMatrix.count) {
          const s = 0.4 + rnd() * 1.6;
          this.q.setFromAxisAngle(this.v.set(0, 1, 0), rnd() * Math.PI * 2);
          this.m4.compose(this.v.set(x, this.gs.h - s * 0.3, z), this.q, this.sc.set(s, s * 0.7, s));
          this.rocks.setMatrixAt(ri, this.m4);
          const rv = rnd();
          this.rocks.setColorAt(ri, this.col.setRGB(0.72 + 0.26 * rv, 0.72 + 0.24 * rv, 0.7 + 0.2 * rv));
          ri++;
          solids.push(x, z, 0.72 * s + 0.08);      // rock collider
        }
      }
      // --- bushes + tufts: near chunks only (they must be close to matter) ---
      if (near) {
        const bAttempts = Math.round(22 * dens);
        for (let i = 0; i < bAttempts; i++) {
          const x = cx * 128 + rnd() * 128;
          const z = cz * 128 + rnd() * 128;
          this.world.ground(x, z, this.gs);
          if (this.gs.surf !== SURF_GRASS) continue;
          if ((this.gs.roadDist ?? 99) < 10) continue;
          if (bi2 >= this.bushes.instanceMatrix.count) break;
          const s = 0.55 + rnd() * 0.9;
          this.q.setFromAxisAngle(this.v.set(0, 1, 0), rnd() * Math.PI * 2);
          this.m4.compose(this.v.set(x, this.gs.h - 0.06, z), this.q, this.sc.set(s, s * (0.8 + rnd() * 0.4), s));
          this.bushes.setMatrixAt(bi2, this.m4);
          const lush = grassLush(x, z);
          const tv = 1 - lush * 0.5 + rnd() * 0.2;
          this.bushes.setColorAt(bi2, this.col.setRGB(0.92 + 0.44 * tv, 1.05 + 0.22 * tv, 0.78 + 0.32 * (1 - tv)));
          bi2++;
        }
        const tAttempts = Math.round(140 * dens);
        for (let i = 0; i < tAttempts; i++) {
          const x = cx * 128 + rnd() * 128;
          const z = cz * 128 + rnd() * 128;
          this.world.ground(x, z, this.gs);
          if (this.gs.surf !== SURF_GRASS) continue;
          if ((this.gs.roadDist ?? 99) < 8.5) continue;
          if (tfi >= this.tufts.instanceMatrix.count) break;
          // tufts need BODY to read from a 2 m chase camera: 0.9..2.4 scale
          const s = 1.1 + rnd() * 1.5;
          this.q.setFromAxisAngle(this.v.set(0, 1, 0), rnd() * Math.PI * 2);
          this.m4.compose(this.v.set(x, this.gs.h - 0.03, z), this.q, this.sc.set(s, s * (0.8 + rnd() * 0.5), s));
          this.tufts.setMatrixAt(tfi, this.m4);
          // tint follows ground moisture: lush green .. dry straw
          const lush = grassLush(x, z);
          const dryV = rnd() * 0.18;
          const r = lerp(0.72, 1.12, 1 - lush) + dryV;
          const g = lerp(0.98, 0.96, 1 - lush) + dryV * 0.6;
          const b = lerp(0.84, 0.56, 1 - lush);
          this.tufts.setColorAt(tfi, this.col.setRGB(r, g, b));
          tfi++;
        }
      }
      rb.solids.set(key, solids);
      if (performance.now() - t0 > budgetMs && rb.idx < rb.keys.length) {
        rb.ti = ti; rb.li = li; rb.bi2 = bi2; rb.tfi = tfi; rb.ri = ri;
        return; // finish next frame
      }
    }
    // done: swap in the fresh collider map and flip instance counts
    this.colliders = rb.solids;
    this.trees.count = ti;
    this.leafTrees.count = li;
    this.bushes.count = bi2;
    this.tufts.count = tfi;
    this.rocks.count = ri;
    for (const m of [this.trees, this.leafTrees, this.bushes, this.tufts, this.rocks]) {
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
      m.computeBoundingSphere();
    }
    this.activeTreeCount = ti + li;
    this.rb = null;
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
