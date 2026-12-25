// Chunk terrain mesher — pure function over a ground sampler + color fn.
// Produces positions/colors/indices (with skirts to hide LOD seams).
// Used by the mesh worker and the main-thread fallback.

import { GroundSample, rockBlend, snowBlend } from './world';

export interface MesherSampler {
  ground(x: number, z: number, out: GroundSample): void;
  colorAt(x: number, z: number, h: number, slope: number, gs: GroundSample, out: { r: number; g: number; b: number }): void;
}

export interface ChunkGeo {
  positions: Float32Array;
  colors: Float32Array;
  /** per-vertex surface id: 0 road, 1 lot, 2 dirt, 3 grass — drives the
      terrain shader's per-surface detail (asphalt speckle, grass clumps…) */
  surfs: Float32Array;
  /** per-vertex rock+snow blend 0..1 — weight of the shader's rock striation */
  rocks: Float32Array;
  indices: Uint32Array;
}

export const CHUNK_SIZE = 128;

export function buildChunk(sampler: MesherSampler, cx: number, cz: number, segs: number): ChunkGeo {
  const n = segs + 1;
  const size = CHUNK_SIZE;
  const x0 = cx * size;
  const z0 = cz * size;
  const cell = size / segs;

  // height grid
  const H = new Float32Array(n * n);
  const S = new Uint8Array(n * n); // surf
  const D = new Float32Array(n * n); // roadDist
  const PH = new Float32Array(n * n); // roadPhase
  const RW = new Float32Array(n * n); // roadW
  const gs: GroundSample = { h: 0, surf: 0, roadW: 0, lotW: 0, roadDist: 0, roadPhase: 0 };
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const x = x0 + i * cell;
      const z = z0 + j * cell;
      sampler.ground(x, z, gs);
      const idx = j * n + i;
      H[idx] = gs.h;
      S[idx] = gs.surf;
      D[idx] = gs.roadDist ?? 99;
      PH[idx] = gs.roadPhase ?? 0;
      RW[idx] = gs.roadW ?? 0;
    }
  }

  // colors
  const col = { r: 0, g: 0, b: 0 };
  const gs2: GroundSample = { h: 0, surf: 0, roadW: 0, lotW: 0, roadDist: 0, roadPhase: 0 };
  const totalVerts = n * n + (n * 4 - 4); // grid + skirt
  const positions = new Float32Array(totalVerts * 3);
  const colors = new Float32Array(totalVerts * 3);
  const surfs = new Float32Array(totalVerts);
  const rocks = new Float32Array(totalVerts);

  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const idx = j * n + i;
      const x = x0 + i * cell;
      const z = z0 + j * cell;
      const h = H[idx];
      // slope from grid neighbors
      const hx1 = H[j * n + Math.min(i + 1, n - 1)];
      const hx0 = H[j * n + Math.max(i - 1, 0)];
      const hz1 = H[Math.min(j + 1, n - 1) * n + i];
      const hz0 = H[Math.max(j - 1, 0) * n + i];
      const slope = Math.min(1, (Math.abs(hx1 - hx0) + Math.abs(hz1 - hz0)) / (2 * cell) / 1.2);
      gs2.h = h; gs2.surf = S[idx]; gs2.roadDist = D[idx]; gs2.roadPhase = PH[idx]; gs2.roadW = RW[idx];
      sampler.colorAt(x, z, h, slope, gs2, col);
      positions[idx * 3] = x;
      positions[idx * 3 + 1] = h;
      positions[idx * 3 + 2] = z;
      colors[idx * 3] = col.r;
      colors[idx * 3 + 1] = col.g;
      colors[idx * 3 + 2] = col.b;
      surfs[idx] = S[idx];
      rocks[idx] = Math.min(1, rockBlend(h, slope) + snowBlend(h));
    }
  }

  // indices for grid quads
  const quads = segs * segs;
  const skirtQuads = segs * 4;
  const indices = new Uint32Array(quads * 6 + skirtQuads * 6);
  let ii = 0;
  for (let j = 0; j < segs; j++) {
    for (let i = 0; i < segs; i++) {
      const a = j * n + i;
      const b = a + 1;
      const c = a + n;
      const d = c + 1;
      indices[ii++] = a; indices[ii++] = c; indices[ii++] = b;
      indices[ii++] = b; indices[ii++] = c; indices[ii++] = d;
    }
  }

  // skirt: duplicate perimeter verts lowered by 9, stitch down (0.72: pure
  // 0.5 painted black cliff walls wherever a LOD seam met an embankment).
  // 9 m (up from 6): fill embankments next to a not-yet-streamed neighbour
  // chunk showed sky past the skirt on phones — deeper skirts buy streaming
  // headroom for free.
  const skirtBase = n * n;
  const sk = 9;
  let sv = skirtBase;
  const edge = (i: number, j: number): number => {
    const src = (j * n + i) * 3;
    const sv0 = sv;
    positions[sv * 3] = positions[src];
    positions[sv * 3 + 1] = positions[src + 1] - sk;
    positions[sv * 3 + 2] = positions[src + 2];
    colors[sv * 3] = colors[src] * 0.72;
    colors[sv * 3 + 1] = colors[src + 1] * 0.72;
    colors[sv * 3 + 2] = colors[src + 2] * 0.72;
    const gsrc = j * n + i;
    surfs[sv] = surfs[gsrc];
    rocks[sv] = rocks[gsrc];
    sv++;
    return sv0;
  };
  // map perimeter grid index -> skirt vertex, in perimeter order
  const perim: [number, number][] = [];
  for (let i = 0; i < n; i++) perim.push([i, 0]);          // north edge (j=0)
  for (let j = 1; j < n; j++) perim.push([n - 1, j]);      // east
  for (let i = n - 2; i >= 0; i--) perim.push([i, n - 1]); // south
  for (let j = n - 2; j >= 1; j--) perim.push([0, j]);     // west
  const skirtIdx: number[] = new Array(perim.length);
  for (let p = 0; p < perim.length; p++) {
    skirtIdx[p] = edge(perim[p][0], perim[p][1]);
  }
  for (let p = 0; p < perim.length; p++) {
    const q = (p + 1) % perim.length;
    const a = skirtIdx[p], b = skirtIdx[q];
    const ga = perim[p][1] * n + perim[p][0];
    const gb = perim[q][1] * n + perim[q][0];
    indices[ii++] = ga; indices[ii++] = a; indices[ii++] = gb;
    indices[ii++] = gb; indices[ii++] = a; indices[ii++] = b;
  }

  return { positions, colors, surfs, rocks, indices };
}
