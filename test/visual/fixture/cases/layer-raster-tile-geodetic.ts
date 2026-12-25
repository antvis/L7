import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [12, 38] as [number, number], zoom: -0.14 };
  const colors = [
    [[99, 97, 163], [211, 123, 112], [76, 141, 165], [144, 159, 103]],
    [[40, 119, 169], [238, 174, 85], [67, 155, 132], [141, 91, 132]],
  ];
  const tiles = colors.map((bands) => {
    const tile = new OffscreenCanvas(256, 256);
    const context = tile.getContext('2d')!;
    bands.forEach((color, index) => {
      context.fillStyle = `rgb(${color.join(',')})`;
      context.fillRect(0, index * 64, 256, 64);
    });
    context.fillStyle = 'rgb(255 255 255 / 40%)';
    for (let x = 0; x < tile.width; x += 32) context.fillRect(x, 24, 2, 208);
    return tile;
  });

  return {
    camera,
    map: { ...camera, type: 'globe' },
    layers: [
      {
        id: 'geodetic-bands',
        type: 'raster-tile',
        data: async ({ x }) => createImageBitmap(tiles[x]),
        maxTileZoom: 0,
        tileScheme: 'geodetic',
      },
    ],
    async afterAdd(map) {
      // Check both root tiles, the 45-degree band boundary, and coverage past the Mercator limit.
      const coordinates: [number, number][] = [[-37, 56], [37, 56], [37, 32], [12, 88]];
      const expected = [colors[0][0], colors[1][0], colors[1][1], colors[1][0]];
      const points = coordinates.map((coordinate) =>
        map.project(coordinate)!.map((value) => Math.floor(value * window.devicePixelRatio)),
      );
      const pixel = new OffscreenCanvas(1, 1).getContext('2d')!;
      pixel.globalCompositeOperation = 'copy';
      for (let frame = 0; frame < 120; frame++) {
        const image = await createImageBitmap(await map.exportImage());
        const ready = points.every(([x, y], index) => {
          pixel.drawImage(image, x, y, 1, 1, 0, 0, 1, 1);
          const rgba = pixel.getImageData(0, 0, 1, 1).data;
          return rgba[3] === 255 && expected[index].every((value, channel) => rgba[channel] === value);
        });
        image.close();
        if (ready) return;
        await new Promise(requestAnimationFrame);
      }
      throw new Error('The geodetic root tiles did not render the expected hemispheres, latitude bands, and polar coverage');
    },
  };
}
