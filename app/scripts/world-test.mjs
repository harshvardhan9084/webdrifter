// Endless-world test runner: bundles the TS world test with esbuild, runs in node.
import { build } from 'esbuild';
import { fileURLToPath } from 'url';
import path from 'path';
import { spawnSync } from 'child_process';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const outfile = path.join(root, '.worldtest.mjs');

await build({
  entryPoints: [path.join(root, 'src/world/world-test.ts')],
  outfile,
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'es2022',
  logLevel: 'silent',
});

const r = spawnSync(process.execPath, [outfile], { stdio: 'inherit' });
process.exit(r.status ?? 1);
