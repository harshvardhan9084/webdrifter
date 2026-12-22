import { defineConfig } from 'vite';

export default defineConfig({
  // Source lives in app/; the repo root is the deployable artifact that
  // GitHub Pages serves (project site: https://<user>.github.io/<repo>/).
  root: 'app',
  // Relative base so the built site works at the dev-server root and on
  // GitHub Pages project subpaths alike.
  base: './',
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: true,
  },
  build: {
    // Emit one level up so `npm run publish` can copy the artifact to the
    // repo root (Pages serves main/ directly).
    outDir: '../dist',
    emptyOutDir: true,
    target: 'es2022',
    chunkSizeWarningLimit: 2000,
  },
  worker: {
    format: 'es',
  },
});
