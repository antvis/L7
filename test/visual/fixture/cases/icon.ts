import type { VisualCase } from './types';

export function createIconCase(): VisualCase {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const context = canvas.getContext('2d')!;
  context.fillStyle = '#e8684a';
  context.beginPath();
  context.moveTo(32, 60);
  context.lineTo(22, 30);
  context.lineTo(42, 30);
  context.closePath();
  context.fill();
  context.beginPath();
  context.arc(32, 24, 20, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = '#ffffff';
  context.lineWidth = 3;
  context.stroke();
  context.fillStyle = '#ffffff';
  context.beginPath();
  context.arc(32, 24, 8, 0, Math.PI * 2);
  context.fill();

  const cities = [
    [116.4, 39.9],
    [121.47, 31.23],
    [113.26, 23.13],
    [104.06, 30.67],
    [108.9, 34.3],
    [123.43, 41.8],
    [102.83, 24.88],
  ];

  return {
    camera: { center: [113, 32], zoom: 3.7 },
    layers: [{
      id: 'icon',
      type: 'icon',
      iconUrl: canvas.toDataURL(),
      getSize: 36,
      data: {
        type: 'FeatureCollection',
        features: cities.map((coordinates) => ({
          type: 'Feature',
          geometry: { type: 'Point', coordinates },
        })),
      },
    }],
  };
}
