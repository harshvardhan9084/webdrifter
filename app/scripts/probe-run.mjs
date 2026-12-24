// Mesh-error probe runner: bundles the TS probe with esbuild, runs in node.
import { build } from 'esbuild';
import { fileURLToPath } from 'url';
import path from 'path';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const outfile = path.join(root, '.probemesh.mjs');

await build({
  entryPoints: [path.join(root, 'scripts/probe-mesh-error.ts')],
  outfile,
  bundle: true,
  platform: 'node',
  format: 'esm',
  logLevel: 'silent',
});

await import(outfile);
