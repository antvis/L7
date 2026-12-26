import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 1 };
  let mosaic: Promise<ImageBitmap> | undefined;

  return {
    camera,
    map: { ...camera, type: 'cartesian' },
    layers: [
      {
        id: 'moon',
        type: 'raster-tile',
        tileScheme: 'geodetic',
        maxTileZoom: 0,
        async data({ x }) {
          // Split the local NASA mosaic into the two square geodetic root tiles.
          mosaic ??= fetch('/moon-lroc.jpg').then((response) => response.blob()).then((blob) => createImageBitmap(blob));
          const image = await mosaic;
          const size = image.height;
          return createImageBitmap(image, x * size, 0, size, size);
        },
      },
    ],
    async afterAdd(map) {
      const coordinates: [number, number][] = [[-90, 88], [90, 88], [-90, -88], [90, -88]];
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
      throw new Error('The Cartesian Moon tiles did not render in both hemispheres near the poles');
    },
  };
}
