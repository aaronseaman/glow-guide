import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';

// The base path must match the GitHub Pages repository name.
// Override at build time with:  VITE_BASE=/my-repo/ npm run build
const base = process.env.VITE_BASE ?? '/glow-guide/';

export default defineConfig({
  base,
  plugins: [preact()],
  build: {
    target: 'es2020',
    outDir: 'dist',
    assetsInlineLimit: 0, // keep art as real files so the service worker can cache them
    sourcemap: false,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
  },
} as never);
