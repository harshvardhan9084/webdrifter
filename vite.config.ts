import { defineConfig } from 'vite';

export default defineConfig({
  // Relative base so the built site works both at the dev-server root and
  // on GitHub Pages project sites (https://<user>.github.io/<repo>/).
  base: './',
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: true,
  },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 2000,
  },
  worker: {
    format: 'es',
  },
});
