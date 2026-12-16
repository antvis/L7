import { buffer as turfBuffer } from '@turf/buffer';
import type { AnalysisFeature } from '../types';
import { geometryOf, result } from '../utils';

/**
 * Buffer points, lines, or polygons. A negative distance erodes polygons.
 *
 * @example
 * await analyze({
 *   type: 'buffer',
 *   source: { data: stations },
 *   distance: 500, // meters
 * });
 */
export function buffer(features: AnalysisFeature[], distance: number) {
  if (!Number.isFinite(distance)) {
    throw new Error('[l7/analysis] distance must be finite');
  }

  const bufferedFeatures = features.flatMap((feature) => {
    const buffered = turfBuffer(feature, distance, { units: 'meters' });
    return buffered ? [{ ...feature, geometry: geometryOf(buffered.geometry) }] : [];
  });

  return result(bufferedFeatures);
}
