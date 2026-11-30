import { defineConfig } from 'vite';
import { resolve } from 'path';

// Builds the playable game into the repository root, so GitHub Pages serves it
// at https://gabifav.github.io/good-in-the-hood/
// The Amelie wrap-party page builds to /amelie/.
export default defineConfig({
  base: './',
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        amelie: resolve(__dirname, 'amelie/index.html'),
      },
    },
  },
});
