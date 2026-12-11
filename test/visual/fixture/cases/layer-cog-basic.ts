import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const width = 384;
  const height = 256;
  const pixels = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const nx = x / width;
      const ny = y / height;
      const stormA = Math.exp(-((nx - 0.3) ** 2 * 55 + (ny - 0.42) ** 2 * 70));
      const stormB = Math.exp(-((nx - 0.62) ** 2 * 75 + (ny - 0.58) ** 2 * 90));
      const stormC = Math.exp(-((nx - 0.78) ** 2 * 120 + (ny - 0.3) ** 2 * 110));
      const value = Math.min(1, stormA + stormB * 0.85 + stormC * 0.75);
      const offset = (y * width + x) * 4;
      const color =
        value < 0.2
          ? [47, 128, 237]
          : value < 0.4
            ? [24, 198, 212]
            : value < 0.6
              ? [82, 196, 26]
              : value < 0.8
                ? [250, 219, 20]
                : [245, 34, 45];
      pixels[offset] = color[0];
      pixels[offset + 1] = color[1];
      pixels[offset + 2] = color[2];
      pixels[offset + 3] = value < 0.06 ? 0 : Math.round(150 + value * 100);
    }
  }

  const camera = { center: [111, 31.5] as [number, number], zoom: 4.8 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#e9ebf6', interactive: false },
    layers: [
      {
        id: 'cog',
        type: 'cog',
        data: { bounds: [105, 26, 117, 37], width, height, pixels },
      },
    ],
  };
}
