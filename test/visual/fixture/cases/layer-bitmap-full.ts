import type { FullLayerConfig } from '../utils';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [143, 38] as [number, number], zoom: 4.25 };
  const image = document.createElement('canvas');
  image.width = 192;
  image.height = 128;
  const ctx = image.getContext('2d')!;
  ctx.fillStyle = '#d9f2e5';
  ctx.fillRect(0, 0, 192, 128);
  for (let i = 0; i < 11; i++) {
    ctx.fillStyle = ['#6b79b6', '#5fb79e', '#f4b85f'][i % 3];
    ctx.fillRect(i * 18, 8 + i * 5, 13, 65);
  }
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#25364b' },
    layers: [
      {
        id: 'rectified-scan',
        type: 'bitmap',
        visible: true,
        opacity: 0.73,
        zIndex: 3,
        minVisibleZoom: 2,
        maxVisibleZoom: 9,
        image: image.toDataURL(),
        bounds: {
          topLeft: [131, 42],
          topRight: [154, 45],
          bottomLeft: [135, 32],
          bottomRight: [157, 34],
        },
      } satisfies FullLayerConfig<'bitmap'>,
    ],
  };
}
