import type { Feature, FeatureCollection } from '@antv/l7';
import { area, union } from '@antv/l7/analysis';

export function collection(features: Feature[]): FeatureCollection {
  return { type: 'FeatureCollection', features };
}

export async function measureArea(features: Feature[]) {
  const data = {
    type: 'FeatureCollection' as const,
    features: features.map(({ geometry }) => ({ type: 'Feature' as const, geometry, properties: null })),
  };
  // Some historical stages have several main-polity polygons. Count any shared area only once.
  const geometry = features.length > 1 ? (await union({ source: { data } })).data : data;
  return (await area({ source: { data: geometry } })).summary.area;
}

export async function featherImage(url: string): Promise<Blob> {
  const image = new Image();
  image.src = url;
  await image.decode();

  // Keep the raster extent fixed and blend its edges into the land layer.
  const canvas = document.createElement('canvas');
  const { naturalWidth: width, naturalHeight: height } = image;
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d')!;
  context.drawImage(image, 0, 0);
  context.globalCompositeOperation = 'destination-in';
  for (const [x, y] of [[width, 0], [0, height]]) {
    const gradient = context.createLinearGradient(0, 0, x, y);
    gradient.addColorStop(0, 'transparent');
    gradient.addColorStop(0.09, '#000');
    gradient.addColorStop(0.91, '#000');
    gradient.addColorStop(1, 'transparent');
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);
  }
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('Could not prepare the terrain texture')), 'image/webp', 0.9);
  });
}
