import type { TextLayerSpec } from '../../../../src';
import type { VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 0.1 };
  const labels: [number, number, string][] = [
    [-161, 104, 'Gate A'],
    [139, 64, 'Gate B'],
    [10, -102, 'Exit'],
  ];
  const spec: TextLayerSpec = {
    id: 'restored-labels',
    type: 'text',
    text: { field: 'label' },
    fontSize: 27,
    fontWeight: '700',
    fill: '#204755',
    haloColor: '#d2eee8',
    offset: [8, 10],
    opacity: 0.87,
    data: {
      type: 'FeatureCollection',
      features: labels.map(([x, y, label]) => ({
        geometry: { type: 'Point', coordinates: [x, y] },
        properties: { label },
      })),
    },
  };
  const restored: TextLayerSpec = JSON.parse(JSON.stringify(spec));
  return { camera, map: { ...camera, type: 'cartesian' }, layers: [restored] };
}
