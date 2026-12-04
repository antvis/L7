import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@antv/l7': fileURLToPath(new URL('../src/index.ts', import.meta.url)),
    },
  },
  optimizeDeps: {
    // maplibre-gl 会基于 import.meta.url 派生 worker 地址，
    // 预打包会破坏该地址导致瓦片加载失败，需排除
    exclude: ['maplibre-gl'],
  },
});
