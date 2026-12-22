// Terrain mesh worker: receives the packed world once, meshes chunk requests.
// Falls back gracefully: if workers fail, chunks.ts meshes on the main thread.

import { PackedGround, makeTerrain, WorldPack, GroundSample, colorFor } from './world';
import { buildChunk, CHUNK_SIZE } from './mesher';

let sampler: PackedGround | null = null;

const samplerApi = {
  ground(x: number, z: number, out: GroundSample) { sampler!.ground(x, z, out); },
  colorAt: colorFor,
};

const inMsg = (e: MessageEvent) => {
  const msg = e.data;
  if (msg.type === 'init') {
    const pack = msg.pack as WorldPack;
    sampler = new PackedGround(pack, makeTerrain(77));
    (self as unknown as Worker).postMessage({ type: 'ready' });
    return;
  }
  if (msg.type === 'chunk' && sampler) {
    const { cx, cz, segs, rid } = msg;
    const geo = buildChunk(samplerApi, cx, cz, segs);
    (self as unknown as Worker).postMessage(
      { type: 'geo', cx, cz, segs, rid, geo },
      [geo.positions.buffer, geo.colors.buffer, geo.indices.buffer],
    );
    return;
  }
};
self.onmessage = inMsg;
void CHUNK_SIZE;
void ({} as GroundSample);
