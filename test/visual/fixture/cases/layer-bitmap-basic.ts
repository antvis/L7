import type { VisualCase } from '../types';

export function createCase() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext('2d')!;
  const blobs = [
    [90, 90, 70, 'rgba(255,0,0,0.9)'],
    [150, 110, 80, 'rgba(255,200,0,0.8)'],
    [120, 160, 90, 'rgba(0,200,80,0.7)'],
    [190, 170, 60, 'rgba(0,120,255,0.6)'],
  ] as const;
  for (const [x, y, radius, color] of blobs) {
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    context.fillStyle = gradient;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  const camera = { center: [112.5, 36] as [number, number], zoom: 4.4 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#e7e9db', interactive: false },
    layers: [
      {
        id: 'bitmap',
        type: 'bitmap',
        image: canvas.toDataURL(),
        bounds: [100, 30, 125, 42],
        opacity: 0.75,
      },
    ],
  } satisfies VisualCase;
}
