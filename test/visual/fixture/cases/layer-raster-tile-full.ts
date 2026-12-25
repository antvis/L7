import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0.65, bearing: -13 };
  const tile = document.createElement('canvas');
  tile.width = tile.height = 256;
  const context = tile.getContext('2d')!;
  context.fillStyle = '#18294a';
  context.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6; i++) {
    context.strokeStyle = ['#5fd0bb', '#e2ab6d', '#d46e99'][i % 3];
    context.lineWidth = 7;
    context.beginPath();
    context.ellipse(128, 128, 27 + i * 17, 18 + i * 13, Math.PI / 5, 0, 2 * Math.PI);
    context.stroke();
  }
  return {
    camera,
    map: { ...camera, type: 'none' },
    layers: [
      {
        id: 'ring-tiles',
        type: 'raster-tile',
        visible: true,
        opacity: 0.86,
        zIndex: 4,
        minVisibleZoom: -1,
        maxVisibleZoom: 8,
        data: [`${tile.toDataURL()}#{z}/{x}/{y}`],
        minTileZoom: 0,
        maxTileZoom: 0,
        maxCacheSize: 6,
        tileScheme: 'mercator',
      } satisfies FullLayerConfig<'raster-tile'>,
    ],
    async afterAdd(map) {
      const pixel = new OffscreenCanvas(1, 1).getContext('2d')!;
      for (let frame = 0; frame < 120; frame++) {
        const image = await createImageBitmap(await map.exportImage(), 400, 300, 1, 1);
        pixel.drawImage(image, 0, 0);
        image.close();
        const alpha = pixel.getImageData(0, 0, 1, 1).data[3];
        if (alpha > 0 && alpha < 255) return;
        await new Promise(requestAnimationFrame);
      }
      throw new Error('The translucent ring tile did not render at the map center');
    },
  };
}
