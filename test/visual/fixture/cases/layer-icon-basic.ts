import type { VisualCase } from '../types';

export function createCase() {
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 64;
  const context = canvas.getContext('2d')!;
  ['#e8684a', '#5b8ff9', '#5ad8a6'].forEach((color, index) => {
    const offset = index * 64;
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(offset + 32, 62);
    context.lineTo(offset + 18, 29);
    context.lineTo(offset + 46, 29);
    context.closePath();
    context.fill();
    context.beginPath();
    context.arc(offset + 32, 23, 21, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = '#ffffff';
    context.lineWidth = 3;
    context.stroke();
    context.fillStyle = '#ffffff';
    context.beginPath();
    context.arc(offset + 32, 23, 7 + index * 2, 0, Math.PI * 2);
    context.fill();
  });

  const cities: [number, number][] = [
    [116.4, 39.9],
    [121.47, 31.23],
    [113.26, 23.13],
    [104.06, 30.67],
    [108.9, 34.3],
    [123.43, 41.8],
    [102.83, 24.88],
  ];

  const camera = { center: [114, 33] as [number, number], zoom: 3.7 };

  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#edf0e4', interactive: false },
    layers: [
      {
        id: 'icon',
        type: 'icon',
        iconAtlasUrl: canvas.toDataURL(),
        iconMapping: {
          capital: { x: 0, y: 0, width: 64, height: 64, anchorX: 32, anchorY: 62 },
          coast: { x: 64, y: 0, width: 64, height: 64, anchorX: 32, anchorY: 62 },
          inland: { x: 128, y: 0, width: 64, height: 64, anchorX: 32, anchorY: 62 },
        },
        iconKey: { field: 'kind', fallback: 'inland' },
        height: 36,
        data: {
          type: 'FeatureCollection',
          features: cities.map((coordinates, index) => ({
            type: 'Feature',
            geometry: { type: 'Point', coordinates },
            properties: { kind: index < 2 ? 'capital' : coordinates[0] > 115 ? 'coast' : 'inland' },
          })),
        },
      },
    ],
  } satisfies VisualCase;
}
