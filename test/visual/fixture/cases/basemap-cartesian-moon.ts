import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 1 };

  return {
    camera,
    map: { ...camera, type: 'cartesian' },
    layers: [
      {
        id: 'moon',
        type: 'raster-tile',
        // Local copies of the z=1 tiles from https://moon-tiles.hust.cc/8k/.
        data: '/moon-tiles/{z}/{x}/{y}.jpg',
        tileScheme: 'geodetic',
        minTileZoom: 1,
        maxTileZoom: 1,
      },
    ],
    async afterAdd(map) {
      const coordinates = [-135, -45, 45, 135].flatMap((longitude): [number, number][] => [
        [longitude, 88], [longitude, -88],
      ]);
      const points = coordinates.map((coordinate) =>
        map.project(coordinate)!.map((value) => Math.floor(value * window.devicePixelRatio)),
      );
      const pixel = new OffscreenCanvas(1, 1).getContext('2d')!;
      pixel.globalCompositeOperation = 'copy';
      for (let frame = 0; frame < 120; frame++) {
        const image = await createImageBitmap(await map.exportImage());
        const ready = points.every(([x, y]) => {
          pixel.drawImage(image, x, y, 1, 1, 0, 0, 1, 1);
          return pixel.getImageData(0, 0, 1, 1).data[3] === 255;
        });
        image.close();
        if (ready) return;
        await new Promise(requestAnimationFrame);
      }
      throw new Error('Not all eight Cartesian Moon tiles rendered near the poles');
    },
  };
}
