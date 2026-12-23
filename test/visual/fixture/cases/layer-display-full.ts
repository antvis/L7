import type { PointLayerSpec } from '../../../../src';
import type { FullLayerConfig, VisualCase } from '../types';

export function createCase(): VisualCase {
  const camera = { center: [0, 0] as [number, number], zoom: 2 };
  const point = (coordinates: [number, number]): PointLayerSpec['data'] => ({
    type: 'FeatureCollection',
    features: [{ geometry: { type: 'Point', coordinates } }],
  });
  const base = {
    id: 'foreground',
    type: 'point',
    visible: true,
    opacity: 0.78,
    zIndex: 2,
    shape: 'diamond',
    pickable: true,
    featureId: (_, index) => `point-${index}`,
    data: point([0, 0]),
    fill: '#167869',
    stroke: '#16483e',
    strokeWidth: 3,
    radius: 58,
    glow: { radius: 5, color: '#8dd9c8', opacity: 0.35 },
    pulse: { duration: 1_000_000, radiusScale: 1 },
    hover: { fill: '#ffffff', stroke: '#16483e' },
    selection: { fill: '#f6c56f', stroke: '#79492b' },
    minVisibleZoom: 1.5,
    maxVisibleZoom: 2.5,
  } satisfies FullLayerConfig<'point'>;
  return {
    camera,
    map: { ...camera, type: 'none', backgroundColor: '#edf5f7' },
    layers: [
      base,
      { ...base, id: 'background', zIndex: -1, fill: '#e79655', stroke: '#79492b', radius: 81 },
      { ...base, id: 'hidden', data: point([-22, 0]), visible: false },
      { ...base, id: 'outside-zoom', data: point([22, 0]), minVisibleZoom: 2.5 },
    ],
    async afterAdd(map) {
      const hit = (coordinate: [number, number]) => {
        const [x, y] = map.project(coordinate)!;
        return map.pick([x, y])?.layer.id;
      };
      if (hit([0, 0]) !== 'foreground' || hit([-22, 0]) || hit([22, 0])) {
        throw new Error(
          'Expected foreground stacking and no pick on hidden or out-of-range layers',
        );
      }
    },
  };
}
