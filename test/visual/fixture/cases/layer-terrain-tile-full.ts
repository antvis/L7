import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [22.5, -21.94] as [number, number], zoom: 4.7, pitch: 49, bearing: 14 };
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d')!;
  const dem = context.createImageData(size, size);
  const imagery = context.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x + 0.5) / size - 0.5;
      const v = (y + 0.5) / size - 0.5;
      const crest = Math.exp(-(u * u * 220 + v * v * 375));
      const spur = Math.exp(-((u - 0.09) ** 2 * 140 + (v + 0.08) ** 2 * 205));
      const height = Math.round(130 + 3750 * crest + 2050 * spur);
      const offset = (y * size + x) * 4;
      const encoded = height + 32768;
      dem.data.set([encoded >> 8, encoded & 255, 0, 255], offset);
      imagery.data.set(
        height > 3150
          ? [244, 232, 198, 255]
          : height > 1600
            ? [180, 124, 80, 255]
            : height > 580
              ? [118, 135, 85, 255]
              : [72, 115, 99, 255],
        offset,
      );
    }
  }

  context.putImageData(dem, 0, 0);
  const data = `${canvas.toDataURL()}#{z}/{x}/{y}`;
  context.putImageData(imagery, 0, 0);
  const image = `${canvas.toDataURL()}#{z}/{x}/{y}`;

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#dbe8ef', wrapLongitude: false },
    layers: [],
    async afterAdd(map) {
      const terrain = await map.addLayer({
        id: 'textured-crest',
        type: 'terrain-tile',
        visible: true,
        opacity: 0.86,
        zIndex: 4,
        minVisibleZoom: 1,
        maxVisibleZoom: 14,
        data,
        image,
        maxTileZoom: 3,
        centerOnTerrain: true,
        elevationScale: 34,
        depthWrite: true,
        fill: '#5c9084',
      } satisfies FullLayerConfig<'terrain-tile'>);
      for (let frame = 0; frame < 120; frame++) {
        if ((terrain.queryElevation(camera.center) ?? 0) > 3750) return;
        await new Promise(requestAnimationFrame);
      }
      throw new Error('The textured terrain crest did not load at z3');
    },
  };
}
