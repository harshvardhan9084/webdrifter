// Terrain mesh worker. The endless road keeps growing as you drive, so the
// packed-once worldview is gone: the worker receives the zone table + terrain
// seed at init, then INCREMENTAL road segments whenever the path extends.
// Falls back gracefully: if workers fail, chunks.ts meshes on the main thread.

import { makeTerrain, colorFor, GroundSample, ROAD_HALF_W } from './world';
import { RoadNetwork } from './roads';
import { buildChunk } from './mesher';
import { smoothstep, lerp } from '../core/mathx';

let terrain: ((x: number, z: number) => number) | null = null;
let net: RoadNetwork | null = null;
let zones: Float32Array | null = null;

const gs: GroundSample = { h: 0, surf: 0, roadW: 0, lotW: 0, roadDist: 0, roadPhase: 0 };

/** Same composition rules as World.ground — must stay in sync. */
function ground(x: number, z: number, out: GroundSample): void {
  const hT = terrain!(x, z);
  const [d, ry, , , ph] = net!.query(x, z);
  const halfW = ROAD_HALF_W;
  const roadW = d === Infinity ? 0 : 1 - smoothstep(halfW - 0.5, halfW + 3.5, d);
  // zone blend (flat lots only — circuit/figure8 live in the road network)
  let zw = 0, zy = 0;
  for (let i = 0; i < zones!.length; i += 8) {
    const kind = zones![i];
    if (kind === 3 || kind === 4) continue;
    const zx = zones![i + 1], zz = zones![i + 2];
    const r = zones![i + 3], hw = zones![i + 4], hh = zones![i + 5];
    const rot = zones![i + 6], elev = zones![i + 7];
    let dist: number;
    if (kind === 2) { // airport rect
      const dx = x - zx, dz = z - zz;
      const c = Math.cos(-rot), s = Math.sin(-rot);
      const lx = dx * c - dz * s, lz = dx * s + dz * c;
      dist = Math.hypot(Math.max(Math.abs(lx) - hw, 0), Math.max(Math.abs(lz) - hh, 0));
    } else {
      dist = Math.hypot(x - zx, z - zz) - r;
    }
    const blend = 1 - smoothstep(0, 55, dist);
    if (blend > zw) { zw = blend; zy = elev; }
  }
  // zones never flatten the road corridor itself (must mirror World.ground)
  zw *= 1 - roadW;
  let h = hT;
  h = lerp(h, ry, roadW);
  h = lerp(h, zy, zw);
  out.h = h;
  out.roadW = roadW;
  out.lotW = zw;
  out.roadDist = d === Infinity ? 99 : d;
  out.roadPhase = ph;
  if (roadW > 0.55) out.surf = 0;       // SURF_ROAD
  else if (zw > 0.55) out.surf = 1;     // SURF_LOT
  else if (roadW > 0.02 || zw > 0.02) out.surf = 2; // SURF_DIRT
  else out.surf = h > 52 ? 2 : 3;       // SURF_DIRT / SURF_GRASS
}

const samplerApi = {
  ground(x: number, z: number, out: GroundSample) { ground(x, z, out); },
  colorAt: colorFor,
};

const inMsg = (e: MessageEvent) => {
  const msg = e.data;
  if (msg.type === 'init') {
    terrain = makeTerrain(msg.seed ?? 77);
    net = new RoadNetwork();
    zones = msg.zones as Float32Array;
    if (msg.segs) net.addPackedSegs(msg.segs as Float32Array);
    (self as unknown as Worker).postMessage({ type: 'ready' });
    return;
  }
  if (msg.type === 'roads' && net) {
    net.addPackedSegs(msg.segs as Float32Array);
    return;
  }
  if (msg.type === 'chunk' && terrain && net) {
    const { cx, cz, segs, rid } = msg;
    const geo = buildChunk(samplerApi, cx, cz, segs);
    (self as unknown as Worker).postMessage(
      { type: 'geo', cx, cz, segs, rid, geo },
      [geo.positions.buffer, geo.colors.buffer, geo.surfs.buffer, geo.rocks.buffer, geo.indices.buffer],
    );
    return;
  }
};
self.onmessage = inMsg;
