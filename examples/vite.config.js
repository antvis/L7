import { defineConfig } from 'vite';

export default defineConfig({
  optimizeDeps: {
    // maplibre-gl 会基于 import.meta.url 派生 worker 地址，
    // 预打包会破坏该地址导致瓦片加载失败，需排除
    exclude: ['maplibre-gl'],
  },
});
