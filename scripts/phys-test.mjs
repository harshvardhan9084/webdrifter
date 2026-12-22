// Physics test runner: bundles the TS test with esbuild, executes in node.
import { build } from 'esbuild';
import { fileURLToPath } from 'url';
import path from 'path';
import { spawnSync } from 'child_process';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const outfile = path.join(root, '.phystest.mjs');

await build({
  entryPoints: [path.join(root, 'src/vehicle/phys-test.ts')],
  outfile,
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'es2022',
  logLevel: 'silent',
});

const r = spawnSync(process.execPath, [outfile], { stdio: 'inherit' });
process.exit(r.status ?? 1);
