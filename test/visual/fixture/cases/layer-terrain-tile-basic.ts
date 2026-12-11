import type { TerrainTileLayerConfig } from '../../../../src';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = {
    center: [-22.5, 21.94] as [number, number],
    zoom: 4.75,
    pitch: 38,
    bearing: -22,
  };
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d')!;
  const dem = context.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x + 0.5) / size;
      const v = (y + 0.5) / size;
      const ridge = Math.exp(
        -((u - 0.5 + Math.sin((v - 0.5) * 14) * 0.06) ** 2 * 220 + (v - 0.5) ** 2 * 72),
      );
      const hills = Math.sin(Math.PI * u) * Math.sin(Math.PI * v) * (1 + Math.cos(u * 23 + v * 11));
      const height = Math.round(120 + 3200 * ridge + 500 * hills);
      const offset = (y * size + x) * 4;
      const encoded = height + 32768;
      dem.data.set([encoded >> 8, encoded & 255, 0, 255], offset);
    }
  }
  context.putImageData(dem, 0, 0);
  const data = `${canvas.toDataURL()}#{z}/{x}/{y}`;
  const terrain = {
    id: 'terrain-tile',
    type: 'terrain-tile',
    data,
    maxTileZoom: 3,
    elevationScale: 24,
    fill: '#679c85',
  } satisfies TerrainTileLayerConfig;
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#e6f0f5', wrapLongitude: false },
    layers: [],
    async afterAdd(map) {
      const layer = await map.addLayer(terrain);
      // The center is on the peak at z3, but on the slope of the lower-resolution fallback tiles.
      for (let frame = 0; frame < 120; frame++) {
        if ((layer.queryElevation(camera.center) ?? 0) > 3500) return;
        await new Promise(requestAnimationFrame);
      }
      throw new Error('The untextured terrain ridge did not load at z3');
    },
  };
}
