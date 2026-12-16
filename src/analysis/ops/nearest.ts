import type { PointFeature } from '../types';
import { metersBetween, result } from '../utils';

/**
 * Attach the nearest target's index and distance in meters to each source point.
 *
 * @example
 * await analyze({
 *   type: 'nearest',
 *   source: { data: schools },
 *   target: { data: stations },
 * });
 */
export function nearest(source: PointFeature[], target: PointFeature[]) {
  const features = source.map((point) => {
    let distance = Infinity;
    let nearestIndex: number | null = null;

    for (let i = 0; i < target.length; i++) {
      const next = metersBetween(point.geometry.coordinates, target[i].geometry.coordinates);
      if (next < distance) {
        distance = next;
        nearestIndex = i;
      }
    }

    return {
      ...point,
      properties: { ...point.properties, nearestIndex, distance: nearestIndex === null ? null : distance },
    };
  });

  return result(features);
}
