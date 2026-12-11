import type { VisualCase } from '../types';

export function createCase() {
  const camera = { center: [0, 0] as [number, number], zoom: 0.5 };
  const tile = document.createElement('canvas');
  tile.width = tile.height = 256;
  const context = tile.getContext('2d')!;
  const colors = ['#d0e4ec', '#e7c68f', '#8fc4b5', '#668ba2'];
  colors.forEach((color, index) => {
    context.fillStyle = color;
    context.fillRect((index % 2) * 128, (index >> 1) * 128, 128, 128);
  });
  context.strokeStyle = '#ffffff';
  context.lineWidth = 3;
  for (let offset = 32; offset < tile.width; offset += 32) {
    context.beginPath();
    context.moveTo(offset, 0);
    context.lineTo(offset, 256);
    context.moveTo(0, offset);
    context.lineTo(256, offset);
    context.stroke();
  }

  return {
    camera,
    map: { ...camera, type: 'none' },
    layers: [
      {
        id: 'raster-tile',
        type: 'raster-tile',
        data: `${tile.toDataURL()}#{z}/{x}/{y}`,
        maxTileZoom: 0,
      },
    ],
    async afterAdd(map) {
      const pixel = new OffscreenCanvas(1, 1).getContext('2d')!;
      for (let frame = 0; frame < 120; frame++) {
        const image = await createImageBitmap(await map.exportImage(), 420, 320, 1, 1);
        pixel.drawImage(image, 0, 0);
        image.close();
        if (pixel.getImageData(0, 0, 1, 1).data[3] === 255) return;
        await new Promise(requestAnimationFrame);
      }
      throw new Error('The grid raster tile did not reach the sample pixel');
    },
  } satisfies VisualCase;
}
